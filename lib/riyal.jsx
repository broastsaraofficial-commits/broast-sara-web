// Saudi Riyal symbol (SAMA guideline: symbol on the LEFT of the number, with a space, in all languages).
// The icon takes the colour of the surrounding text (CSS mask in app/globals.css → .riyal).

export function Riyal({ label = "SAR" }) {
  return <span role="img" aria-label={label} className="riyal" />;
}

export function Price({ value, label = "SAR", className = "" }) {
  return (
    <span dir="ltr" className={`whitespace-nowrap ${className}`}>
      <Riyal label={label} />
      {" "}
      {value}
    </span>
  );
}

// Turns "19 SAR" / "19 ريال" / "19 ريالاً" / "5 ريالات" inside plain text into number + riyal symbol.
const PRICE_RE = /(\d+(?:\.\d+)?)\s?(SAR|ريالاً|ريالًا|ريالات|ريالا|ريال)(?![ء-ي])/g;

export function withRiyal(text) {
  if (typeof text !== "string" || !PRICE_RE.test(text)) return text;
  PRICE_RE.lastIndex = 0;
  const out = [];
  let last = 0;
  let m;
  let k = 0;
  while ((m = PRICE_RE.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<Price key={`p${k++}`} value={m[1]} label={m[2] === "SAR" ? "SAR" : "ريال"} />);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
