import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import vm from 'node:vm'
import { createLocalServer } from '../server/http-server.js'

const translationDir = path.resolve(process.cwd(), 'public/translation')

function loadPassages() {
  const source = fs.readFileSync(path.join(translationDir, 'questions.js'), 'utf8')
  const ctx = { window: {} }
  vm.runInNewContext(source, ctx, { filename: 'questions.js' })
  return ctx.window.translationPassages
}

test('Translation catalog embeds full passages and 50 marked targets across all 10 chapters', () => {
  const passages = loadPassages()
  assert.equal(passages.length, 10)
  const expectedIds = ['2026', '2025', '2024', '2023', '2022', 'mock1', 'mock2', 'mock3', 'mock4', 'mock5']
  assert.deepEqual([...passages.map(p => p.id)], expectedIds)

  let cardCount = 0
  for (const passage of passages) {
    assert.ok(Array.isArray(passage.reading) && passage.reading.length >= 2, `${passage.id} missing embedded reading`)
    const flat = passage.reading.flat().join('\n')
    const markers = [...flat.matchAll(/\[(\d{2})\](.*?)\[\/\]/g)]
    assert.deepEqual(markers.map(m => Number(m[1])), [46, 47, 48, 49, 50], `${passage.id} marker mismatch`)
    for (const m of markers) assert.ok(m[2].trim().length > 20, `${passage.id} marker ${m[1]} too short`)
    assert.equal(passage.questions.length, 5, passage.id)
    for (const q of passage.questions) {
      assert.ok(q.words.length >= 2, `${passage.id}:${q.number} words`)
      cardCount += q.words.length
    }
  }
  assert.equal(cardCount, 100)
})

test('PWA manifest, service worker precache list, and iOS meta tags cover all runtime assets', () => {
  const html = fs.readFileSync(path.join(translationDir, 'index.html'), 'utf8')
  assert.match(html, /viewport-fit=cover/)
  assert.match(html, /name="apple-mobile-web-app-capable" content="yes"/)
  assert.match(html, /rel="manifest" href="\.\/app\.webmanifest"/)

  const manifest = JSON.parse(fs.readFileSync(path.join(translationDir, 'app.webmanifest'), 'utf8'))
  assert.equal(manifest.start_url, './')
  assert.equal(manifest.scope, './')
  for (const icon of manifest.icons) {
    const file = path.join(translationDir, icon.src)
    assert.ok(fs.existsSync(file), `Missing manifest icon ${icon.src}`)
  }

  const sw = fs.readFileSync(path.join(translationDir, 'sw.js'), 'utf8')
  new vm.Script(sw, { filename: 'sw.js' })
  const assetMatch = sw.match(/const ASSETS = \[([\s\S]*?)\];/)
  assert.ok(assetMatch, 'sw.js ASSETS list not found')
  const assets = [...assetMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1])
  for (const asset of assets) {
    if (asset === './') continue
    assert.ok(fs.existsSync(path.join(translationDir, asset)), `Missing precached asset ${asset}`)
  }
  for (const ref of ['./styles.css', './questions.js', './practice.js', './app.webmanifest', './icon-180.png', './icon-192.png']) {
    assert.ok(assets.includes(ref), `sw.js missing ${ref}`)
  }
})

test('Standalone offline.html inlines all scripts, styles, and icons with zero external asset links', () => {
  const offline = fs.readFileSync(path.join(translationDir, 'offline.html'), 'utf8')
  assert.match(offline, /window\.__OFFLINE_SINGLE_FILE__\s*=\s*true/)
  assert.doesNotMatch(offline, /\.\/styles\.css|\.\/questions\.js|\.\/practice\.js|\.\/app\.webmanifest|\.\/icon-\d+\.png/)
  assert.match(offline, /data:image\/png;base64,/)
  const scripts = [...offline.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
  assert.equal(scripts.length, 3)
  for (const code of scripts) new vm.Script(code)
})

test('Local launcher server resolves directory index.html and webmanifest MIME type safely', async () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-server-test-'))
  fs.mkdirSync(path.join(folder, 'translation'))
  fs.writeFileSync(path.join(folder, 'translation', 'index.html'), '<html>Translation</html>')
  fs.writeFileSync(path.join(folder, 'translation', 'app.webmanifest'), '{"name":"test"}')

  const server = createLocalServer(folder)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const base = `http://127.0.0.1:${server.address().port}`
  try {
    const dirRes = await fetch(`${base}/translation/`)
    assert.equal(dirRes.status, 200)
    assert.match(await dirRes.text(), /Translation/)

    const manifestRes = await fetch(`${base}/translation/app.webmanifest`)
    assert.equal(manifestRes.status, 200)
    assert.match(manifestRes.headers.get('content-type') || '', /application\/manifest\+json/)
  } finally {
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
    fs.rmSync(folder, { recursive: true, force: true })
  }
})
