/** @param {string} hex */
function luminance(hex) {
  const rgb = [1, 3, 5].map((index) => {
    const channel = Number.parseInt(hex.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

/** @param {string} css */
export function colorTokens(css) {
  const colors = new Map();
  for (const [, name, hex] of css.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/gi)) {
    colors.set(name, hex);
  }
  return colors;
}

/** @param {string} first
 * @param {string} second
 */
export function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
