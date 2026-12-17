import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome' })
try {
    const p = await browser.newPage()
    p.setDefaultTimeout(8000)
    await p.goto('http://localhost:5173')
    await p.click('.sample')
    await p.click('.primary')
    assert.equal(await p.inputValue('textarea[readonly]'), 'Hello, world!')
    await p.setInputFiles('input', { name: 'image.b64', mimeType: 'text/plain', buffer: Buffer.from('AP8=') })
    const pending = p.waitForEvent('download')
    await p.click('#file .primary')
    assert.deepEqual(await readFile(await (await pending).path()), Buffer.from([0, 255]))
    await p.click('.mode')
    for (const width of [1280, 375]) {
        await p.setViewportSize({ width, height: 800 })
        assert.equal(await p.evaluate(() => document.body.scrollWidth), width)
    }
    console.log('Passed')
} finally { await browser.close() }
