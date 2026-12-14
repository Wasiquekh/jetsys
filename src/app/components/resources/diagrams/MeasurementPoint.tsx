// Section 6 diagram: where the output characteristics of an aircraft ground
// power supply are specified.
//
// The specification point is marked at the aircraft attaching connector, the
// voltage drop along the cable is shown, and the sense line runs back from the
// aircraft end to the unit. No value, tolerance or length appears: the shape of
// the argument is the content, and the figures belong in the standard.
const ALT =
  "a ground power unit connected to an aircraft by cable, with the voltage shown falling along the cable from above nominal at the unit's terminals to nominal at the aircraft attaching connector, which is marked as the point the specification applies at, and a sense line running back from that connector to the unit.";

const CABLE_Y = 238;
const CABLE_FROM = 172;
const CABLE_TO = 452;
const NOMINAL_Y = 136;
const TERMINAL_Y = 100;

export default function MeasurementPoint({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 720 364"
      role="img"
      aria-label={ALT}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title>{ALT}</title>
      <defs>
        <marker id="mp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--ink, #22241e)" />
        </marker>
      </defs>

      <g fontFamily="inherit" fill="var(--ink, #22241e)">
        {/* what the voltage does between the two ends */}
        <text x={CABLE_FROM} y="62" fontSize="12.5" fontWeight="700" fill="var(--copy, #45463d)">
          Voltage along the cable
        </text>
        <path
          d={`M${CABLE_FROM},${NOMINAL_Y} L${CABLE_TO},${NOMINAL_Y}`}
          stroke="var(--copy, #45463d)"
          strokeWidth="1.25"
          strokeDasharray="6 4"
          fill="none"
        />
        <path
          d={`M${CABLE_FROM},${TERMINAL_Y} L${CABLE_TO},${NOMINAL_Y}`}
          stroke="var(--accent, #595613)"
          strokeWidth="2.25"
          fill="none"
        />
        <text x={CABLE_FROM} y={TERMINAL_Y - 10} fontSize="12.5">Above nominal</text>
        <text x={CABLE_TO + 10} y={NOMINAL_Y + 4} fontSize="12.5">Nominal</text>
        <path
          d={`M${CABLE_FROM + 26},${TERMINAL_Y + 3} L${CABLE_FROM + 26},${NOMINAL_Y - 3}`}
          stroke="var(--ink, #22241e)"
          strokeWidth="1.5"
          fill="none"
          markerStart="url(#mp-arrow)"
          markerEnd="url(#mp-arrow)"
        />
        <text x={CABLE_FROM + 36} y={(TERMINAL_Y + NOMINAL_Y) / 2 + 4} fontSize="12.5" fill="var(--copy, #45463d)">
          the drop the unit compensates for
        </text>

        {/* the unit, the cable, the connector and the aircraft */}
        <rect x="16" y="190" width="156" height="96" rx="7" fill="#ffffff" stroke="var(--ink, #22241e)" strokeWidth="1.25" />
        <text x="32" y="222" fontSize="13.5" fontWeight="700">Ground power</text>
        <text x="32" y="240" fontSize="13.5" fontWeight="700">unit</text>
        <text x="32" y="262" fontSize="12.5" fill="var(--copy, #45463d)">Output terminals</text>

        <path
          d={`M${CABLE_FROM},${CABLE_Y} L${CABLE_TO - 6},${CABLE_Y}`}
          stroke="var(--ink, #22241e)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <text x={(CABLE_FROM + CABLE_TO) / 2} y={CABLE_Y - 16} fontSize="12.5" textAnchor="middle" fill="var(--copy, #45463d)">
          Cable
        </text>

        {/* the point the specification applies at */}
        <rect x={CABLE_TO - 6} y="202" width="16" height="72" rx="3" fill="var(--gold, #e5d6a6)" stroke="#b9a76e" strokeWidth="1.75" />
        <text x={CABLE_TO + 2} y="192" fontSize="13" fontWeight="700" textAnchor="middle">
          Aircraft attaching connector
        </text>
        <text x={CABLE_TO + 2} y="292" fontSize="12.5" textAnchor="middle" fill="var(--accent, #595613)" fontWeight="700">
          the specification point
        </text>

        <path d={`M${CABLE_TO + 10},${CABLE_Y} L488,${CABLE_Y}`} stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" />
        <rect x="488" y="190" width="216" height="96" rx="7" fill="#ffffff" stroke="var(--ink, #22241e)" strokeWidth="1.25" />
        <text x="506" y="222" fontSize="13.5" fontWeight="700">Aircraft electrical system</text>
        <text x="506" y="244" fontSize="12.5" fill="var(--copy, #45463d)">What the aircraft actually</text>
        <text x="506" y="261" fontSize="12.5" fill="var(--copy, #45463d)">experiences</text>

        {/* the sense line back from the aircraft end */}
        <path
          d={`M${CABLE_TO},${CABLE_Y + 84} L${CABLE_FROM},${CABLE_Y + 84}`}
          stroke="var(--accent, #595613)"
          strokeWidth="1.75"
          strokeDasharray="7 4"
          fill="none"
          markerEnd="url(#mp-arrow)"
        />
        <path d={`M${CABLE_TO},${CABLE_Y + 40} L${CABLE_TO},${CABLE_Y + 84}`} stroke="var(--accent, #595613)" strokeWidth="1.75" strokeDasharray="7 4" fill="none" />
        <path d={`M${CABLE_FROM},${CABLE_Y + 84} L${CABLE_FROM},${CABLE_Y + 48}`} stroke="var(--accent, #595613)" strokeWidth="1.75" strokeDasharray="7 4" fill="none" />
        <text x={(CABLE_FROM + CABLE_TO) / 2} y={CABLE_Y + 104} fontSize="12.5" textAnchor="middle" fill="var(--copy, #45463d)">
          Sense line — the unit reads the voltage at the aircraft end and raises its output to suit
        </text>
      </g>
    </svg>
  );
}
