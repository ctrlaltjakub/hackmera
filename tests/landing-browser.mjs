import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {chromium} from 'playwright'
import {preview} from 'vite'

const live = process.argv.includes('--live')
const server = live ? null : await preview({preview: {host: '127.0.0.1'}})
const urls = live ? ['https://charmera.jakub.computer/', 'https://hackmera.jakub.computer/'] : [server.resolvedUrls.local[0]]
const browser = await chromium.launch()
const readme = await readFile('README.md', 'utf8')
const intro = readme.split('\n## ')[0]
try {
  assert.match(intro, /^<img src="landing\/public\/hackmera\.svg"[^>]+>\s+# Hackmera for Android/)
  assert.match(intro, /Android app for the Kodak Charmera/)
  for (const base of urls) {
    const page = await browser.newPage({acceptDownloads: true})
    const errors = []
    const resources = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
    page.on('request', request => resources.push(request.url()))
    const response = await page.goto(base, {waitUntil:'networkidle'})
    assert.equal(response.status(), 200)
    const link = page.getByRole('link',{name:'Download APK'})
    const apk = await link.getAttribute('href')
    const version = await page.locator('.version span').first().textContent()
    assert.match(version,/^\d+\.\d+\.\d+(?:-[a-z]+\d+)?$/)
    assert.equal(apk, `https://github.com/ctrlaltjakub/hackmera-android/releases/download/${version}/Hackmera-${version}.apk`)
    assert.ok(intro.includes(`[Download Android APK](${apk})`))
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
    if(live) {
      const [download] = await Promise.all([page.waitForEvent('download',{timeout:45000}),link.click()])
      assert.equal(download.suggestedFilename(), `Hackmera-${version}.apk`)
      const hash=createHash('sha256')
      for await (const chunk of await download.createReadStream()) hash.update(chunk)
      const sha=hash.digest('hex')
      const sums=await page.request.get(new URL('SHA256SUMS',apk).href)
      assert.ok(sums.ok() && (await sums.text()).includes(sha+'  '+download.suggestedFilename()))
      await download.delete()
      console.log('Verified download', sha)
    }
    console.log('PASS',base,version,'7 viewports and #install bookmark')
    await page.close()
  }
} finally {
  await browser.close()
  await server?.close()
}
