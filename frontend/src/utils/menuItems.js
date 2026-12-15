// "Rice (250g), Dhal" <-> [{ name: 'Rice', qty: '250g' }, { name: 'Dhal', qty: '1 serving' }]
export function parseMenuItems(text) {
  return String(text || '')
    .split(',')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((entry) => {
      const match = entry.match(/^(.+?)\s*\((.+?)\)$/);
      if (match) return { name: match[1].trim(), qty: match[2].trim() };
      return { name: entry, qty: '1 serving' };
    });
}

export function formatMenuItems(items = []) {
  return items
    .map((i) => (i.qty && i.qty !== '1 serving' ? `${i.name} (${i.qty})` : i.name))
    .join(', ');
}
