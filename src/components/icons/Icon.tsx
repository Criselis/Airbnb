interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function Icon({ name, className = "", size = 20 }: IconProps) {
  const svgSize = { width: size, height: size };

  const icons: Record<string, React.ReactNode> = {
    // Categories (Flaticon-style)
    playa: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M13 21V3l8 4v14" />
        <path d="M5 10h8" />
        <path d="M5 14h8" />
      </svg>
    ),
    mansiones: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="16" rx="2" />
        <path d="M12 2L2 6h20L12 2z" />
        <rect x="7" y="10" width="4" height="4" rx="1" />
        <rect x="13" y="10" width="4" height="4" rx="1" />
        <path d="M7 18h10v2H7z" />
      </svg>
    ),
    piscinas: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M2 16c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M2 12c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M10 12V4" />
        <path d="M14 8V4" />
        <path d="M6 6V4" />
      </svg>
    ),
    cabanas: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
        <path d="M12 7v2" />
      </svg>
    ),
    montana: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 3l4 8 5-5 5 15H2L8 3z" />
        <circle cx="17" cy="9" r="1" fill="currentColor" />
      </svg>
    ),
    city: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <rect x="7" y="6" width="3" height="3" rx="0.5" />
        <rect x="14" y="6" width="3" height="3" rx="0.5" />
        <rect x="7" y="12" width="3" height="3" rx="0.5" />
        <rect x="14" y="12" width="3" height="3" rx="0.5" />
        <rect x="7" y="18" width="3" height="4" />
        <rect x="14" y="18" width="3" height="4" />
      </svg>
    ),
    campo: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 22V12l10-5 10 5v10" />
        <path d="M12 7v15" />
        <path d="M7 12v3" />
        <path d="M17 12v3" />
        <path d="M7 18h10" />
      </svg>
    ),
    islas: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 0 1 10 10" />
        <path d="M2 12a10 10 0 0 1 10-10" />
        <path d="M2 12c0 2.5 1.5 4.5 3 6" />
        <path d="M22 12c0 2.5-1.5 4.5-3 6" />
        <circle cx="12" cy="16" r="4" />
        <path d="M12 14v2" />
      </svg>
    ),
    desierto: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V7l3-2 3 2v14" />
        <path d="M11 21V3l3-2 3 2v18" />
        <path d="M17 21V5l3-2 3 2v16" />
        <circle cx="8" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
    "casas-arbol": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l-8 8h16l-8-8z" />
        <path d="M12 10v12" />
        <path d="M8 22h8" />
        <path d="M10 10h4" />
        <circle cx="12" cy="5" r="1" fill="currentColor" />
      </svg>
    ),

    // Amenities
    estacionamiento: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 14h18" />
        <circle cx="7" cy="10" r="1" fill="currentColor" />
        <circle cx="17" cy="10" r="1" fill="currentColor" />
      </svg>
    ),
    wifi: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </svg>
    ),
    lavadora: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="3" />
        <circle cx="12" cy="10" r="3" />
        <circle cx="12" cy="10" r="1" fill="currentColor" />
        <path d="M8 4h2" />
        <path d="M14 4h2" />
      </svg>
    ),
    "aire-acondicionado": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="6" rx="2" />
        <path d="M6 10v10" />
        <path d="M10 10v10" />
        <path d="M14 10v10" />
        <path d="M18 10v10" />
        <path d="M2 16h20" />
      </svg>
    ),
    cocina: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
        <path d="M8 3h8" />
        <path d="M10 3v2" />
        <path d="M14 3v2" />
      </svg>
    ),
    piscina: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M2 16c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
        <path d="M10 16V8" />
        <path d="M14 16V4" />
      </svg>
    ),
    chimenea: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="2" width="8" height="20" rx="2" />
        <path d="M12 2v4" />
        <path d="M6 22h12" />
        <path d="M10 8l2 2 2-2" />
      </svg>
    ),
    jardin: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 20h10" />
        <path d="M10 20c0-4 4-8 4-8" />
        <path d="M14 20c0-4-4-8-4-8" />
        <path d="M12 4v8" />
        <path d="M9 7l3-3 3 3" />
      </svg>
    ),
    gimnasio: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="8" width="4" height="8" rx="1" />
        <rect x="18" y="8" width="4" height="8" rx="1" />
        <rect x="7" y="5" width="10" height="14" rx="2" />
        <path d="M12 5v14" />
        <path d="M7 12h10" />
      </svg>
    ),
    "sala-juegos": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="3" />
        <circle cx="8" cy="12" r="1.5" fill="currentColor" />
        <circle cx="16" cy="12" r="1.5" fill="currentColor" />
        <path d="M12 9v6" />
        <path d="M9 12h6" />
      </svg>
    ),
    muelle: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="18" width="20" height="4" rx="1" />
        <path d="M4 18V8l8-4 8 4v10" />
        <path d="M12 4v14" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    ),
    "casa-arbol": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l-6 6h12l-6-6z" />
        <path d="M12 8v12" />
        <path d="M8 20h8" />
        <circle cx="12" cy="5" r="1" fill="currentColor" />
        <path d="M10 11h4" />
      </svg>
    ),

    // UI icons
    search: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    heart: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.5-1.5 2.5-3.5 2.5-5.5A5.5 5.5 0 0 0 16 3c-1.8 0-3.5.9-4.5 2.2C10.5 3.9 8.8 3 7 3a5.5 5.5 0 0 0-5.5 5.5c0 2 1 4 2.5 5.5l8 8 8-8z" />
      </svg>
    ),
    star: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    menu: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    ),
    user: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 1 0-16 0" />
      </svg>
    ),
    "arrow-left": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    ),
    "arrow-right": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ),
    "chevron-left": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    ),
    "chevron-right": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    ),
    minus: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
    plus: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
    "map-pin": (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    sparkles: (
      <svg {...svgSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z" />
        <path d="M18 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
        <path d="M4 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
      </svg>
    ),
  };

  const icon = icons[name];

  if (!icon) {
    return <span className={className}>?</span>;
  }

  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {icon}
    </span>
  );
}