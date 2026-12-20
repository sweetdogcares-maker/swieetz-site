(function () {
'use strict';

const SUPABASE_URL = 'https://azocqswacwvhwpayntka.supabase.co';
const SUPABASE_KEY = 'sb_publishable_KBo8Y8O25FQTdMcNxfCBoA_61_y0XT9';
const PAGE = document.body.getAttribute('data-page') || 'home';
const $ = (id) => document.getElementById(id);

let db = null;
try { db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (e) { db = null; }

const PHRASE = 'It’s more than just food, it’s a Swieetz experience';
const PACK = 300; // takeaway pack per plate of food (not snacks or drinks)
const TITLES = { home: 'Swieetz Foods · Good food, sweet moments', menu: 'Menu · Swieetz Foods', plan: 'Meal Plan · Swieetz Foods', wallet: 'Wallet · Swieetz Foods', refer: 'Refer and earn · Swieetz Foods', account: 'Account · Swieetz Foods', how: 'How it works · Swieetz Foods', reviews: 'Reviews · Swieetz Foods', checkout: 'Checkout · Swieetz Foods' };
const NAV = [['home', 'index.html', 'Home', 'home'], ['menu', 'menu.html', 'Menu', 'menu'], ['plan', 'plan.html', 'Meal Plan', 'plan'], ['wallet', 'wallet.html', 'Wallet', 'wallet'], ['refer', 'refer.html', 'Refer', 'gift'], ['account', 'account.html', 'Account', 'user']];
const GROUPS = ['Native', 'Continental', 'Snacks', 'Drinks'];
const GICON = { Native: 'pot', Continental: 'plate', Snacks: 'wrap', Drinks: 'cup' };
const GBLURB = { Native: 'Soup plates, Banga rice, Abacha and pepper soup', Continental: 'Grills, platters, rice and salads', Snacks: 'Shawarma, meat pie, parfaits and small chops', Drinks: 'Chilled drinks, yoghurt and tiger nut' };
const SEC_ORDER = {
  Native: ['Rice & Abacha', 'Pepper Soup'],
  Continental: ['Big Grilled Meals', 'Grilled Extras', 'Platters', 'Chicken Salad', 'Rice & Pasta', 'Add-ons'],
  Snacks: ['Shawarma', 'Small Chops', 'Pies & Fruit', 'Parfaits'],
  Drinks: ['Drinks']
};
const HINTS = { 'Swallow': 'Pick one swallow for each soup.', 'Proteins': 'Add to your soup.', 'Add-ons': 'Add to a meal.' };
const AVATARS = ['🍗', '🍲', '🍛', '🌶️', '🥤', '🍰', '🧁', '🍔'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const GOALS = { balanced: 'Balanced', loss: 'Weight loss', gain: 'Muscle gain' };
const MEATS = 1000; // the two meats inside a plate (plate price = hidden base + meats)
const CATFISH_PLATE = 3500; // dried catfish replacing the two meats (a soup plate then costs 5,000)
const SWALLOWS = ['Eba', 'Akpu (Fufu)'];
const P = (name, protein) => ({ plate: name, protein: protein || 'meats', sw: ['Eba', 'Akpu (Fufu)'] });
const PLANS = {
  balanced: {
    L: [['Jollof Rice', 'Small Grilled Chicken'], [P('Egusi Soup')], ['Native Rice', 'Beans'], [P('Banga Rice')], [P('Ogbono Soup', 'fish')], ['Spaghetti', 'Small Grilled Chicken'], ['Fried Rice', 'Medium Grilled Chicken Lap']],
    D: [[P('Owho Soup')], ['Goat Meat Pepper Soup'], ['Jollof Rice', 'Moimoi'], [P('Vegetable Soup')], ['Medium Chicken Salad', 'Meat Pie'], ['Fried Rice', 'Small Grilled Chicken'], [P('Egusi Soup', 'fish')]]
  },
  loss: {
    L: [['Small Chicken Salad', 'Fruit Salad'], [P('Vegetable Soup', 'fish')], ['Native Rice', 'Beans'], ['Small Grilled Chicken', 'Fruit Salad'], [P('Banga Rice', 'fish')], ['White Rice', 'Beans'], ['Medium Chicken Salad']],
    D: [[P('Vegetable Soup', 'fish')], ['Goat Meat Pepper Soup'], ['Small Chicken Salad'], ['Small Grilled Chicken', 'Beans'], [P('White Melon Soup', 'fish')], ['Medium Chicken Salad', 'Fruit Salad'], ['Small Grilled Chicken', 'Fruit Salad']]
  },
  gain: {
    L: [['Big Grilled Chicken Lap, Chips & Salad'], [P('Egusi Soup', 'catfish')], ['Jollof Rice', 'Medium Grilled Chicken Lap'], [P('Ogbono Soup', 'fish')], ['Native Rice', 'Beans', 'Medium Grilled Turkey'], ['Big Grilled Turkey, Chips & Salad'], ['Fried Rice', 'Medium Grilled Turkey', 'Beans']],
    D: [['Goat Meat Pepper Soup'], [P('Egusi Soup', 'catfish')], ['Big Grilled Chicken Lap, Chips & Salad'], [P('Banga Soup', 'catfish')], ['Large Gizzard Kebabs, Chips & Salad'], [P('Owho Soup', 'fish')], ['Medium Grilled Turkey, Chips & Salad']]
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
  cup: '<path d="M6 4h12l-1.500 16h-9z"/><path d="M6.500 9h11"/>'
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
const isShopOpen = () => { const n = nowLagos(); return n >= '12:00' && n < '22:00'; };
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- state ---------- */
let items = [], zones = [], weather = null, user = null, profile = null;
let cart = { items: {}, plates: [] };
try { const c = JSON.parse(ls.get('swz_cart2', 'null')); if (c && c.items && Array.isArray(c.plates)) cart = c; } catch (e) { cart = { items: {}, plates: [] }; }
let zoneId = ls.get('swz_zone', '') || null;
let fulfil = ls.get('swz_ful', 'delivery');
let goal = ls.get('swz_goal', 'balanced');
let menuFilter = 'All';
let flash = '', planCache = [], builder = null, auth = { step: 1, phone: '', msg: '', bad: false };
const hashGroup = GROUPS.find((g) => g.toLowerCase() === (location.hash || '').slice(1).toLowerCase());
if (hashGroup) menuFilter = hashGroup;
const refParam = (new URLSearchParams(location.search).get('ref') || '').trim();

const byId = (id) => items.find((i) => i.id == id);
const byName = (n) => items.find((i) => i.name === n && !i.plate_for);
const plateOpt = (n, pf) => items.find((i) => i.name === n && i.plate_for === pf);
const saveCart = () => ls.set('swz_cart2', JSON.stringify(cart));
const isOpen = (i, now) => now >= hhmm(i.available_from) && now < hhmm(i.available_to);
const hasMain = () => cart.plates.length > 0 || Object.keys(cart.items).some((k) => { const m = byId(k); return m && !m.addon && m.category !== 'drink'; });
// One takeaway pack per plate of Native or Continental food. Add-ons, snacks and drinks do not need one.
const needsPack = (i) => (i.grp === 'Native' || i.grp === 'Continental') && !i.addon && !i.plate_for && !i.kind;

// A plate = hidden base + protein (two meats, fried fish or dried catfish) + add-ons.
const friedFishPrice = () => { const f = plateOpt('Fried Fish', 'soup'); return f ? f.price : 2000; };
function plateUnit(sp) {
  const it = byId(sp.itemId);
  if (!it) return 0;
  const base = it.price - MEATS;
  const pp = sp.protein === 'fish' ? friedFishPrice() : sp.protein === 'catfish' ? CATFISH_PLATE : MEATS;
  const ex = Object.entries(sp.extras || {}).reduce((a, [id, q]) => a + (byId(id) ? byId(id).price * q : 0), 0);
  return base + pp + ex;
}
const plateTitle = (sp) => { const it = byId(sp.itemId); return it ? it.name + ' plate' : 'Plate'; };
function plateDetail(sp) {
  const it = byId(sp.itemId);
  const parts = [sp.protein === 'fish' ? 'Fried fish' : sp.protein === 'catfish' ? 'Dried catfish' : 'Two meats'];
  if (it && it.kind === 'soup') parts.push(sp.sw.join(' + '));
  Object.entries(sp.extras || {}).forEach(([id, q]) => { if (byId(id)) parts.push('+ ' + byId(id).name + (q > 1 ? ' ×' + q : '')); });
  return parts.join(' · ');
}
const itemQty = () => Object.values(cart.items).reduce((a, q) => a + q, 0);
const plateQty = () => cart.plates.reduce((a, p) => a + p.qty, 0);
const cartLines = () => itemQty() + plateQty();
const packCount = () => Object.entries(cart.items).reduce((a, [id, q]) => a + (byId(id) && needsPack(byId(id)) ? q : 0), 0) + plateQty();
const foodTotal = () => Object.entries(cart.items).reduce((a, [id, q]) => a + (byId(id) ? byId(id).price * q : 0), 0) + cart.plates.reduce((a, p) => a + plateUnit(p) * p.qty, 0);
const cartTotal = () => foodTotal() + packCount() * PACK;

function enforce() {
  if (!hasMain()) Object.keys(cart.items).forEach((k) => { if (byId(k) && byId(k).addon) delete cart.items[k]; });
}
function sanitizeCart() {
  Object.keys(cart.items).forEach((id) => { if (!byId(id)) delete cart.items[id]; });
  cart.plates = cart.plates.filter((p) => byId(p.itemId));
  enforce();
  saveCart();
}
function change(id, d) {
  flash = '';
  const q = (cart.items[id] || 0) + d;
  if (q <= 0) delete cart.items[id]; else cart.items[id] = q;
  enforce();
  saveCart();
  rerender();
}
function changePlate(uid, d) {
  const p = cart.plates.find((x) => x.uid === uid);
  if (!p) return;
  p.qty += d;
  if (p.qty <= 0) cart.plates = cart.plates.filter((x) => x !== p);
  enforce();
  saveCart();
  rerender();
}

/* ---------- shell ---------- */
function shell() {
  document.title = TITLES[PAGE] || 'Swieetz Foods';
  const links = NAV.map((n) => '<a href="' + n[1] + '"' + (n[0] === PAGE ? ' class="on"' : '') + '>' + n[2] + '</a>').join('');
  const bl = NAV.filter((n) => n[0] !== 'refer').map((n) => '<a href="' + n[1] + '"' + (n[0] === PAGE ? ' class="on"' : '') + '>' + ic(n[3]) + n[2] + '</a>').join('');
  $('app').innerHTML =
    '<header class="top"><div class="topin"><a class="logo" href="index.html" aria-label="Swieetz Foods home">' + LOGO + '<span class="wm">Swieetz<b>Foods</b></span></a>' +
    '<nav class="dnav" aria-label="Main">' + links + '</nav>' +
    '<a class="cartpill" href="checkout.html" aria-label="Open your cart">' + ic('bag') + '<span id="cc" hidden>0</span><span id="ct">Cart</span></a></div></header>' +
    '<main id="main"></main>' +
    '<footer class="foot"><div class="wrapx"><div class="fgrid">' +
    '<div><h4>Swieetz Foods</h4><p>Good food, sweet moments.<br>Ugbomro, Warri, Delta State.</p></div>' +
    '<div><h4>Explore</h4><a href="menu.html">Menu</a><a href="plan.html">Meal plan</a><a href="how-it-works.html">How it works</a><a href="reviews.html">Reviews</a></div>' +
    '<div><h4>Rewards</h4><a href="refer.html">Refer and earn</a><a href="wallet.html">Wallet</a><a href="account.html">Account</a></div>' +
    '<div><h4>Contact</h4><a href="https://wa.me/2348135385076">WhatsApp 08135385076</a><p>Open 12 noon to 10pm</p></div>' +
    '</div><p class="copyr">© ' + new Date().getFullYear() + ' Swieetz Foods. ' + PHRASE + '.</p></div></footer>' +
    '<nav class="bnav" aria-label="Main">' + bl + '</nav><div id="floatbar" class="floatbar"></div><div id="sheet"></div>';
}

function updateHeader() {
  const lines = cartLines();
  $('cc').hidden = !lines;
  $('cc').textContent = lines;
  $('ct').textContent = lines ? naira(cartTotal()) : 'Cart';
  const fb = $('floatbar');
  if (PAGE === 'menu' && lines) {
    const packs = packCount();
    fb.innerHTML = '<div class="fb"><div><div class="tot">' + naira(cartTotal()) + '</div><div class="warn">' +
      lines + (lines === 1 ? ' item' : ' items') + (packs ? ' · incl. ' + packs + (packs === 1 ? ' takeaway pack' : ' takeaway packs') : '') +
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
  const blocked = i.addon && !hasMain();
  const q = cart.items[i.id] || 0;
  const pick = weather && weather.mode === i.season;
  const avail = open
    ? (blocked ? '<span class="avail">Add a meal first</span>' : '<span class="avail ok">Available now</span>')
    : '<span class="avail">' + (now < hhmm(i.available_from) ? 'Available from ' + fmt12(i.available_from) : 'Back tomorrow at ' + fmt12(i.available_from)) + '</span>';
  const img = i.photo_url ? '<img class="thumb" src="' + esc(i.photo_url) + '" alt="" loading="lazy">' : '';
  return '<div class="item' + (open ? '' : ' off') + (img ? ' hasimg' : '') + '">' + img + '<div class="ibody"><div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price) + '</span></div>' +
    (i.description ? '<div class="desc">' + esc(i.description) + '</div>' : '') +
    '<div class="sub">' + avail + (pick ? '<span class="tagpick">Today’s pick</span>' : '') +
    '<div class="qty">' + qtyControls(i, q, !open || blocked ? ' disabled' : '') + '</div></div></div></div>';
}

/* ---------- home ---------- */
function renderHome() {
  const open = isShopOpen();
  const now = nowLagos();
  const soupPrices = items.filter((i) => i.kind === 'soup').map((i) => i.price);
  const rows = [];
  if (soupPrices.length) rows.push(['Soup Plate · soup, two meats, two swallows', Math.min(...soupPrices)]);
  ['Jollof Rice', 'Chicken Shawarma', 'Abacha', 'Goat Meat Pepper Soup', '250ml Exotic Parfait'].forEach((n) => { const i = byName(n); if (i) rows.push([i.name, i.price]); });
  const favs = ['Jollof Rice', 'Abacha', 'Chicken Shawarma', '250ml Exotic Parfait'].map(byName).filter(Boolean);
  const soupCard = soupPrices.length ? '<div class="pick"><div class="pt"><span class="pi">' + ic('pot') + '</span><span class="avail ok">Build your own</span></div><h3>Soup Plate</h3><p class="note" style="margin:0">Any soup, two meats and two swallows</p><div class="pb"><b>From ' + naira(Math.min(...soupPrices)) + '</b><button class="add" data-build="soup">Build</button></div></div>' : '';
  $('main').innerHTML =
    '<section class="hero"><div class="wrapx herogrid"><div>' +
    '<span class="status' + (open ? '' : ' shut') + '"><i class="sdot"></i>' + (open ? 'Open now · until 10pm' : 'Closed · opens 12 noon') + '</span>' +
    '<p class="eyebrow">Ugbomro · Warri</p>' +
    '<h1>Good food,<br><em>sweet moments.</em></h1>' +
    '<p class="lead">Native dishes, grills, shawarma and chilled drinks, prepared fresh in Ugbomro and delivered across Warri.</p>' +
    '<div class="cta"><a class="btn gold" href="menu.html#all">Order now</a><a class="btn ghost" href="how-it-works.html">How it works</a></div>' +
    (weather ? '<p class="wline">' + weatherText() + '</p>' : '') +
    '<ul class="facts"><li>' + ic('clock') + '12 noon to 10pm</li><li>' + ic('pin') + 'Delivery from ₦1,200</li><li>' + ic('bag') + 'Pickup available</li></ul></div>' +
    '<div><div class="mcard"><p class="mtag">Fresh from our kitchen</p><h2>Today at Swieetz</h2>' +
    rows.map((r) => '<div class="mrow"><span>' + esc(r[0]) + '</span><i></i><b>' + naira(r[1]) + '</b></div>').join('') +
    '<a class="mlink" href="menu.html#all">View the full menu →</a></div></div></div></section>' +

    '<section class="sec"><div class="wrapx"><div class="sh"><p class="eyebrow">The menu</p><h2>Everything we serve, beautifully organised</h2><p>Four sections, one clear menu. Tap a section to jump straight in.</p></div>' +
    '<div class="tiles">' + GROUPS.map((g, n) => '<a class="tile" href="menu.html#' + g.toLowerCase() + '"><span class="tn"><span>0' + (n + 1) + '</span></span><span class="ib">' + ic(GICON[g]) + '</span><h3>' + g + '</h3><p>' + GBLURB[g] + '</p><span class="go2">Explore →</span></a>').join('') + '</div>' +
    '<p style="margin-top:26px"><a class="btn outline" href="menu.html#all">View the full menu</a></p></div></section>' +

    '<section class="sec dark"><div class="wrapx"><div class="sh"><p class="eyebrow">How it works</p><h2>From menu to doorstep in three steps</h2></div><div class="steps3">' +
    '<div class="st"><b>01</b><h3>Choose your meal</h3><p>Build a soup plate, pick a rice or grill, and add your drinks and snacks.</p></div>' +
    '<div class="st"><b>02</b><h3>Delivery or pickup</h3><p>We deliver across Ugbomro and nearby areas, or you can collect from our kitchen.</p></div>' +
    '<div class="st"><b>03</b><h3>Earn as you eat</h3><p>Collect food credit when friends order and a free treat every week you order three times.</p></div></div></div></section>' +

    '<section class="sec"><div class="wrapx"><div class="sh"><p class="eyebrow">Try these today</p><h2>Fresh from our kitchen</h2></div><div class="picks">' + soupCard +
      favs.map((i) => {
        const o = isOpen(i, now), blocked = i.addon && !hasMain();
        return '<div class="pick"><div class="pt"><span class="pi">' + ic(GICON[i.grp] || 'plate') + '</span>' + (o ? '<span class="avail ok">Available now</span>' : '<span class="avail">From ' + fmt12(i.available_from) + '</span>') + '</div>' +
          '<h3>' + esc(i.name) + '</h3><div class="pb"><b>' + naira(i.price) + '</b><div class="qty">' + qtyControls(i, cart.items[i.id] || 0, !o || blocked ? ' disabled' : '') + '</div></div></div>';
      }).join('') + '</div><p style="margin-top:28px"><a class="btn outline" href="menu.html#all">See the full menu</a></p></div></section>' +

    '<section class="sec dark"><div class="wrapx"><div class="sh"><p class="eyebrow">Rewards</p><h2>Eat well. Earn more.</h2></div><div class="rewards">' +
    '<div class="rcard"><h3>Refer and earn 10%</h3><p>Share your link and earn 10% of the food value of every order your friends place, for as long as they keep ordering.</p><a class="btn gold" href="refer.html">Get my link</a></div>' +
    '<div class="rcard"><h3>Your weekly treat</h3><p>Place any 3 orders in a week and enjoy a free hotdog with a chilled Sprite, or two meat pies.</p><a class="btn ghost" href="wallet.html">See my progress</a></div></div></div></section>' +

    '<section class="quote"><div class="wrapx"><span></span><p>' + PHRASE + '.</p></div></section>' +
    '<section class="ctaband"><div class="wrapx"><h2>Hungry? Your table is ready.</h2><a class="btn gold" href="menu.html#all">Start your order</a></div></section>';
}

/* ---------- menu ---------- */
function plateCard(kind) {
  const list = items.filter((i) => i.kind === kind);
  if (!list.length) return '';
  const now = nowLagos();
  const open = list.some((i) => isOpen(i, now));
  const min = Math.min(...list.map((i) => i.price));
  const soup = kind === 'soup';
  const lines = soup ? ['Any soup of your choice', 'Two meats', 'Two swallows: Eba or Akpu (Fufu)'] : ['Banga rice', 'Two meats'];
  const note = soup ? 'Vegetable soup is ' + naira(3000) + '.' : 'Available until ' + fmt12(list[0].available_to) + '.';
  return '<div class="card plate"><div class="pl-top"><h3 class="ctitle" style="border:0;padding:0;margin:0">' + (soup ? 'Soup Plate' : 'Banga Rice Plate') + '</h3><span class="pl-price">' + naira(min) + '</span></div>' +
    '<ul class="pl-list">' + lines.map((l) => '<li>' + l + '</li>').join('') + '</ul>' +
    '<p class="note">' + note + ' Swap the meats for fried fish or dried catfish, and add extras.</p>' +
    '<button class="btn pink" data-build="' + kind + '"' + (open ? '' : ' disabled') + '>' + (open ? 'Build your plate' : 'Not available right now') + '</button></div>';
}

function renderMenu() {
  const names = GROUPS.filter((g) => items.some((i) => i.grp === g));
  const show = menuFilter === 'All' ? names : names.filter((g) => g === menuFilter);
  const chips = '<button class="fchip' + (menuFilter === 'All' ? ' on' : '') + '" data-filter="All">All</button>' +
    names.map((n) => '<button class="fchip' + (n === menuFilter ? ' on' : '') + '" data-filter="' + n + '">' + ic(GICON[n]) + n + '</button>').join('');
  let html = pagehead('Fresh daily · 12 noon to 10pm', 'Our Menu', 'Native, Continental, Snacks and Drinks. Plates are priced all-in, and takeaway packs are added for you.') +
    '<div class="filters"><div class="wrapx fin">' + chips + '</div></div><div class="inner" style="padding-top:18px"><div class="wrapx">' +
    weatherBanner() + (flash ? '<div class="wbanner">' + esc(flash) + '</div>' : '');
  show.forEach((g) => {
    const list = items.filter((i) => i.grp === g && !i.kind && !i.plate_for);
    const secs = new Map();
    list.forEach((i) => { const s = i.section || 'Other'; if (!secs.has(s)) secs.set(s, []); secs.get(s).push(i); });
    const order = SEC_ORDER[g] || [];
    const keys = [...secs.keys()].sort((a, b) => { const x = order.indexOf(a), y = order.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
    html += '<section class="group" id="g-' + g.toLowerCase() + '"><h2 class="gtitle"><span class="gi">' + ic(GICON[g]) + '</span>' + g + '<small>' + GBLURB[g] + '</small></h2><div class="grid">';
    if (g === 'Native') html += plateCard('soup') + plateCard('banga');
    keys.forEach((k) => {
      html += '<div class="card' + (g === 'Drinks' || g === 'Snacks' ? ' gold' : '') + '"><h3 class="ctitle">' + esc(k) + '</h3>' + (HINTS[k] ? '<p class="hint">' + HINTS[k] + '</p>' : '') + secs.get(k).map(itemRow).join('') + '</div>';
    });
    html += '</div></section>';
  });
  html += '</div></div>';
  $('main').innerHTML = html;
}

/* ---------- plate builder ---------- */
const adj = (obj, id, d) => { obj[id] = (obj[id] || 0) + d; if (obj[id] <= 0) delete obj[id]; };
function openBuilder(kind) {
  const list = items.filter((i) => i.kind === kind);
  if (!list.length) return;
  builder = { kind, soupId: list[0].id, protein: 'meats', sw: ['Eba', 'Eba'], extras: {}, drinks: {} };
  renderSheet();
}
function renderSheet() {
  const el = $('sheet');
  if (!builder) { el.innerHTML = ''; document.body.classList.remove('lock'); return; }
  document.body.classList.add('lock');
  const old = el.querySelector('.sh-body');
  const keep = old ? old.scrollTop : 0;
  const b = builder, isSoup = b.kind === 'soup', now = nowLagos();
  const bases = items.filter((i) => i.kind === b.kind);
  const cur = byId(b.soupId);
  const unit = plateUnit({ itemId: b.soupId, protein: b.protein, extras: b.extras });
  const exTotal = Object.entries(b.extras).reduce((a, [id, q]) => a + (byId(id) ? byId(id).price * q : 0), 0);
  const drTotal = Object.entries(b.drinks).reduce((a, [id, q]) => a + (byId(id) ? byId(id).price * q : 0), 0);
  const total = unit + drTotal + PACK;
  const open = cur ? isOpen(cur, now) : false;
  let n = 0;
  let h = '<div class="sheet-bg" data-bclose="1"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="Build your plate"><div class="sh-head"><div><p class="eyebrow" style="margin-bottom:6px">Build your plate</p><h2>' + (isSoup ? 'Soup Plate' : 'Banga Rice Plate') + '</h2></div><button class="sh-x" data-bclose="1" aria-label="Close">×</button></div><div class="sh-body">';
  if (isSoup) {
    n++;
    h += '<h3 class="sh-h">' + n + '. Choose your soup</h3><div class="opts">' + bases.map((s) => '<button class="opt' + (s.id == b.soupId ? ' on' : '') + '" data-bsoup="' + s.id + '"><span>' + esc(s.name.replace(/ Soup$/, '')) + '</span><small>' + naira(s.price) + '</small></button>').join('') + '</div>';
  }
  n++;
  h += '<h3 class="sh-h">' + n + '. Your protein</h3><div class="opts">' + [['meats', 'Two meats', 'Included'], ['fish', 'Fried fish', 'Instead of the meats'], ['catfish', 'Dried catfish', 'Instead of the meats']].map((o) => '<button class="opt' + (b.protein === o[0] ? ' on' : '') + '" data-bprot="' + o[0] + '"><span>' + o[1] + '</span><small>' + o[2] + '</small><small>Plate ' + naira(plateUnit({ itemId: b.soupId, protein: o[0], extras: {} })) + '</small></button>').join('') + '</div>';
  if (isSoup) {
    n++;
    h += '<h3 class="sh-h">' + n + '. Your two swallows</h3>' + [0, 1].map((k) => '<div class="swrow"><b>Swallow ' + (k + 1) + '</b><div class="opts">' + SWALLOWS.map((s) => '<button class="opt' + (b.sw[k] === s ? ' on' : '') + '" data-bsw="' + k + '" data-bv="' + s + '"><span>' + s + '</span></button>').join('') + '</div></div>').join('');
  }
  const addons = items.filter((i) => i.plate_for === b.kind);
  if (addons.length) {
    n++;
    h += '<h3 class="sh-h">' + n + '. Add-ons (optional)</h3>' + addons.map((a) => {
      const q = b.extras[a.id] || 0;
      return '<div class="addrow' + (q ? ' on' : '') + '"><div><b>' + esc(a.name) + '</b><div class="note">+' + naira(a.price) + '</div></div><div class="qty">' + (q ? '<button class="sq" data-bx="' + a.id + '" data-d="-1" aria-label="Remove one">−</button><span class="n">' + q + '</span>' : '') + '<button class="' + (q ? 'sq plus' : 'add') + '" data-bx="' + a.id + '" data-d="1" aria-label="Add one">' + (q ? '+' : 'Add') + '</button></div></div>';
    }).join('');
  }
  const drinks = ['Bottle Water', 'Sprite (Can)', 'Fanta (Can)', 'Coke (Can)', 'Tiger Nut Drink (Small)'].map(byName).filter(Boolean);
  if (drinks.length) {
    n++;
    h += '<h3 class="sh-h">' + n + '. Add a chilled drink</h3><div class="drinkrow">' + drinks.map((d) => {
      const q = b.drinks[d.id] || 0;
      return '<div class="dk' + (q ? ' on' : '') + '"><b>' + esc(d.name) + '</b><div class="note">' + naira(d.price) + '</div><div class="qty" style="margin:10px 0 0">' + (q ? '<button class="sq" data-bdr="' + d.id + '" data-d="-1" aria-label="Remove one">−</button><span class="n">' + q + '</span>' : '') + '<button class="' + (q ? 'sq plus' : 'add') + '" data-bdr="' + d.id + '" data-d="1" aria-label="Add one">' + (q ? '+' : 'Add') + '</button></div></div>';
    }).join('') + '</div>';
  }
  h += '</div><div class="sh-foot"><p class="sh-sum">Plate ' + naira(unit - exTotal) + (exTotal ? ' · Add-ons ' + naira(exTotal) : '') + (drTotal ? ' · Drinks ' + naira(drTotal) : '') + ' · Takeaway pack ' + naira(PACK) + '</p><button class="btn pink" style="width:100%" data-badd="1"' + (open ? '' : ' disabled') + '>' + (open ? 'Add to cart · ' + naira(total) : 'Not available right now') + '</button></div></div>';
  el.innerHTML = h;
  const nb = el.querySelector('.sh-body');
  if (nb) nb.scrollTop = keep;
}
function addBuilt() {
  const b = builder;
  const it = byId(b.soupId);
  if (!it || !isOpen(it, nowLagos())) return;
  cart.plates.push({ uid: 'p' + Date.now() + Math.random().toString(36).slice(2, 6), itemId: it.id, protein: b.protein, sw: b.sw.slice(), extras: Object.assign({}, b.extras), qty: 1 });
  Object.entries(b.drinks).forEach(([id, q]) => { if (q > 0) cart.items[id] = (cart.items[id] || 0) + q; });
  builder = null;
  saveCart();
  flash = 'Plate added to your cart.';
  renderSheet();
  rerender();
}

/* ---------- checkout ---------- */
function renderCheckout() {
  const ids = Object.keys(cart.items);
  let body;
  if (!ids.length && !cart.plates.length) {
    body = '<div class="card empty"><h2 class="ctitle" style="border:0">Your cart is empty</h2><p>Add something tasty from the menu.</p><a class="btn pink" href="menu.html#all">Browse the menu</a></div>';
  } else {
    const packs = packCount(), food = foodTotal();
    const zone = zones.find((z) => z.id == zoneId);
    const delivery = fulfil === 'delivery';
    const fee = delivery && zone ? zone.fee : 0;
    const total = food + packs * PACK + fee;
    const now = nowLagos();
    const plateRows = cart.plates.map((p) => '<div class="item"><div class="line"><span class="nm">' + esc(plateTitle(p)) + '</span><span class="dots"></span><span class="pr">' + naira(plateUnit(p) * p.qty) + '</span></div><div class="desc">' + esc(plateDetail(p)) + '</div><div class="sub"><span class="note">' + naira(plateUnit(p)) + ' each</span><div class="qty"><button class="sq" data-pl="' + p.uid + '" data-d="-1" aria-label="Remove one">−</button><span class="n">' + p.qty + '</span><button class="sq plus" data-pl="' + p.uid + '" data-d="1" aria-label="Add one">+</button></div></div></div>').join('');
    const rows = ids.map((id) => {
      const i = byId(id);
      return '<div class="item"><div class="line"><span class="nm">' + esc(i.name) + '</span><span class="dots"></span><span class="pr">' + naira(i.price * cart.items[id]) + '</span></div><div class="sub"><span class="note">' + naira(i.price) + ' each</span><div class="qty">' + qtyControls(i, cart.items[id], isOpen(i, now) ? '' : ' disabled') + '</div></div></div>';
    }).join('');
    const hasDrink = ids.some((id) => byId(id).category === 'drink');
    const drinkCard = hasDrink ? '' : '<div class="card"><h2 class="ctitle">Add a chilled drink</h2>' + ['Bottle Water', 'Sprite (Can)', 'Fanta (Can)', 'Coke (Can)'].map(byName).filter(Boolean).map((d) => '<div class="item"><div class="line"><span class="nm">' + esc(d.name) + '</span><span class="dots"></span><span class="pr">' + naira(d.price) + '</span></div><div class="sub"><div class="qty">' + qtyControls(d, 0, '') + '</div></div></div>').join('') + '</div>';
    const feeText = !delivery ? 'Free' : zone ? naira(fee) : 'Choose your area';
    body = '<div class="twocol"><div class="card sum"><h2 class="ctitle">Your order</h2>' + plateRows + rows +
      (packs ? '<div class="line" style="padding-top:12px"><span class="nm">Takeaway ' + (packs === 1 ? 'pack' : 'packs') + ' × ' + packs + '</span><span class="dots"></span><span class="pr">' + naira(packs * PACK) + '</span></div>' : '') +
      '<div class="line"><span class="nm">Delivery fee' + (delivery && zone ? ' · ' + esc(zone.name) : '') + '</span><span class="dots"></span><span class="pr">' + feeText + '</span></div>' +
      '<div class="line total"><span class="nm">Total</span><span class="dots"></span><span class="pr">' + naira(total) + '</span></div></div>' +
      '<div class="card gold"><h2 class="ctitle">Delivery or pickup</h2><div class="goals" style="margin-top:14px"><button class="fchip' + (delivery ? ' on' : '') + '" data-ful="delivery">Delivery</button><button class="fchip' + (!delivery ? ' on' : '') + '" data-ful="pickup">Pickup · free</button></div>' +
      (delivery
        ? (zones.length
          ? '<label class="field"><span>Your area</span><select id="f-zone"><option value="">Choose your area</option>' + zones.map((z) => '<option value="' + z.id + '"' + (z.id == zoneId ? ' selected' : '') + '>' + esc(z.name) + ' · ' + naira(z.fee) + '</option>').join('') + '</select></label><p class="note">The delivery fee depends on your area.</p>'
          : '<p class="msg bad">Delivery areas could not be loaded. Please refresh the page.</p>')
        : '<p class="note">Collect from our kitchen in Ugbomro, Warri.</p>') +
      '<p style="margin-top:18px"><button class="btn pink" disabled>Pay online (coming soon)</button></p></div>' + drinkCard + '</div>';
  }
  $('main').innerHTML = pagehead('Almost there', 'Checkout', '') + inner(body);
}

/* ---------- meal planner ---------- */
function resolve(entries) {
  const out = [];
  for (const e of entries) {
    if (typeof e === 'string') {
      const i = byName(e);
      if (!i) return [];
      out.push({ type: 'item', item: i });
    } else {
      const it = items.find((x) => x.name === e.plate && x.kind);
      if (!it) return [];
      out.push({ type: 'plate', spec: { uid: '', itemId: it.id, protein: e.protein, sw: e.sw.slice(), extras: {}, qty: 1 } });
    }
  }
  const drink = weather && weather.mode === 'hot' ? byName('Tiger Nut Drink (Small)') : null;
  if (drink) out.push({ type: 'item', item: drink });
  return out;
}
function pickCombo(list, d) {
  for (let k = 0; k < list.length; k++) { const r = resolve(list[(d + k) % list.length]); if (r.length) return r; }
  return [];
}
const comboPacks = (r) => r.reduce((a, l) => a + (l.type === 'plate' ? 1 : needsPack(l.item) ? 1 : 0), 0);
const comboSum = (r) => r.reduce((a, l) => a + (l.type === 'plate' ? plateUnit(l.spec) : l.item.price), 0) + comboPacks(r) * PACK;
const comboName = (r) => r.map((l) => l.type === 'plate' ? plateTitle(l.spec) + ' (' + plateDetail(l.spec) + ')' : l.item.name).join(' + ');
function planRow(title, r) {
  if (!r.length) return '<div class="tx"><b>' + title + '</b><div class="note">Coming soon</div></div>';
  planCache.push(r);
  return '<div class="tx"><div class="line"><span class="nm">' + title + '</span><span class="dots"></span><span class="pr">' + naira(comboSum(r)) + '</span></div>' +
    '<div class="desc">' + esc(comboName(r)) + (comboPacks(r) ? ' · includes takeaway pack' : '') + '</div>' +
    '<div class="sub"><div class="qty"><button class="add" data-pc="' + (planCache.length - 1) + '">Add to cart</button></div></div></div>';
}
function renderPlan() {
  planCache = [];
  const now = nowLagos();
  const today = Math.max(0, DAYS.indexOf(new Date().toLocaleDateString('en-GB', { timeZone: 'Africa/Lagos', weekday: 'long' })));
  const slot = now < '17:00' ? 'L' : 'D';
  const tips = [];
  const goat = byName('Goat Meat Pepper Soup'), banga = items.find((i) => i.kind === 'banga');
  if (goat) tips.push(isOpen(goat, now) ? 'Goat meat pepper soup is available now, until 10pm.' : 'Goat meat pepper soup is served from 7pm to 10pm.');
  if (banga && isOpen(banga, now)) tips.push('Banga rice is available until 5pm.');
  if (weather && weather.mode === 'cold') tips.push('It is cool in Warri today. A hot soup plate is a good choice.');
  if (weather && weather.mode === 'hot') tips.push('It is hot in Warri today. Add a chilled drink to your meal.');
  if (!isShopOpen()) tips.push('We are closed right now. We take orders from 12 noon to 10pm.');
  const sug = pickCombo(PLANS[goal][slot], today);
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
  let added = 0, skipped = 0;
  list.forEach((l) => {
    if (l.type === 'item') {
      if (isOpen(l.item, now)) { cart.items[l.item.id] = (cart.items[l.item.id] || 0) + 1; added++; } else skipped++;
    } else {
      const it = byId(l.spec.itemId);
      if (it && isOpen(it, now)) { cart.plates.push(Object.assign({}, l.spec, { uid: 'p' + Date.now() + Math.random().toString(36).slice(2, 6) })); added++; } else skipped++;
    }
  });
  enforce(); saveCart();
  if (added) { location.href = 'checkout.html'; return; }
  flash = 'Nothing could be added. Those items are not available at this time.';
  rerender();
}

/* ---------- accounts ---------- */
const normPhone = (p) => {
  p = p.replace(/[\s()-]/g, '');
  if (p.startsWith('+')) return p;
  if (p.startsWith('234')) return '+' + p;
  if (p.startsWith('0')) return '+234' + p.slice(1);
  return '+234' + p;
};
const friendly = (m) => /provider|disabled|not enabled|unsupported/i.test(m || '') ? 'Sign-in by SMS is not switched on yet. Please check back soon.' : (m || 'Something went wrong. Try again.');

async function refreshUser() {
  if (!db) return;
  const { data } = await db.auth.getSession();
  user = data.session ? data.session.user : null;
  profile = null;
  if (user) {
    const r = await db.from('profiles').select('name, avatar, referral_code').eq('id', user.id).maybeSingle();
    profile = r.data || null;
  }
}

function renderAccount() {
  let body;
  if (!user) {
    const msg = auth.msg ? '<p class="msg' + (auth.bad ? ' bad' : '') + '">' + esc(auth.msg) + '</p>' : '';
    const form = auth.step === 1
      ? '<div class="card"><h2 class="ctitle">Sign up or log in</h2><p>New here? Add your name. Already a customer? Just enter your phone number.</p>' +
        '<label class="field"><span>Your name (new customers)</span><input id="f-name" autocomplete="name" placeholder="e.g. Amaka Obi"></label>' +
        '<label class="field"><span>Phone number</span><input id="f-phone" type="tel" autocomplete="tel" placeholder="0813 000 0000"></label>' +
        '<label class="field"><span>Referral code (if a friend invited you)</span><input id="f-ref" value="' + esc(refParam) + '" autocapitalize="off"></label>' +
        msg + '<button class="btn pink" data-act="send">Send my code</button></div>'
      : '<div class="card"><h2 class="ctitle">Enter your code</h2><p>We sent a code by SMS to <b>' + esc(auth.phone) + '</b>.</p>' +
        '<label class="field"><span>6-digit code</span><input id="f-code" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></label>' + msg +
        '<div class="actions"><button class="btn pink" data-act="verify">Confirm</button><button class="btn outline" data-act="back">Use another number</button></div></div>';
    body = '<div class="twocol">' + form + '<div class="card gold"><h2 class="ctitle">Why join?</h2><ul class="plain"><li>Earn 10% food credit when friends order.</li><li>Get a free treat after 3 orders in a week.</li><li>Pick an avatar and get meal plans for your goals.</li><li>Order for loved ones and rate your meals.</li></ul></div></div>';
  } else {
    const name = (profile && profile.name) || '';
    body = '<div class="twocol"><div class="card"><h2 class="ctitle">My account</h2><div class="me" style="margin-top:14px"><div class="bigav">' + esc((profile && profile.avatar) || '🙂') + '</div><div><b>' + esc(name || 'Add your name below') + '</b><div class="note">+' + esc((user.phone || '').replace('+', '')) + '</div></div></div>' +
      '<p class="note" style="margin-top:16px">Pick an avatar</p><div class="avs">' + AVATARS.map((a) => '<button class="av' + (profile && profile.avatar === a ? ' on' : '') + '" data-av="' + a + '" aria-label="Choose avatar ' + a + '">' + a + '</button>').join('') + '</div>' +
      '<label class="field"><span>Your name</span><input id="f-myname" value="' + esc(name) + '"></label>' +
      (auth.msg ? '<p class="msg' + (auth.bad ? ' bad' : ' good') + '">' + esc(auth.msg) + '</p>' : '') +
      '<div class="actions"><button class="btn pink" data-act="savename">Save name</button><button class="btn outline" data-act="logout">Log out</button></div></div>' +
      '<div class="card gold"><h2 class="ctitle">Quick links</h2><div class="actions"><a class="btn outline" href="wallet.html">My wallet</a><a class="btn outline" href="refer.html">Refer friends</a><a class="btn outline" href="plan.html">Meal plan</a></div></div></div>';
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
  draw('<div class="twocol"><div class="card gold"><h2 class="ctitle">Food credit</h2><div class="balance"><div class="note">Your balance</div><div class="big">' + naira(bal) + '</div>' +
    '<div class="meter"><i style="width:' + pct + '%"></i></div><div>' + (left > 0 ? naira(left) + ' more to unlock. You can use credit on food once you reach ₦3,000.' : 'You can use your credit to pay for your next meal.') + '</div></div>' +
    '<p class="note">Food credit can only be spent on food. It cannot be withdrawn as cash.</p></div>' +
    '<div class="card"><h2 class="ctitle">Weekly treat</h2><p style="margin:14px 0 0"><b>' + Math.min(orders, 3) + ' of 3 orders this week</b></p><div class="dotsrow">' + [0, 1, 2].map((i) => '<div class="dt' + (orders > i ? ' f' : '') + '"></div>').join('') + '</div>' +
    '<p class="note">Any 3 orders in a week earns a free hotdog with a chilled Sprite, or two meat pies.</p></div></div>' +
    '<div class="card" style="margin-top:20px"><h2 class="ctitle">History</h2>' +
    (txs.length ? txs.map((x) => '<div class="tx line"><span class="nm">' + (labels[x.type] || x.type) + '<div class="note">' + fmtDate(x.created_at) + '</div></span><span class="dots"></span><span class="pr' + (x.amount > 0 ? ' good' : '') + '">' + (x.amount > 0 ? '+' : '−') + naira(Math.abs(x.amount)) + '</span></div>').join('') : '<p>No activity yet. Share your link and earn when friends order.</p>') + '</div>');
}

async function renderRefer() {
  const draw = (body) => { $('main').innerHTML = pagehead('Share the Swieetz experience', 'Refer and earn', 'Earn 10% of the food value of every order your friends place, for as long as they keep ordering.') + inner(body); };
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
    '<li><b>Pick your food.</b> The menu is split into Native, Continental, Snacks and Drinks. We take orders from 12 noon to 10pm.</li>' +
    '<li><b>Build your plate.</b> A soup plate is ₦2,500 (₦3,000 for vegetable soup) with any soup, two meats and two swallows, Eba or Akpu (Fufu). Swap the meats for fried fish or dried catfish, and add extra swallows or proteins. Banga rice is ₦2,500 with two meats, and Abacha is ₦3,500 with a rounded fish.</li>' +
    '<li><b>Delivery or pickup.</b> Delivery costs ₦1,200 in Ugbomro and Iteregbi, ₦1,500 in Okuokoko and UTI, and ₦2,000 in Otokutu, DSc roundabout, PTI, Osubi and Alegbo. Pickup has no delivery fee: collect from our kitchen in Ugbomro, Warri.</li>' +
    '<li><b>Takeaway packs.</b> Each plate of food comes in a takeaway pack for ₦300, added for you automatically. Snacks and drinks do not need one.</li>' +
    '<li><b>Pay online.</b> You get a message at each stage: being prepared, on the way and delivered.</li>' +
    '<li><b>Follow your rider.</b> See where your rider is on the map until the food reaches you.</li>' +
    '<li><b>Rate your order.</b> Once your food is delivered, leave stars and a short comment. Reviews show your first name only.</li></ol></div>' +
    '<div class="card gold"><h2 class="ctitle">Signing up</h2><ol class="steps"><li>Open the Account page and enter your phone number.</li><li>Type in the code we send by SMS. One account per phone number.</li><li>Add your name and pick an avatar.</li><li>Invited by a friend? Open their link or type their referral code so they earn from your orders.</li></ol></div>' +
    '<div class="card"><h2 class="ctitle">Bonuses</h2><ul class="plain">' +
    '<li><b>Refer and earn.</b> Share your personal link. You get 10% of the food value of every order your referrals place, for as long as they keep ordering.</li>' +
    '<li><b>Food credit.</b> Your earnings are food credit, not cash. Once you reach ₦3,000 you can use it to pay for a meal.</li>' +
    '<li><b>Weekly treat.</b> Place any 3 orders in a week, however far apart, and choose a free hotdog with a chilled Sprite, or two meat pies.</li>' +
    '<li><b>Order for someone you love.</b> People who are not on Swieetz do not earn bonuses from these orders, but the order still counts toward your weekly treat.</li>' +
    '<li>You cannot refer yourself.</li></ul></div>' +
    '<div class="card gold"><h2 class="ctitle">Is it safe?</h2><ul class="plain"><li>Payments go through a trusted payment partner. We never store your card details.</li><li>Your orders, credit and account changes are recorded, so any problem can be checked.</li></ul></div>' +
    '<div class="card"><h2 class="ctitle">Need help?</h2><p>Call or message us on WhatsApp: <a href="https://wa.me/2348135385076" style="font-weight:700">08135385076</a>. We are in Ugbomro, Warri.</p><p><i>' + PHRASE + '.</i></p></div></div>');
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
const RENDER = { home: renderHome, menu: renderMenu, plan: renderPlan, wallet: renderWallet, refer: renderRefer, account: renderAccount, how: renderHow, reviews: renderReviews, checkout: renderCheckout };
function rerender() {
  const y = window.scrollY;
  RENDER[PAGE]();
  updateHeader();
  window.scrollTo(0, y);
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && builder) { builder = null; renderSheet(); } });

document.addEventListener('change', (e) => {
  if (e.target.id === 'f-zone') { zoneId = e.target.value || null; ls.set('swz_zone', zoneId || ''); rerender(); }
});

document.addEventListener('click', async (e) => {
  const t = e.target.closest ? (e.target.closest('[data-id],[data-filter],[data-ful],[data-goal],[data-pc],[data-av],[data-act],[data-build],[data-bclose],[data-bsoup],[data-bprot],[data-bsw],[data-bx],[data-bdr],[data-badd],[data-pl]') || e.target) : e.target;
  const g = (k) => t.getAttribute && t.getAttribute(k);
  if (g('data-build')) { openBuilder(g('data-build')); return; }
  if (g('data-bclose')) { builder = null; renderSheet(); return; }
  if (builder) {
    if (g('data-bsoup')) { builder.soupId = +g('data-bsoup'); renderSheet(); return; }
    if (g('data-bprot')) { builder.protein = g('data-bprot'); renderSheet(); return; }
    if (g('data-bsw') != null) { builder.sw[+g('data-bsw')] = g('data-bv'); renderSheet(); return; }
    if (g('data-bx')) { adj(builder.extras, g('data-bx'), +g('data-d')); renderSheet(); return; }
    if (g('data-bdr')) { adj(builder.drinks, g('data-bdr'), +g('data-d')); renderSheet(); return; }
    if (g('data-badd')) { addBuilt(); return; }
  }
  if (g('data-pl')) { changePlate(g('data-pl'), +g('data-d')); return; }
  if (g('data-id')) { change(g('data-id'), +g('data-d')); return; }
  if (g('data-filter')) { menuFilter = g('data-filter'); history.replaceState(null, '', menuFilter === 'All' ? 'menu.html' : 'menu.html#' + menuFilter.toLowerCase()); rerender(); return; }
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
  if (act === 'send') {
    const name = $('f-name').value.trim(), ref = $('f-ref').value.trim();
    const phone = normPhone($('f-phone').value);
    if (!/^\+\d{10,15}$/.test(phone)) { auth.msg = 'Enter a valid phone number.'; auth.bad = true; rerender(); return; }
    t.disabled = true;
    const r = await db.auth.signInWithOtp({ phone, options: { data: { name, referral_code: ref } } });
    if (r.error) { auth.msg = friendly(r.error.message); auth.bad = true; } else { auth = { step: 2, phone, msg: '', bad: false }; }
    rerender();
  }
  if (act === 'verify') {
    const token = $('f-code').value.trim();
    t.disabled = true;
    const r = await db.auth.verifyOtp({ phone: auth.phone, token, type: 'sms' });
    if (r.error) { auth.msg = friendly(r.error.message); auth.bad = true; rerender(); }
    else { auth = { step: 1, phone: '', msg: '', bad: false }; await refreshUser(); rerender(); }
  }
  if (act === 'back') { auth = { step: 1, phone: '', msg: '', bad: false }; rerender(); }
  if (act === 'savename') {
    const name = $('f-myname').value.trim();
    const r = await db.from('profiles').update({ name }).eq('id', user.id);
    if (!r.error && profile) profile.name = name;
    auth.msg = r.error ? r.error.message : 'Saved.'; auth.bad = !!r.error;
    rerender();
  }
  if (act === 'logout') { await db.auth.signOut(); auth = { step: 1, phone: '', msg: '', bad: false }; }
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
  try { const zr = await db.from('delivery_zones').select('id, name, fee').order('fee').order('name'); zones = zr.data || []; } catch (e) {}
  sanitizeCart();
  rerender();
  try {
    const r = await fetch('/.netlify/functions/weather');
    if (r.ok) { weather = await r.json(); if (['home', 'menu', 'plan'].includes(PAGE)) rerender(); }
  } catch (e) {}
}
boot();
})();
