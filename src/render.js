// Shared HTML renderers used by the static build.
const escapeHtml = value => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
const dropIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-whatsapp"></use></svg>';

const PLANTING_STEPS = [
  {
    icon: 'sun',
    title: 'Choose the right spot',
    text: p => `This plant likes ${p.light.toLowerCase()}. Pick a spot with enough room for it to grow.`,
    tip: 'Check the light at different times of the day before you plant.'
  },
  {
    icon: 'pot',
    title: 'Use a pot with drainage holes',
    text: () => 'Choose a clean pot with holes at the bottom, about 3 to 5 cm wider than the roots.',
    tip: 'Cover each hole with a stone or mesh so soil does not wash out.'
  },
  {
    icon: 'leaf',
    title: 'Prepare loose, healthy soil',
    text: () => 'Mix loose garden soil with compost and a little sand or rice husks so extra water can drain.',
    tip: 'Do not use heavy clay soil in pots. It holds too much water.'
  },
  {
    icon: 'drop',
    title: 'Plant gently',
    text: () => 'Place the plant at the same depth it was growing before. Fill gaps with soil and press lightly around the roots.',
    tip: 'Never bury the stem deeper than it was in its old pot.'
  },
  {
    icon: 'shield',
    title: 'Water and settle it in',
    text: p => `${p.water}. Water well after planting, then keep the plant in a calm, shaded spot for 2 to 3 days.`,
    tip: 'Wait 2 to 4 weeks before adding fertiliser so the roots can settle.'
  }
];

function detailUrl(plant) {
  return `plant-${plant.image}.html`;
}

function waLink(name, phoneIntl) {
  const message = `Hello FAVs HERBS/PLANTs, I'm interested in ${name}. Is it available?`;
  return `https://wa.me/${phoneIntl}?text=${encodeURIComponent(message)}`;
}

function card(plant, index, config) {
  const badge = config.categories[plant.category];
  const detail = detailUrl(plant);
  const name = escapeHtml(plant.name);
  return `    <article class="product-card" style="--delay:${(index % 4) * 60}ms">
      <a class="product-card__media" href="${detail}" aria-label="Open the planting guide for ${name}">
        <img src="assets/images/${plant.image}.webp" alt="${escapeHtml(plant.alt)}" width="1184" height="880" loading="lazy" decoding="async">
        <span class="product-card__badge product-card__badge--${plant.category}">${escapeHtml(badge)}</span>
        <span class="product-card__care-link">Care guide <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></span>
      </a>
      <div class="product-card__body">
        <p class="product-card__botanical">${escapeHtml(plant.botanical)}</p>
        <h3 class="product-card__name"><a href="${detail}">${name}</a></h3>
        <p class="product-card__desc">${escapeHtml(plant.description)}</p>

        <div class="product-card__care">
          <span class="care-chip">${sunIcon}${escapeHtml(plant.light)}</span>
          <span class="care-chip">${dropIcon}${escapeHtml(plant.water)}</span>
        </div>
        ${plant.safety ? `<p class="product-card__safety"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(plant.safety)}</span></p>` : ''}
        ${plant.stock && plant.stock !== 'in-stock' ? `<p class="product-card__stock product-card__stock--${plant.stock}">${plant.stock === 'low-stock' ? 'Low stock' : 'Out of stock'}</p>` : ''}
        <div class="product-card__actions">
          <a class="product-card__ask" href="${waLink(plant.name, config.phoneIntl)}" target="_blank" rel="noopener" aria-label="Ask about ${name} on WhatsApp">${waIcon}</a>
          ${plant.stock === 'out-of-stock' ? `<span class="product-card__stock product-card__stock--out-of-stock">Out of stock</span>` : `<button class="product-card__add" type="button" data-order-add="${plant.image}" aria-label="Add ${name} to cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add to list</button>`}
          <div class="qty" data-order-qty="${plant.image}" hidden>
            <button type="button" data-order-step="${plant.image}" data-step="-1" aria-label="Remove one ${name}">&minus;</button>
            <span data-order-value>0</span>
            <button type="button" data-order-step="${plant.image}" data-step="1" aria-label="Add one ${name}">+</button>
          </div>
        </div>
      </div>
    </article>`;
}

function filterButtons(plants, config) {
  const rows = [
    { key: 'all', label: 'All plants', count: plants.length, active: true },
    ...config.categoriesOrder.map(key => ({
      key,
      label: (config.categoryShortLabels && config.categoryShortLabels[key]) || config.categories[key],
      count: plants.filter(plant => plant.category === key).length,
      active: false
    }))
  ];
  return rows.map(({ key, label, count, active }) => `            <button class="filter${active ? ' is-active' : ''}" type="button" data-filter="${key}" aria-pressed="${active}">${escapeHtml(label)} <span>${count}</span></button>`).join('\n');
}

function safetyCards(plants, config) {
  return plants.filter(plant => plant.safety).map(plant => `        <article class="safety-card">
          <a class="safety-card__media" href="${detailUrl(plant)}" aria-label="Open the care guide for ${escapeHtml(plant.name)}">
            <img src="assets/images/${plant.image}.webp" alt="${escapeHtml(plant.alt)}" width="1184" height="880" loading="lazy" decoding="async">
          </a>
          <div class="safety-card__body">
            <p class="safety-card__botanical">${escapeHtml(plant.botanical)}</p>
            <h3><a href="${detailUrl(plant)}">${escapeHtml(plant.name)}</a></h3>
            <p class="safety-card__note"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(plant.safety)}</span></p>
            <a class="text-link" href="${detailUrl(plant)}">Read care guide <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
          </div>
        </article>`).join('\n');
}

function careDirectory(plants, config) {
  return config.categoriesOrder.map(category => {
    const list = plants.filter(plant => plant.category === category);
    return `        <div class="care-group" data-reveal>
          <div class="care-group__head"><h3>${escapeHtml(config.categories[category])}</h3><span>${list.length} plants</span></div>
          <div class="care-cards">
            ${list.map(plant => `<a class="care-card" href="${detailUrl(plant)}">
              <img src="assets/images/${plant.image}.webp" alt="" width="48" height="48" loading="lazy" decoding="async">
              <span class="care-card__info"><strong>${escapeHtml(plant.name)}</strong><small>${escapeHtml(plant.light)} &middot; ${escapeHtml(plant.water)}</small></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg>
            </a>`).join('\n            ')}
          </div>
        </div>`;
  }).join('\n');
}

function plantingSteps(plant) {
  return PLANTING_STEPS.map((step, index) => `          <li class="planting-step" data-reveal style="--reveal-delay:${index * 80}ms">
            <span class="planting-step__num" aria-hidden="true">0${index + 1}</span>
            <div class="planting-step__body">
              <span class="planting-step__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#icon-${step.icon}"></use></svg></span>
              <h3>${step.title}</h3>
              <p>${step.text(plant)}</p>
              <p class="planting-step__tip"><strong>Tip:</strong> ${step.tip}</p>
            </div>
          </li>`).join('\n');
}

function faqItems(faqs) {
  return faqs.map((faq, index) => `          <details class="faq-item"${index === 0 ? ' open' : ''} data-reveal>
            <summary>${escapeHtml(faq.question)}</summary>
            <div class="faq-item__body"><p>${escapeHtml(faq.answer)}</p></div>
          </details>`).join('\n');
}

function plantDetailContent(plant, plants, config) {
  const name = escapeHtml(plant.name);
  const label = escapeHtml(config.categories[plant.category]);
  const images = (Array.isArray(plant.images) && plant.images.length) ? plant.images : [plant.image];
  const related = plants.filter(item => item.category === plant.category && item.image !== plant.image).slice(0, 4);
  const careNote = plant.safety
    ? `<div class="plant-safety"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><div><strong>Safety note</strong><p>${escapeHtml(plant.safety)}</p></div></div>`
    : `<p class="plant-handling"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-shield"></use></svg><span>Wash your hands after handling soil or broken leaves. Keep new plants out of reach of young children and pets.</span></p>`;
  const precaution = plant.safety
    ? `${escapeHtml(plant.safety)} Wear gloves when handling and wash your hands after gardening.`
    : 'Wash your hands after handling soil or broken leaves. Keep the plant out of reach of young children and pets.';

  return `      <section class="section plant-detail__main">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">${name}</span>
          </nav>
          <div class="plant-detail__grid">
            <div class="plant-detail__media" data-reveal>
              <div class="plant-slideshow" data-slideshow>
                <div class="plant-slideshow__track">
                  ${images.map((img, i) => `<img class="plant-slideshow__slide${i === 0 ? ' is-active' : ''}" src="assets/images/${img}.webp" alt="${escapeHtml(plant.alt)}" width="1184" height="880" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" data-slide-index="${i}">`).join('')}
                </div>
                ${images.length > 1 ? `<button class="plant-slideshow__btn plant-slideshow__btn--prev" type="button" data-slide-prev aria-label="Previous image">&#8249;</button>
                <button class="plant-slideshow__btn plant-slideshow__btn--next" type="button" data-slide-next aria-label="Next image">&#8250;</button>
                <div class="plant-slideshow__dots">${images.map((_, i) => `<button class="plant-slideshow__dot${i === 0 ? ' is-active' : ''}" type="button" data-slide-dot="${i}" aria-label="Show image ${i + 1}"></button>`).join('')}</div>` : ''}
              </div>
              <span class="product-card__badge product-card__badge--${plant.category}">${label}</span>
            </div>
            <div class="plant-detail__copy" data-reveal style="--reveal-delay:120ms">
              <p class="eyebrow">${label}</p>
              <h1 class="plant-detail__title">${name}</h1>
              <p class="plant-detail__botanical">${escapeHtml(plant.botanical)}</p>
              <p class="plant-detail__desc">${escapeHtml(plant.description)}</p>
              <div class="plant-detail__care">
                <span class="care-chip care-chip--lg">${sunIcon}${escapeHtml(plant.light)}</span>
                <span class="care-chip care-chip--lg">${dropIcon}${escapeHtml(plant.water)}</span>
              </div>
              ${careNote}
                            <div class="plant-actions">
                                 ${plant.stock === 'out-of-stock' ? `<span class="btn btn--primary plant-actions__add is-disabled" aria-disabled="true">Out of stock</span>` : `<button class="btn btn--primary plant-actions__add" type="button" data-order-add="${plant.image}" aria-label="Add ${name} to cart"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-cart"></use></svg> Add to cart</button>`}
                <button class="btn btn--ghost plant-actions__share" type="button" data-plant-share aria-label="Share ${name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg> Share</button>
                <div class="qty qty--large" data-order-qty="${plant.image}" hidden>
                  <button type="button" data-order-step="${plant.image}" data-step="-1" aria-label="Remove one ${name}">&minus;</button>
                  <span data-order-value>0</span>
                  <button type="button" data-order-step="${plant.image}" data-step="1" aria-label="Add one ${name}">+</button>
                </div>
                <a class="btn btn--ghost plant-actions__ask" href="${waLink(plant.name, config.phoneIntl)}" target="_blank" rel="noopener">${waIcon} Ask on WhatsApp</a>
                <a class="btn btn--ghost plant-actions__photo" href="https://wa.me/${config.phoneIntl}?text=${encodeURIComponent('Hello FAVs HERBS/PLANTs, I need help with my ' + plant.name + '. I will send a photo.')}" target="_blank" rel="noopener">${waIcon} Send a photo for help</a>
              </div>
              <p class="plant-detail__note">We confirm prices, pot sizes and pickup or delivery on WhatsApp. <a href="care.html#safety">Read plant safety tips</a>.</p>
            </div>
          </div>
        </div>
      </section>
      <section class="section plant-how" id="how-to-plant">
        <div class="container">
          <div class="section-heading section-heading--center" data-reveal>
            <p class="eyebrow">Planting guide</p>
            <h2 class="section-title">How to plant your <em>${name}.</em></h2>
            <p class="section-heading__text">Follow these five simple steps when you get your plant home.</p>
          </div>
          <ol class="planting-steps" role="list">${plantingSteps(plant)}</ol>
          <p class="plant-precaution" data-reveal><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span><strong>Precaution:</strong> ${precaution}</span></p>
        </div>
      </section>
      <section class="section plant-related">
        <div class="container">
          <div class="section-heading section-heading--split" data-reveal>
            <div>
              <p class="eyebrow">Keep exploring</p>
              <h2 class="section-title">More from <em>${label}.</em></h2>
            </div>
            <div class="section-heading__aside">
              <p class="section-heading__text">Open another plant to see its light, water and planting guide.</p>
              <a class="btn btn--ghost" href="shop.html">Back to the shop <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
            </div>
          </div>
          <div class="product-grid" id="relatedGrid">${related.map((item, index) => card(item, index, config)).join('')}</div>
        </div>
      </section>`;
}

module.exports = {
  escapeHtml,
  card,
  filterButtons,
  safetyCards,
  careDirectory,
  faqItems,
  plantDetailContent,
  detailUrl,
  waLink,
  PLANTING_STEPS
};
