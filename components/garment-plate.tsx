import { brand } from "@/lib/brand";
import { isDark, swatch } from "@/lib/colours";

type Props = {
  colours: string[];
  category: string;
  /** "card" is the small catalogue plate; "hero" is the product page panel. */
  variant?: "card" | "hero";
};

/**
 * Stands in for a photograph until the owner uploads one: the colourway itself,
 * framed like a fabric plate, so a product never shows a broken image.
 */
export function GarmentPlate({ colours, category, variant = "card" }: Props) {
  const base = colours[0] ?? "Stone";
  const dark = isDark(base);
  const ink = dark ? "rgba(244,241,234,0.78)" : "rgba(23,24,26,0.62)";
  const hair = dark ? "rgba(244,241,234,0.24)" : "rgba(23,24,26,0.16)";

  return (
    <div className="relative h-full w-full border border-line" style={{ backgroundColor: swatch(base) }}>
      <span
        aria-hidden="true"
        className="absolute inset-3 border md:inset-5"
        style={{ borderColor: hair }}
      />
      <span className="label absolute left-5 top-5 text-[0.5rem] md:left-8 md:top-8" style={{ color: ink }}>
        {brand.name} · {category}
      </span>

      <span className="absolute bottom-5 left-5 right-5 md:bottom-8 md:left-8 md:right-8">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {colours.map((colour) => (
            <span key={colour} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 rounded-full ring-1"
                style={{
                  backgroundColor: swatch(colour),
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
                  color: hair,
                }}
              />
              <span className="label text-[0.5rem]" style={{ color: ink }}>
                {colour}
              </span>
            </span>
          ))}
        </span>
        {variant === "hero" ? (
          <span className="mt-4 block max-w-[30ch] text-xs leading-relaxed" style={{ color: ink }}>
            Photographs of this piece are on their way. Ask on WhatsApp and we will send pictures today.
          </span>
        ) : null}
      </span>
    </div>
  );
}
