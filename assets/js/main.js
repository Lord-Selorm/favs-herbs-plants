const PHONE_INTL = '233531288146';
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
const FEATURED_IMAGES = ['basil','pigeon-wing','pomegranate','snake-plant','sunflower','oleander','hibiscus','lavender'];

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
    safety: 'Toxic if chewed or eaten. Sap can irritate skin and eyes. Keep away from children and pets.',
    keywords: 'zz plant indoor ornamental toxic'
  },
  {
    name: 'Kportsima (Newbouldia)',
    botanical: 'Newbouldia laevis',
    category: 'herbs',
    image: 'kportsima',
    alt: 'Kportsima (Newbouldia laevis) shrub with glossy pinnate leaves and clusters of lilac trumpet flowers in a terracotta pot',
    description: 'A treasured West African tree with glossy, wavy-edged leaves and clusters of lilac trumpet flowers. It is often planted as a living fence, shade tree or bold ornamental.',
    light: 'Full sun',
    water: 'Moderate water',
    keywords: 'kportsima newbouldia laevis boundary tree living fence'
  },
  {
    name: 'Aloe Vera',
    botanical: 'Aloe barbadensis Mill.',
    category: 'herbs',
    image: 'aloe-vera',
    alt: 'Thick green aloe vera leaves in a terracotta pot',
    description: 'A low-care succulent with thick, soothing leaves. Happy on a sunny windowsill or a bright balcony.',
    light: 'Bright light',
    water: 'Low water',
    safety: 'The yellow sap can irritate skin and cause stomach upset if eaten. Keep away from young children and pets.',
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
    name: 'Ashoka (False Ashoka)',
    botanical: 'Polyalthia longifolia',
    category: 'indoor',
    image: 'ashoka',
    alt: 'Young false ashoka tree in a terracotta pot with slender branches and long, narrow, wavy green leaves',
    description: 'A tall, graceful evergreen tree with long, narrow, wavy leaves that hang like a curtain. It makes an elegant screen or avenue tree in warm, sunny gardens. Also called mast tree.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'ashoka false ashoka mast tree polyalthia longifolia monoon longifolium ornamental tree'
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
    safety: 'Toxic if eaten, especially to pets and farm animals. Keep away from children and pets.',
    keywords: 'taimewu plant of life kalanchoe bryophyllum toxic'
  },
  {
    name: 'Red Rose',
    botanical: 'Rosa',
    category: 'flowers',
    image: 'red-rose',
    alt: 'Red rose bush in a terracotta pot with deep red blooms, buds and green leaves',
    description: 'Classic velvety red blooms on a thorny garden shrub. Grow it in a sunny spot and enjoy fresh roses for gifts, bouquets and the garden.',
    light: 'Full sun',
    water: 'Regular water',
    safety: 'Thorns can scratch. Wear gloves when pruning and keep away from young children.',
    keywords: 'red rose rosa flowers gift garden thorny'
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
    safety: 'Toxic to pets if eaten, and the sap can irritate skin. Keep away from children and pets.',
    keywords: 'yesumoja lucky bamboo dracaena toxic'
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
    name: 'Coconut (Sapling)',
    botanical: 'Cocos nucifera',
    category: 'fruits',
    image: 'coconut',
    alt: 'Young coconut palm sapling with long green fronds growing in a black nursery grow bag',
    description: 'A young coconut palm sapling with graceful green fronds, ready to plant in a large garden or wide pot. Available as a sapling, not only as fruit.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'coconut sapling plant palm cocos nucifera seedling fruit tree tropical'
  },
  {
    name: 'Red/Green Tetrofa (Croton)',
    botanical: 'Codiaeum variegatum',
    category: 'indoor',
    image: 'tetrofa',
    alt: 'Red and green croton (tetrofa) shrub with glossy, brightly patterned leaves in a terracotta pot',
    description: 'A bold ornamental shrub with thick, glossy leaves splashed in red, green, orange and gold. Its vivid foliage makes a bright statement in a pot, border or sunlit room.',
    light: 'Bright light',
    water: 'Moderate water',
    safety: 'Sap can irritate skin and eyes, and the plant is toxic if eaten. Keep away from children and pets.',
    keywords: 'tetrofa croton codiaeum variegatum red green foliage ornamental josephs coat toxic'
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
    alt: 'Sobolo (roselle) plant in a terracotta pot with lobed green leaves, a pale yellow flower with a red centre and bright red calyces',
    description: 'A sun-loving shrub grown for its bright red, fleshy calyces. Use them to make sobolo, a refreshing deep-red drink, or enjoy the plant as a tropical garden beauty.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'hibiscus sobolo roselle hibiscus sabdariffa red calyces drink'
  },
  {
    name: 'Jetrofa (Physic Nut)',
    botanical: 'Jatropha curcas',
    category: 'fruits',
    image: 'jetrofa',
    alt: 'Jetrofa (Jatropha curcas) plant with lobed green leaves and clusters of greenish-yellow flowers in a terracotta pot',
    description: 'A tough, sun-loving shrub with lobed green leaves and clusters of greenish-yellow flowers. It is grown for hedges and dry gardens, but its seeds and sap are poisonous.',
    light: 'Full sun',
    water: 'Low to moderate water',
    safety: 'All parts are toxic if eaten, especially the seeds. Sap can irritate skin and eyes. Keep away from children and pets.',
    keywords: 'jetrofa jatropha curcas physic nut poisonous toxic hedge'
  },
  {
    name: 'Bolde',
    botanical: 'Peumus boldus',
    category: 'herbs',
    image: 'bolde',
    alt: 'Bolde plant with rounded grey-green leaves and tiny pale flowers in a ceramic pot',
    description: 'A small evergreen shrub with soft grey-green, aromatic leaves. Traditionally brewed as a small after-meal tea.',
    light: 'Bright light',
    water: 'Moderate water',
    safety: 'Use the leaves as tea only in small amounts and for short periods. Avoid if pregnant, breastfeeding or if you have liver or bile problems.',
    keywords: 'bolde boldo peumus boldus tea caution'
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
    safety: 'Toxic if eaten, and the sap can irritate skin. Keep away from children and pets.',
    keywords: 'snake plant sansevieria dracaena toxic'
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
    safety: 'All parts are toxic if eaten, and the sap can irritate skin and eyes. Keep away from children and pets.',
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
    safety: 'Thorns can scratch. Sap can irritate skin and eyes, and the plant is toxic if eaten. Keep away from children and pets.',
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
  },
  {
    name: 'Sunflower',
    botanical: 'Helianthus annuus',
    category: 'flowers',
    image: 'sunflower',
    alt: 'Bright yellow sunflower with a dark brown centre growing in a terracotta pot',
    description: 'A tall, cheerful flower with a large golden head that turns to follow the sun. Grow it in a sunny garden bed or a big pot and enjoy its bright blooms.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'sunflower helianthus annuus yellow flower seeds'
  },
  {
    name: 'Yellow Oleander',
    botanical: 'Cascabela thevetia',
    category: 'flowers',
    image: 'yellow-oleander',
    alt: 'Yellow oleander shrub in a terracotta pot with narrow green leaves and bright yellow funnel-shaped flowers',
    description: 'A tough tropical shrub with long, narrow glossy leaves and bright funnel-shaped yellow flowers. It loves the sun and needs little care, but every part of the plant is toxic.',
    light: 'Full sun',
    water: 'Low to moderate water',
    safety: 'All parts are toxic if eaten, and the sap can irritate skin and eyes. Keep away from children and pets.',
    keywords: 'yellow oleander cascabela thevetia thevetia peruviana toxic yellow flowers'
  },
  {
    name: 'Bellyache Bush',
    botanical: 'Jatropha gossypiifolia',
    category: 'flowers',
    image: 'bellyache-bush',
    alt: 'Bellyache bush with bronze-purple lobed leaves, small red flowers and round green seed pods',
    description: 'A striking tropical shrub with dark bronze-purple leaves, small red flowers and round green seed pods. It grows fast in hot, sunny spots and adds rich colour to a garden.',
    light: 'Full sun',
    water: 'Low to moderate water',
    safety: 'Toxic if eaten, and the sap can irritate skin and eyes. Keep away from children and pets.',
    keywords: 'bellyache bush jatropha gossypiifolia cotton leaf physic nut toxic red flowers'
  },
  {
    name: 'Candle Bush',
    botanical: 'Senna alata',
    category: 'herbs',
    image: 'candle-bush',
    alt: 'Candle bush with tall yellow flower spikes and large pinnate green leaves',
    description: 'A fast-growing shrub with large, neat leaflets and tall yellow flower spikes that look like candles. Also called ringworm bush, it is well known in traditional medicine.',
    light: 'Full sun',
    water: 'Regular water',
    keywords: 'candle bush senna alata ringworm bush candelabra yellow flowers medicinal'
  },
  {
    name: 'Bonto (Tobacco)',
    botanical: 'Nicotiana tabacum',
    category: 'herbs',
    image: 'bonto',
    alt: 'Bonto (tobacco) plant with large broad green leaves and clusters of pink trumpet-shaped flowers in a terracotta pot',
    description: 'A tall, leafy herb with large, broad green leaves and clusters of pink, trumpet-shaped flowers. Also called tawa in Twi, its leaves are used to make tobacco, and it has a place in traditional medicine. It is not a food plant.',
    light: 'Full sun',
    water: 'Regular water',
    safety: 'All parts contain nicotine and are toxic if eaten. Nicotine can pass into the body through the skin when handling wet leaves. Keep away from children and pets.',
    keywords: 'bonto tawa tobacco nicotiana tabacum poisonous nicotine traditional herb'
  }
];

const plantsByImage = new Map(plants.map(plant => [plant.image, plant]));

function escapeHtml(value){
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

let state={category:'all',query:'',hideSafety:false};
const searchInput=document.getElementById('plantSearch');
const hideSafetyToggle=document.getElementById('hideSafety');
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
  state.category=SHOP_CATEGORIES.includes(category)?category:'all';
  state.hideSafety=hideSafety==='1'||hideSafety==='true';
  syncFilterButtons(state.category);
  syncSafetySwitch();
  renderProducts();
  syncShopUrl();
}
function normalize(value){
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
function isVisible(p){
  if(state.category!=='all' && p.category!==state.category) return false;
  if(state.hideSafety && p.safety) return false;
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
  const detail=`plant.html?plant=${p.image}`;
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
  const hasQuery=Boolean(state.query.trim());
  let summary;
  if(visible.length===0){
    summary=hasQuery?`No plants found for "${state.query.trim()}"`:'No plants match these filters';
  }else if(state.category==='all' && !hasQuery && !state.hideSafety){
    summary=`Showing all ${plants.length} plants`;
  }else{
    summary=`Showing ${visible.length} of ${plants.length} plants`;
  }
  if(state.hideSafety) summary+=' (safety-note plants hidden)';
  resultsCount.textContent=summary;
  shopEmpty.hidden=visible.length!==0;
  updateCardControls();
}

const featuredGrid=document.getElementById('featuredGrid');
function renderFeatured(){
  if(!featuredGrid) return;
  featuredGrid.innerHTML=FEATURED_IMAGES.map((key,i)=>card(plantsByImage.get(key),i)).join('');
  updateCardControls();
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
        ${list.map(p=>`<a class="care-card" href="plant.html?plant=${p.image}">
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
    <a class="safety-card__media" href="plant.html?plant=${p.image}" aria-label="Open the care guide for ${escapeHtml(p.name)}">
      <img src="assets/images/${p.image}.webp" alt="${escapeHtml(p.alt)}" width="1184" height="880" loading="lazy" decoding="async">
    </a>
    <div class="safety-card__body">
      <p class="safety-card__botanical">${escapeHtml(p.botanical)}</p>
      <h3><a href="plant.html?plant=${p.image}">${escapeHtml(p.name)}</a></h3>
      <p class="safety-card__note"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-alert"></use></svg><span>${escapeHtml(p.safety)}</span></p>
      <a class="text-link" href="plant.html?plant=${p.image}">Read care guide <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-arrow"></use></svg></a>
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
            <img src="assets/images/${plant.image}.webp" alt="${escapeHtml(plant.alt)}" width="1184" height="880" decoding="async">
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
              <button class="btn btn--primary plant-actions__add" type="button" data-order-add="${plant.image}" aria-label="Add ${name} to order list"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-bag"></use></svg> Add to order list</button>
              <div class="qty qty--large" data-order-qty="${plant.image}" hidden>
                <button type="button" data-order-step="${plant.image}" data-step="-1" aria-label="Remove one ${name}">&minus;</button>
                <span data-order-value>0</span>
                <button type="button" data-order-step="${plant.image}" data-step="1" aria-label="Add one ${name}">+</button>
              </div>
              <a class="btn btn--ghost plant-actions__ask" href="${waLink(plant.name)}" target="_blank" rel="noopener">${waIcon} Ask on WhatsApp</a>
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
  const shop=document.getElementById('shop');
  if(shop) shop.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
  else window.location.href='shop.html';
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
  syncFilterButtons(category);
  renderProducts();
  syncShopUrl();
  if(shouldScroll){
    document.getElementById('shop').scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});
  }
}
function updateSearchClear(){searchClear.hidden=!state.query.trim();}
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
    syncSafetySwitch();
    updateSearchClear();
    setCategory('all');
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

renderFeatured();
renderCareDirectory();
renderSafetyPlants();
renderPlantPage();
if(productGrid){
  applyShopUrl();
}
syncOrderUI();
initReveal();
initCounters();