const fs = require('node:fs/promises');
const path = require('node:path');

module.exports = async function capture(page, name) {
  const directory = process.env.JASMINE_SCREENSHOTS_DIR;
  if (!directory) return;
  await fs.mkdir(directory, { recursive: true });
  await page.screenshot({
    path: path.join(directory, `${name}.png`),
    fullPage: true,
    animations: 'disabled',
  });
};
