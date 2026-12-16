// Consistency checks for the generated static site.
const fs = require('fs');
const path = require('path');
const config = require('../src/config');
const catalog = require('../src/data/plants');
const render = require('../src/render');

const errors = [];
const fail = message => errors.push(message);
const read = file => fs.readFileSync(file, 'utf8');
const htmlFiles = fs.readdirSync('.').filter(file => file.endsWith('.html'));

// Catalog integrity.
const slugs = new Set();
const names = new Set();
for (const plant of catalog.plants) {
  if (slugs.has(plant.image)) fail(`Duplicate plant slug: ${plant.image}`);
  if (names.has(plant.name)) fail(`Duplicate plant name: ${plant.name}`);
  slugs.add(plant.image);
  names.add(plant.name);
  const image = path.join('assets/images', `${plant.image}.webp`);
  if (!fs.existsSync(image)) fail(`Missing plant image: ${image}`);
  if (!config.categories[plant.category]) fail(`Unknown category "${plant.category}" on ${plant.name}`);
  for (const key of ['name', 'botanical', 'alt', 'description', 'light', 'water']) {
    if (!plant[key]) fail(`${plant.name} is missing ${key}`);
  }
}
for (const image of catalog.featuredImages) {
  if (!slugs.has(image)) fail(`Featured image "${image}" is not in the catalog`);
}

// Expected generated files.
const expected = ['index.html', 'shop.html', 'care.html', 'plant.html', 'assets/js/data.js', 'sitemap.xml', 'robots.txt'];
for (const plant of catalog.plants) expected.push(render.detailUrl(plant));
for (const file of expected) {
  if (!fs.existsSync(file)) fail(`Missing generated file: ${file}`);
}

// Shop counts are derived from the catalog.
const shop = read('shop.html');
for (const key of config.categoriesOrder) {
  const expectedCount = catalog.plants.filter(plant => plant.category === key).length;
  const button = shop.match(new RegExp(`<button[^>]*data-filter="${key}"[^>]*>[\\s\\S]*?</button>`));
  const actual = button && button[0].match(/<span>(\d+)<\/span>/);
  if (!actual || Number(actual[1]) !== expectedCount) {
    fail(`Shop filter count for ${key} should be ${expectedCount}`);
  }
}
const allButton = shop.match(/<button[^>]*data-filter="all"[^>]*>[\s\S]*?<\/button>/);
const allCount = allButton && allButton[0].match(/<span>(\d+)<\/span>/);
if (!allCount || Number(allCount[1]) !== catalog.plants.length) {
  fail(`Shop "All plants" count should be ${catalog.plants.length}`);
}

// Pre-rendered plant pages and links.
for (const plant of catalog.plants) {
  const page = render.detailUrl(plant);
  const html = read(page);
  if (!html.includes(plant.name)) fail(`${page} does not contain the plant name`);
  if (!html.includes(`<link rel="canonical" href="${config.siteUrl}/${page}">`)) {
    fail(`${page} is missing its canonical URL`);
  }
  if (!html.includes('"@type": "Product"')) fail(`${page} is missing Product structured data`);
  if (html.includes('id="plantPage"')) fail(`${page} still contains the dynamic plantPage hook`);
}

// No stale query-string links should remain.
for (const file of htmlFiles) {
  if (read(file).includes('plant.html?plant=')) fail(`${file} contains a stale plant.html?plant= link`);
}

// Internal links and assets.
for (const file of htmlFiles) {
  const html = read(file);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
  for (const match of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    const value = match[1].trim();
    if (!value || value === '#' || /^(?:https?:|tel:|mailto:|data:|javascript:|\/\/)/i.test(value)) continue;
    const [withoutHash, hash] = value.split('#');
    const [filePart, query] = withoutHash.split('?');
    const target = filePart ? path.resolve(path.dirname(file), filePart) : path.resolve(file);
    if (!fs.existsSync(target)) {
      fail(`${file}: broken local link "${value}"`);
      continue;
    }
    if (query) {
      const params = new URLSearchParams(query);
      const category = params.get('category');
      if (category && !config.categories[category]) fail(`${file}: unknown category in "${value}"`);
      if (params.has('plant')) fail(`${file}: stale plant query in "${value}"`);
    }
    if (hash) {
      const targetHtml = fs.readFileSync(target, 'utf8');
      if (!new RegExp(`\\sid="${hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(targetHtml)) {
        fail(`${file}: missing #${hash} in ${path.relative('.', target)}`);
      }
    } else if (!ids.size && filePart === '') {
      fail(`${file}: unexpected empty target`);
    }
  }
}

// Structured data must be valid JSON.
for (const file of htmlFiles) {
  const html = read(file);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      fail(`${file}: invalid JSON-LD (${error.message})`);
    }
  }
}

// Sitemap URLs should map to generated pages.
const sitemap = read('sitemap.xml');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
for (const loc of locs) {
  if (!loc.startsWith(`${config.siteUrl}/`)) {
    fail(`Sitemap URL has the wrong origin: ${loc}`);
    continue;
  }
  const page = loc.slice(config.siteUrl.length + 1) || 'index.html';
  if (!fs.existsSync(page)) fail(`Sitemap URL has no file: ${loc}`);
}
if (locs.length !== expected.filter(file => file.endsWith('.html')).length) {
  fail(`Sitemap should list ${expected.filter(file => file.endsWith('.html')).length} pages, found ${locs.length}`);
}

if (errors.length) {
  console.error(`Check failed with ${errors.length} error(s):`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML pages, ${catalog.plants.length} plants and ${locs.length} sitemap URLs.`);
