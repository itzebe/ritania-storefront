import { brand } from "@/lib/brand";
import { isDark, swatch } from "@/lib/colours";
import { GarmentFlat } from "@/components/garment-flat";
import type { Category } from "@/lib/types";

type Props = {
  colours: string[];
  category: Category;
  name: string;
  /** "card" is the catalogue tile; "hero" is the product page panel. */
  variant?: "card" | "hero" | "thumb";
};

/**
 * Stands in for a photograph until the owner uploads one: the garment as a
 * technical flat on its own cloth, so nothing on the catalogue pretends to be
 * a photo of a garment we cannot show.
 */
export function GarmentPlate({ colours, category, name, variant = "card" }: Props) {
  const base = colours[0] ?? "Stone";
  const dark = isDark(base);
  const ink = dark ? "#f6f3ee" : "#121110";
  const hair = dark ? "rgba(246,243,238,0.26)" : "rgba(18,17,16,0.14)";

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: swatch(base), color: ink }}
    >
      {/* Light falling across the cloth. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -12%, rgba(255,255,255,0.34), rgba(255,255,255,0) 62%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,0.07))" }}
      />

      <span
        aria-hidden="true"
        className="absolute inset-3 border md:inset-4"
        style={{ borderColor: hair }}
      />

      <GarmentFlat
        category={category}
        name={name}
        className={
          variant === "hero"
            ? "absolute left-1/2 top-1/2 w-[68%] max-w-[26rem] -translate-x-1/2 -translate-y-1/2 md:w-[60%]"
            : variant === "thumb"
              ? "absolute left-1/2 top-1/2 w-[76%] -translate-x-1/2 -translate-y-1/2"
              : "absolute left-1/2 top-1/2 w-[68%] -translate-x-1/2 -translate-y-1/2"
        }
      />

      {variant !== "thumb" ? (
        <span
          className="label absolute left-4 top-4 text-[0.5rem] opacity-70 md:left-6 md:top-6"
          style={{ color: ink }}
        >
          {brand.name} · {category}
        </span>
      ) : null}

      <span
        className={
          variant === "thumb"
            ? "hidden"
            : "absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6"
        }
      >
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {colours.map((colour) => (
            <span key={colour} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="block h-2 w-2 rounded-full"
                style={{ backgroundColor: swatch(colour), boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.14)" }}
              />
              <span className="label text-[0.5rem] opacity-75" style={{ color: ink }}>
                {colour}
              </span>
            </span>
          ))}
        </span>

      </span>
    </div>
  );
}
