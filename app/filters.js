// Filtering, searching and sorting for the deal list. Pure functions, no DOM.

export function discountOf(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function signalRank(deal) {
  // New lows first, then strong prices, then routine sales.
  return { low: 0, strong: 1, routine: 2 }[deal.signal] ?? 3;
}

export function applyFilters(deals, opts) {
  const q = (opts.q || '').trim().toLowerCase();
  const category = opts.category || 'all';
  const store = opts.store || 'all';
  const minOff = Number(opts.minOff || 0);
  const sort = opts.sort || 'best';

  let out = deals.filter((d) => {
    if (category !== 'all' && d.category !== category) return false;
    if (store !== 'all' && d.store !== store) return false;
    if (discountOf(d) < minOff) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.blurb || ''}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });

  const byDiscount = (a, b) => discountOf(b) - discountOf(a) || a.price - b.price;
  const byPriceLow = (a, b) => a.price - b.price;
  const bySaving = (a, b) => (b.was - b.price) - (a.was - a.price);
  const bySignal = (a, b) =>
    signalRank(a) - signalRank(b) || byDiscount(a, b);

  if (sort === 'discount') out.sort(byDiscount);
  else if (sort === 'price') out.sort(byPriceLow);
  else if (sort === 'saving') out.sort(bySaving);
  else out.sort(bySignal); // "best": strongest signal, then biggest discount

  return out;
}

export function distinctValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}
