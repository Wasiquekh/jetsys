// Section 15 diagram: the chain from the Chicago Convention to an Indian
// aerodrome's own manual.
//
// Every element is a public document name and the arrangement is original - no
// ICAO figure is reproduced, traced or rearranged here, and no value, dimension
// or limit appears. The one thing the drawing adds to the table beside it is
// the division down the right-hand side: which layers bind the state and which
// bind the operator, which is section 15's argument in one glance.
const ALT =
  "regulatory chain from the Chicago Convention through the Aircraft Rules and CARs to an aerodrome manual, marking which layers bind the state and which bind the operator.";

type Layer = { layer: string; document: string; accent?: boolean };

const BINDS_STATE: Layer[] = [
  { layer: "The treaty", document: "Convention on International Civil Aviation" },
  { layer: "The international standard", document: "Annex 14, Volume I" },
];

const BINDS_OPERATOR: Layer[] = [
  { layer: "Primary legislation", document: "Aircraft Act 1934 and Aircraft Rules 1937, Part XI" },
  { layer: "Design criteria", document: "CAR Section 4, Series B, Part I" },
  { layer: "Licensing requirements", document: "CAR Section 4, Series F, Part I" },
  { layer: "The operator's own commitments", document: "The aerodrome manual", accent: true },
];

const ROWS = [...BINDS_STATE, ...BINDS_OPERATOR];

const TOP = 16;
const ROW_H = 64;
const GAP = 19;
const BOX_X = 16;
const BOX_W = 452;

const rowY = (index: number) => TOP + index * (ROW_H + GAP);

export default function AerodromeRegulatoryChain({ className }: { className?: string }) {
  const height = rowY(ROWS.length - 1) + ROW_H + 16;
  const stateSpan = { from: rowY(0), to: rowY(BINDS_STATE.length - 1) + ROW_H };
  const operatorSpan = {
    from: rowY(BINDS_STATE.length),
    to: rowY(ROWS.length - 1) + ROW_H,
  };

  return (
    <svg
      className={className}
      viewBox={`0 0 720 ${height}`}
      role="img"
      aria-label={ALT}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title>{ALT}</title>
      <defs>
        <marker id="arc-down" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--ink, #22241e)" />
        </marker>
      </defs>

      <g fontFamily="inherit" fill="var(--ink, #22241e)">
        {ROWS.map((row, index) => {
          const y = rowY(index);

          return (
            <g key={row.layer}>
              <rect
                x={BOX_X}
                y={y}
                width={BOX_W}
                height={ROW_H}
                rx="7"
                fill={row.accent ? "var(--gold, #e5d6a6)" : "#ffffff"}
                fillOpacity={row.accent ? 0.55 : 1}
                stroke={row.accent ? "#b9a76e" : "var(--ink, #22241e)"}
                strokeWidth={row.accent ? 1.75 : 1.25}
              />
              <text x={BOX_X + 18} y={y + 26} fontSize="12.5" fill="var(--copy, #45463d)">
                {row.layer}
              </text>
              <text x={BOX_X + 18} y={y + 47} fontSize="14" fontWeight="700">
                {row.document}
              </text>
              {index < ROWS.length - 1 ? (
                <path
                  d={`M${BOX_X + BOX_W / 2},${y + ROW_H} L${BOX_X + BOX_W / 2},${y + ROW_H + GAP}`}
                  stroke="var(--ink, #22241e)"
                  strokeWidth="1.75"
                  fill="none"
                  markerEnd="url(#arc-down)"
                />
              ) : null}
            </g>
          );
        })}

        {/* Who each group of layers binds - the division the table cannot show */}
        <path
          d={`M496,${stateSpan.from} L512,${stateSpan.from} L512,${stateSpan.to} L496,${stateSpan.to}`}
          fill="none"
          stroke="var(--copy, #45463d)"
          strokeWidth="1.25"
        />
        <text x="524" y={(stateSpan.from + stateSpan.to) / 2 - 4} fontSize="13.5" fontWeight="700">
          Binds the state
        </text>
        <text x="524" y={(stateSpan.from + stateSpan.to) / 2 + 15} fontSize="12.5" fill="var(--copy, #45463d)">
          Not the operator
        </text>

        <path
          d={`M496,${operatorSpan.from} L512,${operatorSpan.from} L512,${operatorSpan.to} L496,${operatorSpan.to}`}
          fill="none"
          stroke="var(--accent, #595613)"
          strokeWidth="1.75"
        />
        <text x="524" y={(operatorSpan.from + operatorSpan.to) / 2 - 4} fontSize="13.5" fontWeight="700">
          Binds the operator
        </text>
        <text x="524" y={(operatorSpan.from + operatorSpan.to) / 2 + 15} fontSize="12.5" fill="var(--copy, #45463d)">
          What an aerodrome is
        </text>
        <text x="524" y={(operatorSpan.from + operatorSpan.to) / 2 + 31} fontSize="12.5" fill="var(--copy, #45463d)">
          actually held to
        </text>
      </g>
    </svg>
  );
}
