import { generate20kAccessibleItems, getNextTabIndex } from './a11y20kLogic.js';

const ALL_ITEMS = generate20kAccessibleItems(20000);
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const grid = document.getElementById('product-grid');
const statusLine = document.getElementById('status-line');
const perfBadge = document.getElementById('perf-badge');

function renderCategory(cat) {
  const start = performance.now();
  const visible = [];
  let total = 0;
  for (let i = 0; i < ALL_ITEMS.length; i++) {
    const p = ALL_ITEMS[i];
    if (cat !== 'All' && p.category !== cat) continue;
    total++;
    if (visible.length < 24) visible.push(p);
  }
  if (grid) {
    grid.innerHTML = visible
      .map(
        (p) => `
        <article class="product-card" aria-label="${p.name}, ${p.category}, $${p.price.toFixed(2)}">
          <h2>${p.name}</h2>
          <p class="product-meta">${p.id} • ${p.category}</p>
          <p class="price">$${p.price.toFixed(2)}</p>
        </article>`
      )
      .join('');
  }
  const elapsed = (performance.now() - start).toFixed(2);
  if (statusLine) statusLine.textContent = `Showing ${visible.length} of ${total} items in ${cat} (from 20,000 SKUs) in ${elapsed} ms`;
  if (perfBadge) perfBadge.textContent = `20,000 SKUs • ${elapsed} ms`;
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      t.classList.toggle('active', selected);
    });
    renderCategory(tab.getAttribute('data-cat') || 'All');
  });

  tab.addEventListener('keydown', (e) => {
    const nextIdx = getNextTabIndex(index, e.key, tabs.length);
    if (nextIdx !== index) {
      e.preventDefault();
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    }
  });
});

renderCategory('All');
