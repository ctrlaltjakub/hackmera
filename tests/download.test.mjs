import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {GET,HEAD} from '../api/download.js'

const repo = 'ctrlaltjakub/hackmera-android'
const feed = `https://api.github.com/repos/${repo}/releases?per_page=20`
const project = `https://github.com/${repo}/releases`
const gradle = `https://raw.githubusercontent.com/${repo}/main/app/build.gradle.kts`
const url = v => `${project}/download/${v}/Hackmera-${v}.apk`
function release(v,asset={},fields={}) {
  return {
    tag_name:v,draft:false,prerelease:v.includes('-'),published_at:'2026-01-01T00:00:00Z',
    assets:[{state:'uploaded',name:`Hackmera-${v}.apk`,browser_download_url:url(v),
      size:9_000_000,digest:'sha256:'+'1'.repeat(64),...asset}],...fields
  }
}

test('public download route selects a complete APK by version, including previews', async t=>{
  const config = JSON.parse(await readFile('vercel.json','utf8'))
  assert.equal(config.rewrites.find(r=>r.source==='/download')?.destination,'/api/download')
  const versions = ['0.1.0-alpha07','0.1.0-alpha9','0.1.0-alpha10','0.1.0-beta1','0.1.0-rc1','0.1.0','0.1.1-alpha1','0.10.0','1.0.0']
  const releases = []
  t.mock.method(globalThis,'fetch',async target=>{
    assert.equal(target,feed)
    return Response.json(releases)
  })
  for (const [i,v] of versions.entries()) {
    if (i%2) releases.push(release(v))
    else releases.unshift(release(v))
    const response = await GET()
    assert.equal(response.status,307)
    assert.equal(response.headers.get('Location'),url(v))
    assert.match(response.headers.get('Cache-Control'),/max-age=0/)
    assert.match(response.headers.get('Vercel-CDN-Cache-Control'),/max-age=120/)
  }
})

test('ignore drafts, unfinished or mismatched assets and untrusted destinations',async t=>{
  const tag = '0.1.0-alpha14'
  const invalid = [
    release('0.2.0',{}, {draft:true}),
    release('0.2.0',{}, {published_at:null}),
    release('0.2.0',{}, {assets:[]}),
    release('0.2.0',{}, {assets:release('0.2.0').assets.concat(release('0.2.0').assets)}),
    release('0.2.0-nightly1'), release('0.2.0/../x'), release('0.2.0-alpha1111111'),
    release('0.2.0',{state:'new'}),release('0.2.0',{name:'development.apk'}),
    release('0.2.0',{browser_download_url:url(tag)}),
    release('0.2.0',{browser_download_url:'https://example.com/Hackmera-0.2.0.apk'}),
    release('0.2.0',{digest:null}),release('0.2.0',{size:0}),release('0.2.0',{size:128*1024*1024+1})
  ]
  t.mock.method(globalThis,'fetch',async ()=>Response.json([...invalid,release(tag)]))
  const response = await HEAD(new Request('https://example.com/download?url=https://example.com'))
  assert.equal(response.headers.get('Location'),url(tag))
})

test('a rate limit triggers an independent check for a published file on GitHub',async t=>{
  const tag = '0.2.0-beta4'
  t.mock.method(console,'error',()=>{})
  const stub = t.mock.method(globalThis,'fetch',async (target,options)=>{
    if (target===feed) return new Response(null,{status:403})
    if (target===gradle) return new Response(`  versionName = "${tag}"\n`)
    assert.equal(target,url(tag))
    assert.equal(options.method,'HEAD')
    assert.equal(options.redirect,'manual')
    return Response.redirect('https://release-assets.githubusercontent.com/github-production-release-asset/x',302)
  })
  assert.equal((await GET()).headers.get('Location'),url(tag))
  assert.equal(stub.mock.callCount(),3)
})

test('an unpublished build or unavailable GitHub cannot produce a stale or broken APK URL',async t=>{
  t.mock.method(console,'error',()=>{})
  const stub = t.mock.method(globalThis,'fetch',async target=>{
    if (target===feed) throw new Error('offline')
    if (target===gradle) return new Response('versionName = "0.3.0"')
    return new Response(null,{status:404})
  })
  const response = await GET()
  assert.equal(response.headers.get('Location'),project)
  assert.equal(response.headers.get('Vercel-CDN-Cache-Control'),'no-store')
  stub.mock.mockImplementation(async ()=>{throw Error('offline')})
  assert.equal((await GET()).headers.get('Location'),project)
})
