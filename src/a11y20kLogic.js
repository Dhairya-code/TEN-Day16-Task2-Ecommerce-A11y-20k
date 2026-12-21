const CATEGORIES = ['Electronics', 'Apparel', 'Home', 'Fitness'];

export function generate20kAccessibleItems(count = 20000) {
  const n = typeof count === 'number' && Number.isFinite(count) && count > 0
    ? Math.min(Math.floor(count), 50000)
    : 0;
  const list = new Array(n);
  for (let i = 0; i < n; i++) {
    list[i] = {
      id: `SKU-${20000 + i}`,
      name: `Accessible Item #${i + 1}`,
      category: CATEGORIES[i % CATEGORIES.length],
      price: Number((18.99 + (i % 85) * 1.2).toFixed(2))
    };
  }
  return list;
}

export function getNextTabIndex(currentIndex, key, totalTabs) {
  if (typeof totalTabs !== 'number' || totalTabs <= 0) return 0;
  const idx = typeof currentIndex === 'number' ? currentIndex : 0;
  if (key === 'ArrowRight') return (idx + 1) % totalTabs;
  if (key === 'ArrowLeft') return (idx - 1 + totalTabs) % totalTabs;
  if (key === 'Home') return 0;
  if (key === 'End') return totalTabs - 1;
  return idx;
}

function luminance(hex) {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(clean.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(fgHex, bgHex) {
  const l1 = luminance(fgHex);
  const l2 = luminance(bgHex);
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}
