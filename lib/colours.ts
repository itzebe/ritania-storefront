/** Colourway names used by the catalogue, mapped to a swatch. */
const swatches: Record<string, string> = {
  black: "#17181a",
  charcoal: "#33363b",
  midnight: "#1b2433",
  navy: "#1f2a3a",
  forest: "#33453a",
  olive: "#5f6449",
  chocolate: "#4a372c",
  camel: "#b08a5e",
  stone: "#cbc0ae",
  sand: "#ded3c0",
  ecru: "#e9e2d4",
  cream: "#efe6d3",
  white: "#f4f1ea",
  sky: "#b9c8d6",
  grey: "#8e9096",
};

export function swatch(colour: string): string {
  return swatches[colour.trim().toLowerCase()] ?? "#cbc0ae";
}

/** Dark swatches need light text on top. */
export function isDark(colour: string): boolean {
  const hex = swatch(colour).slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.55;
}
