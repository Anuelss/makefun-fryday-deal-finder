// HTML templates for the deal list and the single-deal page. All user-visible
// text comes from deals.js; prices are formatted here so every card agrees.

import { discountOf } from './filters.js';

const SIGNAL_LABEL = {
  low: 'New low',
  strong: 'Strong price',
  routine: 'Routine sale',
};

function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function checkedLine(deal) {
  const when = deal.checked.replace('T', ' ').replace('Z', ' UTC');
  return `Checked ${when} · Source: ${esc(deal.source)}`;
}

export function card(deal) {
  const off = discountOf(deal);
  return `<li class="card">
    <div class="chips">
      <span class="chip store">${esc(deal.store)}</span>
      <span class="chip">${esc(deal.category)}</span>
    </div>
    <h2><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h2>
    <div class="prices">
      <span class="sale">${money(deal.price)}</span>
      <span class="was">was ${money(deal.was)}</span>
      <span class="off">${off}% off</span>
    </div>
    <p class="signal ${esc(deal.signal)}">${esc(SIGNAL_LABEL[deal.signal] || 'Sale')}
      <span class="why">${esc(deal.evidence)}</span>
    </p>
    <p class="meta">${checkedLine(deal)}</p>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a>
  </li>`;
}

export function dealRows(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return `<ul class="deals">${deals.map(card).join('')}</ul>`;
}

export function detail(deal) {
  const off = discountOf(deal);
  const saving = deal.was - deal.price;
  return `<article class="detail">
    <div class="chips">
      <span class="chip store">${esc(deal.store)}</span>
      <span class="chip">${esc(deal.category)}</span>
    </div>
    <h1>${esc(deal.title)}</h1>
    <div class="prices">
      <span class="sale">${money(deal.price)}</span>
      <span class="was">was ${money(deal.was)}</span>
      <span class="off">${off}% off</span>
    </div>
    <p class="signal ${esc(deal.signal)}">${esc(SIGNAL_LABEL[deal.signal] || 'Sale')}
      <span class="why">${esc(deal.evidence)}</span>
    </p>
    <ul class="facts">
      <li><span>Store</span> ${esc(deal.store)}</li>
      <li><span>You save</span> ${money(saving)} (${off}% off the usual price)</li>
      <li><span>Price checked</span> ${esc(deal.checked.replace('T', ' ').replace('Z', ' UTC'))}</li>
      <li><span>Where it was read</span> ${esc(deal.source)}</li>
    </ul>
    <p class="note">Prices move fast on Black Friday. This was the price when we checked it — open the store link to confirm it is still live before you buy.</p>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &rarr;</a>
    <br><a class="back" href="#/">&larr; Back to all deals</a>
  </article>`;
}

export function notFound() {
  return `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>`;
}
