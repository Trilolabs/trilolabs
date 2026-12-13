import { TRUST } from "../content";

function BrandMark({ brand }) {
  if (brand.src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="hero__brand-logo"
        src={brand.src}
        alt={brand.name}
        width={112}
        height={28}
        decoding="async"
        loading="lazy"
      />
    );
  }
  return <span className="hero__brand-mark">{brand.name}</span>;
}

function BrandItem({ brand }) {
  const mark = <BrandMark brand={brand} />;
  if (!brand.href) return <li>{mark}</li>;
  return (
    <li>
      <a href={brand.href} target="_blank" rel="noopener noreferrer">
        {mark}
      </a>
    </li>
  );
}

export default function BrandMarquee({
  label = TRUST.label,
  brands = TRUST.brands,
  className = "hero__brands",
}) {
  return (
    <div className={className}>
      {label ? <p className="hero__brands-label">{label}</p> : null}
      <ul className="hero__brands-list" aria-label={label || "Partner brands"}>
        {brands.map((brand) => (
          <BrandItem key={brand.name} brand={brand} />
        ))}
      </ul>
    </div>
  );
}
