// Static site builder: renders shared partials, catalog content, plant pages and SEO assets.
const fs = require('fs');
const path = require('path');
const config = require('../src/config');
const catalog = require('../src/data/plants');
const render = require('../src/render');

const { plants, featuredImages } = catalog;
// Auto-detect extra images: a plant's `images` array includes its primary slug
// plus any `<slug>-2.webp`, `<slug>-3.webp`, ... files found in assets/images.
const imageDir = path.join(process.cwd(), 'assets', 'images');
function imagesFor(slug) {
  const list = [slug];
  let n = 2;
  while (fs.existsSync(path.join(imageDir, `${slug}-${n}.webp`))) {
    list.push(`${slug}-${n}`);
    n++;
  }
  return list;
}
for (const plant of plants) plant.images = imagesFor(plant.image);
const byImage = new Map(plants.map(plant => [plant.image, plant]));
const categoriesOrder = config.categoriesOrder;

const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/\n/g, '\r\n'));
};
const attr = value => render.escapeHtml(value);
const urlFor = page => `${config.siteUrl}/${page.replace(/^\/+/, '')}`;

const partials = {};
for (const name of fs.readdirSync('src/partials')) {
  if (name.endsWith('.html')) partials[name.replace(/\.html$/, '')] = read(path.join('src/partials', name)).trimEnd();
}

function jsonLd(value) {
  return JSON.stringify(value, null, 2).replace(/</g, '\\u003c').replace(/-->/g, '--\\u003e');
}

function baseGraph(meta) {
  const pageUrl = urlFor(meta.path);
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${config.siteUrl}/#website`,
      url: `${config.siteUrl}/`,
      name: config.name,
      description: config.description,
      publisher: { '@id': `${config.siteUrl}/#business` },
      inLanguage: 'en'
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${config.siteUrl}/#business`,
      name: config.name,
      url: `${config.siteUrl}/`,
      image: urlFor(config.logo),
      description: config.description,
      telephone: `+${config.phoneIntl}`,
      areaServed: config.areaServed,
      contactPoint: config.phoneDisplay.map(number => ({
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: `+233${number.replace(/^0/, '').replace(/\s/g, '')}`
      }))
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${config.siteUrl}/#website` },
      primaryImageOfPage: { '@type': 'ImageObject', url: urlFor(meta.image) }
    }
  ];
  return graph;
}

function headExtra(meta) {
  const pageUrl = urlFor(meta.path);
  const graph = baseGraph(meta);
  if (meta.graph) graph.push(...meta.graph);
  return [
    `  <link rel="canonical" href="${attr(pageUrl)}">`,
    `  <meta property="og:type" content="${attr(meta.type || 'website')}">`,
    `  <meta property="og:site_name" content="${attr(config.name)}">`,
    `  <meta property="og:title" content="${attr(meta.title)}">`,
    `  <meta property="og:description" content="${attr(meta.description)}">`,
    `  <meta property="og:url" content="${attr(pageUrl)}">`,
    `  <meta property="og:image" content="${attr(urlFor(meta.image))}">`,
    `  <meta property="og:image:width" content="1184">`,
    `  <meta property="og:image:height" content="880">`,
    `  <meta property="og:image:alt" content="${attr(meta.title)}">`,
    `  <meta property="og:locale" content="en_US">`,
    '  <meta name="twitter:card" content="summary_large_image">',
    `  <meta name="twitter:title" content="${attr(meta.title)}">`,
    `  <meta name="twitter:description" content="${attr(meta.description)}">`,
    `  <meta name="twitter:image" content="${attr(urlFor(meta.image))}">`,
    '  <script type="application/ld+json">',
    jsonLd({ '@context': 'https://schema.org', '@graph': graph }),
    '  </script>'
  ].join('\n');
}

function navigation(active) {
  const values = {};
  ['home', 'shop', 'care', 'about', 'contact'].forEach(key => {
    const isActive = key === active;
    values[`NAV_${key.toUpperCase()}_CLASS`] = isActive ? 'is-current' : '';
    values[`NAV_${key.toUpperCase()}_ARIA`] = isActive ? 'aria-current="page"' : '';
  });
  const mobileActive = active === 'home' ? 'home' : (active === 'shop' || active === 'care' ? 'shop' : '');
  values.MOBILE_HOME_CLASS = mobileActive === 'home' ? ' is-current' : '';
  values.MOBILE_HOME_ARIA = mobileActive === 'home' ? 'aria-current="page"' : '';
  values.MOBILE_SHOP_CLASS = mobileActive === 'shop' ? ' is-current' : '';
  values.MOBILE_SHOP_ARIA = mobileActive === 'shop' ? 'aria-current="page"' : '';
  return values;
}

function replaceTokens(html, values) {
  let output = html.replace(/\{\{> ([a-z-]+)\}\}/g, (_, name) => {
    if (!(name in partials)) throw new Error(`Unknown partial: ${name}`);
    return partials[name];
  });
  for (const [key, value] of Object.entries(values)) {
    output = output.split(`{{${key}}}`).join(value);
  }
  const remaining = output.match(/\{\{[A-Z_]+\}\}/g);
  if (remaining) throw new Error(`Unresolved tokens: ${[...new Set(remaining)].join(', ')}`);
  return output;
}

function applyGlobalReplacements(html) {
  let output = html;
  output = output.replace(/assets\/images\/logo-mark\.svg/g, config.logo);
  output = output.replace(/type="image\/svg\+xml" href="assets\/images\/logo\.jpg"/, 'type="image/png" href="assets/images/favicon.png"');
  output = output.replace(/(  <link rel="icon" type="image\/png" href="assets\/images\/favicon\.png">\n)/, '$1  <link rel="apple-touch-icon" href="assets/images/apple-touch-icon.png">\n');
  output = output.replace(/plant\.html\?plant=[a-z0-9-]+/g, match => {
    const slug = match.split('=')[1];
    return byImage.has(slug) ? render.detailUrl(byImage.get(slug)) : match;
  });
  output = output.replace(/<span id="year">\d{4}<\/span>/g, `<span id="year">${config.year}</span>`);
  output = output.replace('  <script src="assets/js/main.js" defer></script>\n', '  <script src="assets/js/data.js" defer></script>\n  <script src="assets/js/main.js" defer></script>\n');
  return output;
}

function writePage(templateName, outputName, meta, values) {
  const template = read(path.join('src/pages', `${templateName}.html`));
  let html = applyGlobalReplacements(replaceTokens(template, {
    HEAD_EXTRA: headExtra(meta).replace(/^ {2}/gm, ''),
    ...navigation(meta.nav),
    ...values
  }));
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${attr(meta.title)}</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*(">)/, `$1${attr(meta.description)}$2`);
  if (templateName === 'plant-detail') html = html.replace('id="plantPage"', 'id="plantPageStatic"');
  write(outputName, html);
}

const shopListGraph = {
  '@type': 'ItemList',
  '@id': `${config.siteUrl}/shop.html#plants`,
  name: 'All plants',
  numberOfItems: plants.length,
  itemListElement: plants.map((plant, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: urlFor(render.detailUrl(plant)),
    name: plant.name
  }))
};

const faqGraph = {
  '@type': 'FAQPage',
  '@id': `${config.siteUrl}/care.html#faq-schema`,
  mainEntity: config.faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer }
  }))
};

writePage('index', 'index.html', {
  path: '',
  title: 'FAVs HERBS/PLANTs | Herbs, Flowers, Fruit Trees & Indoor Plants',
  description: 'Shop healthy herbs, flowers, fruit trees and indoor plants from FAVs HERBS/PLANTs. Browse the collection, learn how to plant and care for them, and order on WhatsApp.',
  image: 'assets/images/hero.webp',
  nav: 'home'
}, {
  FEATURED_PRODUCTS: featuredImages.map(image => byImage.get(image)).filter(Boolean).map((plant, index) => render.card(plant, index, { ...config, categories: config.categories })).join('\n'),
  MATCH_CARDS: featuredImages.slice(0, 4).map(image => byImage.get(image)).filter(Boolean).map((plant, index) => render.card(plant, index, { ...config, categories: config.categories })).join('\n')
});

writePage('shop', 'shop.html', {
  path: 'shop.html',
  title: 'Shop All Plants | FAVs HERBS/PLANTs',
  description: `Browse all ${plants.length} herbs, flowers, fruit trees and indoor plants from FAVs HERBS/PLANTs. Filter by group, search by local name and order on WhatsApp.`,
  image: 'assets/images/basil.webp',
  nav: 'shop',
  graph: [shopListGraph]
}, {
  FILTER_BUTTONS: render.filterButtons(plants, { ...config, categories: config.categories }),
  RESULTS_COUNT: `Showing all ${plants.length} plants`,
  PRODUCT_CARDS: plants.map((plant, index) => render.card(plant, index, { ...config, categories: config.categories })).join('\n')
});

writePage('care', 'care.html', {
  path: 'care.html',
  title: 'Plant Care, Planting Steps & Safety Notes | FAVs HERBS/PLANTs',
  description: 'Learn how to plant and care for your plants with clear steps, watering and light tips, safety notes, and an A to Z plant care guide.',
  image: 'assets/images/aloe-vera.webp',
  nav: 'care',
  graph: [faqGraph]
}, {
  SAFETY_CARDS: render.safetyCards(plants, config),
  CARE_DIRECTORY: render.careDirectory(plants, config),
  FAQ_ITEMS: render.faqItems(config.faqs)
});

writePage('plant', 'plant.html', {
  path: 'plant.html',
  title: 'Planting & Care Guide | FAVs HERBS/PLANTs',
  description: 'Learn how to plant and care for your plant from FAVs HERBS/PLANTs. See light, water, planting steps and safety notes.',
  image: 'assets/images/hero.webp',
  nav: 'care'
}, {
  PLANT_CONTENT: '      <section class="section plant-missing"><div class="container"><p class="eyebrow">Plant care</p><p class="section-heading__text">Loading plant care guide...</p></div></section>'
});

for (const plant of plants) {
  const page = render.detailUrl(plant);
  writePage('plant-detail', page, {
    path: page,
    title: `${plant.name} | Planting & Care | FAVs HERBS/PLANTs`,
    description: `How to plant and care for ${plant.name} (${plant.botanical}). See light, water, planting steps and safety notes from FAVs HERBS/PLANTs.`,
    image: `assets/images/${plant.image}.webp`,
    type: 'product',
    nav: 'care',
    graph: [{
      '@type': 'Product',
      '@id': `${urlFor(page)}#product`,
      name: plant.name,
      description: plant.description,
      image: urlFor(`assets/images/${plant.image}.webp`),
      url: urlFor(page),
      sku: plant.image,
      category: config.categories[plant.category],
      brand: { '@type': 'Brand', name: config.name },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Light', value: plant.light },
        { '@type': 'PropertyValue', name: 'Water', value: plant.water }
      ]
    }]
  }, {
    PLANT_CONTENT: render.plantDetailContent(plant, plants, config)
  });
}

const dataFile = [
  '/* Generated by scripts/build.js. Do not edit. */',
  'window.FAVS_PLANT_DATA = ' + JSON.stringify({
    plants,
    categories: config.categories,
    categoriesOrder,
    featuredImages,
    site: {
      name: config.name,
      phoneIntl: config.phoneIntl,
      whatsappNumber: config.whatsappNumber,
      phoneDisplay: config.phoneDisplay,
      siteUrl: config.siteUrl
    }
  }, null, 2) + ';',
  ''
].join('\n');
write('assets/js/data.js', dataFile);

const sitemapPages = ['', 'index.html', 'shop.html', 'care.html', 'plant.html', ...plants.map(render.detailUrl)];
const seen = new Set();
const sitemapUrls = [];
for (const page of sitemapPages) {
  const loc = page === '' || page === 'index.html' ? `${config.siteUrl}/` : urlFor(page);
  if (seen.has(loc)) continue;
  seen.add(loc);
  sitemapUrls.push(`  <url>\n    <loc>${attr(loc)}</loc>\n  </url>`);
}
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`);

console.log(`Built ${plants.length + 4} HTML pages, data.js, sitemap.xml and robots.txt`);
