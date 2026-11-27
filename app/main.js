// Fryday's front end: hash routes (#/ list, #/deal/<id> detail), live search,
// category / store / discount filters and sorting. The deals live in deals.js,
// so the page works with no network at all once loaded.

import { deals } from './deals.js';
import { applyFilters, distinctValues } from './filters.js';
import { card, dealRows, detail, notFound } from './views.js';

const app = document.getElementById('app');

const state = {
  q: '',
  category: 'all',
  store: 'all',
  minOff: '0',
  sort: 'best',
};

function option(value, label, selected) {
  return `<option value="${value}"${value === selected ? ' selected' : ''}>${label}</option>`;
}

function controls() {
  const categories = distinctValues(deals, 'category');
  const stores = distinctValues(deals, 'store');
  return `<div class="controls">
    <label class="search">Search
      <input type="search" id="q" placeholder="Search deals, stores, products…" value="${state.q.replace(/"/g, '&quot;')}" autocomplete="off">
    </label>
    <label>Category
      <select id="category">
        ${option('all', 'All categories', state.category)}
        ${categories.map((c) => option(c, c, state.category)).join('')}
      </select>
    </label>
    <label>Store
      <select id="store">
        ${option('all', 'All stores', state.store)}
        ${stores.map((s) => option(s, s, state.store)).join('')}
      </select>
    </label>
    <label>Min. discount
      <select id="minOff">
        ${option('0', 'Any discount', state.minOff)}
        ${option('25', '25% off or more', state.minOff)}
        ${option('40', '40% off or more', state.minOff)}
        ${option('50', '50% off or more', state.minOff)}
      </select>
    </label>
    <label>Sort by
      <select id="sort">
        ${option('best', 'Best deals first', state.sort)}
        ${option('discount', 'Biggest % off', state.sort)}
        ${option('saving', 'Biggest saving ($)', state.sort)}
        ${option('price', 'Lowest price', state.sort)}
      </select>
    </label>
  </div>`;
}

function renderList() {
  const shown = applyFilters(deals, state);
  app.innerHTML = controls()
    + `<p class="count"><strong>${shown.length}</strong> of ${deals.length} deals · checked 27 Nov 2026 · prices in USD</p>`
    + dealRows(shown);
  wireControls();
}

function wireControls() {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minOff = document.getElementById('minOff');
  const sort = document.getElementById('sort');
  // Search re-renders the list in place, keeping focus and the typed text.
  q.addEventListener('input', () => {
    state.q = q.value;
    const shown = applyFilters(deals, state);
    const list = document.querySelector('.deals, .empty');
    const count = document.querySelector('.count');
    if (list) list.outerHTML = dealRows(shown);
    if (count) count.innerHTML = `<strong>${shown.length}</strong> of ${deals.length} deals · checked 27 Nov 2026 · prices in USD`;
  });
  category.addEventListener('change', () => { state.category = category.value; renderList(); });
  store.addEventListener('change', () => { state.store = store.value; renderList(); });
  minOff.addEventListener('change', () => { state.minOff = minOff.value; renderList(); });
  sort.addEventListener('change', () => { state.sort = sort.value; renderList(); });
}

function render() {
  window.__shotReady = false;
  // A list link may carry its filters, e.g. #/?category=Audio&sort=discount,
  // so a filtered view is shareable and linkable.
  const query = location.hash.match(/^#\/\?(.+)$/);
  if (query) {
    const params = new URLSearchParams(query[1]);
    if (params.has('q')) state.q = params.get('q');
    if (params.has('category')) state.category = params.get('category');
    if (params.has('store')) state.store = params.get('store');
    if (params.has('minOff')) state.minOff = params.get('minOff');
    if (params.has('sort')) state.sort = params.get('sort');
  }
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Fryday`;
    app.innerHTML = found ? detail(found) : notFound();
  } else {
    document.title = 'Fryday — Black Friday deals, checked today';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
