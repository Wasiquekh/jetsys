// Section 4 diagram: the four layers of requirement that a wiring drawing can
// legitimately cite at once, drawn with direction rather than as four boxes in
// a row.
//
// AS50881 selects from the component layer and produces the installed EWIS; the
// workmanship standard judges the built assembly from the side; the
// environmental and EMC standards sit above the installed result and test it.
// Every element is a public document name and the arrangement is original - no
// SAE or IPC figure is reproduced, traced or redrawn, and no value appears.
const ALT =
  "four layers of requirement with direction: component specifications feeding the design and installation standard, which produces the installed interconnection system; the workmanship standard judging the built assembly from the side; the environmental and electromagnetic standards testing the installed result from above.";

const BOX_X = 40;
const BOX_W = 368;
const MID = BOX_X + BOX_W / 2;

type Band = {
  y: number;
  h: number;
  heading: string;
  detail: string;
  tone: "band" | "result" | "core" | "base";
};

const BANDS: Band[] = [
  {
    y: 16,
    h: 60,
    heading: "Environmental and EMC standards",
    detail: "What the installation must survive, and must not emit",
    tone: "band",
  },
  {
    y: 120,
    h: 62,
    heading: "The installed EWIS",
    detail: "Wire, connectors, shields, clamps, protection and marking, as installed",
    tone: "result",
  },
  {
    y: 252,
    h: 74,
    heading: "AS50881",
    detail: "How the system is designed and installed: routing, separation,",
    tone: "core",
  },
  {
    y: 396,
    h: 60,
    heading: "Component specifications",
    detail: "What each part must be: wire, connectors, contacts, splices, sleeving",
    tone: "base",
  },
];

const FILL: Record<Band["tone"], { fill: string; opacity: number; stroke: string; width: number }> = {
  band: { fill: "#ffffff", opacity: 1, stroke: "var(--copy, #45463d)", width: 1.25 },
  result: { fill: "#ffffff", opacity: 1, stroke: "var(--ink, #22241e)", width: 1.25 },
  core: { fill: "var(--gold, #e5d6a6)", opacity: 0.55, stroke: "#b9a76e", width: 1.75 },
  base: { fill: "#ffffff", opacity: 1, stroke: "var(--copy, #45463d)", width: 1.25 },
};

export default function WiringStandardLayers({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 720 474"
      role="img"
      aria-label={ALT}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <title>{ALT}</title>
      <defs>
        <marker id="wsl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--ink, #22241e)" />
        </marker>
      </defs>

      <g fontFamily="inherit" fill="var(--ink, #22241e)">
        {BANDS.map((band) => {
          const style = FILL[band.tone];

          return (
            <g key={band.heading}>
              <rect
                x={BOX_X}
                y={band.y}
                width={BOX_W}
                height={band.h}
                rx="7"
                fill={style.fill}
                fillOpacity={style.opacity}
                stroke={style.stroke}
                strokeWidth={style.width}
              />
              <text x={BOX_X + 18} y={band.y + 26} fontSize="14" fontWeight="700">
                {band.heading}
              </text>
              <text x={BOX_X + 18} y={band.y + 45} fontSize="12.5" fill="var(--copy, #45463d)">
                {band.detail}
              </text>
            </g>
          );
        })}

        {/* AS50881's detail runs to a second line */}
        <text x={BOX_X + 18} y={252 + 62} fontSize="12.5" fill="var(--copy, #45463d)">
          support, protection, termination choice, identification
        </text>

        {/* the environmental and EMC layer tests the installed result */}
        <path d={`M${MID},76 L${MID},118`} stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" markerEnd="url(#wsl-arrow)" />
        <text x={MID + 12} y="102" fontSize="12.5" fill="var(--copy, #45463d)">tests</text>

        {/* AS50881 produces the installed result */}
        <path d={`M${MID},252 L${MID},182`} stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" markerEnd="url(#wsl-arrow)" />
        <text x={MID + 12} y="221" fontSize="12.5" fill="var(--copy, #45463d)">installed per</text>

        {/* AS50881 selects from the component layer */}
        <path d={`M${MID},396 L${MID},326`} stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" markerEnd="url(#wsl-arrow)" />
        <text x={MID + 12} y="365" fontSize="12.5" fill="var(--copy, #45463d)">selects from</text>

        {/* the workmanship standard judges the built article, from the side */}
        <rect x="436" y="232" width="252" height="96" rx="7" fill="#ffffff" stroke="var(--copy, #45463d)" strokeWidth="1.25" />
        <text x="452" y="258" fontSize="14" fontWeight="700">IPC/WHMA-A-620</text>
        <text x="452" y="277" fontSize="12.5" fill="var(--copy, #45463d)">Whether the built assembly is</text>
        <text x="452" y="294" fontSize="12.5" fill="var(--copy, #45463d)">acceptable, at a stated class.</text>
        <text x="452" y="314" fontSize="12.5" fill="var(--copy, #45463d)">Stops at the assembly</text>
        <path d="M432,206 L412,206" stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" markerEnd="url(#wsl-arrow)" />
        <path d="M432,232 L432,206" stroke="var(--ink, #22241e)" strokeWidth="1.75" fill="none" />
        <text x="440" y="196" fontSize="12.5" fill="var(--copy, #45463d)">judges the built assembly</text>
      </g>
    </svg>
  );
}
