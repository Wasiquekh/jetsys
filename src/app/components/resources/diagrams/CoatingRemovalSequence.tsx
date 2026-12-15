// Section 2 diagram: the six-stage order the work runs in, with the rework
// return from inspection to cleaning. Supplied as artwork with the page copy.
// Nothing here is traced or redrawn from an IPC document, and the identification
// chart the standard carries is deliberately not reproduced.
const TITLE =
  "The order the work has to run in";
const DESC =
  "A sequence of six stages running left to right: identify the film, select the method, remove, clean, reapply, then inspect and record. An arrow returns from inspect to clean to show rework. A note marks the first stage as the one that constrains every stage after it.";

const TITLE_ID = "coating-removal-title";
const DESC_ID = "coating-removal-desc";

export default function CoatingRemovalSequence({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 860 330"
      role="img"
      aria-labelledby={`${TITLE_ID} ${DESC_ID}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title id={TITLE_ID}>{TITLE}</title>
      <desc id={DESC_ID}>{DESC}</desc>
      <rect width="860" height="330" fill="#ffffff"/>
      <text x="28" y="36" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="17" fontWeight="600" fill="#1b2733">The sequence, and why the first stage governs the rest</text>
      <rect x="28" y="96" width="118" height="74" rx="4" fill="#f1f5f8" stroke="#1f6f8b" strokeWidth="1.8"/>
      <text x="38" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#1f6f8b">1</text>
      <text x="87.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Identify</text>
      <text x="87.0" y="157" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">the film</text>
      <line x1="148" y1="133" x2="154" y2="133" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M163 133 L154 128.5 L154 137.5 Z" fill="#6b7c8d"/>
      <rect x="165" y="96" width="118" height="74" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="175" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#6b7c8d">2</text>
      <text x="224.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Select</text>
      <text x="224.0" y="157" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">the method</text>
      <line x1="285" y1="133" x2="291" y2="133" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M300 133 L291 128.5 L291 137.5 Z" fill="#6b7c8d"/>
      <rect x="302" y="96" width="118" height="74" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="312" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#6b7c8d">3</text>
      <text x="361.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Remove</text>
      <line x1="422" y1="133" x2="428" y2="133" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M437 133 L428 128.5 L428 137.5 Z" fill="#6b7c8d"/>
      <rect x="439" y="96" width="118" height="74" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="449" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#6b7c8d">4</text>
      <text x="498.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Clean</text>
      <line x1="559" y1="133" x2="565" y2="133" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M574 133 L565 128.5 L565 137.5 Z" fill="#6b7c8d"/>
      <rect x="576" y="96" width="118" height="74" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="586" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#6b7c8d">5</text>
      <text x="635.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Reapply</text>
      <text x="635.0" y="157" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">the coating</text>
      <line x1="696" y1="133" x2="702" y2="133" stroke="#6b7c8d" strokeWidth="1.4"/>
      <path d="M711 133 L702 128.5 L702 137.5 Z" fill="#6b7c8d"/>
      <rect x="713" y="96" width="118" height="74" rx="4" fill="#ffffff" stroke="#aab6c2" strokeWidth="1.25"/>
      <text x="723" y="116" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="11.5" fontWeight="700" fill="#6b7c8d">6</text>
      <text x="772.0" y="140" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#1b2733">Inspect</text>
      <text x="772.0" y="157" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d">and record</text>
      <path d="M772.0 176 L772.0 208 L498.0 208 L498.0 180" fill="none" stroke="#6b7c8d" strokeWidth="1.3" strokeDasharray="5 4"/>
      <path d="M498.0 174 L493.5 183 L502.5 183 Z" fill="#6b7c8d"/>
      <text x="635.0" y="224" textAnchor="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12" fontWeight="400" fill="#6b7c8d" fontStyle="italic">rework where inspection fails</text>
      <rect x="28" y="250" width="804" height="52" rx="4" fill="#f1f5f8" stroke="#aab6c2" strokeWidth="1"/>
      <text x="44" y="272" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13.5" fontWeight="600" fill="#1b2733">Stage 1 constrains every stage after it.</text>
      <text x="44" y="291" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d">The film decides the method, the method decides the damage, and the damage decides what the recoat has to cover.</text>
    </svg>
  );
}
