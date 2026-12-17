const DATA = window.FAVS_PLANT_DATA || {};
const plants = Array.isArray(DATA.plants) ? DATA.plants : [];
const plantsByImage = new Map(plants.map(plant => [plant.image, plant]));
const PHONE_INTL = (DATA.site && DATA.site.phoneIntl) || '233531288146';
const GENERAL_MESSAGE = 'Hello FAVs HERBS/PLANTs, I would like to ask about your plants.';
const ORDER_KEY = 'favs-order-list';
const MAX_QTY = 99;

const CATEGORY_LABELS = DATA.categories || {
  herbs: 'Herbs & Wellness',
  flowers: 'Flowers & Tea',
  fruits: 'Fruits & Trees',
  indoor: 'Indoor & Ornamental'
};
const FEATURED_IMAGES = Array.isArray(DATA.featuredImages)
  ? DATA.featuredImages
  : ['basil', 'pigeon-wing', 'pomegranate', 'snake-plant', 'sunflower', 'oleander', 'hibiscus', 'lavender'];

const sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
const dropIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-whatsapp"></use></svg>';

function escapeHtml(value){
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

let state={category:'all',query:'',hideSafety:false,light:'',care:''};
const searchInput=document.getElementById('plantSearch');
const hideSafetyToggle=document.getElementById('hideSafety');
const lightSelect=document.getElementById('plantLight');
const careSelect=document.getElementById('plantCare');
const searchClear=document.getElementById('searchClear');
const resultsCount=document.getElementById('resultsCount');
const productGrid=document.getElementById('productGrid');
const shopEmpty=document.getElementById('shopEmpty');
const shopActiveFilters=document.getElementById('shopActiveFilters');
const shopActiveFilterText=document.getElementById('shopActiveFilterText');
const clearQuickFilters=document.getElementById('clearQuickFilters');
const resetFilters=document.getElementById('resetFilters');
const orderToggle=document.getElementById('orderToggle');
const orderCount=document.getElementById('orderCount');
const orderDrawer=document.getElementById('orderDrawer');
const orderList=document.getElementById('orderList');
const orderEmpty=document.getElementById('orderEmpty');
const orderFoot=document.getElementById('orderFoot');
const orderSummary=document.getElementById('orderSummary');
const orderSend=document.getElementById('orderSend');
const orderClear=document.getElementById('orderClear');
const orderShare=document.getElementById('orderShare');
const orderBrowse=document.getElementById('orderBrowse');
const orderClose=document.getElementById('orderClose');
const orderLive=document.getElementById('orderLive');
const orderName=document.getElementById('orderName');
const orderPhone=document.getElementById('orderPhone');
const orderAddress=document.getElementById('orderAddress');
const orderNote=document.getElementById('orderNote');

let toastTimer;
function showToast(message, action){
  if(!message || !document.body) return;
  let toast=document.getElementById('favsToast');
  if(!toast){
    toast=document.createElement('div');
    toast.id='favsToast';
    toast.className='toast';
    toast.setAttribute('role','status');
    toast.setAttribute('aria-live','polite');
    toast.setAttribute('aria-atomic','true');
    document.body.appendChild(toast);
    let paused=false;
    const clearTimer=()=>{ window.clearTimeout(toastTimer); };
    const startTimer=()=>{ window.clearTimeout(toastTimer); toastTimer=window.setTimeout(()=>{ if(!paused) toast.classList.remove('is-visible'); }, 2800); };
    toast.addEventListener('mouseenter',()=>{ paused=true; clearTimer(); });
    toast.addEventListener('mouseleave',()=>{ paused=false; startTimer(); });
    toast.addEventListener('focusin',()=>{ paused=true; clearTimer(); });
    toast.addEventListener('focusout',()=>{ paused=false; startTimer(); });
  }
  toast.textContent='';
  const text=document.createElement('span');
  text.textContent=message;
  toast.appendChild(text);
  if(action && typeof action.onClick==='function'){
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='toast__action';
    btn.textContent=action.label||'View cart';
    btn.addEventListener('click',()=>{ action.onClick(); toast.classList.remove('is-visible'); });
    toast.appendChild(btn);
  }
  toast.classList.remove('is-visible');
  void toast.offsetWidth;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer=window.setTimeout(()=>toast.classList.remove('is-visible'),2800);
}
function bumpOrderCount(){
  if(reduceMotion || !orderCount || orderCount.hidden || typeof orderCount.animate!=='function') return;
  orderCount.animate(
    [{transform:'scale(1)'},{transform:'scale(1.32)'},{transform:'scale(1)'}],
    {duration:340,easing:'cubic-bezier(.2,.8,.2,1)'}
  );
}

const SHOP_CATEGORIES=['herbs','flowers','fruits','indoor'];
function syncFilterButtons(category){
  document.querySelectorAll('.filter').forEach(button=>{
    const active=button.dataset.filter===category;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
  });
}
function syncShopUrl(){
  if(!productGrid) return;
  const params=new URLSearchParams(location.search);
  if(state.category==='all') params.delete('category');
  else params.set('category',state.category);
  if(state.query.trim()) params.set('q',state.query.trim());
  else params.delete('q');
  if(state.light) params.set('light',state.light);
  else params.delete('light');
  if(state.care) params.set('care',state.care);
  else params.delete('care');
  if(state.hideSafety) params.set('hideSafety','1');
  else params.delete('hideSafety');
  const query=params.toString();
  const nextUrl=location.pathname+(query?`?${query}`:'')+location.hash;
  const currentUrl=location.pathname+location.search+location.hash;
  if(nextUrl===currentUrl) return;
  try{ history.replaceState(null,'',nextUrl); }catch(error){ /* URL still works for this page view */ }
}
function applyShopUrl(){
  if(!productGrid) return;
  const params=new URLSearchParams(location.search);
  const category=params.get('category');
  const hideSafety=String(params.get('hideSafety')||'').toLowerCase();
  const safe=String(params.get('safe')||'').toLowerCase();
  const light=params.get('light');
  const care=params.get('care');
  state.category=SHOP_CATEGORIES.includes(category)?category:'all';
  state.hideSafety=hideSafety==='1'||hideSafety==='true'||safe==='1'||safe==='true';
  state.light=LIGHT_LABELS[light]?light:'';
  state.care=CARE_LABELS[care]?care:'';
  if(lightSelect) lightSelect.value=state.light;
  if(careSelect) careSelect.value=state.care;
  state.query=params.get('q')||'';
  if(searchInput) searchInput.value=state.query;
  updateSearchClear();
  syncFilterButtons(state.category);
  syncSafetySwitch();
  renderProducts();
}
function normalize(value){
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
const LIGHT_LABELS={sun:'Full sun',bright:'Bright / indirect',low:'Low light'};
const CARE_LABELS={low:'Low-effort care',regular:'Regular care'};
function matchesLight(p,light){
  if(!light || light==='any') return true;
  const value=p.light.toLowerCase();
  if(light==='sun') return value.includes('full sun');
  if(light==='bright') return value.includes('bright') || value.includes('indirect');
  if(light==='low') return value.includes('low') || value.includes('indirect');
  return true;
}
function matchesCare(p,care){
  if(!care || care==='any') return true;
  const value=p.water.toLowerCase();
  if(care==='low') return value.includes('low');
  if(care==='regular') return value.includes('regular') || value.includes('moderate') || value.includes('moist');
  return true;
}
function isVisible(p){
  if(state.category!=='all' && p.category!==state.category) return false;
  if(state.hideSafety && p.safety) return false;
  if(!matchesLight(p,state.light) || !matchesCare(p,state.care)) return false;
  const q=normalize(state.query.trim());
  if(!q) return true;
  const haystack=normalize([p.name,p.botanical,p.description,CATEGORY_LABELS[p.category],p.safety||'',p.keywords||''].join(' '));
  return haystack.includes(q);
}
function waLink(name){
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(`Hello FAVs HERBS/PLANTs, I'm interested in ${name}. Is it available?`)}`;
}
function card(p,index){
  const badge=CATEGORY_LABELS[p.category];
  const detail=`plant-${p.image}.html`;
  return `    <article class="product-card" style="--delay:${(index%4)*60}ms">
    <a class="product-card__media" href="${detail}" aria-label="Open the planting guide for ${escapeHtml(p.name)}">
      <img src="assets/images/${p.image}.webp" alt="${escapeHtml(p.alt)}" width="1184" height="880" loading="lazy" decoding="async">
      <span class="product-card__badge product-card__badge--${p.category}">${escapeHtml(badge)}</span>
      <span class="product-card__care-link">Care guide <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></span>
    </a>
    <div class="product-card__body">
      <p class="product-card__botanical">${escapeHtml(p.botanical)}</p>
      <h3 class="product-card__name"><a href="${detail}">${escapeHtml(p.name)}</a></h3>
      <p class="product-card__desc">${escapeHtml(p.description)}</p>

      <div class="product-card__care">
        <span class="care-chip">${sunIcon}${escapeHtml(p.light)}</span>
        <span class="care-chip">${dropIcon}${escapeHtml(p.water)}</span>
      </div>
      ${p.safety?`<p class="product-card__safety"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(p.safety)}</span></p>`:''}
      ${p.stock && p.stock !== 'in-stock' ? `<p class="product-card__stock product-card__stock--${p.stock}">${p.stock === 'low-stock' ? 'Low stock' : 'Out of stock'}</p>` : ''}
      <div class="product-card__actions">
        <a class="product-card__ask" href="${waLink(p.name)}" target="_blank" rel="noopener" aria-label="Ask about ${escapeHtml(p.name)} on WhatsApp">${waIcon}</a>
        ${p.stock === 'out-of-stock' ? `<span class="product-card__stock product-card__stock--out-of-stock">Out of stock</span>` : `<button class="product-card__add" type="button" data-order-add="${p.image}" aria-label="Add ${escapeHtml(p.name)} to cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add to list</button>`}
        <div class="qty" data-order-qty="${p.image}" hidden>
          <button type="button" data-order-step="${p.image}" data-step="-1" aria-label="Remove one ${escapeHtml(p.name)}">&minus;</button>
          <span data-order-value>0</span>
          <button type="button" data-order-step="${p.image}" data-step="1" aria-label="Add one ${escapeHtml(p.name)}">+</button>
        </div>
      </div>
    </div>
  </article>`;
}
function renderProducts(){
  const visible=plants.filter(isVisible);
  productGrid.innerHTML=visible.map((p,i)=>card(p,i)).join('');
  const hasQuery=Boolean(state.query.trim());
  const quickLabels=[];
  if(state.light) quickLabels.push(LIGHT_LABELS[state.light]);
  if(state.care) quickLabels.push(CARE_LABELS[state.care]);
  if(state.hideSafety) quickLabels.push('No safety notes');
  let summary;
  if(visible.length===0){
    summary=hasQuery?`No plants found for "${state.query.trim()}"`:'No plants match these filters';
  }else if(state.category==='all' && !hasQuery && !quickLabels.length){
    summary=`Showing all ${plants.length} plants`;
  }else{
    summary=`Showing ${visible.length} of ${plants.length} plants`;
  }
  resultsCount.textContent=summary;
  if(shopActiveFilters){
    shopActiveFilters.hidden=quickLabels.length===0;
    if(shopActiveFilterText) shopActiveFilterText.textContent=`Match filters: ${quickLabels.join(' · ')}`;
  }
  shopEmpty.hidden=visible.length!==0;
  updateCardControls();
}

const featuredGrid=document.getElementById('featuredGrid');
function renderFeatured(){
  if(!featuredGrid) return;
  featuredGrid.innerHTML=FEATURED_IMAGES.map((key,i)=>card(plantsByImage.get(key),i)).join('');
  updateCardControls();
}

const matchGrid=document.getElementById('matchGrid');
const matchTitle=document.getElementById('matchTitle');
const matchCount=document.getElementById('matchCount');
const matchEmpty=document.getElementById('matchEmpty');
const matchShopLink=document.getElementById('matchShopLink');
const matchReset=document.getElementById('matchReset');
function selectedMatch(name){
  const input=document.querySelector(`input[name="${name}"]:checked`);
  return input?input.value:'';
}
function matchShopUrl(light,care,safe){
  const params=new URLSearchParams();
  if(light) params.set('light',light);
  if(care && care!=='any') params.set('care',care);
  if(safe) params.set('safe','1');
  const query=params.toString();
  return `shop.html${query?`?${query}`:''}`;
}
function renderMatches(){
  if(!matchGrid) return;
  const light=selectedMatch('matchLight');
  const care=selectedMatch('matchCare');
  const safe=selectedMatch('matchSafety')==='safe';
  const found=plants.filter(p=>matchesLight(p,light) && matchesCare(p,care) && (!safe||!p.safety));
  const shown=found.slice(0,4);
  matchGrid.innerHTML=shown.map((p,i)=>card(p,i)).join('');
  if(matchTitle){
    matchTitle.textContent=found.length
      ? `${found.length} ${found.length===1?'plant':'plants'} for ${(LIGHT_LABELS[light]||'your space').toLowerCase()}`
      : 'No exact matches';
  }
  if(matchCount){
    matchCount.textContent=found.length
      ? `Showing ${shown.length} of ${found.length} matches. Open a plant for its care guide, or send the whole list in one message.`
      : 'Try another light or care option to widen your search.';
  }
  if(matchEmpty) matchEmpty.hidden=found.length>0;
  if(matchShopLink) matchShopLink.href=matchShopUrl(light,care,safe);
  updateCardControls();
}
function initMatcher(){
  if(!matchGrid) return;
  document.querySelectorAll('input[name="matchLight"], input[name="matchCare"], input[name="matchSafety"]')
    .forEach(input=>input.addEventListener('change',renderMatches));
  if(matchReset){
    matchReset.addEventListener('click',()=>{
      const defaults={matchLight:'sun',matchCare:'regular',matchSafety:'any'};
      Object.entries(defaults).forEach(([name,value])=>{
        const input=document.querySelector(`input[name="${name}"][value="${value}"]`);
        if(input) input.checked=true;
      });
      renderMatches();
    });
  }
  renderMatches();
}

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

function plantingStepsHtml(p){
  return PLANTING_STEPS.map((step,i)=>`      <li class="planting-step" data-reveal style="--reveal-delay:${i*80}ms">
        <span class="planting-step__num" aria-hidden="true">0${i+1}</span>
        <div class="planting-step__body">
          <span class="planting-step__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#icon-${step.icon}"></use></svg></span>
          <h3>${step.title}</h3>
          <p>${step.text(p)}</p>
          <p class="planting-step__tip"><strong>Tip:</strong> ${step.tip}</p>
        </div>
      </li>`).join('');
}

function renderCareDirectory(){
  const directory=document.getElementById('careDirectory');
  if(!directory) return;
  directory.innerHTML=['herbs','flowers','fruits','indoor'].map(cat=>{
    const list=plants.filter(p=>p.category===cat);
    return `<div class="care-group" data-reveal>
      <div class="care-group__head"><h3>${CATEGORY_LABELS[cat]}</h3><span>${list.length} plants</span></div>
      <div class="care-cards">
        ${list.map(p=>`<a class="care-card" href="plant-${p.image}.html">
          <img src="assets/images/${p.image}.webp" alt="" width="48" height="48" loading="lazy" decoding="async">
          <span class="care-card__info"><strong>${escapeHtml(p.name)}</strong><small>${escapeHtml(p.light)} &middot; ${escapeHtml(p.water)}</small></span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg>
        </a>`).join('')}
      </div>
    </div>`;
  }).join('');
}

function renderSafetyPlants(){
  const host=document.getElementById('safetyPlants');
  if(!host) return;
  const list=plants.filter(p=>p.safety);
  host.innerHTML=list.map(p=>`<article class="safety-card">
    <a class="safety-card__media" href="plant-${p.image}.html" aria-label="Open the care guide for ${escapeHtml(p.name)}">
      <img src="assets/images/${p.image}.webp" alt="${escapeHtml(p.alt)}" width="1184" height="880" loading="lazy" decoding="async">
    </a>
    <div class="safety-card__body">
      <p class="safety-card__botanical">${escapeHtml(p.botanical)}</p>
      <h3><a href="plant-${p.image}.html">${escapeHtml(p.name)}</a></h3>
      <p class="safety-card__note"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(p.safety)}</span></p>
      <a class="text-link" href="plant-${p.image}.html">Read care guide <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
    </div>
  </article>`).join('');
}

const plantPage=document.getElementById('plantPage');
function renderPlantPage(){
  if(!plantPage) return;
  const slug=new URLSearchParams(location.search).get('plant');
  const plant=slug?plantsByImage.get(slug):null;
  if(!plant){
    document.title='Plant not found | FAVs HERBS/PLANTs';
    plantPage.innerHTML=`<section class="section plant-missing"><div class="container">
      <p class="eyebrow">Not found</p>
      <h1 class="section-title">We could not find that <em>plant.</em></h1>
      <p class="section-heading__text">The link may be incomplete or the plant may have moved. Browse the full collection to find it.</p>
      <a class="btn btn--primary" href="shop.html">Browse all plants <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
    </div></section>`;
    return;
  }
  const name=escapeHtml(plant.name);
  const label=CATEGORY_LABELS[plant.category];
  const images=(Array.isArray(plant.images) && plant.images.length)?plant.images:[plant.image];
  document.title=`${plant.name} | Planting & Care | FAVs HERBS/PLANTs`;
  const meta=document.querySelector('meta[name="description"]');
  if(meta) meta.content=`How to plant and care for ${plant.name} (${plant.botanical}). See light, water, planting steps and safety notes from FAVs HERBS/PLANTs.`;
  const related=plants.filter(p=>p.category===plant.category && p.image!==plant.image).slice(0,4);
  const careNote=plant.safety
    ? `<div class="plant-safety"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><div><strong>Safety note</strong><p>${escapeHtml(plant.safety)}</p></div></div>`
    : `<p class="plant-handling"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-shield"></use></svg><span>Wash your hands after handling soil or broken leaves. Keep new plants out of reach of young children and pets.</span></p>`;
  const precaution=plant.safety
    ? `${escapeHtml(plant.safety)} Wear gloves when handling and wash your hands after gardening.`
    : 'Wash your hands after handling soil or broken leaves. Keep the plant out of reach of young children and pets.';
  plantPage.innerHTML=`
    <section class="section plant-detail__main">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">${name}</span>
        </nav>
        <div class="plant-detail__grid">
          <div class="plant-detail__media" data-reveal>
            <div class="plant-slideshow" data-slideshow>
              <div class="plant-slideshow__track">
                ${images.map((img,i)=>`<img class="plant-slideshow__slide${i===0?' is-active':''}" src="assets/images/${img}.webp" alt="${escapeHtml(plant.alt)}" width="1184" height="880" loading="${i===0?'eager':'lazy'}" decoding="async" data-slide-index="${i}">`).join('')}
              </div>
              ${images.length>1?`<button class="plant-slideshow__btn plant-slideshow__btn--prev" type="button" data-slide-prev aria-label="Previous image">&#8249;</button>
              <button class="plant-slideshow__btn plant-slideshow__btn--next" type="button" data-slide-next aria-label="Next image">&#8250;</button>
              <div class="plant-slideshow__dots">${images.map((_,i)=>`<button class="plant-slideshow__dot${i===0?' is-active':''}" type="button" data-slide-dot="${i}" aria-label="Show image ${i+1}"></button>`).join('')}</div>`:''}
            </div>
            <span class="product-card__badge product-card__badge--${plant.category}">${escapeHtml(label)}</span>
          </div>
          <div class="plant-detail__copy" data-reveal style="--reveal-delay:120ms">
            <p class="eyebrow">${escapeHtml(label)}</p>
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
              <a class="btn btn--ghost plant-actions__ask" href="${waLink(plant.name)}" target="_blank" rel="noopener">${waIcon} Ask on WhatsApp</a>
                            <a class="btn btn--ghost plant-actions__photo" href="https://wa.me/${PHONE_INTL}?text=${encodeURIComponent('Hello FAVs HERBS/PLANTs, I need help with my ' + plant.name + '. I will send a photo.')}" target="_blank" rel="noopener">${waIcon} Send a photo for help</a>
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
        <ol class="planting-steps" role="list">${plantingStepsHtml(plant)}</ol>
        <p class="plant-precaution" data-reveal><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span><strong>Precaution:</strong> ${precaution}</span></p>
      </div>
    </section>
    <section class="section plant-related">
      <div class="container">
        <div class="section-heading section-heading--split" data-reveal>
          <div>
            <p class="eyebrow">Keep exploring</p>
            <h2 class="section-title">More from <em>${escapeHtml(label)}.</em></h2>
          </div>
          <div class="section-heading__aside">
            <p class="section-heading__text">Open another plant to see its light, water and planting guide.</p>
            <a class="btn btn--ghost" href="shop.html">Back to the shop <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
          </div>
        </div>
        <div class="product-grid" id="relatedGrid">${related.map((p,i)=>card(p,i)).join('')}</div>
      </div>
    </section>`;
  updateCardControls();
}

/* ---------- Cart ---------- */
function loadOrder(){
  try{
    const saved=JSON.parse(localStorage.getItem(ORDER_KEY)||'{}');
    if(!saved || typeof saved!=='object' || Array.isArray(saved)) return {};
    const clean={};
    Object.entries(saved).forEach(([key,value])=>{
      const qty=Math.floor(Number(value));
      if(plantsByImage.has(key) && qty>=1) clean[key]=Math.min(qty,MAX_QTY);
    });
    return clean;
  }catch{
    return {};
  }
}
function saveOrder(){
  try{ localStorage.setItem(ORDER_KEY,JSON.stringify(order)); }catch{}
}
function orderTotal(){
  return Object.values(order).reduce((sum,qty)=>sum+qty,0);
}
const CART_PARAM='cart';
function cartToParam(){
  return Object.entries(order).map(([key,qty])=>`${key}:${qty}`).join(',');
}
function applyCartFromUrl(){
  const params=new URLSearchParams(location.search);
  const raw=params.get(CART_PARAM);
  if(!raw) return false;
  // Merge a shared cart only once per link, even on refresh.
  const appliedKey='favs-cart-applied';
  try{
    if(window.sessionStorage && sessionStorage.getItem(appliedKey)===raw){
      stripCartParam();
      return false;
    }
  }catch{}
  let added=false;
  raw.split(',').forEach(part=>{
    const [keyRaw,qtyRaw]=part.split(':');
    const key=(keyRaw||'').trim();
    const qty=Math.floor(Number(qtyRaw));
    if(plantsByImage.has(key) && qty>=1){
      const current=order[key]||0;
      const next=Math.min(current+qty,MAX_QTY);
      if(next>current){
        order[key]=next;
        added=true;
      }
    }
  });
  try{ if(window.sessionStorage) sessionStorage.setItem(appliedKey,raw); }catch{}
  stripCartParam();
  if(added){
    saveOrder();
    syncOrderUI();
    showToast('Items added from a shared cart link.', {label:'View cart', onClick:openOrder});
  }
  return added;
}
function stripCartParam(){
  try{
    const url=new URL(location.href);
    if(url.searchParams.has(CART_PARAM)){
      url.searchParams.delete(CART_PARAM);
      window.history.replaceState(null,document.title,url.toString());
    }
  }catch{}
}
function cartShareUrl(){
  const url=new URL(location.href);
  const param=cartToParam();
  if(param) url.searchParams.set(CART_PARAM,param);
  else url.searchParams.delete(CART_PARAM);
  return url.toString();
}
async function shareCart(){
  const url=cartShareUrl();
  if(!Object.keys(order).length){
    showToast('Your cart is empty.');
    return;
  }
  try{
    if(navigator.share){
      await navigator.share({title:'FAVs HERBS/PLANTs cart', text:'My plant cart from FAVs HERBS/PLANTs', url});
      showToast('Cart link shared.');
      return;
    }
  }catch(error){
    if(error && error.name==='AbortError') return;
  }
  try{
    await navigator.clipboard.writeText(url);
    showToast('Cart link copied.');
  }catch{
    try{ window.prompt('Copy this cart link',url); }catch{
      showToast('Copy this link: '+url);
    }
  }
}
function customerDetails(){
  const parts=[];
  if(orderName && orderName.value.trim()) parts.push(`Name: ${orderName.value.trim()}`);
  if(orderPhone && orderPhone.value.trim()) parts.push(`Phone: ${orderPhone.value.trim()}`);
  if(orderAddress && orderAddress.value.trim()) parts.push(`Delivery/pickup: ${orderAddress.value.trim()}`);
  if(orderNote && orderNote.value.trim()) parts.push(`Note: ${orderNote.value.trim()}`);
  return parts.join('\n');
}
function orderMessage(){
  const lines=Object.entries(order).map(([key,qty])=>`- ${plantsByImage.get(key).name} x ${qty}`);
  const total=orderTotal();
  const details=customerDetails();
  return `Hello FAVs HERBS/PLANTs, I would like to order:\n\n${lines.join('\n')}\n\nTotal: ${total} ${total===1?'plant':'plants'}${details?'\n\n'+details:''}\n\nPlease confirm availability, price and pickup or delivery.`;
}
function updateCardControls(){
  document.querySelectorAll('[data-order-add]').forEach(button=>{
    button.hidden=Boolean(order[button.dataset.orderAdd]);
  });
  document.querySelectorAll('[data-order-qty]').forEach(control=>{
    const qty=order[control.dataset.orderQty]||0;
    const plant=plantsByImage.get(control.dataset.orderQty);
    control.hidden=qty===0;
    control.querySelector('[data-order-value]').textContent=String(qty);
    control.querySelector('[data-step="-1"]').setAttribute('aria-label',qty===1?`Remove ${plant.name} from cart`:`Remove one ${plant.name}`);
  });
}
function orderItem(key,qty){
  const plant=plantsByImage.get(key);
  const name=escapeHtml(plant.name);
  return `      <li class="order-item">
        <img class="order-item__thumb" src="assets/images/${plant.image}.webp" alt="" width="72" height="72" loading="lazy" decoding="async">
        <div class="order-item__info">
          <p class="order-item__name">${name}</p>
          <div class="order-item__controls">
            <div class="qty">
              <button type="button" data-order-step="${key}" data-step="-1" aria-label="${qty===1?`Remove ${name} from cart`:`Remove one ${name}`}">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-order-step="${key}" data-step="1" aria-label="Add one ${name}">+</button>
            </div>
            <button class="order-item__remove" type="button" data-order-remove="${key}" aria-label="Remove ${name} from cart"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-trash"></use></svg></button>
          </div>
        </div>
      </li>`;
}
function renderOrderDrawer(){
  const entries=Object.entries(order);
  const total=orderTotal();
  orderEmpty.hidden=entries.length!==0;
  orderList.hidden=entries.length===0;
  orderFoot.hidden=entries.length===0;
  orderList.innerHTML=entries.map(([key,qty])=>orderItem(key,qty)).join('');
  orderSummary.textContent=`${total} ${total===1?'plant':'plants'}`;
  orderSend.href=entries.length?`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(orderMessage())}`:'#';
}
function syncOrderUI(){
  const total=orderTotal();
  orderCount.textContent=String(total);
  orderCount.hidden=total===0;
  orderToggle.setAttribute('aria-label',total===0?'Open cart':`Open cart, ${total} ${total===1?'plant':'plants'}`);
  updateCardControls();
  renderOrderDrawer();
}
function setQty(key,qty){
  const plant=plantsByImage.get(key);
  if(!plant) return;
  if(qty<1) delete order[key];
  else order[key]=Math.min(qty,MAX_QTY);
  saveOrder();
  syncOrderUI();
  bumpOrderCount();
  const newQty=order[key]||0;
  const message=newQty===0?`${plant.name} removed from your cart.`:`${plant.name}: ${newQty} in your cart.`;
  orderLive.textContent=message;
  showToast(message, {label:'View cart', onClick:openOrder});
}
function stepQty(key,delta){
  setQty(key,(order[key]||0)+delta);
}
let order=loadOrder();
document.addEventListener('click',event=>{
  if(orderDrawer.contains(event.target)) return;
  const add=event.target.closest('[data-order-add]');
  if(add){
    const key=add.dataset.orderAdd;
    setQty(key,1);
    const control=document.querySelector(`[data-order-qty="${key}"]`);
    if(control) control.querySelector('[data-step="1"]').focus();
    return;
  }
  const step=event.target.closest('[data-order-step]');
  if(step){
    const key=step.dataset.orderStep;
    stepQty(key,Number(step.dataset.step));
    if(!order[key]){
      const addButton=document.querySelector(`[data-order-add="${key}"]`);
      if(addButton) addButton.focus();
    }
  }
});
orderList.addEventListener('click',event=>{
  const remove=event.target.closest('[data-order-remove]');
  if(remove){
    setQty(remove.dataset.orderRemove,0);
    const next=orderDrawer.querySelector('[data-order-step]')||orderBrowse;
    next.focus();
    return;
  }
  const step=event.target.closest('[data-order-step]');
  if(step){
    const key=step.dataset.orderStep;
    const delta=Number(step.dataset.step);
    stepQty(key,delta);
    const next=orderDrawer.querySelector(`[data-order-step="${key}"][data-step="${delta<0?'-1':'1'}"]`)
      ||orderDrawer.querySelector('[data-order-step]')
      ||orderBrowse;
    next.focus();
  }
});
function openOrder(){
  closeMenu();
  if(typeof orderDrawer.showModal==='function') orderDrawer.showModal();
  else orderDrawer.setAttribute('open','');
  document.body.classList.add('order-open');
  orderClose.focus();
}
orderToggle.addEventListener('click',openOrder);
function closeOrder(){
  if(typeof orderDrawer.close==='function') orderDrawer.close();
  else { orderDrawer.removeAttribute('open'); document.body.classList.remove('order-open'); }
}
orderClose.addEventListener('click',closeOrder);
orderDrawer.addEventListener('click',event=>{ if(event.target===orderDrawer) closeOrder(); });
orderDrawer.addEventListener('close',()=>{ if(!orderDrawer.open) document.body.classList.remove('order-open'); });
orderBrowse.addEventListener('click',()=>{
  closeOrder();
  const shop=document.getElementById('shop');
  if(shop) shop.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
  else window.location.href='shop.html';
});
orderClear.addEventListener('click',()=>{
  order={};
  saveOrder();
  syncOrderUI();
  orderLive.textContent='Cart cleared.';
  showToast('Cart cleared.');
  orderBrowse.focus();
});
if(orderShare){
  orderShare.addEventListener('click',shareCart);
}
[orderName,orderPhone,orderAddress,orderNote].forEach(field=>{
  if(field) field.addEventListener('input',syncOrderUI);
});
if(orderSend){
  orderSend.addEventListener('click',event=>{
    if(!orderName || !orderName.value.trim() || !orderPhone || !orderPhone.value.trim()){
      event.preventDefault();
      showToast('Please enter your name and phone number.');
      if(orderName && !orderName.value.trim()) orderName.focus();
      else if(orderPhone) orderPhone.focus();
    }
  });
}

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setCategory(category,shouldScroll=false){
  state.category=category;
  syncFilterButtons(category);
  renderProducts();
  syncShopUrl();
  if(shouldScroll){
    document.getElementById('shop').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
  }
}
function updateSearchClear(){searchClear.hidden=!state.query.trim();}
function syncFilterSelects(){
  if(lightSelect) lightSelect.value=state.light;
  if(careSelect) careSelect.value=state.care;
}
function syncSafetySwitch(){
  if(!hideSafetyToggle) return;
  hideSafetyToggle.checked=state.hideSafety;
  const label=hideSafetyToggle.closest('.safety-switch');
  if(label) label.classList.toggle('is-active',state.hideSafety);
}
if(hideSafetyToggle){
  hideSafetyToggle.addEventListener('change',()=>{
    state.hideSafety=hideSafetyToggle.checked;
    syncSafetySwitch();
    renderProducts();
    syncShopUrl();
  });
}
if(searchInput){
  searchInput.addEventListener('input',()=>{
    state.query=searchInput.value;
    updateSearchClear();
    renderProducts();
    syncShopUrl();
  });
}
if(lightSelect){
  lightSelect.addEventListener('change',()=>{
    state.light=lightSelect.value;
    renderProducts();
    syncShopUrl();
  });
}
if(careSelect){
  careSelect.addEventListener('change',()=>{
    state.care=careSelect.value;
    renderProducts();
    syncShopUrl();
  });
}
if(searchClear){
  searchClear.addEventListener('click',()=>{
    searchInput.value='';
    state.query='';
    updateSearchClear();
    renderProducts();
    searchInput.focus();
  });
}
document.querySelectorAll('.filter').forEach(button=>{
  button.addEventListener('click',()=>setCategory(button.dataset.filter));
});
document.querySelectorAll('[data-category-link]').forEach(link=>{
  link.addEventListener('click',event=>{
    if(!productGrid) return;
    event.preventDefault();
    setCategory(link.dataset.categoryLink,true);
  });
});
if(resetFilters){
  resetFilters.addEventListener('click',()=>{
    searchInput.value='';
    state.query='';
    state.hideSafety=false;
    state.light='';
    state.care='';
    syncSafetySwitch();
    syncFilterSelects();
    updateSearchClear();
    setCategory('all');
  });
}
if(clearQuickFilters){
  clearQuickFilters.addEventListener('click',()=>{
    state.light='';
    state.care='';
    state.hideSafety=false;
    syncSafetySwitch();
    syncFilterSelects();
    renderProducts();
    syncShopUrl();
  });
}

document.querySelectorAll('[data-wa-general]').forEach(link=>{
  link.href=`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(GENERAL_MESSAGE)}`;
});
const year=document.getElementById('year');
if(year) year.textContent=String(new Date().getFullYear());

const header=document.getElementById('siteHeader');
const scrollProgress=document.getElementById('scrollProgress');
const toggle=document.querySelector('.nav-toggle');
const nav=document.getElementById('primaryNav');
function closeMenu(){
  header.classList.remove('menu-open');
  if(toggle) toggle.setAttribute('aria-expanded','false');
}
if(toggle){
  toggle.addEventListener('click',()=>{
    const open=header.classList.toggle('menu-open');
    toggle.setAttribute('aria-expanded',String(open));
  });
}
if(nav){
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
}
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && header.classList.contains('menu-open')){
    closeMenu();
    if(toggle) toggle.focus();
  }
});
window.addEventListener('resize',()=>{if(window.innerWidth>980) closeMenu();},{passive:true});
function onScroll(){
  header.classList.toggle('is-scrolled',window.scrollY>8);
  if(!scrollProgress) return;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const pct=max>0?Math.min(100,(window.scrollY/max)*100):0;
  scrollProgress.style.width=`${pct}%`;
}
window.addEventListener('scroll',onScroll,{passive:true});
onScroll();

function initReveal(){
  document.documentElement.classList.add('js');
  if(!reduceMotion && 'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.14,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('[data-reveal]').forEach(element=>observer.observe(element));
  }else{
    document.querySelectorAll('[data-reveal]').forEach(element=>element.classList.add('is-visible'));
  }
}

function initCounters(){
  const counters=document.querySelectorAll('[data-count]');
  if(!counters.length) return;
  if(reduceMotion || !('IntersectionObserver' in window)){
    counters.forEach(element=>{element.textContent=element.dataset.count;});
    return;
  }
  const counterObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const element=entry.target;
      counterObserver.unobserve(element);
      const target=Number(element.dataset.count);
      const start=performance.now();
      const duration=900;
      function tick(now){
        const progress=Math.min(1,(now-start)/duration);
        const eased=1-Math.pow(1-progress,3);
        element.textContent=String(Math.round(target*eased));
        if(progress<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  },{threshold:.5});
  counters.forEach(element=>counterObserver.observe(element));
}

const BUNDLES = [
  { name: 'Kitchen herb starter', desc: 'Basil, spearmint, scent leaves and holy basil for everyday cooking.', slugs: ['basil','spear-mint','scent-leaves','holy-basil'] },
  { name: 'Easy indoor greens', desc: 'ZZ plant, snake plant, lucky bamboo and ashoka for home and office.', slugs: ['zz-plant','snake-plant','lucky-bamboo','ashoka'] },
  { name: 'Garden fruit trio', desc: 'Guava, lemon or lime and pear for a small fruit garden.', slugs: ['guava','lemon-lime','pear'] },
  { name: 'Tea and calm kit', desc: 'Blue tea, lavender, hibiscus and moringa for teas and wellness.', slugs: ['pigeon-wing','lavender','hibiscus','moringa'] }
];
function renderBundles(){
  const host = document.getElementById('bundlesGrid');
  if(!host) return;
  host.innerHTML = BUNDLES.map(b => `
    <article class="bundle-card">
      <h3>${escapeHtml(b.name)}</h3>
      <p>${escapeHtml(b.desc)}</p>
      <p class="bundle-card__plants">${b.slugs.map(s => escapeHtml((plantsByImage.get(s)||{}).name || s)).join(' · ')}</p>
      <button class="btn btn--primary" type="button" data-bundle-add="${b.slugs.join(',')}" aria-label="Add ${escapeHtml(b.name)} to cart">Add kit to cart</button>
    </article>`).join('');
}
renderBundles();
document.addEventListener('click', event => {
  const btn = event.target.closest('[data-bundle-add]');
  if(!btn) return;
  btn.dataset.bundleAdd.split(',').forEach(slug => {
    const plant = plantsByImage.get(slug.trim());
    if(plant) setQty(slug.trim(), (order[slug.trim()] || 0) + 1);
  });
  showToast('Kit added to your cart.', {label:'View cart', onClick:openOrder});
});
renderFeatured();
initMatcher();
renderCareDirectory();
renderSafetyPlants();
renderPlantPage();
document.addEventListener('click', event => {
  const shareBtn = event.target.closest('[data-plant-share]');
  if (!shareBtn) return;
  event.preventDefault();
  const url = location.href;
  const title = document.title;
  (async () => {
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
    } catch (error) {
      if (error && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Plant link copied.');
    } catch {
      try { window.prompt('Copy this link', url); } catch { showToast('Copy this link: ' + url); }
    }
  })();
});

function initSlideshows(){
  document.querySelectorAll('[data-slideshow]').forEach(root=>{
    const slides=root.querySelectorAll('[data-slide-index]');
    const dots=root.querySelectorAll('[data-slide-dot]');
    const prev=root.querySelector('[data-slide-prev]');
    const next=root.querySelector('[data-slide-next]');
    if(!slides.length) return;
    let idx=0;
    let timer=null;
    let stopped=false;
    function show(i){
      idx=(i+slides.length)%slides.length;
      slides.forEach((s,j)=>s.classList.toggle('is-active',j===idx));
      dots.forEach((d,j)=>d.classList.toggle('is-active',j===idx));
    }
    function stop(){
      if(timer){ window.clearInterval(timer); timer=null; }
      stopped=true;
    }
    function start(){
      if(stopped || reduceMotion || slides.length<2 || timer) return;
      timer=window.setInterval(()=>show(idx+1),3000);
    }
    if(prev) prev.addEventListener('click',()=>{ stop(); show(idx-1); });
    if(next) next.addEventListener('click',()=>{ stop(); show(idx+1); });
    dots.forEach((d,i)=>d.addEventListener('click',()=>{ stop(); show(i); }));
    // Pause while the pointer or focus is on the slideshow.
    root.addEventListener('mouseenter',()=>{ if(timer){ window.clearInterval(timer); timer=null; } });
    root.addEventListener('mouseleave',()=>{ if(!stopped) start(); });
    root.addEventListener('focusin',()=>{ if(timer){ window.clearInterval(timer); timer=null; } });
    root.addEventListener('focusout',()=>{ if(!stopped) start(); });
    start();
  });
}
initSlideshows();
if(productGrid){
  applyShopUrl();
}
applyCartFromUrl();
syncOrderUI();
initReveal();
initCounters();