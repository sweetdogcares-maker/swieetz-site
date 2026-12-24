(function () {
'use strict';

const SUPABASE_URL = 'https://azocqswacwvhwpayntka.supabase.co';
const SUPABASE_KEY = 'sb_publishable_KBo8Y8O25FQTdMcNxfCBoA_61_y0XT9';
const WHATSAPP = '2348135385076';
const SLUGS = { '': 'home', index: 'home', menu: 'menu', plan: 'plan', wallet: 'wallet', refer: 'refer', account: 'account', 'how-it-works': 'how', how: 'how', reviews: 'reviews', checkout: 'checkout', item: 'item' };
const SEG = location.pathname.split('/').pop().replace(/\.html$/, '').toLowerCase();
const PAGE = SLUGS[SEG] || document.body.getAttribute('data-page') || 'home';
const $ = (id) => document.getElementById(id);

let db = null;
try { db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (e) { db = null; }

const PHRASE = 'It’s more than just food, it’s a Swieetz experience';
const PACK = 300;
const OPEN_AT = '10:00', CLOSE_AT = '21:00';
const PLATE = { base: 1500, meats: 1000, fish: 2000, catfish: 3500, cowleg: 3500, veg: 500, swallow: 300, beans: 600, egg: 400 };
const MODES = { meats: ['Two meats', PLATE.meats], fish: ['Fried fish', PLATE.fish], catfish: ['Dried catfish', PLATE.catfish], cowleg: ['Cow leg', PLATE.cowleg] };
const SWS = ['2 Eba', '2 Akpu (Fufu)', '1 Eba + 1 Akpu'];
const FIX = [[/^goat meat pepper soup$/i, 4000], [/abacha/i, 3500], [/^beans$/i, 600], [/^moimoi$/i, 400], [/^(boiled )?eggs?$/i, 400], [/^fried fish$/i, 2000], [/dried catfish/i, 3000], [/^big beef$/i, 1200], [/^extra (eba|akpu)/i, 300], [/^cow leg$/i, 3000]];
const TITLES = { home: 'Swieetz Foods · Good food, sweet moments', menu: 'Menu · Swieetz Foods', plan: 'Meal Plan · Swieetz Foods', wallet: 'Wallet · Swieetz Foods', refer: 'Refer and earn · Swieetz Foods', account: 'Account · Swieetz Foods', how: 'How it works · Swieetz Foods', reviews: 'Reviews · Swieetz Foods', checkout: 'Checkout · Swieetz Foods', item: 'Order · Swieetz Foods' };
const NAV = [['home', 'index.html', 'Home', 'home'], ['menu', 'menu.html', 'Menu', 'menu'], ['plan', 'plan.html', 'Meal Plan', 'plan'], ['wallet', 'wallet.html', 'Wallet', 'wallet'], ['refer', 'refer.html', 'Refer', 'gift'], ['account', 'account.html', 'Account', 'user']];
const GROUPS = ['Native', 'Continental', 'Snacks', 'Desserts', 'Drinks'];
const GICON = { Native: 'pot', Continental: 'plate', Snacks: 'wrap', Desserts: 'cake', Drinks: 'cup' };
const GBLURB = { Native: 'Soup plates, Banga rice, Abacha and pepper soup', Continental: 'Grills, platters, rice and salads', Snacks: 'Shawarma, meat pie and small chops', Desserts: 'Fruit parfaits in every size, and fruit salad', Drinks: 'Chilled drinks, yoghurt and tiger nut' };
const SEC_ORDER = {
  Native: ['Soups', 'Rice & Abacha', 'Rice Add-ons', 'Pepper Soup', 'Plate Add-ons'],
  Continental: ['Big Grilled Meals', 'Grilled Extras', 'Platters', 'Chicken Salad', 'Rice & Pasta', 'Add-ons'],
  Snacks: ['Shawarma', 'Small Chops', 'Pies'],
  Desserts: ['Parfaits', 'Fruit Salad'],
  Drinks: ['Drinks']
};
const FALLBACK_ZONES = [['Ugbomro', 1200], ['Iteregbi', 1200], ['Okuokoko', 1500], ['UTI', 1500], ['Otokutu', 2000], ['DSc roundabout', 2000], ['PTI', 2000], ['Osubi', 2000], ['Alegbo', 2000]].map(([name, fee], n) => ({ id: 'f' + n, name, fee }));
const HINTS = { 'Rice & Abacha': 'Rice is priced per portion. Abacha comes with rounded fish, no add-ons.', 'Rice & Pasta': 'Rice is priced per portion.', 'Pepper Soup': 'Served hot, 5pm to 9pm.', 'Add-ons': 'Proteins, moimoi, eggs and beans to go with your meal.', 'Rice Add-ons': 'Add these to your Native rice.', 'Parfaits': 'Pick your size.' };
const AVATARS = ['🍗', '🍲', '🍛', '🌶️', '🥤', '🍰', '🧁', '🍔'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const GOALS = { balanced: 'Balanced', loss: 'Weight loss', gain: 'Muscle gain' };
const AK = 'Akpu (Fufu)';
const PLANS = {
  balanced: {
    L: [['Jollof Rice', 'Big Beef'], ['P|Egusi Soup|meats'], ['Native Rice', 'Beans', 'Fried Fish (Big)'], ['P|Banga Rice|meats', 'Moimoi'], ['P|Ogbono Soup|fish'], ['Spaghetti', 'Small Grilled Chicken'], ['Fried Rice', 'Medium Grilled Chicken Lap']],
    D: [['P|Owho Soup|meats'], ['Goat Meat Pepper Soup'], ['Jollof Rice', 'Moimoi', 'Big Beef'], ['P|Vegetable Soup|meats'], ['Medium Chicken Salad', 'Meat Pie'], ['Fried Rice', 'Small Grilled Chicken'], ['P|Egusi Soup|fish']]
  },
  loss: {
    L: [['Small Chicken Salad', 'Fruit Salad'], ['P|Vegetable Soup|fish'], ['Native Rice', 'Beans', 'Fried Fish (Big)'], ['Small Grilled Chicken', 'Fruit Salad'], ['P|Banga Rice|fish'], ['White Rice', 'Beans', 'Fried Fish'], ['Medium Chicken Salad']],
    D: [['P|Vegetable Soup|fish'], ['Goat Meat Pepper Soup'], ['Small Chicken Salad'], ['Small Grilled Chicken', 'Beans'], ['P|White Melon Soup|fish'], ['Medium Chicken Salad', 'Fruit Salad'], ['Small Grilled Chicken', 'Fruit Salad']]
  },
  gain: {
    L: [['Big Grilled Chicken Lap, Chips & Salad'], ['P|Egusi Soup|cowleg'], ['Jollof Rice', 'Medium Grilled Chicken Lap', 'Big Beef'], ['P|Ogbono Soup|catfish'], ['Native Rice', 'Beans', 'Medium Grilled Turkey'], ['Big Grilled Turkey, Chips & Salad'], ['Fried Rice', 'Medium Grilled Turkey', 'Beans']],
    D: [['Goat Meat Pepper Soup'], ['P|Egusi Soup|catfish'], ['Big Grilled Chicken Lap, Chips & Salad'], ['P|Banga Soup|catfish'], ['Large Gizzard Kebabs, Chips & Salad'], ['P|Owho Soup|meats'], ['Medium Grilled Turkey, Chips & Salad']]
  }
};
const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  menu: '<path d="M7 3v18M4 3v6a3 3 0 0 0 6 0V3M17 3c-2 2-3 5-3 8h3v10"/>',
  plan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  wallet: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 7a2 2 0 0 1 2-2h13v2"/><circle cx="16.5" cy="13.5" r="1.2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v9h14v-9M12 8C10 4 6 5 7 8c.6 1.6 3 1 5 0zM12 8c2-4 6-3 5 0-.6 1.6-3 1-5 0z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pot: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-3z"/><path d="M3 11h18M9 7c0-2 2-2 2-4M14 7c0-2 2-2 2-4"/>',
  plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  wrap: '<path d="M5 20l7-16 7 16z"/><path d="M8.500 13h7"/>',
  cup: '<path d="M6 4h12l-1.500 16h-9z"/><path d="M6.500 9h11"/>',
  cake: '<path d="M4 20h16v-6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3z"/><path d="M12 11V7M12 7c-1-1-1-2 0-3 1 1 1 2 0 3z"/>'
};
const ic = (n) => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
const LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2e1650"/><circle cx="24" cy="24" r="19.500" fill="none" stroke="#c9a24b" stroke-width="1.2"/><path d="M24 24m-8 0a8 8 0 1 1 8 8a4.500 4.500 0 1 1 4.500-4.500a2.500 2.500 0 1 1-2.500 2.500" fill="none" stroke="#f3e6c4" stroke-width="2.400" stroke-linecap="round"/></svg>';

/* ---------- helpers ---------- */
const naira = (n) => '₦' + Number(n).toLocaleString('en-NG');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hhmm = (t) => t.slice(0, 5);
const fmt12 = (t) => { const p = t.slice(0, 5).split(':').map(Number); return (p[0] % 12 || 12) + ':' + String(p[1]).padStart(2, '0') + ' ' + (p[0] >= 12 ? 'pm' : 'am'); };
const nowLagos = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false });
const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB');
const isShopOpen = () => { const n = nowLagos(); return n >= OPEN_AT && n < CLOSE_AT; };
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- state ---------- */
let items = [], zones = [], weather = null, user = null, profile = null;
let cart = {};
try { cart = JSON.parse(ls.get('swz_cart', '{}')) || {}; } catch (e) { cart = {}; }
let plates = [];
try { plates = JSON.parse(ls.get('swz_plates', '[]')) || []; } catch (e) { plates = []; }
let zoneId = ls.get('swz_zone', '') || null;
let fulfil = ls.get('swz_ful', 'delivery');
let goal = ls.get('swz_goal', 'balanced');
let flash = '', planCache = [], auth = { mode: 'signup', msg: '', bad: false };
let bld = null, sheet = '', homeReviews = [];
let follow = { title: '', list: [] };
let credit = 0;
const readHash = () => { const h = (location.hash || '').slice(1).toLowerCase(); return GROUPS.find((g) => g.toLowerCase() === h) || 'All'; };
let menuFilter = readHash();
const urlRef = (new URLSearchParams(location.search).get('ref') || '').trim();
if (urlRef) ls.set('swz_ref', urlRef);
const refParam = urlRef || ls.get('swz_ref', '');

const byId = (id) => items.find((i) => i.id == id);
const byName = (n) => items.find((i) => i.name === n);
const saveCart = () => ls.set('swz_cart', JSON.stringify(cart));
const savePlates = () => ls.set('swz_plates', JSON.stringify(plates));
if (ls.get('swz_ver', '') !== '3') { plates = []; cart = {}; ls.set('swz_ver', '3'); savePlates(); saveCart(); }
const countIn = (s) => Object.entries(cart).filter(([id]) => byId(id) && byId(id).section === s).reduce((a, [, q]) => a + q, 0);
const isOpen = (i, now) => { const t = isShopOpen() ? now : OPEN_AT; return t >= hhmm(i.available_from) && t < hhmm(i.available_to); };
const laterDay = () => (nowLagos() < OPEN_AT ? 'today' : 'tomorrow');
const availOk = () => '<span class="avail ok">' + (isShopOpen() ? 'Available now' : 'Order for later') + '</span>';
const waLabel = () => (isShopOpen() ? 'Send order on WhatsApp' : 'Send order for later on WhatsApp');
const creditNotice = () => (credit >= 3000 ? '<div class="notice credit"><b>Your ₦3,000 credit is ready</b><span>Use it on your next order. New bonuses are paused until you do.</span></div>' : '');
const noticeHtml = () => creditNotice() + (isShopOpen()
  ? '<div class="notice open"><b>We are open</b><span>Taking orders until 9pm.</span></div>'
  : '<div class="notice shut"><b>We are closed</b><span>We open at 10am. You can still order for later, and we will deliver from 10am ' + laterDay() + '.</span></div>');
function updateNotice() { const n = $('notice'); if (n) n.innerHTML = noticeHtml(); }
const hasMain = () => plates.length > 0 || Object.keys(cart).some((k) => { const m = byId(k); return m && !m.addon && m.category !== 'drink' && !m.needs_soup; });
const needsPack = (i) => (i.grp === 'Native' || i.grp === 'Continental') && !i.addon && !i.needs_soup;
const packCount = () => plates.reduce((a, p) => a + p.qty, 0) + Object.entries(cart).reduce((a, [id, q]) => a + (byId(id) && needsPack(byId(id)) ? q : 0), 0);
const foodTotal = () => plates.reduce((a, p) => a + plateUnit(p) * p.qty, 0) + Object.entries(cart).reduce((a, [id, q]) => a + (byId(id) ? byId(id).price * q : 0), 0);
const cartLines = () => plates.reduce((a, p) => a + p.qty, 0) + Object.values(cart).reduce((a, q) => a + q, 0);
const cartTotal = () => foodTotal() + packCount() * PACK;

function enforce() {
  if (countIn('Soups') === 0) Object.keys(cart).forEach((k) => { if (byId(k) && byId(k).needs_soup) delete cart[k]; });
  if (!hasMain()) Object.keys(cart).forEach((k) => { if (byId(k) && byId(k).addon) delete cart[k]; });
}
function sanitizeCart() {
  Object.keys(cart).forEach((id) => { if (!byId(id)) delete cart[id]; });
  plates = plates.filter((p) => p && p.name && byName(p.name));
  savePlates();
  enforce();
  saveCart();
}
function change(id, d) {
  flash = '';
  const was = cart[id] || 0;
  cart[id] = was + d;
  if (cart[id] <= 0) delete cart[id];
  enforce();
  saveCart();
  const it = byId(id);
  if (d > 0 && was === 0 && it && !it.addon && it.category !== 'drink' && it.grp !== 'Drinks' && ['menu', 'home', 'plan'].includes(PAGE)) { follow = { title: it.name, list: addonsFor(it) }; sheet = 'follow'; }
  rerender();
}

/* ---------- menu data fixes ---------- */
function prepareItems() {
  const L = (s) => String(s || '').trim().toLowerCase();
  items.forEach((i) => {
    let g = GROUPS.find((x) => L(x) === L(i.grp)) || GROUPS.find((x) => SEC_ORDER[x].some((s) => L(s) === L(i.section)));
    if (/shawarma|meat pie|hotdog/i.test(i.name)) g = 'Snacks';
    if (/parfait|fruit salad/i.test(i.name)) g = 'Desserts';
    if (i.category === 'drink') g = 'Drinks';
    i.grp = g || 'Native';
    if (i.grp === 'Snacks' && !SEC_ORDER.Snacks.includes(i.section)) i.section = /shawarma/i.test(i.name) ? 'Shawarma' : 'Pies';
    if (i.grp === 'Desserts') i.section = /parfait/i.test(i.name) ? 'Parfaits' : 'Fruit Salad';
    FIX.forEach(([re, p]) => { if (re.test(i.name)) i.price = p; });
    if (i.grp === 'Native' && i.section === 'Soups') i.price = PLATE.base + PLATE.meats + (/vegetable/i.test(i.name) ? PLATE.veg : 0);
    if (i.grp === 'Native' && i.section === 'Plate Add-ons') {
      if (/^beef$/i.test(i.name)) { i.name = 'Small Beef'; i.price = 600; }
      else if (/^fried fish$/i.test(i.name)) { i.name = 'Fried Fish (Big)'; i.price = 2000; }
    }
    if (/^12:00/.test(i.available_from || '')) i.available_from = '10:00:00';
    if (/^22:00/.test(i.available_to || '')) i.available_to = '21:00:00';
    if (/^goat meat pepper soup$/i.test(i.name)) { i.available_from = '17:00:00'; i.available_to = '21:00:00'; }
    if (i.grp === 'Continental' && i.section === 'Add-ons') i.addon = true;
    if (i.grp === 'Native' && /banga rice/i.test(i.name)) i.available_to = '16:00:00';
  });
  const add = (re, grp, o) => { if (!items.some((i) => i.grp === grp && i.section === o.section && re.test(i.name))) items.push(Object.assign({ id: 'v-' + grp.toLowerCase() + '-' + o.name.toLowerCase().replace(/\W+/g, '-'), grp, category: grp === 'Drinks' ? 'drink' : 'food', description: '', available_from: '10:00:00', available_to: '21:00:00', active: true, addon: false, needs_soup: false }, o)); };
  add(/^beans$/i, 'Continental', { name: 'Beans', price: 600, section: 'Add-ons', addon: true, description: 'Per portion' });
  add(/moimoi/i, 'Continental', { name: 'Moimoi', price: 400, section: 'Add-ons', addon: true, description: 'Per piece' });
  add(/egg/i, 'Continental', { name: 'Boiled Egg', price: 400, section: 'Add-ons', addon: true });
  add(/fried fish/i, 'Continental', { name: 'Fried Fish', price: 2000, section: 'Add-ons', addon: true });
  add(/big beef/i, 'Continental', { name: 'Big Beef', price: 1200, section: 'Add-ons', addon: true, description: 'Protein' });
  add(/small beef/i, 'Native', { name: 'Small Beef', price: 600, section: 'Rice Add-ons', addon: true });
  add(/fried fish/i, 'Native', { name: 'Fried Fish (Big)', price: 2000, section: 'Rice Add-ons', addon: true });
  add(/^beans$/i, 'Native', { name: 'Beans', price: 600, section: 'Rice Add-ons', addon: true, description: 'Per portion' });
  add(/egg/i, 'Native', { name: 'Egg', price: 400, section: 'Rice Add-ons', addon: true });
  add(/water/i, 'Drinks', { name: 'Bottle Water', price: 500, section: 'Drinks' });
}

/* ---------- shell ---------- */
function shell() {
  document.title = TITLES[PAGE] || 'Swieetz Foods';
  const links = NAV.map((n) => '<a href="' + n[1] + '"' + (n[0] === PAGE ? ' class="on"' : '') + '>' + n[2] + '</a>').join('');
  const bl = NAV.filter((n) => n[0] !== 'refer').map((n) => '<a href="' + n[1] + '"' + (n[0] === PAGE ? ' class="on"' : '') + '>' + ic(n[3]) + n[2] + '</a>').join('');
  $('app').innerHTML =
    '<header class="top"><div class="topin"><a class="logo" href="index.html" aria-label="Swieetz Foods home">' + LOGO + '<span class="wm">Swieetz<b>Foods</b></span></a>' +
    '<nav class="dnav" aria-label="Main">' + links + '</nav>' +
    '<a class="cartpill" href="checkout.html" aria-label="Open your cart">' + ic('bag') + '<span id="cc" hidden>0</span><span id="ct">Cart</span></a></div></header><div id="notice"></div>' +
    '<main id="main"></main>' +
    '<footer class="foot"><div class="wrapx"><div class="fgrid">' +
    '<div><h4>Swieetz Foods</h4><p>Good food, sweet moments.<br>Ugbomro, Warri, Delta State.</p></div>' +
    '<div><h4>Explore</h4><a href="menu.html#all">Menu</a><a href="plan.html">Meal plan</a><a href="how-it-works.html">How it works</a><a href="reviews.html">Reviews</a></div>' +
    '<div><h4>Rewards</h4><a href="refer.html">Refer and earn</a><a href="wallet.html">Wallet</a><a href="account.html">Account</a></div>' +
    '<div><h4>Contact</h4><a href="https://wa.me/' + WHATSAPP + '">WhatsApp 08135385076</a><p>Open 10am to 9pm</p></div>' +
    '</div><p class="copyr">© ' + new Date().getFullYear() + ' Swieetz Foods. ' + PHRASE + '.</p></div></footer>' +
    '<nav class="bnav" aria-label="Main">' + bl + '</nav><div id="sheet"></div><div id="floatbar" class="floatbar"></div>';
  updateNotice();
}

function updateHeader() {
  const lines = cartLines();
  $('cc').hidden = !lines;
  $('cc').textContent = lines;
  $('ct').textContent = lines ? naira(cartTotal()) : 'Cart';
  const fb = $('floatbar');
  if (PAGE === 'menu' && lines && !sheet) {
    const packs = packCount();
    fb.innerHTML = '<div class="fb"><div><div class="tot">' + naira(cartTotal()) + '</div><div class="warn">' + lines + (lines === 1 ? ' item' : ' items') + (packs ? ' · incl. ' + packs + (packs === 1 ? ' takeaway pack' : ' takeaway packs') : '') +
      '</div></div><a class="btn gold" href="checkout.html">Checkout</a></div>';
  } else { fb.innerHTML = ''; }
}

/* ---------- shared pieces ---------- */
const pagehead = (eyebrow, title, lead) => '<section class="pagehead"><div class="wrapx"><p class="eyebrow">' + eyebrow + '</p><h1>' + title + '</h1>' + (lead ? '<p>' + lead + '</p>' : '') + '</div></section>';
const inner = (html) => '<div class="inner"><div class="wrapx">' + html + '</div></div>';
const gate = (title) => '<div class="card empty"><h2 class="ctitle" style="border:0">' + title + '</h2><p>Sign up or log in to see this page.</p><a class="btn pink" href="account.html">Sign up or log in</a></div>';

function weatherText() {
  if (!weather) return '';
  const t = weather.temp;
  return weather.mode === 'hot' ? 'It’s ' + t + '° in Warri. Add a chilled drink to your meal.'
    : weather.mode === 'cold' ? 'It’s ' + t + '° and cool in Warri. Hot soups are perfect today.'
    : 'It’s ' + t + '° in Warri today.';
}
const weatherBanner = () => weather ? '<div class="wbanner">' + weatherText() + '</div>' : '';

function qtyControls(i, q, dis) {
  return q > 0
    ? '<button class="sq" aria-label="Remove one" data-id="' + i.id + '" data-d="-1">−</button><span class="n">' + q + '</span><button class="sq plus" aria-label="Add one" data-id="' + i.id + '" data-d="1"' + dis + '>+</button>'
    : '<button class="add" data-id="' + i.id + '" data-d="1"' + dis + '>Add</button>';
}

function itemRow(i) {
  const now = nowLagos();
  const open = isOpen(i, now);
  const blocked = (i.needs_soup && countIn('Soups') === 0) || (i.addon && !hasMain());
  const q = cart[i.id] || 0;
  const pick = weather && weather.mode === i.season;
  const why = i.needs_soup ? 'Add a soup first' : 'Add a meal first';
  const avail = open
    ? (blocked ? '<span class="avail">' + why + '</span>' : availOk())
    : '<span class="avail">' + (now < hhmm(i.available_from) ? 'Available from ' + fmt12(i.available_from) : 'Back tomorrow at ' + fmt12(i.available_from)) + '</span>';
  const unit = /rice|^beans$/i.test(i.name) ? '<span class="tagpick">per portion</span>' : /moimoi/i.test(i.name) ? '<span class="tagpick">each</span>' : '';
  const img = i.photo_url ? '<img class="thumb" src="' + esc(i.photo_url) + '" alt="" loading="lazy">' : '';
  return '<div class="item' + (open ? '' : ' off') + (img ? ' hasimg' : '') + '">' + img + '<div class="ibody"><div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price) + '</span></div>' +
    (i.description ? '<div class="desc">' + esc(i.description) + '</div>' : '') +
    '<div class="sub">' + avail + unit + (pick ? '<span class="tagpick">Today’s pick</span>' : '') +
    '<div class="qty">' + qtyControls(i, q, !open || blocked ? ' disabled' : '') + '</div></div></div></div>';
}

/* ---------- plate builder ---------- */
const extraProt = () => items.filter((i) => i.grp === 'Native' && i.section === 'Plate Add-ons' && !/extra|beans|egg/i.test(i.name)).map((i) => ({ name: i.name, price: i.price }));
const platePrice = (p) => PLATE.base + MODES[p.mode][1] + (/vegetable/i.test(p.name) ? PLATE.veg : 0);
const plateExtra = (p) => p.ex.sw * PLATE.swallow + p.ex.beans * PLATE.beans + p.ex.egg * PLATE.egg + Object.entries(p.ex.prot).reduce((a, [n, q]) => a + q * ((extraProt().find((x) => x.name === n) || {}).price || 0), 0);
const plateUnit = (p) => platePrice(p) + plateExtra(p);
const plateDesc = (p) => [MODES[p.mode][0], p.kind === 'soup' ? SWS[p.sw] : '', p.ex.sw ? p.ex.sw + ' extra swallow' : '', p.ex.beans ? p.ex.beans + ' beans' : '', p.ex.egg ? p.ex.egg + ' egg' : ''].concat(Object.entries(p.ex.prot).map(([n, q]) => q + ' extra ' + n)).filter(Boolean).join(' · ');
const canAdd = () => bld && (bld.kind !== 'soup' || bld.sw !== null);
const plateRows = () => plates.map((p, k) => '<div class="item"><div class="line"><span class="nm">' + esc(p.name) + ' plate</span><span class="dots"></span><span class="pr">' + naira(plateUnit(p) * p.qty) + '</span></div><div class="desc">' + esc(plateDesc(p)) + '</div><div class="sub"><div class="qty"><button class="sq" data-b="pq" data-i="' + k + '" data-d="-1">−</button><span class="n">' + p.qty + '</span><button class="sq plus" data-b="pq" data-i="' + k + '" data-d="1">+</button></div></div></div>').join('');
const xrow = (label, price, key, n) => '<div class="xrow' + (n ? ' on' : '') + '"><span>' + label + ' <small>' + naira(price) + '</small></span><div class="qty"><button class="sq" data-b="xq" data-x="' + esc(key) + '" data-d="-1">−</button><span class="n">' + n + '</span><button class="sq plus" data-b="xq" data-x="' + esc(key) + '" data-d="1">+</button></div></div>';
const chip = (on, attrs, label) => '<button class="fchip' + (on ? ' on' : '') + '" ' + attrs + '>' + (on ? '✓ ' : '') + label + '</button>';

function renderSheet() {
  const el = $('sheet'); if (!el) return;
  const old = el.querySelector('.sh2'), st = old ? old.scrollTop : 0;
  document.body.style.overflow = sheet ? 'hidden' : '';
  if (!sheet) { el.innerHTML = ''; return; }
  let h = '<div class="shbk" data-b="close"></div><div class="sh2">';
  if (sheet === 'follow') {
    const dr = allDrinks().filter((i) => isOpen(i, nowLagos()));
    h += '<h3>Added: ' + esc(follow.title) + '</h3><p class="note">Complete your meal with these.</p>' +
      (follow.list.length ? '<h4>Add-ons</h4>' + follow.list.map(arow).join('') : '') +
      (dr.length ? '<h4>Add a drink</h4>' + dr.map(arow).join('') : '') +
      '<div class="sbar"><div><b>' + naira(cartTotal()) + '</b><div class="note">so far</div></div><a class="btn gold" href="checkout.html">Checkout</a></div><div class="actions"><button class="btn outline" data-b="close">Keep browsing</button></div>';
  } else if (bld) {
    const b = bld, soup = b.kind === 'soup';
    h += '<h3>' + esc(b.name) + ' plate</h3><p class="note">' + (soup ? 'Choose one protein. Includes two swallows.' : 'Choose one protein. Includes one portion of rice.') + '</p><h4>1. Choose your protein</h4><div class="goals">' +
      Object.keys(MODES).map((m) => chip(b.mode === m, 'data-b="mode" data-m="' + m + '"', MODES[m][0] + ' · ' + naira(platePrice(Object.assign({}, b, { mode: m }))))).join('') + '</div>';
    if (soup) h += '<h4>2. Choose your swallows</h4><div class="goals">' + SWS.map((s, i) => chip(b.sw === i, 'data-b="sw" data-i="' + i + '"', s)).join('') + '</div>';
    h += '<h4>' + (soup ? '3' : '2') + '. Add extras</h4>' + (soup ? xrow('Extra swallow', PLATE.swallow, 'sw', b.ex.sw) : xrow('Beans (per portion)', PLATE.beans, 'beans', b.ex.beans) + xrow('Egg', PLATE.egg, 'egg', b.ex.egg)) +
      extraProt().map((x) => xrow('Extra ' + esc(x.name), x.price, 'p:' + x.name, b.ex.prot[x.name] || 0)).join('') +
      '<div class="sbar"><div><b>' + naira(plateUnit(b) + PACK) + '</b><div class="note">incl. ' + naira(PACK) + ' takeaway pack</div></div><button class="btn gold" data-b="add"' + (canAdd() ? '' : ' disabled') + '>Add to cart</button></div>';
  }
  el.innerHTML = h + '</div>';
  const nw = el.querySelector('.sh2'); if (nw) nw.scrollTop = st;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-b]'); if (!t) return;
  const a = t.getAttribute('data-b'), g = (k) => t.getAttribute(k);
  if (a === 'open') { bld = { kind: g('data-k'), name: g('data-n'), mode: 'meats', meats: [], sw: null, ex: { sw: 0, beans: 0, egg: 0, prot: {} } }; sheet = 'build'; }
  else if (a === 'close') { sheet = ''; bld = null; }
  else if (a === 'mode') bld.mode = g('data-m');
  else if (a === 'sw') bld.sw = +g('data-i');
  else if (a === 'xq') { const x = g('data-x'), d = +g('data-d'); if (x.indexOf('p:') === 0) { const n = x.slice(2), q = Math.max(0, (bld.ex.prot[n] || 0) + d); if (q) bld.ex.prot[n] = q; else delete bld.ex.prot[n]; } else bld.ex[x] = Math.max(0, bld.ex[x] + d); }
  else if (a === 'add') { if (!canAdd()) return; plates.push(Object.assign({}, bld, { qty: 1, meats: bld.meats.slice(), ex: JSON.parse(JSON.stringify(bld.ex)) })); savePlates(); follow = { title: bld.name + ' plate', list: [] }; bld = null; sheet = 'follow'; updateHeader(); }
  else if (a === 'pq') { const k = +g('data-i'); plates[k].qty += +g('data-d'); if (plates[k].qty <= 0) plates.splice(k, 1); savePlates(); rerender(); return; }
  renderSheet();
  updateHeader();
});

/* ---------- add-ons and the item page ---------- */
const allDrinks = () => items.filter((i) => i.grp === 'Drinks');
function arow(i) {
  const open = isOpen(i, nowLagos()), blocked = (i.addon && !hasMain()) || (i.needs_soup && countIn('Soups') === 0);
  return '<div class="xrow' + (cart[i.id] ? ' on' : '') + '"><span>' + esc(i.name) + ' <small>' + naira(i.price) + (i.description && i.addon ? ' · ' + esc(i.description) : '') + '</small></span><div class="qty">' + qtyControls(i, cart[i.id] || 0, !open || blocked ? ' disabled' : '') + '</div></div>';
}
function addonsFor(i) {
  if (i.addon || i.grp === 'Drinks' || i.category === 'drink') return [];
  if (i.grp === 'Continental') return items.filter((x) => x.grp === 'Continental' && x.section === 'Add-ons');
  if (i.grp === 'Native' && i.section === 'Rice & Abacha' && !/abacha|banga rice/i.test(i.name)) return items.filter((x) => x.grp === 'Native' && x.section === 'Rice Add-ons');
  return [];
}
function renderItem() {
  const i = byId(new URLSearchParams(location.search).get('id'));
  if (!i) { $('main').innerHTML = pagehead('Order', 'Item not found', '') + inner('<div class="card empty"><p>We could not find that item.</p><a class="btn pink" href="menu.html#all">Back to the menu</a></div>'); return; }
  const now = nowLagos(), open = isOpen(i, now);
  const soup = i.grp === 'Native' && i.section === 'Soups', isPlate = soup || (i.grp === 'Native' && /banga rice/i.test(i.name));
  document.title = i.name + ' · Swieetz Foods';
  const ctl = isPlate ? '<button class="btn pink" data-b="open" data-k="' + (soup ? 'soup' : 'banga') + '" data-n="' + esc(i.name) + '"' + (open ? '' : ' disabled') + '>Build your plate</button>' : '<div class="qty" style="margin:0">' + qtyControls(i, cart[i.id] || 0, open ? '' : ' disabled') + '</div>';
  const list = addonsFor(i), dr = allDrinks().filter((d) => isOpen(d, now));
  $('main').innerHTML = pagehead(i.grp, esc(i.name), i.description ? esc(i.description) : '') + inner(
    '<div class="card gold">' + (i.photo_url ? '<img class="pimg" src="' + esc(i.photo_url) + '" alt="">' : '') +
    '<div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price) + '</span></div>' +
    (isPlate ? '<p class="hint">Choose your protein' + (soup ? ' and swallows' : '') + ' next.</p>' : '') +
    '<div class="sub">' + (open ? availOk() : '<span class="avail">Available from ' + fmt12(i.available_from) + ' to ' + fmt12(i.available_to) + '</span>') + ctl + '</div></div>' +
    (list.length ? '<div class="card" style="margin-top:20px"><h2 class="ctitle">Add-ons for this meal</h2>' + (hasMain() ? '' : '<p class="hint">Add your meal first, then pick add-ons.</p>') + list.map(arow).join('') + '</div>' : '') +
    (dr.length ? '<div class="card" style="margin-top:20px"><h2 class="ctitle">Add a drink</h2>' + dr.map(arow).join('') + '</div>' : '') +
    '<div class="actions"><a class="btn gold" href="checkout.html">Go to checkout</a><a class="btn outline" href="menu.html#all">Back to the menu</a></div>');
}

/* ---------- home ---------- */
const reviewsHtml = () => !homeReviews.length ? '' :
  '<section class="sec alt"><div class="wrapx"><div class="sh"><p class="eyebrow">Reviews</p><h2>What our customers say</h2></div><div class="tiles">' +
  homeReviews.map((r) => '<div class="tile"><span class="stars" style="margin:0">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</span><p style="margin-top:10px">' + esc(r.comment) + '</p><b>' + esc(r.first_name) + '</b></div>').join('') +
  '</div><p style="margin-top:24px"><a class="btn outline" href="reviews.html">Read all reviews</a></p></div></section>';

function renderHome() {
  const open = isShopOpen();
  const now = nowLagos();
  const preview = ['Egusi Soup', 'Jollof Rice', 'Chicken Shawarma', 'Big Grilled Chicken Lap, Chips & Salad', '250ml Exotic Parfait'].map(byName).filter(Boolean);
  const favs = ['Egusi Soup', 'Jollof Rice', 'Chicken Shawarma', '250ml Exotic Parfait'].map(byName).filter(Boolean);
  $('main').innerHTML =
    '<section class="hero"><div class="wrapx herogrid"><div>' +
    '<span class="status' + (open ? '' : ' shut') + '"><i class="sdot"></i>' + (open ? 'Open now · until 9pm' : 'Closed · order for later') + '</span>' +
    '<p class="eyebrow">Ugbomro · Warri</p>' +
    '<h1>Good food,<br><em>sweet moments.</em></h1>' +
    '<p class="lead">Soup plates, Banga rice, grills, shawarma and chilled drinks, prepared fresh in Ugbomro and delivered across Warri.</p>' +
    '<div class="cta"><a class="btn gold" href="menu.html#all">Order now</a><a class="btn ghost" href="how-it-works.html">How it works</a></div>' +
    (weather ? '<p class="wline">' + weatherText() + '</p>' : '') +
    '<ul class="facts"><li>' + ic('clock') + '10am to 9pm</li><li>' + ic('pin') + 'Delivery from ₦1,200</li><li>' + ic('bag') + 'Pickup available</li></ul></div>' +
    '<div><div class="mcard"><p class="mtag">Fresh from our kitchen</p><h2>Today at Swieetz</h2>' +
    preview.map((i) => '<a class="mrow" href="item.html?id=' + i.id + '"><span>' + esc(i.name) + '</span><i></i><b>' + naira(i.price) + '</b></a>').join('') +
    '<a class="mlink" href="menu.html#all">View the full menu →</a></div></div></div></section>' +

    '<section class="sec"><div class="wrapx"><div class="sh"><p class="eyebrow">The menu</p><h2>Everything we serve, beautifully organised</h2><p>Four sections, one clear menu. Tap a section to jump straight in.</p></div>' +
    '<div class="tiles">' + GROUPS.map((g, n) => '<a class="tile" href="menu.html#' + g.toLowerCase() + '"><span class="tn"><span>0' + (n + 1) + '</span></span><span class="ib">' + ic(GICON[g]) + '</span><h3>' + g + '</h3><p>' + GBLURB[g] + '</p><span class="go2">Explore →</span></a>').join('') + '</div></div></section>' +

    '<section class="sec dark"><div class="wrapx"><div class="sh"><p class="eyebrow">How it works</p><h2>From menu to doorstep in three steps</h2></div><div class="steps3">' +
    '<div class="st"><b>01</b><h3>Choose your meal</h3><p>Build a soup plate with two meats and two swallows, or pick grills, shawarma and drinks.</p></div>' +
    '<div class="st"><b>02</b><h3>Delivery or pickup</h3><p>We deliver across Ugbomro and nearby areas, or you can collect from our kitchen.</p></div>' +
    '<div class="st"><b>03</b><h3>Earn as you eat</h3><p>Collect food credit when friends order and a free treat when you order 3 days in a row.</p></div></div></div></section>' +

    (favs.length ? '<section class="sec"><div class="wrapx"><div class="sh"><p class="eyebrow">Try these today</p><h2>Fresh from our kitchen</h2></div><div class="picks">' +
      favs.map((i) => {
        const o = isOpen(i, now);
        return '<a class="pick" href="item.html?id=' + i.id + '" style="text-decoration:none;color:inherit">' + (i.photo_url ? '<img class="pimg" src="' + esc(i.photo_url) + '" alt="" loading="lazy">' : '') + '<div class="pt"><span class="pi">' + ic(GICON[i.grp] || 'plate') + '</span>' + (o ? availOk() : '<span class="avail">From ' + fmt12(i.available_from) + '</span>') + '</div>' +
          '<h3>' + esc(i.name) + '</h3><div class="pb"><b>' + naira(i.price) + '</b><span class="btn outline sm">Order</span></div></a>';
      }).join('') + '</div><p style="margin-top:28px"><a class="btn outline" href="menu.html#all">See the full menu</a></p></div></section>' : '') +

    reviewsHtml() + '<section class="sec dark"><div class="wrapx"><div class="sh"><p class="eyebrow">Rewards</p><h2>Eat well. Earn more.</h2></div><div class="rewards">' +
    '<div class="rcard"><h3>Refer and earn 5%</h3><p>Share your link and earn 5% of the food value of every order your friends place, for as long as they keep ordering.</p><a class="btn gold" href="refer.html">Get my link</a></div>' +
    '<div class="rcard"><h3>Your free treat</h3><p>Order 3 days in a row and enjoy a free hotdog with a chilled Sprite, or two meat pies.</p><a class="btn ghost" href="wallet.html">See my progress</a></div></div></div></section>' +

    '<section class="quote"><div class="wrapx"><span></span><p>' + PHRASE + '.</p></div></section>' +
    '<section class="ctaband"><div class="wrapx"><h2>Hungry? Your table is ready.</h2><a class="btn gold" href="menu.html#all">Start your order</a></div></section>';
}

/* ---------- menu ---------- */
const lrow = (i, btn) => {
  const now = nowLagos(), open = isOpen(i, now);
  return '<div class="item' + (open ? '' : ' off') + '"><div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price) + '</span></div>' + (i.description ? '<div class="desc">' + esc(i.description) + '</div>' : '') +
    (btn || !open ? '<div class="sub">' + (open ? '' : '<span class="avail">' + (now < hhmm(i.available_from) ? 'Available from ' : 'Back tomorrow at ') + fmt12(i.available_from) + '</span>') + (btn ? '<div class="qty">' + btn.replace('{{D}}', open ? '' : ' disabled') + '</div>' : '') + '</div>' : '') + '</div>';
};
const buildBtn = (k, n) => '<button class="add" data-b="open" data-k="' + k + '" data-n="' + esc(n) + '"{{D}}>Build plate</button>';
function groupHtml(g) {
  const secs = new Map();
  items.filter((i) => i.grp === g).forEach((i) => { const s = i.section || 'Other'; if (!secs.has(s)) secs.set(s, []); secs.get(s).push(i); });
  const order = SEC_ORDER[g] || [];
  const keys = [...secs.keys()].sort((a, b) => { const x = order.indexOf(a), y = order.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
  let h = '<section class="group" id="g-' + g.toLowerCase() + '"><h2 class="gtitle"><span class="gi">' + ic(GICON[g]) + '</span>' + g + '<small>' + GBLURB[g] + '</small></h2><div class="grid">';
  if (g === 'Native') h += '<div class="card gold"><h3 class="ctitle">Soup plates</h3><p class="hint">' + naira(PLATE.base + PLATE.meats) + ' a plate: any soup with two meats and two swallows (Eba or Akpu). Swap the meats for fried fish ' + naira(PLATE.base + PLATE.fish) + ', or dried catfish or cow leg ' + naira(PLATE.base + PLATE.catfish) + '. Vegetable soup is ' + naira(PLATE.veg) + ' more. Tap Build plate to choose yours.</p>' +
    (secs.get('Soups') || []).map((x) => lrow(x, buildBtn('soup', x.name))).join('') + '</div>';
  keys.forEach((k) => {
    if (g === 'Native' && k === 'Soups') return;
    let rows = secs.get(k).slice(), extra = '';
    if (g === 'Desserts' && k === 'Parfaits') rows.sort((a, b) => a.price - b.price);
    if (g === 'Native' && k === 'Plate Add-ons') { h += '<div class="card"><h3 class="ctitle">Plate add-ons</h3><p class="hint">Add these when you build a soup or Banga rice plate.</p>' + rows.map((x) => lrow(x, '')).join('') + '</div>'; return; }
    const bg = g === 'Native' && k === 'Rice & Abacha' ? rows.find((i) => /banga rice/i.test(i.name)) : null;
    if (bg) { rows = rows.filter((i) => i !== bg); extra = lrow(bg, buildBtn('banga', bg.name)); }
    h += '<div class="card' + (['Drinks', 'Snacks', 'Desserts'].includes(g) ? ' gold' : '') + '"><h3 class="ctitle">' + esc(k) + '</h3>' + (HINTS[k] ? '<p class="hint">' + HINTS[k] + '</p>' : '') + extra + rows.map(itemRow).join('') + '</div>';
  });
  return h + '</div></section>';
}
function renderMenu() {
  const names = GROUPS.filter((g) => items.some((i) => i.grp === g));
  const show = menuFilter === 'All' ? names : names.filter((g) => g === menuFilter);
  const chips = '<button class="fchip' + (menuFilter === 'All' ? ' on' : '') + '" data-filter="All">All</button>' + names.map((n) => '<button class="fchip' + (n === menuFilter ? ' on' : '') + '" data-filter="' + n + '">' + ic(GICON[n]) + n + '</button>').join('');
  $('main').innerHTML = pagehead('Fresh daily · 10am to 9pm', 'Our Menu', 'Native, Continental, Snacks and Drinks. Takeaway packs are added for you.') +
    '<div class="filters"><div class="wrapx fin">' + chips + '</div></div><div class="inner" style="padding-top:18px"><div class="wrapx">' + weatherBanner() + (flash ? '<div class="wbanner">' + esc(flash) + '</div>' : '') + show.map(groupHtml).join('') + '</div></div>';
}

/* ---------- checkout ---------- */
function totals() {
  const packs = packCount(), food = foodTotal();
  const zone = zones.find((z) => z.id == zoneId);
  const delivery = fulfil === 'delivery';
  const fee = delivery && zone ? zone.fee : 0;
  return { packs, food, zone, delivery, fee, total: food + packs * PACK + fee };
}
function waLink() {
  const t = totals(), lines = [];
  plates.forEach((p) => lines.push(p.qty + ' x ' + p.name + ' plate (' + plateDesc(p) + ') - ' + naira(plateUnit(p) * p.qty)));
  Object.keys(cart).forEach((id) => { const i = byId(id); if (i) lines.push(cart[id] + ' x ' + i.name + ' - ' + naira(i.price * cart[id])); });
  const who = (profile && profile.name) || '';
  const msg = 'Hello Swieetz Foods, I would like to order' + (isShopOpen() ? '' : ' for later (please deliver from 10am ' + laterDay() + ')') + ':\n' + lines.join('\n') + (t.packs ? '\nTakeaway packs x ' + t.packs + ': ' + naira(t.packs * PACK) : '') +
    '\n' + (t.delivery ? 'Delivery to ' + (t.zone ? t.zone.name : '') + ': ' + naira(t.fee) + '\nAddress: ' + ls.get('swz_addr', '') : 'Pickup from the kitchen') +
    '\nTotal: ' + naira(t.total) + (who ? '\nName: ' + who : '');
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
}
function renderCheckout() {
  const ids = Object.keys(cart);
  let body;
  if (!ids.length && !plates.length) {
    body = '<div class="card empty"><h2 class="ctitle" style="border:0">Your cart is empty</h2><p>Add something tasty from the menu.</p><a class="btn pink" href="menu.html#all">Browse the menu</a></div>';
  } else {
    const t = totals(), now = nowLagos();
    const rows = plateRows() + ids.map((id) => {
      const i = byId(id);
      return '<div class="item"><div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price * cart[id]) + '</span></div><div class="sub"><span class="note">' + naira(i.price) + ' each</span><div class="qty">' + qtyControls(i, cart[id], isOpen(i, now) ? '' : ' disabled') + '</div></div></div>';
    }).join('');
    const feeText = !t.delivery ? 'Free' : t.zone ? naira(t.fee) : 'Choose your area';
    const addr = ls.get('swz_addr', '');
    const ready = !t.delivery || (t.zone && addr.trim());
    body = (isShopOpen() ? '' : '<div class="wbanner">We are closed right now. Place your order for later and we will deliver from 10am ' + laterDay() + '.</div>') + '<div class="twocol"><div class="card sum"><h2 class="ctitle">Your order</h2>' + rows +
      (t.packs ? '<div class="line" style="padding-top:12px"><span class="nm">Takeaway ' + (t.packs === 1 ? 'pack' : 'packs') + ' × ' + t.packs + '</span><span class="dots"></span><span class="pr">' + naira(t.packs * PACK) + '</span></div>' : '') +
      '<div class="line"><span class="nm">Delivery fee' + (t.delivery && t.zone ? ' · ' + esc(t.zone.name) : '') + '</span><span class="dots"></span><span class="pr">' + feeText + '</span></div>' +
      '<div class="line total"><span class="nm">Total</span><span class="dots"></span><span class="pr">' + naira(t.total) + '</span></div></div>' +
      '<div class="card gold"><h2 class="ctitle">Delivery or pickup</h2><div class="goals" style="margin-top:14px"><button class="fchip' + (t.delivery ? ' on' : '') + '" data-ful="delivery">Delivery</button><button class="fchip' + (!t.delivery ? ' on' : '') + '" data-ful="pickup">Pickup · free</button></div>' +
      (t.delivery
        ? (zones.length
          ? '<label class="field"><span>Your area</span><select id="f-zone"><option value="">Choose your area</option>' + zones.map((z) => '<option value="' + z.id + '"' + (z.id == zoneId ? ' selected' : '') + '>' + esc(z.name) + ' · ' + naira(z.fee) + '</option>').join('') + '</select></label>' +
            '<label class="field"><span>Street and landmark</span><input id="f-addr" value="' + esc(addr) + '" placeholder="e.g. 12 Ugbomro Road, near the market"></label><p class="note">The delivery fee depends on your area. We call the phone number on your account when your rider is on the way.</p>'
          : '<p class="msg bad">Delivery areas could not be loaded. Please refresh the page.</p>')
        : '<p class="note">Collect from our kitchen in Ugbomro, Warri.</p>') +
      '<p style="margin-top:18px">' + (ready ? '<a class="btn pink" href="' + waLink() + '" target="_blank" rel="noopener">' + waLabel() + '</a>' : '<button class="btn pink" disabled>' + waLabel() + '</button>') + '</p>' +
      (!ready ? '<p class="note">Choose your area and add your street to continue.</p>' : '') +
      '<p><button class="btn outline" disabled>Pay online (coming soon)</button></p></div></div>';
  }
  $('main').innerHTML = pagehead('Almost there', 'Checkout', '') + inner(body);
}

/* ---------- meal planner ---------- */
function platePart(tok, strict) {
  const [, nm, mode] = tok.split('|');
  const it = byName(nm);
  if (!it || (strict && !isOpen(it, nowLagos()))) return null;
  const p = { plate: true, kind: /banga rice/i.test(nm) ? 'banga' : 'soup', name: nm, mode, meats: [], sw: 0, ex: { sw: 0, beans: 0, egg: 0, prot: {} }, qty: 1, _it: it };
  p.price = platePrice(p);
  return p;
}
function resolve(names, strict) {
  const list = names.map((n) => n.indexOf('P|') === 0 ? platePart(n, strict) : byName(n));
  if (list.some((x) => !x)) return [];
  const drink = weather && weather.mode === 'hot' ? byName('Tiger Nut Drink (Small)') : null;
  return drink ? list.concat(drink) : list;
}
function pickCombo(list, d, strict) {
  for (let k = 0; k < list.length; k++) { const r = resolve(list[(d + k) % list.length], strict); if (r.length) return r; }
  return [];
}
const comboPacks = (r) => r.filter((x) => x.plate || needsPack(x)).length;
const comboSum = (r) => r.reduce((a, i) => a + i.price, 0) + comboPacks(r) * PACK;
function planRow(title, r) {
  if (!r.length) return '<div class="tx"><b>' + title + '</b><div class="note">Coming soon</div></div>';
  planCache.push(r);
  return '<div class="tx"><div class="line"><span class="nm">' + title + '</span><span class="dots"></span><span class="pr">' + naira(comboSum(r)) + '</span></div>' +
    '<div class="desc">' + esc(r.map((i) => i.plate ? i.name + ' plate (' + (i.mode === 'meats' ? 'two meats' : MODES[i.mode][0]) + (i.kind === 'soup' ? ', two swallows' : '') + ')' : i.name).join(' + ')) + (comboPacks(r) ? ' · includes takeaway pack' : '') + '</div>' +
    '<div class="sub"><div class="qty"><button class="add" data-pc="' + (planCache.length - 1) + '">Add to cart</button></div></div></div>';
}
function renderPlan() {
  planCache = [];
  const now = nowLagos();
  const today = Math.max(0, DAYS.indexOf(new Date().toLocaleDateString('en-GB', { timeZone: 'Africa/Lagos', weekday: 'long' })));
  const slot = now < '17:00' ? 'L' : 'D';
  const tips = [];
  const goat = byName('Goat Meat Pepper Soup'), banga = byName('Banga Rice');
  if (goat) tips.push(isOpen(goat, now) ? 'Goat meat pepper soup is available now, until 9pm.' : 'Goat meat pepper soup is served from 5pm to 9pm.');
  if (banga && isOpen(banga, now)) tips.push('Banga rice is available until 4pm.');
  if (weather && weather.mode === 'cold') tips.push('It is cool in Warri today. A hot soup with swallow is a good choice.');
  if (weather && weather.mode === 'hot') tips.push('It is hot in Warri today. Add a chilled drink to your meal.');
  if (!isShopOpen()) tips.push('We are closed right now. Order now and we will deliver from 10am ' + laterDay() + '.');
  const sug = pickCombo(PLANS[goal][slot], today, true);
  let html = (flash ? '<div class="wbanner">' + esc(flash) + '</div>' : '') +
    '<div class="goals">' + Object.keys(GOALS).map((k) => '<button class="fchip' + (k === goal ? ' on' : '') + '" data-goal="' + k + '">' + GOALS[k] + '</button>').join('') + '</div>' +
    '<div class="card gold"><h2 class="ctitle">Right now</h2>' +
    (sug.length ? '<p class="note" style="margin-top:12px">Suggested for your ' + GOALS[goal].toLowerCase() + ' goal, ' + (slot === 'L' ? 'lunch' : 'dinner') + ':</p>' + planRow('Today’s pick', sug) : '') +
    (tips.length ? '<ul class="tips">' + tips.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') + '</div>' +
    '<div class="grid" style="margin-top:20px">' +
    DAYS.map((d, idx) => '<div class="card"><h2 class="ctitle">' + d + (idx === today ? ' · today' : '') + '</h2>' + planRow('Lunch', pickCombo(PLANS[goal].L, idx)) + planRow('Dinner', pickCombo(PLANS[goal].D, idx)) + '</div>').join('') + '</div>' +
    '<p class="note" style="margin-top:22px">Plans are built from our current menu and change each day. Calories are not listed on the menu yet, so each goal uses lighter or heavier choices instead.</p>';
  $('main').innerHTML = pagehead(PHRASE, 'Meal Plan', 'A weekly timetable and daily suggestions built from what we are serving, matched to your goal.') + inner(html);
}
function addMany(list) {
  const now = nowLagos();
  let added = 0;
  list.forEach((i) => {
    if (i.plate) { if (isOpen(i._it, now)) { const p = JSON.parse(JSON.stringify(i)); delete p._it; delete p.price; plates.push(p); added++; } }
    else if (isOpen(i, now)) { cart[i.id] = (cart[i.id] || 0) + 1; added++; }
  });
  savePlates(); enforce(); saveCart();
  if (added) { location.href = 'checkout.html'; return; }
  flash = 'Nothing could be added. Those items are not available at this time.';
  rerender();
}

/* ---------- accounts (email + password, phone kept on the profile) ---------- */
const normPhone = (p) => {
  p = p.replace(/[\s()-]/g, '');
  if (p.startsWith('+')) return p;
  if (p.startsWith('234')) return '+' + p;
  if (p.startsWith('0')) return '+234' + p.slice(1);
  return '+234' + p;
};

async function refreshUser() {
  if (!db) return;
  const { data } = await db.auth.getSession();
  user = data.session ? data.session.user : null;
  profile = null;
  if (user) {
    const r = await db.from('profiles').select('name, avatar, referral_code, phone').eq('id', user.id).maybeSingle();
    profile = r.data || null;
    const mp = user.user_metadata && user.user_metadata.phone;
    if (profile && !profile.phone && mp) {
      const u = await db.from('profiles').update({ phone: mp }).eq('id', user.id);
      if (!u.error) profile.phone = mp;
    }
    if (profile && !profile.referral_code) {
      const code = 'SWZ' + Math.random().toString(36).slice(2, 7).toUpperCase();
      const u2 = await db.from('profiles').update({ referral_code: code }).eq('id', user.id);
      if (!u2.error) profile.referral_code = code;
    }
    try { const w = await db.from('wallet_balances').select('balance').eq('user_id', user.id).maybeSingle(); credit = (w.data && w.data.balance) || 0; } catch (e) { credit = 0; }
  } else { credit = 0; }
  updateNotice();
}

function renderAccount() {
  let body;
  if (!user) {
    const signup = auth.mode === 'signup';
    const msg = auth.msg ? '<p class="msg' + (auth.bad ? ' bad' : ' good') + '">' + esc(auth.msg) + '</p>' : '';
    const form = signup
      ? '<div class="card"><h2 class="ctitle">Create your account</h2><p>We use your phone number to call you about your delivery.</p>' +
        '<label class="field"><span>Your name</span><input id="f-name" autocomplete="name" placeholder="e.g. Amaka Obi"></label>' +
        '<label class="field"><span>Email</span><input id="f-email" type="email" autocomplete="email" placeholder="you@example.com"></label>' +
        '<label class="field"><span>Phone number</span><input id="f-phone" type="tel" autocomplete="tel" placeholder="0813 000 0000"></label>' +
        '<label class="field"><span>Password (6 or more characters)</span><input id="f-pw" type="password" autocomplete="new-password"></label>' +
        '<label class="field"><span>Referral code (if a friend invited you)</span><input id="f-ref" value="' + esc(refParam) + '" autocapitalize="off"></label>' +
        msg + '<div class="actions"><button class="btn pink" data-act="signup">Create account</button><button class="btn outline" data-act="mode" data-m="login">I have an account</button></div></div>'
      : '<div class="card"><h2 class="ctitle">Log in</h2>' +
        '<label class="field"><span>Email</span><input id="f-email" type="email" autocomplete="email"></label>' +
        '<label class="field"><span>Password</span><input id="f-pw" type="password" autocomplete="current-password"></label>' + msg +
        '<div class="actions"><button class="btn pink" data-act="login">Log in</button><button class="btn outline" data-act="mode" data-m="signup">Create account</button></div></div>';
    body = '<div class="twocol">' + form + '<div class="card gold"><h2 class="ctitle">Why join?</h2><ul class="plain"><li>Earn 5% food credit when friends order.</li><li>Get a free treat after ordering 3 days in a row.</li><li>Pick an avatar and get meal plans for your goals.</li><li>Rate your meals and save your details.</li></ul></div></div>';
  } else {
    const name = (profile && profile.name) || '';
    const phone = (profile && profile.phone) || (user.user_metadata && user.user_metadata.phone) || '';
    const rcode = profile && profile.referral_code, rlink = rcode ? location.origin + '/?ref=' + rcode : '';
    const refCard = '<div class="card gold"><h2 class="ctitle">Your referral link</h2>' + (rcode
      ? '<p class="note" style="margin-top:12px">Your code: <b>' + esc(rcode) + '</b>. Earn 5% food credit on every order your friends place.</p><div class="linkbox">' + esc(rlink) + '</div><div class="actions"><button class="btn pink" data-act="copy" data-link="' + esc(rlink) + '">Copy link</button><button class="btn outline" data-act="share" data-link="' + esc(rlink) + '">Share on WhatsApp</button></div>'
      : '<p>Your referral code is being set up. Refresh the page in a moment.</p>') + '</div>';
    body = '<div class="twocol"><div class="card"><h2 class="ctitle">My account</h2><div class="me" style="margin-top:14px"><div class="bigav">' + esc((profile && profile.avatar) || '🙂') + '</div><div><b>' + esc(name || 'Add your name below') + '</b><div class="note">' + esc(user.email || '') + '</div><div class="note">' + esc(phone) + '</div></div></div>' +
      '<p class="note" style="margin-top:16px">Pick an avatar</p><div class="avs">' + AVATARS.map((a) => '<button class="av' + (profile && profile.avatar === a ? ' on' : '') + '" data-av="' + a + '" aria-label="Choose avatar ' + a + '">' + a + '</button>').join('') + '</div>' +
      '<label class="field"><span>Your name</span><input id="f-myname" value="' + esc(name) + '"></label>' +
      (auth.msg ? '<p class="msg' + (auth.bad ? ' bad' : ' good') + '">' + esc(auth.msg) + '</p>' : '') +
      '<div class="actions"><button class="btn pink" data-act="savename">Save name</button><button class="btn outline" data-act="logout">Log out</button></div></div>' +
      refCard + '<div class="card"><h2 class="ctitle">Quick links</h2><div class="actions"><a class="btn outline" href="wallet.html">My wallet</a><a class="btn outline" href="refer.html">Refer friends</a><a class="btn outline" href="plan.html">Meal plan</a></div></div></div>';
  }
  $('main').innerHTML = pagehead('Your Swieetz profile', 'Account', '') + inner(body);
}

async function renderWallet() {
  const draw = (body) => { $('main').innerHTML = pagehead('Food credit and rewards', 'Wallet', '') + inner(body); };
  if (!user) { draw(gate('Wallet')); return; }
  draw('<div class="card"><p>Loading...</p></div>');
  const [b, t, l] = await Promise.all([
    db.from('wallet_balances').select('balance').eq('user_id', user.id).maybeSingle(),
    db.from('wallet_transactions').select('amount, type, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(30),
    db.rpc('loyalty_count', { uid: user.id })
  ]);
  const bal = b.data ? b.data.balance : 0;
  const left = Math.max(3000 - bal, 0);
  const pct = Math.min(100, Math.round((bal / 3000) * 100));
  const orders = typeof l.data === 'number' ? l.data : 0;
  const labels = { cashback_earned: 'Referral cashback', cashback_spent: 'Used on an order', cashback_reversed: 'Cashback reversed' };
  const txs = t.data || [];
  draw((bal >= 3000 ? '<div class="wbanner">You have reached the ₦3,000 bonus cap. Use your credit on your next order to start earning again.</div>' : '') + '<div class="twocol"><div class="card gold"><h2 class="ctitle">Food credit</h2><div class="balance"><div class="note">Your balance</div><div class="big">' + naira(bal) + '</div>' +
    '<div class="meter"><i style="width:' + pct + '%"></i></div><div>' + (left > 0 ? naira(left) + ' more to reach the ₦3,000 cap. You can use your credit once you reach it.' : '<b>You have reached the ₦3,000 cap.</b> Use your credit on your next order. New bonuses are paused until you do.') + '</div></div>' +
    '<p class="note">Food credit can only be spent on food. It cannot be withdrawn as cash.</p></div>' +
    '<div class="card"><h2 class="ctitle">Free treat</h2><p style="margin:14px 0 0"><b>' + Math.min(orders, 3) + ' of 3 days in a row</b></p><div class="dotsrow">' + [0, 1, 2].map((i) => '<div class="dt' + (orders > i ? ' f' : '') + '"></div>').join('') + '</div>' +
    '<p class="note">Ordering 3 days in a row earns a free hotdog with a chilled Sprite, or two meat pies.</p></div></div>' +
    '<div class="card" style="margin-top:20px"><h2 class="ctitle">History</h2>' +
    (txs.length ? txs.map((x) => '<div class="tx line"><span class="nm">' + (labels[x.type] || x.type) + '<div class="note">' + fmtDate(x.created_at) + '</div></span><span class="dots"></span><span class="pr' + (x.amount > 0 ? ' good' : '') + '">' + (x.amount > 0 ? '+' : '−') + naira(Math.abs(x.amount)) + '</span></div>').join('') : '<p>No activity yet. Share your link and earn when friends order.</p>') + '</div>');
}

async function renderRefer() {
  const draw = (body) => { $('main').innerHTML = pagehead('Share the Swieetz experience', 'Refer and earn', 'Earn 5% of the food value of every order your friends place, for as long as they keep ordering.') + inner(body); };
  if (!user) { draw(gate('Refer friends')); return; }
  const code = profile && profile.referral_code;
  if (!code) { draw('<div class="card"><p>Your referral code is not ready yet. Log out and log in again.</p></div>'); return; }
  const link = location.origin + '/?ref=' + code;
  draw('<div class="card"><p>Loading...</p></div>');
  const r = await db.rpc('my_referrals');
  const list = r.data || [];
  const earned = list.reduce((a, x) => a + x.earned, 0);
  draw('<div class="twocol"><div class="card gold"><h2 class="ctitle">Your link</h2><div class="linkbox" style="margin-top:14px">' + esc(link) + '</div>' +
    '<div class="actions"><button class="btn pink" data-act="copy" data-link="' + esc(link) + '">Copy link</button><button class="btn outline" data-act="share" data-link="' + esc(link) + '">Share on WhatsApp</button></div>' +
    '<p class="note">Your code: <b>' + esc(code) + '</b>. You cannot refer yourself, and each phone number can only join once.</p></div>' +
    '<div class="card"><h2 class="ctitle">Your friends</h2><div class="stat"><div><b>' + list.length + '</b>joined</div><div><b>' + naira(earned) + '</b>earned</div></div>' +
    (r.error ? '<p class="msg bad">Could not load your friends list: ' + esc(r.error.message) + '</p>' : '') +
    (list.length ? list.map((x) => '<div class="tx line"><span class="nm">' + esc(x.first_name) + '<div class="note">Joined ' + fmtDate(x.joined) + '</div></span><span class="dots"></span><span class="pr">' + naira(x.earned) + '</span></div>').join('') : (r.error ? '' : '<p>No one has joined with your link yet.</p>')) + '</div></div>');
}

/* ---------- static pages ---------- */
function renderHow() {
  $('main').innerHTML = pagehead('Simple from start to finish', 'How it works', 'Ordering, signing up and earning bonuses at Swieetz Foods.') + inner('<div class="grid">' +
    '<div class="card"><h2 class="ctitle">Ordering</h2><ol class="steps">' +
    '<li><b>Pick your food.</b> The menu is split into Native, Continental, Snacks and Drinks. We take orders from 10am to 9pm. Outside those hours you can still order for later, and we deliver from 10am.</li>' +
    '<li><b>Build your soup plate.</b> A soup plate is ₦2,500 (vegetable soup ₦3,000) and comes with two meats and two swallows, Eba or Akpu (Fufu). You can swap the meats for fried fish (₦3,500), or dried catfish or cow leg (₦5,000), and add extra swallows or proteins.</li>' +
    '<li><b>Delivery or pickup.</b> Delivery costs ₦1,200 in Ugbomro and Iteregbi, ₦1,500 in Okuokoko and UTI, and ₦2,000 in Otokutu, DSc roundabout, PTI, Osubi and Alegbo. Pickup has no delivery fee: collect from our kitchen in Ugbomro, Warri.</li>' +
    '<li><b>Takeaway packs.</b> Each plate of food comes in a takeaway pack for ₦300, added for you automatically. Snacks and drinks do not need one.</li>' +
    '<li><b>Send your order.</b> Send it to us on WhatsApp from the checkout page. Online payment is coming soon.</li>' +
    '<li><b>We call you.</b> We call the phone number on your account when your rider is on the way.</li>' +
    '<li><b>Rate your order.</b> Once your food is delivered, leave stars and a short comment. Reviews show your first name only.</li></ol></div>' +
    '<div class="card gold"><h2 class="ctitle">Signing up</h2><ol class="steps"><li>Open the Account page and enter your name, email, phone number and a password.</li><li>Confirm your email if we ask you to.</li><li>Pick an avatar. One account per phone number.</li><li>Invited by a friend? Open their link or type their referral code so they earn from your orders.</li></ol></div>' +
    '<div class="card"><h2 class="ctitle">Bonuses</h2><ul class="plain">' +
    '<li><b>Refer and earn.</b> Share your personal link. You get 5% of the food value of every order your referrals place, for as long as they keep ordering.</li>' +
    '<li><b>Food credit.</b> Your earnings are food credit, not cash. Your credit builds up to a ₦3,000 cap. Once you reach it you can use it on a meal, and new bonuses start again after you use it.</li>' +
    '<li><b>Free treat.</b> Order on 3 days in a row and choose a free hotdog with a chilled Sprite, or two meat pies.</li>' +
    '<li><b>Order for someone you love.</b> People who are not on Swieetz do not earn bonuses from these orders, but the order still counts toward your treat.</li>' +
    '<li>You cannot refer yourself.</li></ul></div>' +
    '<div class="card gold"><h2 class="ctitle">Is it safe?</h2><ul class="plain"><li>We never store your card details.</li><li>Your orders, credit and account changes are recorded, so any problem can be checked.</li></ul></div>' +
    '<div class="card"><h2 class="ctitle">Need help?</h2><p>Call or message us on WhatsApp: <a href="https://wa.me/' + WHATSAPP + '" style="font-weight:700">08135385076</a>. We are in Ugbomro, Warri.</p><p><i>' + PHRASE + '.</i></p></div></div>');
}

async function renderReviews() {
  const draw = (body) => { $('main').innerHTML = pagehead('What our customers say', 'Reviews', '') + inner(body); };
  draw('<div class="card"><p>Loading...</p></div>');
  let list = [];
  try {
    const rv = await db.from('public_reviews').select('first_name, rating, comment, created_at').order('created_at', { ascending: false }).limit(50);
    list = rv.data || [];
  } catch (e) {}
  const avg = list.length ? (list.reduce((a, r) => a + r.rating, 0) / list.length).toFixed(1) : null;
  draw('<div class="card"><h2 class="ctitle">Customer reviews</h2>' +
    (avg ? '<p><b>' + avg + '</b> out of 5 · ' + list.length + ' reviews</p>' : '<p>No reviews yet. Order and be the first to rate us.</p>') +
    list.map((r) => '<div class="review"><b>' + esc(r.first_name) + '</b><span class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</span>' + (r.comment ? '<div>' + esc(r.comment) + '</div>' : '') + '<div class="note">' + fmtDate(r.created_at) + '</div></div>').join('') + '</div>');
}

/* ---------- render, events, boot ---------- */
const RENDER = { home: renderHome, menu: renderMenu, plan: renderPlan, wallet: renderWallet, refer: renderRefer, account: renderAccount, how: renderHow, reviews: renderReviews, checkout: renderCheckout, item: renderItem };
function rerender() {
  const y = window.scrollY;
  RENDER[PAGE]();
  updateHeader();
  renderSheet();
  window.scrollTo(0, y);
}

window.addEventListener('hashchange', () => { if (PAGE === 'menu') { menuFilter = readHash(); rerender(); } });

document.addEventListener('change', (e) => {
  if (e.target.id === 'f-zone') { zoneId = e.target.value || null; ls.set('swz_zone', zoneId || ''); rerender(); }
  if (e.target.id === 'f-addr') { ls.set('swz_addr', e.target.value.trim()); rerender(); }
});

document.addEventListener('click', async (e) => {
  const t = e.target.closest ? (e.target.closest('[data-id],[data-filter],[data-ful],[data-goal],[data-pc],[data-av],[data-act]') || e.target) : e.target;
  const g = (k) => t.getAttribute && t.getAttribute(k);
  if (g('data-id')) { change(g('data-id'), +g('data-d')); return; }
  if (g('data-filter')) { menuFilter = g('data-filter'); history.replaceState(null, '', menuFilter === 'All' ? 'menu.html#all' : 'menu.html#' + menuFilter.toLowerCase()); rerender(); return; }
  if (g('data-ful')) { fulfil = g('data-ful'); ls.set('swz_ful', fulfil); rerender(); return; }
  if (g('data-goal')) { goal = g('data-goal'); ls.set('swz_goal', goal); rerender(); return; }
  if (g('data-pc') != null) { addMany(planCache[+g('data-pc')]); return; }
  if (g('data-av')) {
    const r = await db.from('profiles').update({ avatar: g('data-av') }).eq('id', user.id);
    if (!r.error && profile) profile.avatar = g('data-av');
    auth.msg = r.error ? r.error.message : ''; auth.bad = !!r.error;
    rerender(); return;
  }
  const act = g('data-act');
  if (!act) return;
  if (act === 'mode') { auth = { mode: g('data-m'), msg: '', bad: false }; rerender(); }
  if (act === 'signup') {
    const name = $('f-name').value.trim(), email = $('f-email').value.trim(), phone = normPhone($('f-phone').value), pw = $('f-pw').value, ref = $('f-ref').value.trim();
    const bad = (m) => { auth.msg = m; auth.bad = true; rerender(); };
    if (!name) return bad('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return bad('Enter a valid email address.');
    if (!/^\+234\d{10}$/.test(phone)) return bad('Enter a valid Nigerian phone number, for example 0813 000 0000.');
    if (pw.length < 6) return bad('Your password needs at least 6 characters.');
    t.disabled = true;
    const r = await db.auth.signUp({ email, password: pw, options: { data: { name, phone, referral_code: ref }, emailRedirectTo: location.origin + '/account.html' } });
    if (r.error) { auth.msg = r.error.message; auth.bad = true; }
    else if (r.data && r.data.session) { auth = { mode: 'login', msg: '', bad: false }; await refreshUser(); }
    else { auth = { mode: 'login', msg: 'Account created. Check your email to confirm it, then log in.', bad: false }; }
    rerender();
  }
  if (act === 'login') {
    const email = $('f-email').value.trim(), pw = $('f-pw').value;
    t.disabled = true;
    const r = await db.auth.signInWithPassword({ email, password: pw });
    if (r.error) { auth.msg = r.error.message; auth.bad = true; rerender(); }
    else { auth = { mode: 'login', msg: '', bad: false }; await refreshUser(); rerender(); }
  }
  if (act === 'savename') {
    const name = $('f-myname').value.trim();
    const r = await db.from('profiles').update({ name }).eq('id', user.id);
    if (!r.error && profile) profile.name = name;
    auth.msg = r.error ? r.error.message : 'Saved.'; auth.bad = !!r.error;
    rerender();
  }
  if (act === 'logout') { await db.auth.signOut(); auth = { mode: 'login', msg: '', bad: false }; }
  if (act === 'copy') {
    try { await navigator.clipboard.writeText(g('data-link')); t.textContent = 'Copied'; } catch (err) { t.textContent = 'Press and hold the link to copy'; }
  }
  if (act === 'share') window.open('https://wa.me/?text=' + encodeURIComponent('Order from Swieetz Foods and let me earn when you do: ' + g('data-link')), '_blank');
});

async function boot() {
  shell();
  const main = $('main');
  if (!db) { main.innerHTML = '<div class="wrapx" style="padding:60px 20px">Could not start the connection. Please refresh the page.</div>'; return; }
  main.innerHTML = '<div class="wrapx" style="padding:90px 20px;text-align:center">Loading Swieetz Foods...</div>';
  try { await refreshUser(); } catch (e) {}
  db.auth.onAuthStateChange(() => { setTimeout(async () => { try { await refreshUser(); } catch (e) {} if (items.length) rerender(); }, 0); });
  let res;
  try { res = await db.from('menu_items').select('*').eq('active', true).order('id'); }
  catch (e) { main.innerHTML = '<div class="wrapx" style="padding:60px 20px">Could not load the menu: ' + esc(e.message) + '</div>'; return; }
  if (res.error || !res.data) { main.innerHTML = '<div class="wrapx" style="padding:60px 20px">Could not load the menu: ' + esc(res.error ? res.error.message : 'no data came back') + '</div>'; return; }
  if (!res.data.length) { main.innerHTML = '<div class="wrapx" style="padding:60px 20px">The menu is empty. Run the menu SQL in Supabase.</div>'; return; }
  items = res.data;
  prepareItems();
  zones = FALLBACK_ZONES;
  try { const zr = await db.from('delivery_zones').select('id, name, fee').order('fee').order('name'); if (zr.data && zr.data.length) zones = zr.data; } catch (e) {}
  sanitizeCart();
  if (PAGE === 'home') {
    try {
      const rv = await db.from('public_reviews').select('first_name, rating, comment').order('created_at', { ascending: false }).limit(12);
      homeReviews = (rv.data || []).filter((r) => r.comment).slice(0, 3);
    } catch (e) {}
  }
  rerender();
  try {
    const r = await fetch('/.netlify/functions/weather');
    if (r.ok) { weather = await r.json(); if (['home', 'menu', 'plan'].includes(PAGE)) rerender(); }
  } catch (e) {}
}
let lastOpen = isShopOpen();
setInterval(() => { const o = isShopOpen(); if (o !== lastOpen) { lastOpen = o; updateNotice(); if (items.length && !sheet) rerender(); } }, 30000);
boot();
})();
