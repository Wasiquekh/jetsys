// Section 11 diagram: the gas path from supply to aircraft, with the panel's
// own boundary marked. Carries no pressure or purity value and redraws no
// figure from ISO 8573-1 or MIL-PRF-27401.
const TITLE =
  "Where the panel's responsibility starts and stops";
const DESC =
  "A left to right gas path. The supply source sits outside a dashed boundary. Inside the boundary are conditioning, regulation, relief and instrumentation. The path ends at the aircraft connection, which also sits outside. A note says the panel can only correct what its own conditioning stage removes.";

const TITLE_ID = "gas-path-title";
const DESC_ID = "gas-path-desc";

export default function GasPathBoundary({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 860 360"
      role="img"
      aria-labelledby={`${TITLE_ID} ${DESC_ID}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title id={TITLE_ID}>{TITLE}</title>
      <desc id={DESC_ID}>{DESC}</desc>
      <rect width="860" height="360" fill="#ffffff"/>
      <text x="28" y="36" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="17" fontWeight="600" fill="#1b2733">{"The gas path, and the panel's boundary"}</text>
      <rect x="176" y="86" width="504" height="134" rx="6" fill="none" stroke="#1f6f8b" strokeWidth="1.6" strokeDasharray="7 5"/>
      <text x="428" y="106" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#1f6f8b">THE PANEL</text>
      <rect x="28" y="124" width="126" height="62" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="91.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Supply</text>
      <text x="91.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">plant or cylinders</text>
      <rect x="196" y="124" width="104" height="62" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="248.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Conditioning</text>
      <text x="248.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">filter · dry</text>
      <line x1="302" y1="155" x2="305" y2="155" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M314 155 L305 150.5 L305 159.5 Z" fill="#6b7c8d"/>
      <rect x="316" y="124" width="104" height="62" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="368.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Regulation</text>
      <text x="368.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">set · hold</text>
      <line x1="422" y1="155" x2="425" y2="155" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M434 155 L425 150.5 L425 159.5 Z" fill="#6b7c8d"/>
      <rect x="436" y="124" width="104" height="62" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="488.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Relief</text>
      <text x="488.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">protect</text>
      <line x1="542" y1="155" x2="545" y2="155" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M554 155 L545 150.5 L545 159.5 Z" fill="#6b7c8d"/>
      <rect x="556" y="124" width="104" height="62" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="608.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Instruments</text>
      <text x="608.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">measure</text>
      <line x1="156" y1="155" x2="185" y2="155" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M194 155 L185 150.5 L185 159.5 Z" fill="#6b7c8d"/>
      <line x1="682" y1="155" x2="697" y2="155" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M706 155 L697 150.5 L697 159.5 Z" fill="#6b7c8d"/>
      <rect x="708" y="124" width="126" height="62" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="771.0" y="148.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Aircraft</text>
      <text x="771.0" y="165.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fill="#6b7c8d">connection</text>
      <rect x="28" y="248" width="804" height="88" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1"/>
      <text x="44" y="274" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">The panel sits downstream of whatever produced the gas.</text>
      <text x="44" y="296" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">It can only correct what its own conditioning stage removes. A panel fed wet gas and fitted with a particulate</text>
      <text x="44" y="314" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">filter delivers wet gas that looks dry, and the class at its outlet is set by what it was given.</text>
    </svg>
  );
}
