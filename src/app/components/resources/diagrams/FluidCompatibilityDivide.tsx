// Section 3 diagram: the two fluid compatibility worlds and the barrier between
// them. Every element is a public specification number; no fluid property value
// appears, and no chart from a specification or a manufacturer is redrawn.
const TITLE =
  "Two fluid worlds and the boundary between them";
const DESC =
  "Two panels side by side. The left panel groups the hydrocarbon fluids, which mix with one another. The right panel holds the phosphate ester fluids. A solid barrier runs between the panels, marked as not crossable. Below each panel is what differs across the boundary: seals, paints and handling.";

const TITLE_ID = "fluid-divide-title";
const DESC_ID = "fluid-divide-desc";

export default function FluidCompatibilityDivide({ className }: { className?: string }) {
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
      <text x="28" y="36" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="17" fontWeight="600" fill="#1b2733">Two worlds, not three</text>
      <text x="28" y="58" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">Fluids mix freely inside a panel. Nothing crosses the line between them.</text>
      <rect x="28" y="84" width="372" height="196" rx="5" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="214" y="110" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Hydrocarbon world</text>
      <rect x="52" y="130" width="324" height="28" rx="3" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="66" y="148" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">MIL-PRF-5606</text>
      <text x="362" y="148" textAnchor="end" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">mineral base</text>
      <rect x="52" y="166" width="324" height="28" rx="3" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="66" y="184" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">MIL-PRF-83282</text>
      <text x="362" y="184" textAnchor="end" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">synthetic hydrocarbon</text>
      <rect x="52" y="202" width="324" height="28" rx="3" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="66" y="220" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">MIL-PRF-87257</text>
      <text x="362" y="220" textAnchor="end" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">synthetic hydrocarbon</text>
      <rect x="52" y="238" width="324" height="28" rx="3" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="66" y="256" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">MIL-PRF-6083 · 46170</text>
      <text x="362" y="256" textAnchor="end" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">same miscibility group</text>
      <rect x="460" y="84" width="372" height="196" rx="5" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="646" y="110" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Phosphate ester world</text>
      <rect x="484" y="130" width="324" height="28" rx="3" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="498" y="148" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">SAE AS1241</text>
      <text x="794" y="148" textAnchor="end" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">phosphate ester</text>
      <text x="646" y="196" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d" fontStyle="italic">A separate chemistry, not a variant</text>
      <line x1="430" y1="84" x2="430" y2="159" stroke="#a4552c" strokeWidth="2.5"/>
      <line x1="430" y1="205" x2="430" y2="280" stroke="#a4552c" strokeWidth="2.5"/>
      <circle cx="430" cy="182" r="19" fill="#ffffff" stroke="#a4552c" strokeWidth="2.5"/>
      <line x1="421" y1="173" x2="439" y2="191" stroke="#a4552c" strokeWidth="2.5"/>
      <line x1="439" y1="173" x2="421" y2="191" stroke="#a4552c" strokeWidth="2.5"/>
      <rect x="388" y="216" width="84" height="18" fill="#ffffff"/>
      <text x="430" y="229" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="600" fill="#a4552c">no crossing</text>
      <rect x="28" y="304" width="804" height="98" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1"/>
      <text x="44" y="328" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">What changes across the line</text>
      <text x="44" y="352" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#1f6f8b">·</text>
      <text x="58" y="352" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#1b2733">Seals</text>
      <text x="190" y="352" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">elastomers for one are attacked by the other</text>
      <text x="44" y="369" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#1f6f8b">·</text>
      <text x="58" y="369" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#1b2733">Paints and finishes</text>
      <text x="190" y="369" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">coatings lifted on one side, untouched on the other</text>
      <text x="44" y="386" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#1f6f8b">·</text>
      <text x="58" y="386" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#1b2733">Handling</text>
      <text x="190" y="386" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">different protection, different spill discipline</text>
    </svg>
  );
}
