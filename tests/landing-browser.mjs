import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {mock} from 'node:test'
import {chromium} from 'playwright'
import {preview} from 'vite'

const live = process.argv.includes('--live')
const server = live ? null : await preview({root:'landing',build:{outDir:'../dist'},preview:{host:'127.0.0.1'}})
const primary = 'https://hackmera.jakub.computer/'
const urls = live ? [primary, 'https://charmera.jakub.computer/'] : [server.resolvedUrls.local[0]]
const browser = await chromium.launch()
const readme = await readFile('README.md', 'utf8')
const intro = readme.split('\n## ')[0]
const apkRoot = 'https://github.com/ctrlaltjakub/hackmera-android/releases/download'
const testVersion = '7.8.9-alpha37'
const testName = `Hackmera-${testVersion}.apk`
const testURL = `${apkRoot}/${testVersion}/${testName}`
if (!live) {
  // Exercise the real /download handler without an external connection.
  mock.method(globalThis,'fetch',async url=>{
    assert.equal(url, 'https://api.github.com/repos/ctrlaltjakub/hackmera-android/releases?per_page=20')
    return Response.json([{tag_name:testVersion,draft:false,published_at:'2026-01-01T00:00:00Z',assets:[{
      name:testName,browser_download_url:testURL,size:10,state:'uploaded',digest:'sha256:'+'1'.repeat(64)
    }]}])
  })
}
try {
  assert.match(intro, /^<img src="landing\/public\/hackmera\.svg"[^>]+>\s+# Hackmera for Android/)
  assert.match(intro, /Android app for the Kodak Charmera/)
  assert.ok(intro.includes('[Download Android APK](https://hackmera.jakub.computer/download)'))
  assert.ok(intro.includes('('+primary+')'))
  for (const base of urls) {
    const page = await browser.newPage({acceptDownloads: true})
    const errors = []
    const resources = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
    page.on('request', request => resources.push(request.url()))
    const response = await page.goto(base, {waitUntil:'networkidle'})
    assert.equal(response.status(), 200)
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), primary)
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), primary)
    if (live) {
      const guide = await page.request.get(base+'browser',{maxRedirects:0})
      assert.equal(guide.status(),307)
      assert.equal(guide.headers().location,'https://github.com/ctrlaltjakub/hackmera/blob/main/BROWSER.md')
    }
    const link = page.getByRole('link',{name:'Download APK'})
    assert.equal(await link.getAttribute('href'), '/download')
    assert.equal(await page.locator('.version span').first().textContent(),'Latest preview')
    assert.equal(await page.locator('script,form,video,input,iframe').count(),0)
    assert.ok(await page.locator('.camera img[src="/hackmera.svg"]').evaluate(img=>img.complete && img.naturalWidth>0))
    assert.match(await page.locator('aside').innerText(),/permanently disable/i)
    const features=await page.locator('.features').innerText()
    assert.match(features,/More natural JPEGs[\s\S]*960 × 720[\s\S]*800 × 600/)
    assert.match(features,/Full-sensor RAW[\s\S]*1280 × 720[\s\S]*4:3 JPEG/)
    assert.ok(resources.every(url => url.startsWith(base) && !url.includes('/kit/')))
    for (const [width, height] of [[320,568],[360,720],[393,851],[768,1024],[844,390],[1024,768],[1440,900]]) {
      await page.setViewportSize({width,height})
      await page.evaluate(()=>document.fonts.ready)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth))
      for(const selector of ['.camera img','h1','.download','.version','aside','footer a']) {
        const rect=await page.locator(selector).boundingBox()
        assert.ok(rect && rect.x >= 0 && rect.x+rect.width <= width + 1, selector+' at '+width)
        if(selector==='.download' && height>=568) assert.ok(rect.y+rect.height<=height,'Download below fold at '+width)
      }
    }
    await page.goto(base+'#install')
    assert.ok(await link.isVisible())
    assert.deepEqual(errors,[])
    const redirect = await page.request.get(base+'download',{maxRedirects:0})
    assert.equal(redirect.status(),307)
    const apk = redirect.headers().location
    if (!live) {
      assert.equal(apk,testURL)
    } else {
      const [download] = await Promise.all([page.waitForEvent('download',{timeout:45000}),link.click()])
      const version = download.suggestedFilename().match(/^Hackmera-(\d+\.\d+\.\d+(?:-(?:alpha|beta|rc)\d+)?)\.apk$/)?.[1]
      assert.ok(version)
      if (process.env.EXPECT_APK_VERSION) assert.equal(version,process.env.EXPECT_APK_VERSION)
      assert.equal(apk,`${apkRoot}/${version}/Hackmera-${version}.apk`)
      const hash=createHash('sha256')
      for await (const chunk of await download.createReadStream()) hash.update(chunk)
      const sha=hash.digest('hex')
      const sums=await page.request.get(new URL('SHA256SUMS',apk).href)
      assert.ok(sums.ok() && (await sums.text()).includes(sha+'  '+download.suggestedFilename()))
      await download.delete()
      console.log('Verified download', version, sha)
    }
    console.log('PASS',base,'APK redirect, 7 viewports and #install bookmark')
    await page.close()
  }
} finally {
  mock.restoreAll()
  await browser.close()
  await server?.close()
}
