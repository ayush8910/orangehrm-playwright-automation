export function uniqueId(prefix = '') {
  const t = Date.now().toString().slice(-6);
  return `${prefix}${t}`;
}
