import { assert, assertEqual } from '../lib/app.mjs'

// Send real Chromium touch input so scrolling, pointer capture and synthesized clicks participate.
async function swipe(client, x, y, dx, dy) {
  const send = (type, ...touchPoints) => client.send('Input.dispatchTouchEvent', { type, touchPoints })
  await send('touchStart', { x, y })
  await send('touchMove', { x: x + dx, y: y + dy })
  await send('touchEnd')
}

async function checkPin(page, trigger, name) {
  await page.fill('.command-input', trigger)
  const row = page.locator('[role=option]').first()
  assertEqual(await row.getAttribute('data-pinned'), 'true', 'marked pinned')
  assert((await row.innerText()).includes(name), 'first result is ' + name)
  assertEqual(await page.locator('.command-actions button').first().innerText(), 'Open ' + name, 'exact shortcut')
}

async function checkTyping(page) {
  const field = page.locator('.command-input')
  assert(await field.evaluate(el => el === document.activeElement), 'swipe focuses search')
  await checkPin(page, 'd', 'Discord')
  await page.setViewportSize({ width: 360, height: 325 })
  await checkPin(page, 'dr', 'Google Drive')
  await page.waitForFunction(() => document.querySelector('[data-halo]').getBoundingClientRect().bottom <= innerHeight)
  await page.tap('.dismiss-keyboard')
  await page.waitForSelector('.command-input:focus', { state: 'hidden' })
  assertEqual(await field.inputValue(), 'dr', 'dismiss preserves query')
  assert(await field.evaluate(el => el !== document.activeElement), 'dismiss releases focus')
  await page.tap('.command-clear')
  await page.waitForSelector('[data-halo=bar]')
  assert(await field.evaluate(el => el === document.activeElement), 'clear keeps keyboard')
  await field.fill('x')
  await page.keyboard.press('Backspace')
  await page.waitForSelector('[data-halo=bar]')
}

export default {
  async 'desktop distinguishes pinned shortcuts from unpinned macros'(app) {
    await app.goto('?edition=pond')
    await checkPin(app.page, 'd', 'Discord')
    assertEqual(await app.page.locator('[data-type=macro]').filter({ hasText: 'DuckDuckGo' }).getAttribute('data-pinned'), null, 'unpinned')
    await checkPin(app.page, 'dr', 'Google Drive')
  },
  async 'mobile opens, pages and dismisses without a keyboard, then keeps search editable'(app) {
    const context = await app.context.browser().newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    try {
      await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.abort())
      const page = await context.newPage()
      page.setDefaultTimeout(5000)
      const client = await context.newCDPSession(page)
      await page.goto(app.baseUrl + '?edition=pond')
      await page.waitForSelector('.pond-dock')
      await swipe(client, 100, 580, 0, -110)
      await page.waitForSelector('[data-halo=sites] .splide.is-initialized')
      await swipe(client, 285, 370, -140, 0)
      await page.waitForSelector('.catalog-page:text("2 / 4")')
      await swipe(client, 70, 45, 0, 95)
      await page.waitForSelector('.pond-dock')
      await swipe(client, 250, 170, -140, 0)
      await page.waitForSelector('[data-halo=bar]')
      await checkTyping(page)
    } finally {
      await context.close()
    }
  }
}
