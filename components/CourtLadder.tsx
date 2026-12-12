export default function CourtLadder() {
  return (
    <svg viewBox="0 0 460 300" className="h-auto w-full" role="img" aria-label="Three court levels shown as rising steps: lower courts, district and sessions courts, and the High Court">
      <rect width="460" height="300" rx="20" fill="#fff" />
      <path d="M30 268h400" stroke="#1B2A41" strokeWidth="3" />
      <rect x="40" y="188" width="116" height="80" fill="#EAF0F7" stroke="#1B2A41" strokeWidth="2.5" />
      <rect x="172" y="128" width="116" height="140" fill="#F3EBDD" stroke="#1B2A41" strokeWidth="2.5" />
      <rect x="304" y="60" width="116" height="208" fill="#1B2A41" />
      <g fill="#1B2A41" fontSize="15" fontWeight="600" textAnchor="middle" fontFamily="var(--font-body), sans-serif">
        <text x="98" y="226">Lower</text><text x="98" y="246">courts</text>
        <text x="230" y="196">District and</text><text x="230" y="216">Sessions</text>
      </g>
      <text x="362" y="170" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600" fontFamily="var(--font-body), sans-serif">High Court</text>
      <g stroke="#C79A4A" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M362 32v22M346 40h32" />
        <path d="M346 40l-8 14a8 5 0 0 0 16 0zM378 40l-8 14a8 5 0 0 0 16 0z" />
      </g>
    </svg>
  );
}
