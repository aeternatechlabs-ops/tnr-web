const shelves = [
  [["#4a2430", 70], ["#8A5A14", 56], ["#6b4f58", 64], ["#C79A4A", 50], ["#4a2430", 72], ["#b894a0", 58], ["#6b4f58", 66]],
  [["#8A5A14", 62], ["#4a2430", 74], ["#C79A4A", 52], ["#6b4f58", 60], ["#4a2430", 68], ["#8A5A14", 54]],
  [["#6b4f58", 66], ["#C79A4A", 58], ["#4a2430", 72], ["#b894a0", 52], ["#8A5A14", 64], ["#4a2430", 56], ["#6b4f58", 70]],
] as const;

export default function ChambersIllustration() {
  return (
    <svg viewBox="0 0 480 400" className="h-auto w-full" role="img" aria-label="Illustration of a bookshelf of law books with a scales of justice on top">
      <rect width="480" height="400" rx="24" fill="#F3EBDD" />
      <rect x="48" y="104" width="384" height="264" rx="6" fill="#fff" stroke="#4a2430" strokeWidth="2.5" />
      {shelves.map((row, r) => {
        const y = 104 + (r + 1) * 88;
        let x = 62;
        return (
          <g key={r}>
            {row.map(([c, h], i) => {
              const bx = x;
              x += 24;
              return <rect key={i} x={bx} y={y - h - 2} width="21" height={h} rx="2" fill={c} />;
            })}
            <rect x="48" y={y - 2} width="384" height="6" fill="#4a2430" />
          </g>
        );
      })}
      <g stroke="#4a2430" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M240 36v56M222 92h36M200 46h80" />
        <path d="M200 46l-12 24a12 7 0 0 0 24 0zM280 46l-12 24a12 7 0 0 0 24 0z" />
      </g>
      <circle cx="240" cy="36" r="4" fill="#8A5A14" />
    </svg>
  );
}
