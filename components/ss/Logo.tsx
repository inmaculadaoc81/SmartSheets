/** Marca de SmartSheets: una hoja de cálculo (cuadrícula de 2×2 celdas) en violeta, con una celda destacada. */
export default function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="ssLogo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a6bff" /><stop offset="1" stopColor="#6b3df0" /></linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#ssLogo)" />
      <rect x="8" y="8" width="10.5" height="10.5" rx="3" fill="#fff" fillOpacity=".95" />
      <rect x="21.5" y="8" width="10.5" height="10.5" rx="3" fill="#fff" fillOpacity=".5" />
      <rect x="8" y="21.5" width="10.5" height="10.5" rx="3" fill="#fff" fillOpacity=".5" />
      <rect x="21.5" y="21.5" width="10.5" height="10.5" rx="3" fill="#fff" fillOpacity=".95" />
      <path d="M12 13.2l2 2 3.2-3.6" fill="none" stroke="#6b3df0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
