// Régénère public/fiches/ressources.pdf à partir de ressources.html
import { chromium } from 'playwright-chromium'
const dir = new URL('../public/fiches/', import.meta.url)
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(new URL('ressources.html', dir).href)
await page.evaluate(() => document.fonts.ready)
await page.pdf({ path: new URL('ressources.pdf', dir).pathname, preferCSSPageSize: true, printBackground: true })
await browser.close()
