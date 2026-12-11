import type { Category } from "@/lib/types";

type Shape = "shirt" | "polo" | "trouser" | "blazer" | "dress" | "set";

const stroke = {
  fill: "currentColor",
  fillOpacity: 0.06,
  stroke: "currentColor",
  strokeWidth: 1,
  strokeOpacity: 0.62,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

const detail = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1,
  strokeOpacity: 0.24,
  strokeLinecap: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

const dashed = { ...detail, strokeDasharray: "3 4" };

/** Shirt front: open collar, placket, one breast pocket. */
const shirt = (
  <g>
    <path
      {...stroke}
      d="M88 28 L54 38 L34 72 L28 120 L54 126 L56 88 L56 178 L144 178 L144 88 L146 126 L172 120 L166 72 L146 38 L112 28 L100 44 Z"
    />
    <path {...stroke} d="M88 30 L100 46 L94 24 L84 22 Z" />
    <path {...stroke} d="M112 30 L100 46 L106 24 L116 22 Z" />
    <path {...detail} d="M100 44 L100 178" />
    {[64, 92, 120, 148, 170].map((y) => (
      <circle key={y} cx="100" cy={y} r="1.7" fill="currentColor" fillOpacity="0.32" />
    ))}
    <path {...detail} d="M62 84 L80 84 L80 104 L62 104 Z" />
    <path {...detail} d="M28 120 L54 126" />
  </g>
);

/** Knitted polo: short sleeve, ribbed collar, three buttons. */
const polo = (
  <g>
    <path
      {...stroke}
      d="M88 32 L56 42 L42 64 L40 100 L58 104 L58 172 L142 172 L142 104 L160 100 L158 64 L144 42 L112 32 L100 48 Z"
    />
    <path {...stroke} d="M88 32 L100 48 L112 32 L110 22 L90 22 Z" />
    <path {...detail} d="M100 48 L100 86" />
    {[60, 74, 88].map((y) => (
      <circle key={y} cx="100" cy={y} r="1.5" fill="currentColor" fillOpacity="0.32" />
    ))}
    <path {...detail} d="M40 92 L58 96" />
    <path {...detail} d="M160 92 L142 96" />
    <path {...detail} d="M58 164 L142 164" />
  </g>
);

/** Trouser: waistband, fly, pressed creases, slanted pockets. */
const trouser = (
  <g>
    <path
      {...stroke}
      d="M64 28 L136 28 L138 112 L146 240 L112 240 L100 126 L88 240 L54 240 L62 112 Z"
    />
    <path {...detail} d="M64 42 L136 42" />
    <path {...detail} d="M100 42 L100 88 C100 98 96 104 94 108" />
    <path {...detail} d="M64 44 L82 70" />
    <path {...detail} d="M136 44 L118 70" />
    <path {...dashed} d="M76 130 L68 234" />
    <path {...dashed} d="M124 130 L132 234" />
  </g>
);

/** Unstructured blazer: notch lapel, two buttons, patch pockets. */
const blazer = (
  <g>
    <path
      {...stroke}
      d="M88 26 L58 34 L38 70 L32 132 L58 140 L68 96 L68 148 L72 216 L128 216 L132 148 L132 96 L142 140 L168 132 L162 70 L142 34 L112 26 L100 60 Z"
    />
    <path {...stroke} d="M88 26 L74 40 L86 82 L100 60 Z" />
    <path {...stroke} d="M112 26 L126 40 L114 82 L100 60 Z" />
    <path {...detail} d="M100 92 L100 216" />
    <path {...detail} d="M76 174 L94 174 L94 180 L76 180 Z" />
    <path {...detail} d="M106 174 L124 174 L124 180 L106 180 Z" />
    <circle cx="100" cy="140" r="2" fill="currentColor" fillOpacity="0.32" />
    <circle cx="100" cy="158" r="2" fill="currentColor" fillOpacity="0.32" />
    <path {...dashed} d="M100 190 L100 216" />
  </g>
);

/** Column dress: high neck, bias drape, side slit. */
const dress = (
  <g>
    <path
      {...stroke}
      d="M88 30 L112 30 L112 52 L120 60 L118 118 L142 242 L58 242 L82 118 L80 60 L88 52 Z"
    />
    <path {...detail} d="M88 30 C93 40 107 40 112 30" />
    <path {...detail} d="M82 118 L118 118" />
    <path {...dashed} d="M100 124 C96 166 104 196 100 240" />
    <path {...detail} d="M130 196 L136 240" />
  </g>
);

/** Two pieces shown together: shirt over trouser. */
const set = (
  <g>
    <g transform="translate(-18 30) scale(0.58)">{shirt}</g>
    <g transform="translate(106 30) scale(0.58)">{trouser}</g>
  </g>
);

const shapes: Record<Shape, React.ReactNode> = { shirt, polo, trouser, blazer, dress, set };

function shapeFor(category: Category, name: string): Shape {
  const n = name.toLowerCase();
  if (category === "Sets") return "set";
  if (n.includes("dress")) return "dress";
  if (n.includes("blazer") || n.includes("suit") || n.includes("jacket")) return "blazer";
  if (n.includes("trouser") || n.includes("pant")) return "trouser";
  if (n.includes("polo")) return "polo";
  return "shirt";
}

/**
 * A garment drawn as a technical flat. It stands in for a photograph the label
 * has not taken yet, and reads as a designer's line drawing rather than a
 * placeholder tile.
 */
export function GarmentFlat({
  category,
  name,
  className,
}: {
  category: Category;
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 14 200 214"
      className={className}
      role="img"
      aria-label={`Line drawing of a ${name.toLowerCase()}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {shapes[shapeFor(category, name)]}
    </svg>
  );
}
