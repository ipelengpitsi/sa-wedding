/*
 * NdebeleDivider — Decorative section separator using Ndebele pattern image
 * Used between all major sections
 */

const NDEBELE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663781232811/3sgLuKsRdMzFe8tcjsvoUd/ndebele-pattern-Mr9vtMkZzTrVQzKrSXnDJH.webp";

export default function NdebeleDivider({ height = 60 }: { height?: number }) {
  return (
    <div
      className="w-full overflow-hidden"
      style={{ height: `${height}px` }}
    >
      <img
        src={NDEBELE_IMG}
        alt="Ndebele pattern divider"
        className="w-full h-full object-cover object-center"
        style={{ display: "block" }}
      />
    </div>
  );
}
