export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="8" fill="#1B2A41" />
      <path d="M20 8v6M11 14h18M20 14v17M13 31h14" stroke="#C79A4A" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M11 14l-4 9a4 3 0 0 0 8 0zM29 14l-4 9a4 3 0 0 0 8 0z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
