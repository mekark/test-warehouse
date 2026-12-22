import type { CSSProperties } from "react";

// Client logos: one sprite, logos-figma.webp (19 cards, white card baked in).
// `m` = shown in the phone carousel (value is its order there); tablet/desktop show all.
// Order here = order in the sprite; the sprite index is the array position. See .logo-tile in globals.css.
const CLIENT_LOGOS = [
  { name: "Bosch" },
  { name: "Schwing Stetter" },
  { name: "Danfoss" },
  { name: "Kryolan" },
  { name: "Toyota", m: 4 },
  { name: "Honda", m: 3 },
  { name: "Caterpillar", m: 1 },
  { name: "Komatsu" },
  { name: "Pou Chen Group", m: 5 },
  { name: "Nokia" },
  { name: "Johnson Electric" },
  { name: "Tata Electronics", m: 2 },
  { name: "L&T", m: 6 },
  { name: "Reliance" },
  { name: "TVS", m: 7 },
  { name: "JK Tyre" },
  { name: "Sanmar" },
  { name: "NSI" },
  { name: "DMart" },
];

/** Scrolling track: two identical sets for a seamless loop. */
export default function ClientLogoStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`hero-logo-track flex w-max items-center ${className}`}>
      {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map(({ name, m }, index) => {
        const copy = index >= CLIENT_LOGOS.length;
        return (
          <span
            key={`${name}-${index}`}
            className={`logo-tile ${m === undefined ? "max-sm:hidden" : ""} ${copy ? "max-sm:motion-reduce:hidden" : ""}`}
            style={{ "--i": index % CLIENT_LOGOS.length, "--o": (copy ? 7 : 0) + (m ?? 0) } as CSSProperties}
            role={copy ? undefined : "img"}
            aria-label={copy ? undefined : name}
            aria-hidden={copy}
          />
        );
      })}
    </div>
  );
}
