// Section 3 diagram: which of the three jobs each equipment category is built
// for. Supplied as artwork with the page copy and reproduced here unchanged -
// the arrangement is original, carries no value, dimension or limit, and
// redraws no figure from any standard.
const TITLE =
  "The three jobs and which category is built for which";
const DESC =
  "A matrix. Three columns are the three jobs ground handling equipment has to do: transport, lift and present. Six rows are the equipment categories. A filled mark shows the job a category is built for, a hollow mark shows a job it does only partly, and an empty cell shows a job it does not do.";

const TITLE_ID = "three-jobs-title";
const DESC_ID = "three-jobs-desc";

export default function ThreeJobsMatrix({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 860 470"
      role="img"
      aria-labelledby={`${TITLE_ID} ${DESC_ID}`}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title id={TITLE_ID}>{TITLE}</title>
      <desc id={DESC_ID}>{DESC}</desc>
      <rect width="860" height="470" fill="#ffffff"/>
      <text x="28" y="36" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="17" fontWeight="600" fill="#1b2733">What each category is built for</text>
      <text x="28" y="58" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="12.5" fontWeight="400" fill="#6b7c8d">Filled = built for it   ·   Hollow = partial   ·   Blank = not its job</text>
      <rect x="370" y="78" width="120" height="40" rx="4" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.25"/>
      <text x="430.0" y="98.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="600" fill="#1b2733">Transport</text>
      <rect x="510" y="78" width="120" height="40" rx="4" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.25"/>
      <text x="570.0" y="98.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="600" fill="#1b2733">Lift</text>
      <rect x="650" y="78" width="120" height="40" rx="4" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.25"/>
      <text x="710.0" y="98.0" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="600" fill="#1b2733">Present</text>
      <line x1="28" y1="130" x2="832" y2="130" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="150" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Bomb trolley and skid</text>
      <circle cx="430" cy="146" r="8" fill="#1f6f8b"/>
      <circle cx="570" cy="146" r="8" fill="#1f6f8b"/>
      <circle cx="710" cy="146" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <line x1="28" y1="174" x2="832" y2="174" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="194" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Munitions trailer</text>
      <circle cx="430" cy="190" r="8" fill="#1f6f8b"/>
      <line x1="28" y1="218" x2="832" y2="218" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="238" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Lift truck or loader</text>
      <circle cx="430" cy="234" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <circle cx="570" cy="234" r="8" fill="#1f6f8b"/>
      <circle cx="710" cy="234" r="8" fill="#1f6f8b"/>
      <line x1="28" y1="262" x2="832" y2="262" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="282" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Missile loading trolley</text>
      <circle cx="430" cy="278" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <circle cx="570" cy="278" r="8" fill="#1f6f8b"/>
      <circle cx="710" cy="278" r="8" fill="#1f6f8b"/>
      <line x1="28" y1="306" x2="832" y2="306" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="326" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Pod and payload trolleys</text>
      <circle cx="430" cy="322" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <circle cx="570" cy="322" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <circle cx="710" cy="322" r="8" fill="#1f6f8b"/>
      <line x1="28" y1="350" x2="832" y2="350" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="370" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="14" fontWeight="400" fill="#1b2733">Adapters, cradles, saddles</text>
      <circle cx="710" cy="366" r="8" fill="#ffffff" stroke="#1f6f8b" strokeWidth="1.6"/>
      <line x1="28" y1="394" x2="832" y2="394" stroke="#aab6c2" strokeWidth="0.75"/>
      <text x="28" y="424" textAnchor="start" fontFamily="Inter, Segoe UI, Helvetica, Arial, sans-serif" fontSize="13" fontWeight="400" fill="#6b7c8d" fontStyle="italic">Equipment that fails in service has usually failed at the third job.</text>
    </svg>
  );
}
