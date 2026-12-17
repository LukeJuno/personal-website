/* Small stars, drawn for this site. Decorative only. */
function burst(points, outer, inner, turn = 0) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const angle = (Math.PI * i) / points + turn - Math.PI / 2;
    const radius = i % 2 ? inner : outer[(i / 2) % outer.length];
    return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
}

const SHAPES = {
  long: burst(8, [50, 34], 9),
  eight: burst(8, [46], 25),
  twinkle: burst(4, [50], 13),
  spiky: burst(12, [48, 36], 14, 0.1),
};

export function Star({ shape = "eight", className = "" }) {
  return (
    <svg className={`g-accent ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={SHAPES[shape]} fill="currentColor" />
    </svg>
  );
}
