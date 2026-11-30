// next/image loader: picks the pre-made WebP copy (scripts/images.mjs) that
// is at least as wide as the browser asked for. Images without copies are
// served as they are.
import variants from "./image-variants.json";

const table = variants as Record<string, Record<string, string>>;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const copies = table[src];

  if (!copies) {
    return src;
  }

  const widths = Object.keys(copies).map(Number).sort((a, b) => a - b);
  const chosen = widths.find((item) => item >= width) ?? widths[widths.length - 1];

  return copies[chosen];
}
