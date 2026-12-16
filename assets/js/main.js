const PHONE_INTL = '233247394924';
const GENERAL_MESSAGE = 'Hello FAVs HERBS/PLANTs, I would like to ask about your plants.';
const ORDER_KEY = 'favs-order-list';
const MAX_QTY = 99;

const CATEGORY_LABELS = {
  herbs: 'Herbs & Wellness',
  flowers: 'Flowers & Tea',
  fruits: 'Fruits & Trees',
  indoor: 'Indoor & Ornamental'
};

const sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
const dropIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-whatsapp"></use></svg>';

const plants = [
  {
    name: 'Basil (Akukowesa)',
    botanical: 'Ocimum basilicum',
    category: 'herbs',
    image: 'basil',
    alt: 'Lush green basil growing in a terracotta pot',
    description: 'A fragrant kitchen herb with soft green leaves. Pinch fresh leaves for sauces, teas and everyday cooking.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'akukowesa akoko besa sweet basil kitchen herb'
  },
  {
    name: 'Ancient Pigeon Wing (Blue Tea)',
    botanical: 'Clitoria ternatea',
    category: 'flowers',
    image: 'pigeon-wing',
    alt: 'Cobalt-blue butterfly pea flowers on a potted ancient pigeon wing plant',
    description: 'Vivid cobalt-blue flowers on a gentle climbing vine. Dry the petals to brew a beautiful blue tea.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'blue tea butterfly pea pigeon wing'
  },
  {
    name: 'Pomegranate',
    botanical: 'Punica granatum',
    category: 'fruits',
    image: 'pomegranate',
    alt: 'Ripe red pomegranates on a leafy branch, one cut open to show ruby seeds',
    description: 'A generous fruit tree with glossy leaves and jewel-like ruby seeds. Grow it in a sunny garden or a large pot.',
    light: 'Full sun',
    water: 'Moderate water',
    keywords: 'pomegranate fruit tree garden'
  },
  {
    name: 'ZZ Plant',
    botanical: 'Zamioculcas zamiifolia',
    category: 'indoor',
    image: 'zz-plant',
    alt: 'Glossy dark green ZZ plant in a cream ceramic pot',
    description: 'Architectural stems with glossy, deep-green leaves. Almost impossible to upset, it is perfect for busy homes and offices.',
    light: 'Low to bright light',
    water: 'Low water',
    keywords: 'zz plant indoor ornamental'
  },
  {
    name: 'Kportsima (Newbouldia)',
    botanical: 'Newbouldia laevis',
    category: 'herbs',
    image: 'kportsima',
    alt: 'Kportsima plant with glossy leaves and lilac flowers in a terracotta pot',
    description: 'A treasured West African plant with glossy leaves and pretty lilac flowers. Grows into a strong, useful tree.',
    light: 'Full sun',
    water: 'Moderate water',
    keywords: 'kportsima newbouldia laevis boundary tree'
  },
  {
    name: 'Aloe Vera',
    botanical: 'Aloe barbadensis miller',
    category: 'herbs',
    image: 'aloe-vera',
    alt: 'Thick green aloe vera leaves in a terracotta pot',
    description: 'A low-care succulent with thick, soothing leaves. Happy on a sunny windowsill or a bright balcony.',
    light: 'Bright light',
    water: 'Low water',
    keywords: 'aloe vera succulent'
  },
  {
    name: 'Aidon Fruit (Pr3k3s3)',
    botanical: 'Tetrapleura tetraptera',
    category: 'fruits',
    image: 'aidan-fruit',
    alt: 'Dark brown four-winged aidon fruit pods hanging from a leafy branch',
    description: 'The famous Prekese pod, with its sweet, smoky aroma. A prized West African tree for soups, spices and traditional use.',
    light: 'Full sun',
    water: 'Moderate to high water',
    keywords: 'aidan aidon prekese pr3k3s3 tetrapleura tetraptera'
  },
  {
    name: 'Ashoka (Money Plant)',
    botanical: 'Epipremnum aureum',
    category: 'indoor',
    image: 'ashoka',
    alt: 'Variegated green and gold money plant trailing from a cream pot',
    description: 'Glossy, heart-shaped leaves marbled in green and gold. A lucky, trailing beauty that brightens shelves and corners.',
    light: 'Bright, indirect light',
    water: 'Low to moderate water',
    keywords: 'ashoka money plant pothos epipremnum'
  },
  {
    name: 'Lavender',
    botanical: 'Lavandula',
    category: 'flowers',
    image: 'lavender',
    alt: 'Purple lavender flower spikes growing in a cream pot',
    description: 'Fragrant purple flower spikes that calm the senses. Wonderful in pots, sunny borders, teas and dried bunches.',
    light: 'Full sun',
    water: 'Low to moderate water',
    keywords: 'lavender flowers calm tea'
  },
  {
    name: 'Moringa',
    botanical: 'Moringa oleifera',
    category: 'herbs',
    image: 'moringa',
    alt: 'Moringa branch with feathery leaves and long green pods',
    description: 'The much-loved miracle tree, grown for its nutrient-rich leaves and pods. A must-have for wellness gardens.',
    light: 'Full sun',
    water: 'Moderate water',
    keywords: 'moringa miracle tree wellness'
  },
  {
    name: 'Guava',
    botanical: 'Psidium guajava',
    category: 'fruits',
    image: 'guava',
    alt: 'Yellow-green guavas on a branch, one halved to show pink flesh',
    description: 'Sweet, fragrant pink guavas fresh from your own tree. A fast grower that loves warmth and sunshine.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'guava psidium fruit tree'
  },
  {
    name: 'Taimewu (Plant of Life)',
    botanical: 'Kalanchoe pinnata',
    category: 'herbs',
    image: 'taimewu',
    alt: 'Taimewu plant with tiny plantlets growing along its scalloped leaf edges',
    description: 'A remarkable succulent that grows tiny plantlets on the edges of its leaves. Easy to grow and full of life.',
    light: 'Bright light',
    water: 'Low to moderate water',
    keywords: 'taimewu plant of life kalanchoe bryophyllum'
  },
  {
    name: 'Red Rose',
    botanical: 'Rosa',
    category: 'flowers',
    image: 'red-rose',
    alt: 'Three velvety red roses with buds and dark green leaves in a cream vase',
    description: 'Classic velvety red blooms for gardens, gifts and cut flowers. A timeless beauty that says what words cannot.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'red rose rosa flowers gift'
  },
  {
    name: 'Lemon / Lime',
    botanical: 'Citrus limon • Citrus aurantiifolia',
    category: 'fruits',
    image: 'lemon-lime',
    alt: 'Ripe yellow lemons and green limes on a leafy citrus branch',
    description: 'Bright citrus for drinks, cooking and a fresh fragrance in the garden. Grow in a sunny spot and pick as needed.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'lemon lime citrus'
  },
  {
    name: 'Spear Mint',
    botanical: 'Mentha spicata',
    category: 'herbs',
    image: 'spear-mint',
    alt: 'Fresh green spearmint leaves growing in a cream pot',
    description: 'Cool, bright and refreshing. A fast-growing herb for teas, drinks, salads and a fresh garden scent.',
    light: 'Full sun to part shade',
    water: 'Keep moist',
    keywords: 'spear mint mentha spicata'
  },
  {
    name: 'Yesumoja (Lucky Bamboo)',
    botanical: 'Dracaena sanderiana',
    category: 'indoor',
    image: 'lucky-bamboo',
    alt: 'Lucky bamboo stalks in a glass vase with white pebbles',
    description: 'Graceful green stalks said to bring luck and positive energy. A thoughtful gift and an easy-care desk companion.',
    light: 'Bright, indirect light',
    water: 'Keep roots moist',
    keywords: 'yesumoja lucky bamboo dracaena'
  },
  {
    name: 'Bitter Leaves',
    botanical: 'Vernonia amygdalina',
    category: 'herbs',
    image: 'bitter-leaves',
    alt: 'Leafy bitter leaf plant in a terracotta pot',
    description: 'A hardy leafy green with a distinct bitter taste. A familiar garden herb used in many traditional dishes and remedies.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'bitter leaves vernonia amygdalina'
  },
  {
    name: 'Coconut',
    botanical: 'Cocos nucifera',
    category: 'fruits',
    image: 'coconut',
    alt: 'Green coconuts, one split open, beside a palm frond',
    description: 'A tropical icon with graceful fronds and refreshing fruit. Perfect for large gardens and warm, sunny landscapes.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'coconut cocos nucifera tropical'
  },
  {
    name: 'Red/Green Tetrofa',
    botanical: 'Ornamental foliage plant',
    category: 'indoor',
    image: 'tetrofa',
    alt: 'Red and green tetrofa shrub with burgundy new leaves and deep green mature leaves',
    description: 'Vivid burgundy-red new leaves fade into deep green as they mature. A colourful shrub that makes a bold statement in any space.',
    light: 'Bright light',
    water: 'Moderate water',
    keywords: 'tetrofa red green foliage ornamental'
  },
  {
    name: 'Scent Leaves',
    botanical: 'Ocimum gratissimum',
    category: 'herbs',
    image: 'scent-leaves',
    alt: 'Soft green scent leaves growing in a terracotta pot',
    description: 'Also called African basil or clove basil. Its aromatic leaves add a deep, spicy scent to soups, teas and home remedies.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'scent leaves ocimum gratissimum african basil'
  },
  {
    name: 'Hibiscus (Sobolo)',
    botanical: 'Hibiscus sabdariffa',
    category: 'flowers',
    image: 'hibiscus',
    alt: 'Bright red hibiscus flower with buds and glossy leaves in a terracotta pot',
    description: 'Bold crimson blooms that bring a tropical glow to any sunny spot. A cheerful flowering plant for gardens and large pots.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'hibiscus sobolo roselle flower'
  },
  {
    name: 'Jetrofa',
    botanical: 'Jatropha curcas',
    category: 'fruits',
    image: 'jetrofa',
    alt: 'Jetrofa plant with lobed green leaves and flower clusters in a terracotta pot',
    description: 'A tough, sun-loving shrub with lobed green leaves and clusters of greenish-yellow flowers. A useful tree for hedges and dry gardens.',
    light: 'Full sun',
    water: 'Low to moderate water',
    keywords: 'jetrofa jatropha curcas'
  },
  {
    name: 'Bolde',
    botanical: 'Boldo • Peumus boldus',
    category: 'herbs',
    image: 'bolde',
    alt: 'Bolde plant with rounded grey-green leaves and tiny pale flowers in a ceramic pot',
    description: 'A small evergreen shrub with soft grey-green, aromatic leaves. Traditionally brewed as a soothing after-meal tea.',
    light: 'Bright light',
    water: 'Moderate water',
    keywords: 'bolde boldo peumus boldus'
  },
  {
    name: 'Soursop (Graviola)',
    botanical: 'Annona muricata',
    category: 'fruits',
    image: 'soursop',
    alt: 'Two spiky green soursop fruits hanging from a leafy branch',
    description: 'A lush tropical tree with large, spiky green fruit and creamy-sweet flesh. A rewarding choice for warm gardens.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'soursop graviola annona muricata'
  },
  {
    name: 'Cotton Plant',
    botanical: 'Gossypium',
    category: 'indoor',
    image: 'cotton-plant',
    alt: 'Cotton plant with fluffy white bolls in a terracotta pot',
    description: 'Soft white bolls burst from papery husks on this sun-loving plant. A charming and unusual addition to a bright, warm garden.',
    light: 'Full sun',
    water: 'Moderate water',
    keywords: 'cotton plant gossypium'
  },
  {
    name: 'Snake Plant',
    botanical: 'Dracaena trifasciata',
    category: 'indoor',
    image: 'snake-plant',
    alt: 'Upright snake plant with striped green and gold leaves in a cream pot',
    description: 'Upright sword-like leaves with silver banding and golden edges. Tough, sculptural and happy with very little fuss.',
    light: 'Low to bright light',
    water: 'Low water',
    keywords: 'snake plant sansevieria dracaena'
  },
  {
    name: 'Oleander',
    botanical: 'Nerium oleander',
    category: 'flowers',
    image: 'oleander',
    alt: 'Pink oleander flowers and narrow green leaves on a potted shrub',
    description: 'A tough, sun-loving shrub with clusters of pink funnel-shaped blooms and narrow, lance-shaped leaves. It grows well in warm gardens and makes a strong hedge or screen.',
    light: 'Full sun',
    water: 'Low to moderate water',
    safety: 'Toxic if eaten. Keep away from children and pets.',
    keywords: 'oleander nerium toxic poisonous pink flowers hedge'
  },
  {
    name: 'Crown of Thorns',
    botanical: 'Euphorbia milii',
    category: 'flowers',
    image: 'crown-of-thorns',
    alt: 'Crown of thorns plant with thick thorny stems, green leaves and small pink-red flowers in a terracotta pot',
    description: 'A tough flowering succulent with thick, thorny stems and clusters of small pink-red flower bracts. It loves bright sun and needs little water once settled.',
    light: 'Full sun to bright light',
    water: 'Low water',
    safety: 'Thorns can scratch, and sap can irritate skin. Keep away from children and pets.',
    keywords: 'crown of thorns euphorbia milii succulent thorny'
  },
  {
    name: 'Night-blooming Jasmine',
    botanical: 'Cestrum nocturnum',
    category: 'flowers',
    image: 'night-blooming-jasmine',
    alt: 'Night-blooming jasmine shrub with glossy pointed green leaves and small pale tubular flowers',
    description: 'Also called Lady of the Night. This fast-growing shrub opens small, pale tubular flowers at night and fills the air with a strong, sweet scent.',
    light: 'Full sun to part shade',
    water: 'Regular water',
    safety: 'All parts are toxic if eaten. Keep away from children and pets.',
    keywords: 'night blooming jasmine cestrum nocturnum lady of the night fragrant'
  },
  {
    name: 'Nyanya (Bitter Gourd)',
    botanical: 'Momordica charantia',
    category: 'fruits',
    image: 'nyanya',
    alt: 'Bitter gourd vine with lobed green leaves and a bumpy green fruit hanging from a wooden trellis',
    description: 'A fast-growing climbing vine with lobed leaves and bumpy green fruit. Grow it on a trellis or fence in a sunny spot for a productive garden vine.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'nyanya nyenya nyanyra bitter melon bitter gourd momordica charantia climbing vine'
  },
  {
    name: 'Noni',
    botanical: 'Morinda citrifolia',
    category: 'fruits',
    image: 'noni',
    alt: 'Noni branch with large glossy green leaves and bumpy pale green fruit',
    description: 'A small tropical evergreen tree with large, glossy leaves and bumpy pale fruit. It has a long history of traditional medicinal use in the Pacific and beyond.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'noni morinda citrifolia indian mulberry fruit tree medicinal'
  }
];

const plantsByImage = new Map(plants.map(plant => [plant.image, plant]));

function escapeHtml(value){
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

let state={category:'all',query:''};
const searchInput=document.getElementById('plantSearch');
const searchClear=document.getElementById('searchClear');
const resultsCount=document.getElementById('resultsCount');
const productGrid=document.getElementById('productGrid');
const shopEmpty=document.getElementById('shopEmpty');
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
const orderBrowse=document.getElementById('orderBrowse');
const orderClose=document.getElementById('orderClose');
const orderLive=document.getElementById('orderLive');

function normalize(value){
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
function isVisible(p){
  if(state.category!=='all' && p.category!==state.category) return false;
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
  return `    <article class="product-card" style="--delay:${(index%4)*60}ms">
    <div class="product-card__media">
      <img src="assets/images/${p.image}.webp" alt="${escapeHtml(p.alt)}" width="1184" height="880" loading="lazy" decoding="async">
      <span class="product-card__badge product-card__badge--${p.category}">${escapeHtml(badge)}</span>
    </div>
    <div class="product-card__body">
      <p class="product-card__botanical">${escapeHtml(p.botanical)}</p>
      <h3 class="product-card__name">${escapeHtml(p.name)}</h3>
      <p class="product-card__desc">${escapeHtml(p.description)}</p>
      <div class="product-card__care">
        <span class="care-chip">${sunIcon}${escapeHtml(p.light)}</span>
        <span class="care-chip">${dropIcon}${escapeHtml(p.water)}</span>
      </div>
      ${p.safety?`<p class="product-card__safety"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(p.safety)}</span></p>`:''}
      <div class="product-card__actions">
        <a class="product-card__ask" href="${waLink(p.name)}" target="_blank" rel="noopener" aria-label="Ask about ${escapeHtml(p.name)} on WhatsApp">${waIcon}</a>
        <button class="product-card__add" type="button" data-order-add="${p.image}" aria-label="Add ${escapeHtml(p.name)} to order list"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add to list</button>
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
  resultsCount.textContent=visible.length===0
    ? `No plants found for "${state.query.trim()}"`
    : (state.category==='all' && !state.query.trim() ? `Showing all ${plants.length} plants` : `Showing ${visible.length} of ${plants.length} plants`);
  shopEmpty.hidden=visible.length!==0;
  updateCardControls();
}

/* ---------- Order list ---------- */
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
function orderMessage(){
  const lines=Object.entries(order).map(([key,qty])=>`- ${plantsByImage.get(key).name} x ${qty}`);
  const total=orderTotal();
  return `Hello FAVs HERBS/PLANTs, I would like to order:\n\n${lines.join('\n')}\n\nTotal: ${total} ${total===1?'plant':'plants'}\n\nPlease confirm availability, price and pickup or delivery.`;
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
    control.querySelector('[data-step="-1"]').setAttribute('aria-label',qty===1?`Remove ${plant.name} from order list`:`Remove one ${plant.name}`);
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
              <button type="button" data-order-step="${key}" data-step="-1" aria-label="${qty===1?`Remove ${name} from order list`:`Remove one ${name}`}">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-order-step="${key}" data-step="1" aria-label="Add one ${name}">+</button>
            </div>
            <button class="order-item__remove" type="button" data-order-remove="${key}" aria-label="Remove ${name} from order list"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-trash"></use></svg></button>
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
  orderToggle.setAttribute('aria-label',total===0?'Open order list':`Open order list, ${total} ${total===1?'plant':'plants'}`);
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
  const newQty=order[key]||0;
  orderLive.textContent=newQty===0?`${plant.name} removed from your order list.`:`${plant.name}: ${newQty} in your order list.`;
}
function stepQty(key,delta){
  setQty(key,(order[key]||0)+delta);
}
let order=loadOrder();
if(productGrid){
  productGrid.addEventListener('click',event=>{
    const add=event.target.closest('[data-order-add]');
    if(add){
      const key=add.dataset.orderAdd;
      setQty(key,1);
      const control=productGrid.querySelector(`[data-order-qty="${key}"]`);
      if(control) control.querySelector('[data-step="1"]').focus();
      return;
    }
    const step=event.target.closest('[data-order-step]');
    if(step){
      const key=step.dataset.orderStep;
      stepQty(key,Number(step.dataset.step));
      if(!order[key]){
        const addButton=productGrid.querySelector(`[data-order-add="${key}"]`);
        if(addButton) addButton.focus();
      }
    }
  });
}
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
  orderDrawer.showModal();
  document.body.classList.add('order-open');
  orderClose.focus();
}
orderToggle.addEventListener('click',openOrder);
orderClose.addEventListener('click',()=>orderDrawer.close());
orderDrawer.addEventListener('click',event=>{ if(event.target===orderDrawer) orderDrawer.close(); });
orderDrawer.addEventListener('close',()=>{ if(!orderDrawer.open) document.body.classList.remove('order-open'); });
orderBrowse.addEventListener('click',()=>{
  orderDrawer.close();
  document.getElementById('shop').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
});
orderClear.addEventListener('click',()=>{
  order={};
  saveOrder();
  syncOrderUI();
  orderLive.textContent='Order list cleared.';
  orderBrowse.focus();
});

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setCategory(category,shouldScroll=false){
  state.category=category;
  document.querySelectorAll('.filter').forEach(button=>{
    const active=button.dataset.filter===category;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  renderProducts();
  if(shouldScroll){
    document.getElementById('shop').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
  }
}
function updateSearchClear(){searchClear.hidden=!state.query.trim();}
if(searchInput){
  searchInput.addEventListener('input',()=>{
    state.query=searchInput.value;
    updateSearchClear();
    renderProducts();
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
if(resetFilters){
  resetFilters.addEventListener('click',()=>{
    searchInput.value='';
    state.query='';
    updateSearchClear();
    setCategory('all');
  });
}
document.querySelectorAll('[data-category-link]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    setCategory(link.dataset.categoryLink,true);
  });
});
document.querySelectorAll('[data-wa-general]').forEach(link=>{
  link.href=`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(GENERAL_MESSAGE)}`;
});
const year=document.getElementById('year');
if(year) year.textContent=String(new Date().getFullYear());

const header=document.getElementById('siteHeader');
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
window.addEventListener('scroll',()=>{header.classList.toggle('is-scrolled',window.scrollY>8);},{passive:true});
header.classList.toggle('is-scrolled',window.scrollY>8);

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

renderProducts();
syncOrderUI();