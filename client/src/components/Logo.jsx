export default function Logo({ variant = 'dark', className = '' }) {
  const color = variant === 'light' ? '#F5F1E8' : '#3A3A3A';
  const accent = '#C9A961';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center building */}
        <rect x="18" y="10" width="12" height="30" fill={color} />
        {/* Left building */}
        <rect x="8" y="20" width="8" height="20" fill={color} />
        {/* Right building */}
        <rect x="32" y="20" width="8" height="20" fill={color} />
        {/* Roof triangle (top) */}
        <path d="M24 4 L36 12 L12 12 Z" fill={accent} />
        {/* Windows */}
        <rect x="21" y="14" width="2" height="3" fill={accent} />
        <rect x="25" y="14" width="2" height="3" fill={accent} />
        <rect x="21" y="20" width="2" height="3" fill={accent} />
        <rect x="25" y="20" width="2" height="3" fill={accent} />
        <rect x="21" y="26" width="2" height="3" fill={accent} />
        <rect x="25" y="26" width="2" height="3" fill={accent} />
        {/* Ground line */}
        <rect x="4" y="40" width="40" height="2" fill={color} />
      </svg>

      {/* Text */}
      <div className="flex flex-col leading-none">
        <span
          className="font-serif font-bold tracking-wide"
          style={{ color, fontSize: '1.15rem' }}
        >
          MODERN ESTATES
        </span>
        <span
          className="tracking-widest font-light"
          style={{ color: accent, fontSize: '0.55rem', letterSpacing: '0.35em' }}
        >
          CONSULTANCY
        </span>
      </div>
    </div>
  );
}