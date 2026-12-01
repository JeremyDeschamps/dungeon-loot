const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const [reportPath, appUrl] = process.argv.slice(2);
const { crates } = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
assert.equal(crates.length, 5, 'Expected exactly five crates');

const normalize = (value) => value.trim().toLowerCase();
assert.equal(new Set(crates.map(({ name }) => normalize(name))).size, 5);
assert.equal(new Set(crates.map(({ buttonId }) => buttonId)).size, 5);
const items = crates.flatMap((crate) => crate.items);
assert.equal(new Set(items.map(({ name }) => normalize(name))).size, items.length);

async function check() {
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.goto(appUrl);
        for (const crate of crates) {
            assert.ok(crate.name.trim());
            assert.match(crate.buttonId, /^[a-zA-Z][\w-]*$/);
            assert.ok(crate.items.length >= 2, `${crate.name} needs multiple new items`);
            const button = page.locator('#' + crate.buttonId);
            assert.ok(normalize(await button.innerText()).includes(normalize(crate.name)));
            await button.click();
            await page.locator('#results').waitFor({ state: 'hidden' });
            await page.locator('#open').click();
            await page.locator('#results').waitFor({ state: 'visible' });
            const rewards = await page.locator('#rewards .reward strong').allTextContents();
            assert.ok(rewards.length && rewards.every((reward) => reward.trim()),
                `${crate.name} did not display named rewards`);
        }

        await page.locator('#compendiumTab').click();
        const search = page.locator('#compendiumSearch');
        for (const { name, searchTag } of items) {
            assert.ok(normalize(searchTag) && !normalize(name).includes(normalize(searchTag)),
                `Use a search tag beyond the item name for ${name}`);
            await search.fill(searchTag);
            const item = page.locator('#compendiumList')
                .getByRole('heading', { name, exact: true });
            await item.waitFor({ state: 'visible' });
        }
        assert.deepEqual(errors, []);
        console.log(`Opened ${crates.length} crates and found ${items.length} items by tag.`);
    } finally {
        await browser.close();
    }
}

check().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
