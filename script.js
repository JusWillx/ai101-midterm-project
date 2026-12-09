const PAINTS = {
  black: { label: 'Jet Black', hex: '#15181e', alpha: 0.88, surcharge: 0 },
  red: { label: 'Racing Red', hex: '#c51b26', alpha: 0.78, surcharge: 600 },
  blue: { label: 'Electric Blue', hex: '#1a7dff', alpha: 0.76, surcharge: 750 }
};

const CARS = {
  shelby: {
    key: 'shelby',
    brand: 'FORD PERFORMANCE',
    title: 'SHELBY GT500',
    display: 'Shelby GT500',
    kicker: 'FEATURED MODEL / READY TO BUILD',
    desc: 'American muscle with three realistic appearance packages. Wheels, spoiler, and aero all change through complete package renders.',
    stats: { power: '760', accel: '3.3s', speed: '180' },
    packages: {
      street: { label: 'Street', price: 0, tagline: 'Street styling with dark performance wheels and subtle aero.', wheels: 'Dark multi-spoke', spoiler: 'Subtle lip spoiler', aero: 'Street aero', thumb: 'Dark wheels · Lip spoiler' },
      sport: { label: 'Sport', price: 4200, tagline: 'Machined performance rims and a raised wing for a sharper show build.', wheels: 'Machined split-spoke', spoiler: 'Raised sport wing', aero: 'Sport splitter + skirts', thumb: 'Machined rims · Raised wing' },
      track: { label: 'Track', price: 7800, tagline: 'Track-ready forged wheels, big wing, and aggressive aerodynamic hardware.', wheels: 'Forged track wheels', spoiler: 'Large fixed track wing', aero: 'Full track aero', thumb: 'Track wheels · Full aero' }
    }
  },
  gtr: {
    key: 'gtr',
    brand: 'NISSAN NISMO STYLE',
    title: 'NISSAN GT-R R35',
    display: 'Nissan GT-R R35',
    kicker: 'GODZILLA / READY TO BUILD',
    desc: 'The GT-R R35 brings all-wheel-drive performance and three increasingly aggressive package looks to the VRT Garage studio.',
    stats: { power: '565', accel: '2.9s', speed: '196' },
    packages: {
      street: { label: 'Street', price: 0, tagline: 'Factory-style GT-R attitude with dark wheels and clean street aero.', wheels: 'Dark street wheels', spoiler: 'Factory-style rear spoiler', aero: 'Street aero', thumb: 'Dark wheels · Street spoiler' },
      sport: { label: 'Sport', price: 4600, tagline: 'A more aggressive GT-R with brighter wheels, bigger wing, and sharper aero.', wheels: 'Machined forged wheels', spoiler: 'Raised sport wing', aero: 'Sport splitter + skirts', thumb: 'Bright rims · Raised wing' },
      track: { label: 'Track', price: 8600, tagline: 'The most extreme GT-R look with a large track wing and full carbon aero.', wheels: 'Forged track wheels', spoiler: 'Large GT wing', aero: 'Full carbon track aero', thumb: 'Track wheels · Full aero' }
    }
  },
  supra: {
    key: 'supra',
    brand: 'TOYOTA GAZOO STYLE',
    title: 'TOYOTA GR SUPRA',
    display: 'Toyota GR Supra',
    kicker: 'MODERN COUPE / READY TO BUILD',
    desc: 'The GR Supra rounds out the lineup with sleek body lines, wing packages, and body-only paint changes.',
    stats: { power: '382', accel: '3.9s', speed: '155' },
    packages: {
      street: { label: 'Street', price: 0, tagline: 'A clean Supra street build with dark wheels and subtle factory-style aero.', wheels: 'Dark street wheels', spoiler: 'Street spoiler', aero: 'Street aero', thumb: 'Dark wheels · Street spoiler' },
      sport: { label: 'Sport', price: 3900, tagline: 'The GR Supra Sport package adds machined wheels, a larger wing, and sharper side aero.', wheels: 'Machined performance wheels', spoiler: 'Raised sport wing', aero: 'Sport splitter + skirts', thumb: 'Machined rims · Raised wing' },
      track: { label: 'Track', price: 7200, tagline: 'The Track package pushes the Supra into a full aero build with a large wing and forged wheels.', wheels: 'Forged track wheels', spoiler: 'Large fixed track wing', aero: 'Full track aero', thumb: 'Track wheels · Full aero' }
    }
  }
};

const STORAGE_KEY = 'vrtgarage_multicar_builds_v2';
const ACTIVE_KEY = 'vrtgarage_multicar_active_v2';
const PACKAGE_ORDER = ['street', 'sport', 'track'];
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const state = { car: 'shelby', color: 'black', package: 'street' };
const imageCache = new Map();
let toastTimeout;

function asset(car = state.car, pkg = state.package, color = state.color) { return `assets/${car}-${color}-${pkg}.webp`; }
function money(value) { return '$' + value.toLocaleString('en-US'); }
function showToast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove('show'), 3200);
}
function safeRead(key, fallback) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } }
function safeWrite(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } }
function validState(value) { return value && CARS[value.car] && PAINTS[value.color] && CARS[value.car].packages[value.package]; }
function getBuilds() {
  const data = safeRead(STORAGE_KEY, []);
  return Array.isArray(data) ? data.filter(validState) : [];
}
function setBuilds(data) { return safeWrite(STORAGE_KEY, data); }
function getImage(path) { return imageCache.get(path); }

function loadImages() {
  const allPaths = [];
  Object.keys(CARS).forEach(car => PACKAGE_ORDER.forEach(pkg => Object.keys(PAINTS).forEach(color => allPaths.push(asset(car,pkg,color)))));
  return Promise.all(allPaths.map(path => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => { imageCache.set(path, img); resolve(); };
    img.onerror = reject;
    img.src = path;
  })));
}

function setSelectedButtons(selector, attr, activeValue) {
  $$(selector).forEach(btn => {
    const active = btn.dataset[attr] === activeValue;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function updateShowroom() {
  const car = CARS[state.car];
  setSelectedButtons('.car-card', 'car', state.car);
  $('#showroom-kicker').textContent = car.kicker;
  $('#showroom-detail-title').textContent = car.display;
  $('#showroom-detail-text').textContent = car.desc;
}

function updateTabs() { setSelectedButtons('.car-tab', 'car', state.car); }

function renderThumbnails() {
  const root = $('#preview-thumbs');
  root.replaceChildren();
  const car = CARS[state.car];
  PACKAGE_ORDER.forEach(key => {
    const pkg = car.packages[key];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'preview-thumb' + (key === state.package ? ' active' : '');
    button.setAttribute('aria-pressed', String(key === state.package));
    button.dataset.package = key;
    const img = document.createElement('img');
    img.src = asset(state.car,key,state.color);
    img.alt = `${car.display} ${pkg.label} package preview`;
    img.loading = 'lazy';
    const title = document.createElement('strong');
    title.textContent = pkg.label.toUpperCase();
    const sub = document.createElement('span');
    sub.textContent = pkg.thumb;
    button.append(img, title, sub);
    button.addEventListener('click', () => changePackage(key));
    root.append(button);
  });
}

function renderPreview() {
  const image = $('#main-car-image');
  image.src = asset();
  image.alt = `${PAINTS[state.color].label} ${CARS[state.car].display} ${CARS[state.car].packages[state.package].label} package concept render`;
}

function updateTextAndSummary() {
  const car = CARS[state.car];
  const pkg = car.packages[state.package];
  const paint = PAINTS[state.color];

  $('#car-brand-kicker').textContent = car.brand;
  const titleHtml = car.title.includes(' ') ? car.title.replace(/ (GT500|R35|SUPRA|GT-R R35|GR SUPRA)$/, ' <span>$1</span>') : car.title;
  $('#car-title').innerHTML = state.car === 'shelby' ? 'SHELBY <span>GT500</span>' : state.car === 'gtr' ? 'NISSAN <span>GT-R R35</span>' : 'TOYOTA <span>GR SUPRA</span>';
  $('#build-tagline').textContent = pkg.tagline;
  $('#stat-power').textContent = car.stats.power;
  $('#stat-accel').textContent = car.stats.accel;
  $('#stat-speed').textContent = car.stats.speed;
  $('#paint-name').textContent = paint.label;
  $('#package-name').textContent = pkg.label;
  $('#preview-status').textContent = `${paint.label} / ${pkg.label}`.toUpperCase();
  $('#summary-car').textContent = car.display;
  $('#summary-paint').textContent = paint.label;
  $('#summary-wheels').textContent = pkg.wheels;
  $('#summary-spoiler').textContent = pkg.spoiler;
  $('#summary-aero').textContent = pkg.aero;
  $('#summary-package').textContent = pkg.label;
  $('#summary-total').textContent = money(paint.surcharge + pkg.price);
  $('#pkg-street-copy').textContent = car.packages.street.thumb;
  $('#pkg-sport-copy').textContent = car.packages.sport.thumb;
  $('#pkg-track-copy').textContent = car.packages.track.thumb;
  $$('.package-choice').forEach(btn => {
    const key = btn.dataset.package;
    const amount = key === 'street' ? 'INCLUDED' : '+' + money(car.packages[key].price);
    btn.querySelector('em').textContent = amount;
  });
  setSelectedButtons('.color-choice', 'color', state.color);
  setSelectedButtons('.package-choice', 'package', state.package);
  safeWrite(ACTIVE_KEY, state);
  $('#save-status').textContent = '';
}

function updateAll() {
  updateShowroom();
  updateTabs();
  updateTextAndSummary();
  renderThumbnails();
  renderPreview();
}

function changeCar(key) {
  if (!CARS[key]) return;
  state.car = key;
  state.package = 'street';
  updateAll();
}
function changeColor(key) { if (!PAINTS[key]) return; state.color = key; updateAll(); }
function changePackage(key) { if (!CARS[state.car].packages[key]) return; state.package = key; updateAll(); }
function cyclePackage(direction) {
  const index = PACKAGE_ORDER.indexOf(state.package);
  const next = PACKAGE_ORDER[(index + direction + PACKAGE_ORDER.length) % PACKAGE_ORDER.length];
  changePackage(next);
}

function buildPreviewDataURL(carKey, colorKey, packageKey, width = 560, height = 315) {
  const source = getImage(asset(carKey, packageKey, colorKey));
  if (!source) return '';
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d').drawImage(source, 0, 0, width, height);
  return canvas.toDataURL('image/png');
}

function renderGarage() {
  const builds = getBuilds();
  const grid = $('#saved-builds');
  grid.replaceChildren();
  $('#empty-garage').hidden = builds.length > 0;
  $('#garage-count').textContent = `${builds.length} SAVED BUILD${builds.length === 1 ? '' : 'S'}`;
  $('#nav-count').textContent = String(builds.length);

  builds.slice().reverse().forEach(item => {
    const car = CARS[item.car];
    const pkg = car.packages[item.package];
    const card = document.createElement('article');
    card.className = 'garage-card';
    const img = document.createElement('img');
    img.src = buildPreviewDataURL(item.car, item.color, item.package, 560, 315);
    img.alt = `${PAINTS[item.color].label} ${car.display} ${pkg.label} build`;
    const body = document.createElement('div');
    body.className = 'garage-card-body';
    const kicker = document.createElement('small');
    kicker.textContent = `${car.display.toUpperCase()} / SAVED BUILD`;
    const title = document.createElement('h3');
    title.textContent = `${PAINTS[item.color].label} / ${pkg.label}`;
    const description = document.createElement('p');
    description.textContent = `${pkg.wheels} · ${pkg.spoiler} · ${money(PAINTS[item.color].surcharge + pkg.price)} illustrative upgrade estimate`;
    const actions = document.createElement('div');
    actions.className = 'garage-card-actions';
    const load = document.createElement('button');
    load.type = 'button';
    load.textContent = 'LOAD BUILD';
    load.addEventListener('click', () => {
      state.car = item.car; state.color = item.color; state.package = item.package;
      updateAll();
      location.hash = '#customize';
      showToast('Build loaded into the studio.');
    });
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'REMOVE';
    remove.addEventListener('click', () => {
      const next = getBuilds().filter(x => x.id !== item.id);
      if (setBuilds(next)) { renderGarage(); showToast('Build removed from My Garage.'); }
      else showToast('Could not update browser storage.');
    });
    actions.append(load, remove);
    body.append(kicker, title, description, actions);
    card.append(img, body);
    grid.append(card);
  });
}

function saveCurrent() {
  const items = getBuilds();
  if (items.some(x => x.car === state.car && x.color === state.color && x.package === state.package)) {
    $('#save-status').textContent = 'This exact build is already in My Garage.';
    showToast('This build is already saved.');
    return;
  }
  const id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random();
  items.push({ id, car: state.car, color: state.color, package: state.package, savedAt: new Date().toISOString() });
  if (setBuilds(items)) {
    renderGarage();
    $('#save-status').textContent = 'Saved successfully. View it in My Garage.';
    showToast('Build saved to My Garage!');
  } else {
    $('#save-status').textContent = 'Browser storage is unavailable. Try Live Server or enable local storage.';
    showToast('Could not save this build in browser storage.');
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

function downloadCurrentImage() {
  const image = getImage(asset());
  if (!image) { showToast('Image unavailable. Refresh the page and try again.'); return; }
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext('2d').drawImage(image, 0, 0);
  canvas.toBlob(blob => {
    if (!blob) { showToast('Could not export this image.'); return; }
    downloadBlob(blob, `VRT-Garage-${state.car}-${state.color}-${state.package}.png`);
    showToast('Car preview exported as PNG.');
  }, 'image/png');
}

function exportBuilds() {
  const list = getBuilds();
  if (!list.length) { showToast('Save a build before exporting your garage.'); return; }
  const blob = new Blob([JSON.stringify({ name: 'VRT Garage', version: 2, builds: list }, null, 2)], { type: 'application/json' });
  downloadBlob(blob, 'VRT-Garage-My-Builds.json');
  showToast('Garage exported as JSON.');
}

function initNav() {
  const toggle = $('#menu-toggle');
  const nav = $('#site-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function bindEvents() {
  $$('.car-card').forEach(btn => btn.addEventListener('click', () => { changeCar(btn.dataset.car); location.hash = '#customize'; }));
  $$('.car-tab').forEach(btn => btn.addEventListener('click', () => changeCar(btn.dataset.car)));
  $$('.color-choice').forEach(btn => btn.addEventListener('click', () => changeColor(btn.dataset.color)));
  $$('.package-choice').forEach(btn => btn.addEventListener('click', () => changePackage(btn.dataset.package)));
  $('#prev-build').addEventListener('click', () => cyclePackage(-1));
  $('#next-build').addEventListener('click', () => cyclePackage(1));
  $('#save-build').addEventListener('click', saveCurrent);
  $('#download-image').addEventListener('click', downloadCurrentImage);
  $('#export-builds').addEventListener('click', exportBuilds);
  $('#clear-builds').addEventListener('click', () => {
    if (!getBuilds().length) { showToast('Your garage is already empty.'); return; }
    if (confirm('Remove every saved build from My Garage?')) {
      if (setBuilds([])) { renderGarage(); showToast('Garage cleared.'); }
      else showToast('Could not clear browser storage.');
    }
  });
}

async function init() {
  $('#year').textContent = String(new Date().getFullYear());
  initNav();
  const active = safeRead(ACTIVE_KEY, null);
  if (validState(active)) { state.car = active.car; state.color = active.color; state.package = active.package; }
  try {
    await loadImages();
  } catch {
    showToast('Some images could not be loaded. Check that the assets folder is included.');
  }
  bindEvents();
  updateAll();
  renderGarage();
}

init();
