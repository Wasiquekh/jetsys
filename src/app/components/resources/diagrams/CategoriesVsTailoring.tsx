// Section 11 diagram: two routes to one qualification statement - a severity
// selected from a fixed list, and a severity derived from a life cycle profile.
// No category letter, level, severity or profile from DO-160, ED-14 or
// MIL-STD-810 appears, and no figure from either document is redrawn.
const TITLE =
  "Two routes to the same statement";
const DESC =
  "Two vertical paths converging. The left path starts from the installation, moves to a fixed list of severities, and ends by choosing one per section. The right path starts from the service life, derives a profile, and calculates levels. Both arrive at a qualification statement at the bottom.";

const TITLE_ID = "categories-tailoring-title";
const DESC_ID = "categories-tailoring-desc";

export default function CategoriesVsTailoring({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 860 430"
      role="img"
      aria-labelledby={`${TITLE_ID} ${DESC_ID}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title id={TITLE_ID}>{TITLE}</title>
      <desc id={DESC_ID}>{DESC}</desc>
      <rect width="860" height="430" fill="#ffffff"/>
      <text x="28" y="36" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="17" fontWeight="600" fill="#1b2733">Two routes to the same statement</text>
      <text x="28" y="58" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">One chooses a severity from a list. The other calculates it. Both end in a claim that has to name what it did.</text>
      <rect x="28" y="84" width="372" height="44" rx="4" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.8"/>
      <text x="214.0" y="104" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15.5" fontWeight="700" fill="#1b2733">DO-160</text>
      <text x="214.0" y="120" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="600" fill="#1f6f8b">categories</text>
      <rect x="28" y="148" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="44" y="171" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Installation</text>
      <text x="44" y="189" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">where it sits, what the aircraft does</text>
      <line x1="214.0" y1="204" x2="214.0" y2="212" stroke="#6b7c8d" strokeWidth="1.3"/>
      <path d="M214.0 218 L209.5 209 L218.5 209 Z" fill="#6b7c8d"/>
      <rect x="28" y="220" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="44" y="243" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">A fixed list of severities</text>
      <text x="44" y="261" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">defined in the document, per section</text>
      <line x1="214.0" y1="276" x2="214.0" y2="284" stroke="#6b7c8d" strokeWidth="1.3"/>
      <path d="M214.0 290 L209.5 281 L218.5 281 Z" fill="#6b7c8d"/>
      <rect x="28" y="292" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="44" y="315" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Choose one per section</text>
      <text x="44" y="333" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">the severity is selected</text>
      <rect x="460" y="84" width="372" height="44" rx="4" fill="#ffffff" stroke="#a4552c" strokeWidth="1.8"/>
      <text x="646.0" y="104" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15.5" fontWeight="700" fill="#1b2733">MIL-STD-810</text>
      <text x="646.0" y="120" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="600" fill="#a4552c">tailoring</text>
      <rect x="460" y="148" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="476" y="171" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Service life</text>
      <text x="476" y="189" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">what it will actually meet</text>
      <line x1="646.0" y1="204" x2="646.0" y2="212" stroke="#6b7c8d" strokeWidth="1.3"/>
      <path d="M646.0 218 L641.5 209 L650.5 209 Z" fill="#6b7c8d"/>
      <rect x="460" y="220" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="476" y="243" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Life cycle profile</text>
      <text x="476" y="261" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">built for this equipment</text>
      <line x1="646.0" y1="276" x2="646.0" y2="284" stroke="#6b7c8d" strokeWidth="1.3"/>
      <path d="M646.0 290 L641.5 281 L650.5 281 Z" fill="#6b7c8d"/>
      <rect x="460" y="292" width="372" height="54" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.1"/>
      <text x="476" y="315" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Derive the levels</text>
      <text x="476" y="333" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">the severity is calculated</text>
      <path d="M214.0 364 L214.0 378 L646.0 378 L646.0 364" fill="none" stroke="#6b7c8d" strokeWidth="1.3"/>
      <line x1="430" y1="378" x2="430" y2="388" stroke="#6b7c8d" strokeWidth="1.3"/>
      <path d="M430 394 L425.5 385 L434.5 385 Z" fill="#6b7c8d"/>
      <rect x="216" y="396" width="428" height="22" rx="4" fill="#ffffff" stroke="#1b2733" strokeWidth="1.5"/>
      <text x="430" y="412" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">A qualification statement that names what it did</text>
    </svg>
  );
}
