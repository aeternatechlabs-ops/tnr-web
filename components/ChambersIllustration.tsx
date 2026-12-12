const shelves = [
  [["#1B2A41", 70], ["#8A5A14", 56], ["#46556B", 64], ["#C79A4A", 50], ["#1B2A41", 72], ["#8FA3BC", 58], ["#46556B", 66]],
  [["#8A5A14", 62], ["#1B2A41", 74], ["#C79A4A", 52], ["#46556B", 60], ["#1B2A41", 68], ["#8A5A14", 54]],
  [["#46556B", 66], ["#C79A4A", 58], ["#1B2A41", 72], ["#8FA3BC", 52], ["#8A5A14", 64], ["#1B2A41", 56], ["#46556B", 70]],
] as const;

export default function ChambersIllustration() {
  return (
    <svg viewBox="0 0 480 400" className="h-auto w-full" role="img" aria-label="Illustration of a bookshelf of law books with a scales of justice on top">
      <rect width="480" height="400" rx="24" fill="#F3EBDD" />
      <rect x="48" y="104" width="384" height="264" rx="6" fill="#fff" stroke="#1B2A41" strokeWidth="2.5" />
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
            <rect x="48" y={y - 2} width="384" height="6" fill="#1B2A41" />
          </g>
        );
      })}
      <g stroke="#1B2A41" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M240 36v56M222 92h36M200 46h80" />
        <path d="M200 46l-12 24a12 7 0 0 0 24 0zM280 46l-12 24a12 7 0 0 0 24 0z" />
      </g>
      <circle cx="240" cy="36" r="4" fill="#8A5A14" />
    </svg>
  );
}
