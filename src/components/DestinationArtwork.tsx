import type { ArtworkTheme } from "@/data/destinations";

const THEME_PALETTES: Record<
  ArtworkTheme,
  { skyTop: string; skyBottom: string; sun: string; hillBack: string; hillFront: string; accent: string; label: string }
> = {
  thailand: {
    skyTop: "#003028",
    skyBottom: "#0F5A4B",
    sun: "#F0A000",
    hillBack: "#094137",
    hillFront: "#00231D",
    accent: "#F8C24E",
    label: "Bangkok & Islands",
  },
  malaysia: {
    skyTop: "#012A24",
    skyBottom: "#126152",
    sun: "#E09000",
    hillBack: "#0B463B",
    hillFront: "#011F1A",
    accent: "#F7D07A",
    label: "KL & Genting Highlands",
  },
  singapore: {
    skyTop: "#002825",
    skyBottom: "#0F5E59",
    sun: "#F5B025",
    hillBack: "#07433E",
    hillFront: "#001C1A",
    accent: "#6EE7B7",
    label: "Marina Bay & Sentosa",
  },
  dubai: {
    skyTop: "#1C1810",
    skyBottom: "#8D520A",
    sun: "#F5B841",
    hillBack: "#B4690E",
    hillFront: "#4F2B04",
    accent: "#FFE19C",
    label: "Dubai Skyline & Dunes",
  },
  maldives: {
    skyTop: "#00373A",
    skyBottom: "#0D8783",
    sun: "#F5B53B",
    hillBack: "#0B6E6B",
    hillFront: "#044C4B",
    accent: "#A7F3D0",
    label: "Atoll Lagoon Villas",
  },
  vietnam: {
    skyTop: "#022D28",
    skyBottom: "#1C6E5B",
    sun: "#F0A000",
    hillBack: "#0E4B3E",
    hillFront: "#02211C",
    accent: "#FDE68A",
    label: "Ha Long & Golden Bridge",
  },
  bali: {
    skyTop: "#032E24",
    skyBottom: "#256D4E",
    sun: "#F29D1D",
    hillBack: "#154F38",
    hillFront: "#042219",
    accent: "#FCD34D",
    label: "Ubud & Nusa Penida",
  },
  india: {
    skyTop: "#202A28",
    skyBottom: "#A55B10",
    sun: "#F7C568",
    hillBack: "#5B3B16",
    hillFront: "#261A0C",
    accent: "#FDE68A",
    label: "Heritage & Pilgrimage",
  },
  azerbaijan: {
    skyTop: "#05262B",
    skyBottom: "#185A66",
    sun: "#E8991A",
    hillBack: "#0E3E47",
    hillFront: "#031A1E",
    accent: "#FCD34D",
    label: "Baku & Caucasus Peaks",
  },
  europe: {
    skyTop: "#002B27",
    skyBottom: "#1B525A",
    sun: "#F0A000",
    hillBack: "#113A40",
    hillFront: "#021E21",
    accent: "#FDE68A",
    label: "London, Alps & Paris",
  },
};

export function DestinationArtwork({
  theme,
  imageUrl,
  alt,
  className = "",
  showLabel = false,
}: {
  theme: ArtworkTheme;
  imageUrl?: string;
  alt?: string;
  className?: string;
  showLabel?: boolean;
}) {
  const p = THEME_PALETTES[theme];
  const gradId = `sky-${theme}`;

  if (imageUrl) {
    return (
      <div className={`relative overflow-hidden select-none bg-tucan-green-deep ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={alt || p.label}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        {showLabel && (
          <div className="absolute bottom-3 left-4 rounded-full bg-tucan-green-deep/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-tucan-amber-bright backdrop-blur-sm">
            {p.label}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 600 340"
        className="h-full w-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={p.label}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="100%" stopColor={p.skyBottom} />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill={`url(#${gradId})`} />
        {/* Warm Horizon Glow */}
        <circle cx="470" cy="115" r="56" fill={p.sun} opacity="0.92" />
        <circle cx="470" cy="115" r="84" fill={p.sun} opacity="0.18" />

        {/* Subtle Stars / Atmospheric Sparkles */}
        <circle cx="95" cy="65" r="2" fill="#FFFFFF" opacity="0.45" />
        <circle cx="195" cy="48" r="1.5" fill="#FFFFFF" opacity="0.35" />
        <circle cx="315" cy="76" r="2" fill="#FFFFFF" opacity="0.4" />

        {/* Distant Layer */}
        <path
          d="M0 245 Q120 195 250 232 T490 218 T600 240 L600 340 L0 340 Z"
          fill={p.hillBack}
          opacity="0.75"
        />

        {/* Destination Iconic Architectural Silhouettes */}
        {theme === "thailand" && (
          <g fill={p.hillFront}>
            <path d="M120 260 L132 185 L144 260 Z" />
            <path d="M128 185 L132 148 L136 185 Z" />
            <path d="M180 265 L198 165 L216 265 Z" />
            <path d="M193 165 L198 128 L203 165 Z" />
            <path d="M240 265 L254 205 L268 265 Z" />
            <rect x="108" y="255" width="175" height="22" rx="2" />
            <path d="M350 268 Q390 250 435 268 Z" fill={p.accent} opacity="0.85" />
          </g>
        )}
        {theme === "malaysia" && (
          <g fill={p.hillFront}>
            <rect x="200" y="135" width="24" height="145" />
            <rect x="262" y="135" width="24" height="145" />
            <polygon points="200,135 212,86 224,135" />
            <polygon points="262,135 274,86 286,135" />
            <rect x="224" y="185" width="38" height="8" fill={p.accent} />
            <rect x="330" y="155" width="10" height="125" />
            <circle cx="335" cy="146" r="14" />
            <polygon points="333,132 335,104 337,132" />
          </g>
        )}
        {theme === "singapore" && (
          <g fill={p.hillFront}>
            <rect x="145" y="165" width="22" height="115" />
            <rect x="180" y="160" width="22" height="120" />
            <rect x="215" y="165" width="22" height="115" />
            <path d="M130 165 Q195 148 262 162 L255 173 Q195 162 135 173 Z" fill={p.accent} />
            <path d="M340 275 L350 205 M350 205 Q332 195 368 195" stroke={p.accent} strokeWidth="4" fill="none" />
            <path d="M400 275 L410 192 M410 192 Q388 180 432 180" stroke={p.accent} strokeWidth="4" fill="none" />
          </g>
        )}
        {theme === "dubai" && (
          <g fill={p.hillFront}>
            <polygon points="275,275 292,70 309,275" />
            <rect x="289" y="45" width="6" height="30" fill={p.accent} />
            <rect x="215" y="190" width="28" height="90" rx="3" />
            <rect x="345" y="175" width="34" height="105" rx="3" />
            <path d="M135 275 Q175 190 175 275 Z" fill={p.accent} opacity="0.85" />
          </g>
        )}
        {theme === "maldives" && (
          <g>
            <rect x="0" y="252" width="600" height="88" fill="#065A58" />
            <rect x="95" y="242" width="440" height="6" fill={p.accent} opacity="0.65" />
            {[120, 215, 310, 405].map((x) => (
              <g key={x}>
                <rect x={x + 12} y="220" width="38" height="24" fill={p.hillFront} />
                <polygon points={`${x + 4},220 ${x + 31},198 ${x + 58},220`} fill={p.accent} />
                <rect x={x + 18} y="244" width="4" height="18" fill={p.hillFront} />
                <rect x={x + 40} y="244" width="4" height="18" fill={p.hillFront} />
              </g>
            ))}
          </g>
        )}
        {theme === "vietnam" && (
          <g fill={p.hillFront}>
            <path d="M90 275 Q115 155 150 275 Z" />
            <path d="M180 275 Q220 120 265 275 Z" />
            <path d="M320 275 Q360 140 405 275 Z" />
            <path d="M160 212 Q285 180 410 212" stroke={p.accent} strokeWidth="6" fill="none" />
          </g>
        )}
        {theme === "bali" && (
          <g fill={p.hillFront}>
            <polygon points="150,275 190,145 215,145 195,275" />
            <polygon points="265,275 245,145 270,145 310,275" />
            <path d="M120 275 L230 275 M360 250 Q420 220 510 260 L510 290 L360 290 Z" />
            <circle cx="230" cy="210" r="10" fill={p.accent} opacity="0.9" />
          </g>
        )}
        {theme === "india" && (
          <g fill={p.hillFront}>
            <rect x="205" y="190" width="190" height="90" />
            <path d="M250 190 Q300 105 350 190 Z" fill={p.accent} opacity="0.9" />
            <rect x="297" y="110" width="6" height="22" fill={p.accent} />
            <rect x="175" y="165" width="12" height="115" />
            <rect x="413" y="165" width="12" height="115" />
            <path d="M275 280 Q300 220 325 280 Z" fill={p.skyBottom} />
          </g>
        )}
        {theme === "azerbaijan" && (
          <g fill={p.hillFront}>
            <path d="M195 275 Q210 135 235 110 Q238 190 230 275 Z" />
            <path d="M255 275 Q275 115 305 90 Q310 185 298 275 Z" fill={p.accent} opacity="0.9" />
            <path d="M320 275 Q338 150 362 128 Q365 200 356 275 Z" />
          </g>
        )}
        {theme === "europe" && (
          <g fill={p.hillFront}>
            <rect x="145" y="145" width="28" height="135" />
            <polygon points="145,145 159,95 173,145" />
            <circle cx="159" cy="168" r="8" fill={p.accent} />
            <polygon points="290,275 312,115 322,115 344,275" />
            <polygon points="310,115 317,85 324,115" fill={p.accent} />
            <path d="M380 275 L440 165 L500 275 Z" opacity="0.85" />
            <path d="M424 195 L440 165 L456 195 Z" fill="#FFFFFF" opacity="0.8" />
          </g>
        )}

        {/* Foreground Sweep */}
        <path
          d="M0 272 Q190 250 370 272 T600 264 L600 340 L0 340 Z"
          fill={p.hillFront}
        />
        {/* Decorative Accent Horizon Line */}
        <path
          d="M36 296 L150 296"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>

      {showLabel && (
        <div className="absolute bottom-3 left-4 rounded-full bg-tucan-green-deep/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-tucan-amber-bright backdrop-blur-sm">
          {p.label}
        </div>
      )}
    </div>
  );
}
