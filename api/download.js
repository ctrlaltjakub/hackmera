// GitHub's /releases/latest excludes prereleases. Use the same version
// order, repository and APK naming convention as the Android updater.
const repo = 'ctrlaltjakub/hackmera-android'
const releases = `https://github.com/${repo}/releases`
const apkURL = tag => `${releases}/download/${tag}/Hackmera-${tag}.apk`
const version = /^(\d{1,6})\.(\d{1,6})\.(\d{1,6})(?:-(alpha|beta|rc)(\d{1,6}))?$/

function rank(tag) {
  const parts = typeof tag === 'string' && version.exec(tag)
  if (!parts) return
  const [,major,minor,patch,stage,number] = parts
  const priority = {alpha:0, beta:1, rc:2, stable:3}
  return [+major,+minor,+patch,priority[stage ?? 'stable'],Number(number ?? 0)]
}

function newer(a,b) {
  for (let i=0; i<a.length; i++) {
    if (a[i] !== b[i]) return a[i] > b[i]
  }
  return false
}

async function publishedAPK() {
  const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=20`, {
    headers: {'User-Agent':'Hackmera-download', Accept:'application/vnd.github+json'},
    signal: AbortSignal.timeout(4000), redirect:'error'
  })
  if (!response.ok) throw Error(`GitHub returned ${response.status}`)
  const items = await response.json()
  let best, url
  for (const release of items) {
    const tag = release?.tag_name
    const order = rank(tag)
    if (!order || release.draft !== false || !release.published_at || !Array.isArray(release.assets)) continue
    if (best && !newer(order,best)) continue
    const matches = release.assets.filter(a => a?.name === `Hackmera-${tag}.apk`)
    if (matches.length !== 1) continue
    const asset = matches[0]
    if (asset.state === 'uploaded' && asset.browser_download_url === apkURL(tag) &&
        typeof asset.digest === 'string' && /^sha256:[0-9a-f]{64}$/.test(asset.digest) &&
        Number.isSafeInteger(asset.size) && asset.size > 0 && asset.size <= 128*1024*1024) {
      best = order
      url = apkURL(tag)
    }
  }
  return url
}

// The unauthenticated API can be rate limited. The source branch may be
// ahead of publication, so confirm that the public APK exists first.
async function publishedBuild() {
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/main/app/build.gradle.kts`, {
    signal: AbortSignal.timeout(2500), redirect:'error'
  })
  if (!response.ok) return
  const tag = (await response.text()).match(/^\s*versionName\s*=\s*"([^"]+)"\s*$/m)?.[1]
  if (!rank(tag)) return
  const url = apkURL(tag)
  const asset = await fetch(url, {method:'HEAD', redirect:'manual', signal:AbortSignal.timeout(2500)})
  if (asset.status === 302 && /^https:\/\/(release-assets|objects)\.githubusercontent\.com\//.test(asset.headers.get('Location'))) return url
}

export async function GET() {
  let url
  try {
    url = await publishedAPK()
  } catch (error) {
    console.error('Cannot list Hackmera releases', error.message)
    url = await publishedBuild().catch(() => undefined)
  }
  // Keep the APK on GitHub. Cache only the short-lived redirect at Vercel.
  return new Response(null, {status:307, headers:{
    Location: url ?? releases,
    'Cache-Control':'public, max-age=0, must-revalidate',
    'Vercel-CDN-Cache-Control':url ? 'public, max-age=120' : 'no-store'
  }})
}
export const HEAD = GET
