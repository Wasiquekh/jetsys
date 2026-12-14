import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "AS50881 Aerospace Wiring Requirements Explained | Jetsys Defence";
export const metaDescription = "What SAE AS50881 requires of aerospace wiring: wire selection and derating, routing and separation, shielding, terminations, protection, inspection and the current revision.";
export const title = "AS50881 and Aerospace Wiring: What the Standard Requires";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "AS50881";

export const datePublished = "2026-12-14";
export const dateModified = "2026-12-14";

export const introduction = [
  "SAE AS50881 is the aerospace wiring specification covering electrical wiring interconnection systems — EWIS — from the selection of wire and wiring devices through to their installation in an aerospace vehicle. Vehicle here means more than an airliner: manned and unmanned aeroplanes, helicopters, lighter-than-air vehicles, missiles and external pods.",
  "One distinction reframes the whole subject. AS50881 governs how wiring is designed and installed. It does not govern whether a finished assembly is acceptable on the bench — that job belongs to the workmanship standard. A great deal of confusion in this field comes from treating the two as competitors rather than as layers. Section 4 develops it.",
  "The current revision is AS50881H, revised 13 January 2023. Several earlier revisions are still cited on drawings and in legacy specifications, which is why the revision letter matters more here than on most standards. This page is current as at 27 November 2026.",
  "It covers the specification's lineage from its military predecessor, how the document is organised, how it relates to the workmanship, component and environmental standards, and then the requirement areas in turn: wire selection and derating, routing and separation, support and bend radius, shielding and bonding, terminations, protection, identification, inspection and documentation. It closes with how the specification reaches an Indian programme.",
  "This page explains what the specification contains and paraphrases what its requirements govern. The specification itself, and the design authority for the platform, are the only authority for any specific installation.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-is-as50881",
    title: "What AS50881 Is",
    blocks: [
      { kind: "heading", title: "The specification in one paragraph" },
      {
        kind: "paragraph",
        text: "AS50881, Wiring Aerospace Vehicle, is an aerospace specification published by SAE International. It covers electrical wiring interconnection systems from the selection of wiring, wiring devices, optical cabling and termination devices through to their installation in an aerospace vehicle. It is maintained by SAE's AE-8A committee, whose remit is electrical wiring and fibre optic interconnect systems installation. That detail is worth more than provenance: the committee's own name carries both the fibre optic scope and the word installation, which between them are a fair summary of what the specification is and is not.",
      },
      { kind: "heading", title: "EWIS: what the term covers" },
      {
        kind: "paragraph",
        text: "EWIS stands for electrical wiring interconnection system, and the system framing is the whole point of using it. An EWIS is not just wire. It is the wire and cable, the connectors and their accessories, the terminations and splices, the grounding and bonding devices, the shields and braids, the clamps and ties that route and support bundles, the sleeving and conduit that protect them, and the labels that identify them — taken together, as installed, as one thing.",
      },
      {
        kind: "paragraph",
        text: "Why that framing matters: most wiring failures are installation and environment failures rather than conductor failures. Wire that was correctly selected fails because it chafed on a bracket, sat in a pool of hydraulic fluid, or ran too close to a hot duct. Which is why a specification about wiring spends most of its length on how wire is routed, supported, protected and identified rather than on the wire itself — and why this page gives more space to routing, support and protection than to wire selection.",
      },
      {
        kind: "paragraph",
        text: "Terms used throughout this page appear in the [glossary of aviation and ground support terms](/resources/aviation-ground-support-equipment-glossary).",
      },
      { kind: "heading", title: "What is in scope" },
      {
        kind: "paragraph",
        text: "Two dimensions of scope, and readers routinely underestimate both.",
      },
      {
        kind: "paragraph",
        text: "By subject: wiring and wiring devices, and optical cabling and termination devices. Fibre is explicitly within scope, which is not how most writing on AS50881 treats it.",
      },
      {
        kind: "paragraph",
        text: "By platform: manned and unmanned aeroplanes, helicopters, lighter-than-air vehicles, missiles and external pods. This is not a transport-aircraft document. An unmanned platform, a podded sensor or a missile harness sits inside the scope as written, and section 14 takes what each of those demands. That breadth is recent rather than original to the specification — section 2 shows how it grew.",
      },
      { kind: "heading", title: "What it is not" },
      {
        kind: "paragraph",
        text: "Three things AS50881 is not. Naming them early prevents most of the confusion on this subject.",
      },
      {
        kind: "paragraph",
        text: "It is not a workmanship acceptance standard. It does not tell an inspector whether a particular crimp is acceptable; that is the workmanship standard's job, and section 4 sets out the relationship between them.",
      },
      {
        kind: "paragraph",
        text: "It is not a wire specification. It does not define what a given wire type must be made of or must withstand. It selects from the specifications that do.",
      },
      {
        kind: "paragraph",
        text: "It is not a connector specification, for the same reason.",
      },
      {
        kind: "paragraph",
        text: "What it is, in one line: the document that says how components selected from other specifications are designed into, and installed in, a vehicle.",
      },
    ],
  },
  {
    id: "lineage",
    title: "From MIL-W-5088 to the Current Revision",
    blocks: [
      { kind: "heading", title: "The military predecessor" },
      {
        kind: "paragraph",
        text: "AS50881 took over from MIL-W-5088, Wiring, Aerospace Vehicle — a military specification covering the same ground for the same platform set. SAE developed AS50881 as the industry replacement for the final revision of that document.",
      },
      {
        kind: "paragraph",
        text: "What the transfer meant in practice is worth stating. A military specification is issued and maintained by a defence department. An SAE aerospace specification is issued and maintained by an industry committee of the people who design and build the equipment. The subject did not change; what changed was who keeps it current, and how — through a committee process fed by industry comment rather than through a departmental revision cycle.",
      },
      {
        kind: "paragraph",
        text: "Drawings and legacy specifications still carry the MIL number. A reader meeting it on an old drawing is not looking at a mistake. They are looking at a document that was superseded, with the current requirement now in AS50881.",
      },
      { kind: "heading", title: "The revision history" },
      {
        kind: "paragraph",
        text: "Ten issues in twenty-five years, and the current revision is now nearly four years old. The table below is the most practically useful thing on this page. A reader with a drawing in front of them can check the revision it cites against reality in a few seconds.",
      },
      {
        kind: "paragraph",
        text: "The two common cases are a drawing citing a revision two or three steps behind current, and a drawing citing AS50881 with no letter at all. Neither is an error in itself — a design may legitimately be held to the revision in force when it was approved — but both are things to establish rather than assume.",
      },
      {
        kind: "table",
        label: "AS50881 revision history",
        caption: "Table 1 — revision history",
        headers: ["Revision", "Date", "Status"],
        rows: [
          ["AS50881, first issue", "1 April 1998", "Historical"],
          ["AS50881A", "1 April 2000", "Historical"],
          ["AS50881B", "6 August 2003", "Historical"],
          ["AS50881B Amendment 1", "24 November 2003", "Historical"],
          ["AS50881C", "5 October 2006", "Historical"],
          ["AS50881D", "15 July 2010", "Historical"],
          ["AS50881E", "9 December 2013", "Historical"],
          ["AS50881F", "29 May 2015", "Historical"],
          ["AS50881G", "6 August 2019", "Historical"],
          ["AS50881H", "13 January 2023", "Current"],
        ],
      },
      { kind: "heading", title: "What changed in the current revision" },
      {
        kind: "paragraph",
        text: "Revision H is a consolidating revision rather than a change of direction, and a reader deciding whether it matters to them deserves that stated plainly. SAE's own rationale is that the document was revised to incorporate editorial and technical comments received and coordinated by the AE-8A System Installation Committee since August 2019 — which is the date of the previous revision — and that specification reference data was also updated.",
      },
      {
        kind: "paragraph",
        text: "That last phrase carries more than it looks. The specification invokes other documents for wire, connectors, contacts and sleeving, and those documents change on their own schedules. Updating the reference data means the pointers were brought current. A reader working to an older revision may be pointing at component specifications that have themselves since moved.",
      },
      { kind: "heading", title: "How the scope grew" },
      {
        kind: "paragraph",
        text: "Set the first issue beside the current one and the specification can be seen following its industry. The 1998 scope covered the selection through installation of wiring and wiring devices used in aerospace vehicles, and defined those vehicles as aeroplanes, helicopters, lighter-than-air vehicles and missiles. No optical cabling. No unmanned aircraft. No external pods. No EWIS framing. All four arrived later.",
      },
      {
        kind: "paragraph",
        text: "By revision C, in 2006, the subject scope had added optical cabling and termination devices and the platform list had added unmanned aeroplanes and external pods. The EWIS framing itself came later again, and is present by revision F.",
      },
      {
        kind: "paragraph",
        text: "That is a specification tracking its industry — fibre, unmanned platforms and podded systems entering the document as they entered service, and the system framing arriving once the field had settled on treating wiring as a system rather than as a collection of parts. It also tells a reader something about the document's standing: it is maintained, not merely reissued.",
      },
    ],
  },
  {
    id: "structure",
    title: "How the Specification Is Structured",
    blocks: [
      { kind: "heading", title: "The shape of the document" },
      {
        kind: "paragraph",
        text: "A specification of this kind is arranged in a predictable order, and knowing it makes the document navigable. It opens with scope — what is covered, and which vehicles it applies to. Then applicable documents: the other specifications it invokes. Then the requirements, running from general provisions into detailed requirements organised by subject area, with the quantitative detail carried in tables and figures rather than in the prose.",
      },
      {
        kind: "paragraph",
        text: "Ninety pages is not ninety pages of text. A large share is tables and figures, and that structural fact governs both how the document is used and how this page is written.",
      },
      { kind: "heading", title: "Where the numbers live" },
      {
        kind: "paragraph",
        text: "The quantitative requirements — current-carrying capacity and derating, bend radius, separation, support spacing — sit in tables and figures, not in sentences. That has a consequence, and it is the reason this page reads as it does.",
      },
      {
        kind: "paragraph",
        text: "The specification cannot usefully be summarised numerically. A derating figure means nothing without the table it sits in, which qualifies it by bundle size, by altitude and by ambient conditions. Lifting one number out of that table and putting it on a web page produces something worse than no information, because it reads as an answer.",
      },
      {
        kind: "paragraph",
        text: "So this page paraphrases what each requirement governs and explains why it exists, and sends the reader to the specification for the values. Said once, here, without apology: the values are SAE's content, they are priced, and they are only correct in context. What a reader gets here instead is the reasoning — which is what lets them read the real table correctly when they open it.",
      },
      { kind: "heading", title: "Applicable documents, and why the list matters" },
      {
        kind: "paragraph",
        text: "The specification invokes other documents for the things it does not itself define: wire, connectors, contacts, splices, terminals, sleeving and identification materials. A requirement in AS50881 is therefore often a pointer. It says which kind of part to select and under what conditions; the part itself is defined elsewhere.",
      },
      {
        kind: "paragraph",
        text: "The practical consequence is one people tend to discover late. Working to AS50881 means holding a small library, not one document. A drawing citing AS50881 and nothing else has invoked a specification that immediately invokes others, and which revision of each of those applies is a real question with a real answer somewhere in the design data. It is also why section 2's note about updated reference data is not a formality.",
      },
      { kind: "heading", title: "How requirements are worded" },
      {
        kind: "paragraph",
        text: "Not every sentence in a specification is a requirement. Mandatory provisions, conditional provisions and guidance read differently and bind differently, and the document distinguishes between them.",
      },
      {
        kind: "paragraph",
        text: "Why that matters concretely: a drawing that says per AS50881 has invoked the specification's mandatory provisions, and what else it has invoked — which conditional cases apply, which guidance was intended as direction — is exactly the ambiguity section 13 argues a drawing should resolve rather than pass on.",
      },
      {
        kind: "paragraph",
        text: "Read a requirement, establish whether it is mandatory or conditional, then establish what condition triggers it. That order answers most questions on this subject.",
      },
      {
        kind: "table",
        label: "Requirement areas and where the detail sits",
        caption: "Table 2 — requirement areas, and where the detail sits",
        headers: ["Requirement area", "What it governs", "Where the detail sits"],
        rows: [
          ["Wire selection and sizing", "Which wire type and what gauge, for a circuit and its environment", "Prose for method; tables for capacity and derating"],
          ["Routing, separation and segregation", "Where wiring runs, what may share a route, clearance from hazards", "Prose for principle; tables for distances and circuit categories"],
          ["Support, clamping and bend radius", "How wiring is held, and how sharply it may turn", "Tables and figures; bend radius expressed against diameter"],
          ["Shielding, bonding and grounding", "How shields are terminated, where returns and bonds are taken", "Prose and figures for termination methods"],
          ["Terminations and splices", "Which termination types are permitted, and on what conditions", "Prose for conditions; invoked specifications for the parts"],
          ["Protection", "Sleeving, conduit and other protection, by zone and exposure", "Prose for principle; invoked specifications for materials"],
          ["Identification and marking", "What is identified, by what method, how durably", "Prose for method; invoked specifications for materials"],
          ["Inspection and verification", "What must be verified, and what each check establishes", "Prose, with test parameters where specified"],
        ],
      },
    ],
  },
  {
    id: "against-other-standards",
    title: "AS50881 Against the Other Wiring Standards",
    blocks: [
      { kind: "diagram", name: "wiring-standard-layers" },
      { kind: "heading", title: "The layers" },
      {
        kind: "paragraph",
        text: "Four layers, all legitimately citable in one requirement list, none interchangeable with another.",
      },
      {
        kind: "paragraph",
        text: "Component specifications say what a part must be — a wire type, a connector series, a contact, a splice, a sleeving material, each defined by its own document with its own tests.",
      },
      {
        kind: "paragraph",
        text: "AS50881 says how the system is designed and installed. It selects from the component layer and governs routing, separation, support, protection, termination choice and identification.",
      },
      {
        kind: "paragraph",
        text: "The workmanship standard says whether a finished assembly is acceptable, judging the built article against visual and dimensional criteria.",
      },
      {
        kind: "paragraph",
        text: "The environmental and EMC standards say what the installation must survive and must not emit.",
      },
      {
        kind: "paragraph",
        text: "Once a reader holds those four, a drawing citing a wire specification, AS50881, a workmanship class and an environmental qualification standard stops reading as a contradiction and starts reading as a complete requirement set. Confusion on this subject is almost always layer confusion.",
      },
      { kind: "heading", title: "AS50881 and IPC/WHMA-A-620" },
      {
        kind: "paragraph",
        text: "This is the pair that causes the arguments. IPC/WHMA-A-620, Requirements and Acceptance for Cable and Wire Harness Assemblies, is the industry-consensus workmanship standard for cable and harness assemblies, published by IPC with the wiring harness manufacturers' association. The current revision is F, published in October 2025, superseding revision E of October 2022. It is organised in three classes, of which Class 3 is the highest-reliability class — for assemblies where continued performance, or performance on demand, is critical. That is the class aerospace work is normally specified to.",
      },
      {
        kind: "paragraph",
        text: "Its own published scope settles the relationship better than any argument. A-620 describes materials, methods, tests and acceptance criteria for producing crimped, mechanically secured and soldered interconnections, together with the assembly activities that go with cable and harness assemblies.",
      },
      {
        kind: "paragraph",
        text: "Read that list again and notice what is absent: no routing, no separation from hazards, no zonal protection, no derating, no bend radius against structure. The workmanship standard's own scope stops at the assembly. It says nothing about where that assembly goes in an aircraft, because that was never its job.",
      },
      {
        kind: "paragraph",
        text: "AS50881 starts exactly where A-620 stops. One governs the article; the other governs the installation. A harness can be flawless against A-620 Class 3 and wrong against AS50881 — correctly built, incorrectly routed — and the reverse is just as possible. Which is why the two are specified together, and why which one applies is the wrong question. Both do.",
      },
      { kind: "heading", title: "Component and material specifications" },
      {
        kind: "paragraph",
        text: "The layer AS50881 selects from, and the layer most often named loosely. The families: wire and cable specifications covering conductor, insulation system and temperature rating; connector specifications covering series, shell style, environmental class and contact arrangement; contact and crimp specifications covering both the contact and the tooling that terminates it; splice specifications; and sleeving, tubing and identification material specifications.",
      },
      {
        kind: "paragraph",
        text: "This page names families rather than designations, deliberately. Specification numbers in this field are easy to recall approximately and easy to get subtly wrong — a missing dash, the wrong slash sheet, a superseded number — and a wrong designation on a standards page undoes the section it sits in. Designations belong on the drawing, taken from the design data.",
      },
      {
        kind: "paragraph",
        text: "What matters structurally is the relationship. AS50881 tells a designer what kind of part the application needs; the component specification says what that part is; and the drawing has to name both.",
      },
      { kind: "heading", title: "The environmental and EMC layer" },
      {
        kind: "paragraph",
        text: "Two further bodies of requirement sit alongside, and they test rather than design.",
      },
      {
        kind: "paragraph",
        text: "Environmental qualification covers what equipment and its installation must survive — temperature, altitude, vibration, humidity, fluid exposure and the rest of the conditions an airborne installation meets. On a civil programme the airborne equipment environmental qualification standard published by RTCA is the document most commonly cited for it.",
      },
      {
        kind: "paragraph",
        text: "Electromagnetic effects requirements cover what a system must tolerate and what it must not emit, which is where section 8's shielding and bonding requirements get their purpose. On a military programme these arrive through the applicable defence standard for electromagnetic environmental effects.",
      },
      {
        kind: "paragraph",
        text: "Both are relationships rather than overlaps: AS50881 governs an installation that then has to pass these.",
      },
      { kind: "heading", title: "The civil EWIS regime" },
      {
        kind: "paragraph",
        text: "A separate route to a similar end — and a reader on a civil programme may never cite AS50881 at all.",
      },
      {
        kind: "paragraph",
        text: "Transport category airworthiness rules carry their own EWIS requirements. In the United States they sit in 14 CFR Part 25, Subpart H, sections 25.1701 to 25.1733, introduced by the Enhanced Airworthiness Program for Airplane Systems and Fuel Tank Safety rule of November 2007. The subpart covers the EWIS definition, function and installation, system separation, system safety, component identification, fire protection, electrical bonding, protection of EWIS, and instructions for continued airworthiness. The European certification code carries an equivalent Subpart H with its own acceptable means of compliance, and FAA guidance on showing compliance with the subpart is published as an advisory circular.",
      },
      {
        kind: "paragraph",
        text: "One difference between the two regimes is worth knowing and is almost never stated. The civil EWIS definition explicitly excludes fibre optics. AS50881's scope explicitly includes optical cabling and termination devices. The same fibre installation can therefore sit inside AS50881's scope and outside the civil definition of EWIS — which matters on a programme citing both, and which is the kind of gap that gets found late.",
      },
      {
        kind: "table",
        label: "The four layers and how each is cited",
        caption: "Table 3 — the four layers, and how each is cited",
        headers: ["Layer", "What it governs", "Who issues it", "How it is cited on a drawing"],
        rows: [
          ["Component specifications", "What a part must be: wire, connectors, contacts, splices, sleeving", "Various — defence departments, SAE and other bodies", "By designation, usually line by line on the wire list or bill of materials"],
          ["AS50881", "How the system is designed and installed: routing, separation, support, protection, termination choice, identification", "SAE International", "By specification number and revision letter, as a general note or an installation requirement"],
          ["IPC/WHMA-A-620", "Whether a finished assembly is acceptable, against visual and dimensional criteria", "IPC, with the wiring harness manufacturers' association", "By standard and class — the class matters as much as the standard does"],
          ["Environmental and EMC standards", "What the installation must survive, and what it must not emit", "RTCA for civil airborne equipment; the applicable defence standard for military electromagnetic effects", "By document, usually at system or equipment level rather than on a harness drawing"],
          ["Civil EWIS rules", "The airworthiness requirements an EWIS must meet on a certified transport aeroplane", "The FAA and EASA, in their respective certification codes", "By rule paragraph, in certification data rather than manufacturing data"],
        ],
      },
      {
        kind: "paragraph",
        text: "The power that this wiring carries is characterised by its own standard, and the two documents sit under the same design authority on a military platform: [aircraft electric power characteristics](/resources/mil-std-704-aircraft-electrical-power).",
      },
    ],
  },
  {
    id: "wire-selection",
    title: "Wire Selection, Sizing and Derating",
    blocks: [
      {
        kind: "paragraph",
        text: "Five factors, each taken the same way: what it is, what drives the requirement, and where it goes wrong in practice. No values appear here — every quantity in this subject lives in a table in the specification, and section 3 explains why lifting one out is worse than useless.",
      },
      { kind: "heading", title: "Conductor and gauge" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "The conductor material and its cross-sectional size, expressed as a gauge. It is the starting point of every wire selection and the parameter a drawing states most plainly.",
      },
      { kind: "heading", level: 4, title: "What drives the requirement" },
      {
        kind: "paragraph",
        text: "Two independent things the gauge has to satisfy at once. The wire must carry its current without taking the insulation past the temperature it can withstand, and it must still deliver acceptable voltage at the far end of the run. Whichever of the two demands more conductor wins.",
      },
      { kind: "heading", level: 4, title: "Where it goes wrong" },
      {
        kind: "paragraph",
        text: "Sizing for current alone. The thermal calculation is the familiar one, so it gets done; the voltage drop check on a long run gets assumed. The circuit then works on the bench and sags in the aircraft.",
      },
      { kind: "heading", title: "Insulation and wire type" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "Wire is selected as a specified type rather than described in words. The type fixes the conductor, the insulation system, the temperature rating and the construction together, as one thing.",
      },
      { kind: "heading", level: 4, title: "What drives the requirement" },
      {
        kind: "paragraph",
        text: "The environment the wire runs through — temperature, fluid exposure, abrasion risk — together with weight, and the zone it passes through. A wire entirely acceptable in a pressurised cabin may be unacceptable in a wheel well.",
      },
      { kind: "heading", level: 4, title: "Where it goes wrong" },
      {
        kind: "paragraph",
        text: "A substitution made on conductor equivalence alone. The replacement carries the same current at the same gauge, so it looks equivalent — and the insulation system the original type was chosen for, which is what made it right for that zone, is quietly gone.",
      },
      { kind: "heading", title: "Current-carrying capacity and derating" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "The current a wire may carry continuously, which is not a single number per gauge. It depends on the surrounding environment and on what else is in the bundle.",
      },
      { kind: "heading", level: 4, title: "What drives the requirement" },
      {
        kind: "paragraph",
        text: "Heat has to leave the conductor. A single wire in free air sheds it readily. The same wire in the middle of a large bundle in a hot zone is surrounded by other wires that are also generating heat and insulating it. Its usable capacity falls, and the specification expresses that fall as derating.",
      },
      { kind: "heading", level: 4, title: "Where it goes wrong" },
      {
        kind: "paragraph",
        text: "Taking a rating from a wire specification and treating it as the installed rating. The wire's own rating is a property of the wire. The installed rating is a property of the installation, and only the second governs.",
      },
      { kind: "heading", title: "Voltage drop" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "The voltage lost along a conductor between source and load, assessed over the whole circuit rather than wire by wire.",
      },
      { kind: "heading", level: 4, title: "What drives the requirement" },
      {
        kind: "paragraph",
        text: "Conductor resistance, current and length. It bites hardest on long runs and on low-voltage systems, where a given drop is a larger share of the voltage available to start with.",
      },
      { kind: "heading", level: 4, title: "Where it goes wrong" },
      {
        kind: "paragraph",
        text: "A run lengthened during installation — routed around an obstruction, or rerouted after a structural change — without the drop being reassessed. Nothing visible changes. The circuit simply has less voltage at the far end than its design assumed.",
      },
      { kind: "heading", title: "Altitude and bundle effects" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "Two corrections applied to a wire's capacity: one for reduced cooling with altitude, one for the number of current-carrying wires in the same bundle.",
      },
      { kind: "heading", level: 4, title: "What drives the requirement" },
      {
        kind: "paragraph",
        text: "Thinner air carries less heat away, so a wire that sheds heat adequately at sea level may not at altitude. Bundle size works the same way for a different reason — more heat sources, and less surface from which to lose it.",
      },
      { kind: "heading", level: 4, title: "Where it goes wrong" },
      {
        kind: "paragraph",
        text: "Treating either as a minor correction. Both can be substantial, the two compound, and neither shows up in a bench test at ground level.",
      },
    ],
  },
  {
    id: "routing-and-separation",
    title: "Routing, Separation and Segregation",
    blocks: [
      {
        kind: "paragraph",
        text: "Separation requirements exist because two wires that each work perfectly can fail each other. That is the idea the whole section rests on, and it is why this part of the specification does more work than any other.",
      },
      { kind: "heading", title: "The two reasons separation is specified" },
      {
        kind: "paragraph",
        text: "Two different problems wear the same word, and conflating them is the commonest error in this area.",
      },
      {
        kind: "paragraph",
        text: "Electromagnetic interference. A current-carrying conductor produces a field and a nearby conductor couples to it. A power circuit switching an inductive load beside a low-level signal pair will inject noise into that pair whether or not anything is faulty. Separation here is about distance, geometry and shielding — keeping the coupling below what the victim circuit can tolerate.",
      },
      {
        kind: "paragraph",
        text: "Physical hazard. A conductor can chafe through to another conductor, to a fluid line, or arc to structure. Separation here is about consequence — keeping circuits far enough apart, or separated by something substantial enough, that one failure cannot propagate into a second.",
      },
      {
        kind: "paragraph",
        text: "They call for different kinds of separation and they are specified differently. Distance helps both. Shielding helps only the first, and a physical barrier helps mainly the second.",
      },
      { kind: "heading", title: "Circuit categories and segregation" },
      {
        kind: "paragraph",
        text: "Circuits are grouped by character, and the grouping governs what may share a bundle or a route. The principle is that circuits of different character do not mix well. High-current power switching, low-level analogue signal, digital data, and circuits that must not be disturbed under any circumstances each impose and tolerate different things. Putting them in one bundle makes the most sensitive member the limiting factor for all of them.",
      },
      {
        kind: "paragraph",
        text: "So the specification sets out categories, with rules about which may run together, which must be separated, and on what conditions a shared route is acceptable. The categories themselves, and the distances attaching to them, are specification content and are not reproduced here.",
      },
      {
        kind: "paragraph",
        text: "The structural point a reader can act on: a bundle is a design decision, not a tidying decision. Which wires share it is governed.",
      },
      { kind: "heading", title: "Separation from hazards" },
      {
        kind: "paragraph",
        text: "Routing relative to fuel, hydraulic and oxygen systems, and to anything that moves or gets hot. This is the clearest case on the page of a requirement whose reason is obvious the moment it is stated.",
      },
      {
        kind: "paragraph",
        text: "A chafe between two signal wires is an electrical problem, found at the next functional check. A chafe between a wire and a fuel line is not an electrical problem at all. So the requirement is written about consequence rather than probability. It does not ask how likely contact is; it asks what happens if there is contact, and sets the separation so that the answer is tolerable.",
      },
      {
        kind: "paragraph",
        text: "Routing above rather than below a fluid line, so that a leak does not run onto the wiring, belongs to the same logic.",
      },
      { kind: "heading", title: "Redundancy separation" },
      {
        kind: "paragraph",
        text: "Redundant systems are routed apart so that one event cannot take both. That sentence is the requirement, and the load-bearing word is event. Redundancy that is electrically independent but physically adjacent is not redundancy against the failures that matter — a fire in a bay, a structural penetration, a failed bracket that lets a bundle fall onto something hot. Two channels in the same loom are two channels with one common cause.",
      },
      {
        kind: "paragraph",
        text: "It is a design requirement rather than an installation preference, which means it is settled on the drawing and verified at installation, not judged on the aircraft. It is also the requirement most directly relevant to flight-critical systems, and the one that most often constrains a retrofit — the space for a second, genuinely separated route may not exist.",
      },
      { kind: "heading", title: "Routing through structure" },
      {
        kind: "paragraph",
        text: "Wiring passes through ribs, bulkheads, frames and floors, and every penetration is a place where a bundle meets an edge. The general requirement is easy to state and easy to violate: the wire must not be the thing that wears.",
      },
      {
        kind: "paragraph",
        text: "Where a bundle passes through structure, something else takes the load and the abrasion — a grommet, a bushing, a bulkhead fitting, a conduit. Where the hole is in a pressure boundary, that fitting has a sealing job as well.",
      },
      {
        kind: "paragraph",
        text: "Clearance at the penetration matters as much as the fitting. A bundle that is correctly grommeted but held in tension against one side of the hole will wear through the grommet first and then through itself. Section 10 takes the protection side of this.",
      },
      { kind: "heading", title: "Moisture, low points and drip loops" },
      {
        kind: "paragraph",
        text: "Water goes down, and routing decides where down leads. Condensation forms in unheated spaces, fluids get spilled during maintenance, and seals leak. The routing question is where that water collects and what it collects on. A bundle routed so that its lowest point is a connector has arranged for water to sit in the connector.",
      },
      {
        kind: "paragraph",
        text: "The answers are mostly geometric. Route so that low points fall where water can drain rather than pool. Bring wiring up to a connector from below, so that a drip loop forms and water runs off before the connector rather than into it. Avoid making a harness the lowest thing in a bay. Short, practical, and routinely left out of accounts of this subject — which is why it is in this one.",
      },
    ],
  },
  {
    id: "support-and-bend-radius",
    title: "Support, Clamping and Bend Radius",
    blocks: [
      { kind: "heading", title: "Why support spacing is specified at all" },
      {
        kind: "paragraph",
        text: "Unsupported wire moves, and movement against structure is how installations fail. An aircraft vibrates continuously and manoeuvres intermittently. A bundle held at two widely spaced points will sag between them and oscillate under vibration, and wherever that oscillation brings it against a bracket, a rib edge or another bundle, it wears. The wear is slow, invisible from outside the loom, and cumulative over years.",
      },
      {
        kind: "paragraph",
        text: "So support spacing is a vibration and chafe requirement before it is a tidiness requirement. The specification sets maximum spacings — which is to say it sets a limit on how much unsupported length is free to move. Those spacings vary with bundle size and with the installation, and they are in the specification rather than on this page.",
      },
      { kind: "heading", title: "Clamp selection and installation" },
      {
        kind: "paragraph",
        text: "A clamp has three jobs: hold the bundle without crushing it, insulate or cushion it where it would otherwise bear on metal, and survive the environment it is installed in — temperature, fluids, and the vibration that is working to loosen it.",
      },
      {
        kind: "paragraph",
        text: "The general requirement is that the clamp suits the bundle, not that the bundle is made to suit the clamp. An oversized clamp lets the bundle move inside it, which reproduces the problem support was meant to solve. An undersized clamp compresses the insulation, and compressed insulation at a fixed point under vibration is where a chafe begins from the inside.",
      },
      {
        kind: "paragraph",
        text: "Installation torque is specified where it matters, and is not given here. The point for a reader is that it is a controlled parameter rather than a matter of feel.",
      },
      { kind: "heading", title: "Bend radius" },
      {
        kind: "paragraph",
        text: "A minimum bend radius exists because bending a wire too tightly damages it, in two ways that matter differently. Mechanically, a tight bend stresses the insulation on the outside of the curve and can thin it, and in the worst case damages the conductor or the strand lay beneath. Electrically, in shielded and coaxial construction, a tight bend changes the geometry between conductor and shield and with it the cable's impedance — so a bend that passes visual inspection can still degrade a controlled-impedance circuit.",
      },
      {
        kind: "paragraph",
        text: "The structural fact a reader needs is this: the limit is expressed in relation to the bundle or cable diameter, as a multiplier, not as a fixed dimension. A larger bundle gets a correspondingly larger minimum radius. That is why there is no single answer to how tight a bend may be, and why asking for one is asking the wrong question. The multipliers are in the specification.",
      },
      {
        kind: "paragraph",
        text: "Fibre is stricter, and separately specified. An optical fibre bent too tightly loses light at the bend rather than failing outright, which is both harder to detect and easier to introduce during installation. Since the specification covers optical cabling, it covers this too — and anyone treating a fibre run as a copper run of the same diameter will be outside the requirement without knowing it.",
      },
      { kind: "heading", title: "Slack and strain relief" },
      {
        kind: "paragraph",
        text: "Slack is required at terminations and across joints, and too much slack is also a defect. The balance is the content.",
      },
      {
        kind: "paragraph",
        text: "Too little, and the termination carries load. Any relative movement between harness and connector — from vibration, from thermal expansion, from the connector being mated and demated — is then taken by the contacts and the wire immediately behind them, which is the part of the installation least able to take it.",
      },
      {
        kind: "paragraph",
        text: "Too much, and the surplus has to go somewhere. It loops, it sags, it finds a bracket to rest on, and slack intended to protect the termination becomes the chafe point instead.",
      },
      {
        kind: "paragraph",
        text: "What the specification governs is the provision rather than the appearance: enough slack to relieve strain and to allow a termination to be remade, held so that the surplus cannot move.",
      },
      { kind: "heading", title: "Movement, hinges and flexing" },
      {
        kind: "paragraph",
        text: "A static installation rule is not enough where the structure moves. Routing across a hinge, a control surface, a landing gear leg or a sliding door puts a bundle into repeated flexure for the life of the aircraft. The requirement changes character there: the question stops being whether the installation is correct now and becomes how many cycles it will survive.",
      },
      {
        kind: "paragraph",
        text: "So the provisions address the service loop that allows the movement without strain, the orientation of that loop relative to the axis of motion, the support either side of the moving section, and in some cases a cable construction chosen for flex life rather than for static properties.",
      },
      {
        kind: "paragraph",
        text: "Two things to establish for any moving installation: the full range of motion, including positions the structure only reaches during maintenance, and whether any point in that range closes the loop onto something. A loop that is generous at one extreme and pinched at the other has not been assessed through the range.",
      },
    ],
  },
  {
    id: "shielding-and-bonding",
    title: "Shielding, Bonding and Grounding",
    blocks: [
      { kind: "heading", title: "What shielding is for" },
      {
        kind: "paragraph",
        text: "A shield does two jobs in opposite directions, and most accounts consider only one of them.",
      },
      {
        kind: "paragraph",
        text: "Outward: it contains the field produced by the circuit inside it, so that circuit does not interfere with its neighbours. A switching power circuit is shielded to protect everything around it.",
      },
      {
        kind: "paragraph",
        text: "Inward: it intercepts fields from outside, so the circuit inside is not disturbed by its neighbours. A low-level signal pair is shielded to protect itself.",
      },
      {
        kind: "paragraph",
        text: "Which direction matters decides how the shield is treated — where it is grounded, at how many points, and what else has to be true for it to work at all. A shield fitted without deciding which job it is doing is a shield whose termination will probably be wrong.",
      },
      { kind: "heading", title: "Shield termination" },
      {
        kind: "paragraph",
        text: "How a shield is terminated matters more than whether one is fitted. That is the most consequential statement in this section.",
      },
      {
        kind: "paragraph",
        text: "A shield works by giving interference current a low-impedance path to somewhere it can do no harm. If that path has impedance, the shield stops being a shield and starts being an antenna — and at the frequencies that cause trouble, even a short length of ordinary wire has substantial impedance.",
      },
      {
        kind: "paragraph",
        text: "Three methods, in general terms:",
      },
      {
        kind: "list",
        items: [
          "A pigtail gathers the shield into a short length of wire taken to a ground point. It is the easiest to make and the worst performer, because the pigtail's own inductance sits in series with the path the interference has to take. Its length is the variable that decides how badly it performs.",
          "A backshell termination lands the shield on a conductive backshell at the connector, which is bonded in turn to the connector shell and through it to structure. Shorter path, much lower impedance.",
          "A full-circumference termination lands the shield around its entire circumference rather than at a point. It is the best-performing arrangement, because it leaves no preferential path and no loop.",
        ],
      },
      {
        kind: "paragraph",
        text: "The trade is the usual one — the better terminations take more hardware, more assembly time and more skill. And the asymmetry is worth stating plainly: a shield grounded at the wrong point, or terminated through a long pigtail, can perform worse than no shield at all, because it has changed the circuit's behaviour while providing none of the protection it was fitted for.",
      },
      { kind: "heading", title: "Bonding against grounding" },
      {
        kind: "paragraph",
        text: "Two words used interchangeably in conversation and distinctly in a specification.",
      },
      {
        kind: "paragraph",
        text: "Bonding joins conductive parts to a common electrical potential. Its purpose is that no potential difference can arise between two pieces of structure, or between structure and equipment — so there is nothing to discharge across, no static accumulation, and a defined path for lightning and fault current.",
      },
      {
        kind: "paragraph",
        text: "Grounding provides a deliberate return or reference path for a circuit. Its purpose is functional: the circuit needs a return, and that return has to be where the design says it is.",
      },
      {
        kind: "paragraph",
        text: "They are different jobs that share hardware, which is why they get conflated. A bonding jumper and a ground strap can look identical, be fitted identically, and be doing unrelated things. The conflation produces two characteristic errors: treating a bond as though it can carry a return current it was never sized for, and treating a ground point as though its only requirement is continuity.",
      },
      { kind: "heading", title: "Return paths and ground points" },
      {
        kind: "paragraph",
        text: "Where a return is taken is a design decision, and it is controlled as one. Ground points are specified, located and identified on the drawing rather than chosen during installation. The reason is that the return path is part of the circuit. A return taken to a convenient nearby bracket instead of the specified point sends the current by a different route through structure — and that route is shared with whatever else returns through the same metal.",
      },
      {
        kind: "paragraph",
        text: "The consequence of a poor joint follows from the same logic, and is worth stating because it is so often misdiagnosed. Resistance in a return path does not announce itself as a bad ground. It shows up as a voltage offset, as noise on a sensitive circuit sharing that return, as an intermittent fault under vibration, or as a symptom in a system nobody associates with the joint. The troubleshooting goes to the symptom; the cause is a corroded ground stud two bays away.",
      },
      {
        kind: "paragraph",
        text: "So the requirements attach to the preparation and protection of the joint as much as to its location — clean metal, the correct hardware, controlled torque, and protection of the finished joint against the corrosion that would otherwise undo it.",
      },
      { kind: "heading", title: "Shield continuity through connectors" },
      {
        kind: "paragraph",
        text: "A shield is continuous only if it has been designed to be continuous across every interface it crosses. A connector is a break in the harness. The conductors cross it by design, through contacts. The shield crosses it only if something is provided to carry it — a conductive backshell either side, a shell-to-shell path, or a contact dedicated to the shield.",
      },
      {
        kind: "paragraph",
        text: "The failure mode is quiet. The shield terminates to the backshell on one side, the connector mates, and the shield on the far side terminates to its own backshell — but if the two shells are not bonded to each other through the mated interface, the shield is in two halves. Continuity testing to the right points catches that; assuming catches nothing. Section 12 returns to it as a verification requirement, and section 9 takes the backshell as hardware.",
      },
    ],
  },
  {
    id: "terminations",
    title: "Connectors, Terminations and Splices",
    blocks: [
      {
        kind: "paragraph",
        text: "This section covers only what the standard requires of a termination. How terminations are physically made and inspected is a different subject, covered in [how harness terminations are made](/resources/aerospace-wire-harness-manufacturing). Each type below takes the same three questions.",
      },
      { kind: "heading", title: "Crimped contacts" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "A contact attached to a conductor by controlled deformation — the barrel is compressed onto the strands so that metal flows into metal and the joint becomes gas-tight.",
      },
      { kind: "heading", level: 4, title: "Where it is used" },
      {
        kind: "paragraph",
        text: "The dominant aerospace termination, used for very nearly every connector contact in an installation. Why it is preferred over soldering is the subject of the last subsection here.",
      },
      { kind: "heading", level: 4, title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "The selection rather than the technique: which contact suits which wire gauge and type, and — critically — that the contact, the tool and the die form a qualified combination. A correct contact crimped with the wrong tool is not a correct termination, and nothing about the finished joint will say so from the outside.",
      },
      { kind: "heading", title: "Connectors and backshells" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "The connector carries the contacts across an interface. The backshell is the assembly behind it that does the mechanical and shielding work — strain relief, bundle entry, shield termination, environmental sealing.",
      },
      { kind: "heading", level: 4, title: "Where it is used" },
      {
        kind: "paragraph",
        text: "Wherever a harness has to be separable, which in an aircraft means every equipment interface, every bay boundary, and every point where a bundle must be broken to allow a removal.",
      },
      { kind: "heading", level: 4, title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "Connector selection as a pointer into the component specifications — series, shell style, environmental class, contact arrangement, keying — and the backshell as hardware in its own right. The backshell is where several of this page's other sections meet: strain relief and bend radius at the bundle entry from section 7, shield termination from section 8. More requirements converge on it than on any other single part.",
      },
      { kind: "heading", title: "Splices" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "A joint between two conductors made away from a connector, in the body of the harness.",
      },
      { kind: "heading", level: 4, title: "Where it is used" },
      {
        kind: "paragraph",
        text: "Where a run has to be joined — a repair, a modification, a branch, or a transition between wire types or gauges.",
      },
      { kind: "heading", level: 4, title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "Where a splice is permitted and where it is not, and the permission is conditional rather than general. Readers expect a flat prohibition; the reality is more interesting. Splices are constrained by location, by number, by being staggered within a bundle so that several do not fall at one cross-section, by the environment they sit in, and by which splice type and tooling may be used. What is prohibited is a splice made without those conditions satisfied — close enough to no splices in conversation, and quite different on a drawing.",
      },
      { kind: "heading", title: "Terminal lugs and stud terminations" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "A ring or similar terminal crimped to a conductor and secured under a nut on a threaded stud — the usual way of making a power connection to a bus bar, a terminal block or a ground point.",
      },
      { kind: "heading", level: 4, title: "Where it is used" },
      {
        kind: "paragraph",
        text: "Power distribution, grounding and bonding, and anywhere the current is beyond what a connector contact will carry.",
      },
      { kind: "heading", level: 4, title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "Terminal selection against conductor size; the stacking arrangement where more than one terminal shares a stud — how many, in what order, which way each faces; insulation and protection of the finished joint; and torque as a controlled parameter. Torque figures are specified and are not given here. The point is that a stud termination is tightened to a number rather than to a feel, and that the number is recorded.",
      },
      { kind: "heading", title: "Soldered terminations" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "A joint made by wetting conductor and terminal with molten solder.",
      },
      { kind: "heading", level: 4, title: "Where it is used" },
      {
        kind: "paragraph",
        text: "Within assemblies and on components, routinely. Within an aircraft installation, far more restrictively.",
      },
      { kind: "heading", level: 4, title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "Where soldering is and is not acceptable — and the reason is vibration. A soldered joint is rigid, and rigidity where a flexible conductor meets a fixed terminal concentrates all the flexing at the edge of the solder. Under continuous vibration the strands fatigue and break there, often inside the insulation where nothing is visible. A crimp stays mechanically compliant at that same interface. Which is why aerospace installation practice favours crimping and treats soldering in an installation as an exception needing justification, while accepting it readily inside an assembly that is itself supported.",
      },
    ],
  },
  {
    id: "protection",
    title: "Protection Against Chafing, Fluids and Heat",
    blocks: [
      {
        kind: "paragraph",
        text: "An installation that was correct on day one fails in year six because of what was around it, not because of what it was made of. This section is about environment, not accessories.",
      },
      { kind: "heading", title: "Zones, and why protection is zonal" },
      {
        kind: "paragraph",
        text: "Requirements vary by where in the vehicle the wiring runs, and the zone is what sets the environment. An engine bay is hot, oily and vibrating. A wheel well is wet, dirty, cold at altitude and full of moving structure. A pressurised cabin is benign by comparison but carries its own constraints on smoke and flammability. An unpressurised bay cycles through altitude, which means cycling through temperature and condensation. A wing is cold, flexes, and contains fuel.",
      },
      {
        kind: "paragraph",
        text: "The same wire type, correctly selected for one of those, can be wrong in another. The same goes for the clamp, the sleeving and the sealing arrangement — all of them zone-dependent.",
      },
      {
        kind: "paragraph",
        text: "That organising idea is what makes the rest of this section coherent. Protection is not a list of accessories to add; it is a response to a stated environment. The first question about any protection requirement is which zone it attaches to.",
      },
      { kind: "heading", title: "Chafing" },
      {
        kind: "paragraph",
        text: "The dominant wear mechanism in aircraft wiring, and the one behind most in-service findings. It happens wherever a bundle can move against something harder than itself: at structural penetrations, against bracket edges and fastener heads, where two bundles cross, where a bundle rests on a tube or a duct, and at the edge of a clamp that has worked loose.",
      },
      {
        kind: "paragraph",
        text: "The general principle is the one from section 6, and it bears repeating because so much follows from it — the wire must not be the sacrificial part. Where contact cannot be designed out, something is interposed that is meant to wear: a grommet, a sleeve, an edge protector, a cushioned clamp. That part is inspected and replaced; the wiring is not.",
      },
      {
        kind: "paragraph",
        text: "The corollary is useful on an inspection. A protective part showing wear is a part doing its job. A protective part showing no wear, next to a bundle that does, is a part fitted in the wrong place.",
      },
      { kind: "heading", title: "Fluids" },
      {
        kind: "paragraph",
        text: "Fuel, hydraulic fluid, de-icing fluid, lubricants, cleaning agents and water — each attacking something different. What fluid exposure does falls into three groups.",
      },
      {
        kind: "paragraph",
        text: "It attacks insulation directly, softening, swelling or embrittling some polymer systems while leaving others untouched, which is why wire type is selected against fluid exposure and not only against temperature. It attacks identification marking, and a wire whose marking has been dissolved is a wire that cannot safely be worked on — section 11 takes that up. And it collects, in exactly the places section 6's routing requirements are written to avoid.",
      },
      {
        kind: "paragraph",
        text: "The requirement set follows from those three: material selection against the fluids present in the zone, routing so that fluid drains rather than pools, and protection at the points where exposure cannot be avoided — beneath components known to seep, above all.",
      },
      { kind: "heading", title: "Heat and fire zones" },
      {
        kind: "paragraph",
        text: "Two different requirements get discussed under one word.",
      },
      {
        kind: "paragraph",
        text: "Ordinary thermal exposure is the derating question from section 5, applied geographically. Proximity to hot structure, to ducting, to an engine or an APU raises the ambient the wiring sits in, which reduces its usable capacity and shortens the life of its insulation. That requirement is met by selection, by routing and by distance.",
      },
      {
        kind: "paragraph",
        text: "Designated fire zones are a different matter. A fire zone is a region designed on the assumption that a fire can occur in it, and the requirements attaching there concern what happens during and after that fire — whether the wiring continues to function, whether it propagates flame, and whether it stays isolated from what it must not reach. Wiring that merely survives normal operating temperature in such a zone has met the lesser of the two requirements.",
      },
      { kind: "heading", title: "Sleeving, conduit and abrasion protection" },
      {
        kind: "paragraph",
        text: "The hardware answer, with an honest caveat attached. Sleeving, braided sheathing, spiral wrap, convoluted tubing and rigid conduit each protect a bundle from a different thing — abrasion, impact, fluid, radiated heat — and each is selected for the zone and the hazard rather than applied generally.",
      },
      {
        kind: "paragraph",
        text: "The caveat is the content. Protective covering traps heat and moisture. A sleeve that keeps abrasion off a bundle also keeps the bundle's own heat in, which feeds straight back into the derating from section 5. A sheath that keeps fluid off also holds whatever fluid gets in, against the insulation, for as long as it takes to evaporate — which inside a closed sheath can be a very long time.",
      },
      {
        kind: "paragraph",
        text: "So more protection is not automatically better. Each addition is a trade between the hazard it addresses and the two it can introduce.",
      },
    ],
  },
  {
    id: "identification",
    title: "Identification and Marking",
    blocks: [
      { kind: "heading", title: "Why identification is a requirement" },
      {
        kind: "paragraph",
        text: "A wire that cannot be identified cannot safely be worked on. That is the whole argument, and it belongs stated.",
      },
      {
        kind: "paragraph",
        text: "Consider what maintenance actually involves. A fault is traced to a circuit. The circuit has to be found inside a bundle of several hundred wires. The right one has to be disconnected, tested or replaced without disturbing its neighbours. And the work has to be verified against a drawing afterwards. Every step of that depends on the wire carrying an identity that matches the documentation.",
      },
      {
        kind: "paragraph",
        text: "Without it the options are to trace by continuity from both ends — slow, and often impossible with the aircraft assembled — or to guess. Identification is what makes an installation maintainable, and a cheap decision about it is paid for in every year of the aircraft's life.",
      },
      { kind: "heading", title: "Marking methods" },
      {
        kind: "paragraph",
        text: "Three broad approaches, each suiting different circumstances.",
      },
      {
        kind: "paragraph",
        text: "Direct printing onto the insulation, traditionally by hot stamp, which impresses the mark into the surface. Simple and durable on the right insulation — but the heat and pressure are themselves a constraint on which insulation it can be used on at all.",
      },
      {
        kind: "paragraph",
        text: "Laser marking, which alters the surface optically rather than mechanically. It suits insulation systems that hot stamping would damage, and it puts no mechanical stress into the wire.",
      },
      {
        kind: "paragraph",
        text: "Sleeve or label identification, where the mark is carried on something fitted over the wire rather than on the wire itself. The method of last resort for insulation that cannot be marked directly, and the method of choice where an identity has to be legible at a connector.",
      },
      {
        kind: "paragraph",
        text: "The point that matters is that marking method is not a free choice. It interacts with insulation type from section 5 — some systems will not take a hot stamp at all — and with fluid exposure from section 10, because the fluids that attack insulation attack marking too, and a method that survives one zone may be illegible in another.",
      },
      { kind: "heading", title: "What gets identified" },
      {
        kind: "paragraph",
        text: "More than wires. Wires carry a circuit identity traceable to the wire list. Harnesses carry an assembly identity traceable to the harness drawing. Connectors carry a reference traceable to the installation drawing, so that the right plug reaches the right receptacle. Ground points are identified too — because section 8's argument about controlled returns only holds if the ground point on the aircraft is the one named on the drawing.",
      },
      {
        kind: "paragraph",
        text: "The principle behind all four is the same, and it is stronger than it first looks: identification has to be traceable to the drawing, not merely present. A wire with a legible mark that appears nowhere in the wire list has not been identified. It has been labelled. The identity is useful only because it is the key into the documentation, which is the argument section 13 develops.",
      },
      { kind: "heading", title: "Durability and re-identification" },
      {
        kind: "paragraph",
        text: "Marking has to stay legible for the life of the installation, which is a longer requirement than it sounds. What degrades it: fluid exposure, abrasion where a bundle moves against structure, heat, ultraviolet exposure in some zones, and repeated handling at the points maintenance touches most — which are precisely the points where the identity matters most.",
      },
      {
        kind: "paragraph",
        text: "So the requirement is written about durability rather than only about initial legibility, and the method is selected for the zone accordingly.",
      },
      {
        kind: "paragraph",
        text: "Where a marking does become unreadable in service, the installation has lost something it is required to have, and the position has to be restored rather than worked around. Re-identification is itself governed — what mark is applied, by what method, against what source of truth — because a wire re-identified from an assumption rather than from the drawing has made the documentation wrong instead of the wire. The records side of that sits in section 13.",
      },
    ],
  },
  {
    id: "inspection-and-testing",
    title: "Inspection, Testing and Verification",
    blocks: [
      {
        kind: "paragraph",
        text: "What the standard requires be verified, and why each check is worth doing. How the verification is carried out and recorded is a different subject, covered in [harness inspection and testing](/resources/aerospace-wire-harness-manufacturing#inspection-and-testing).",
      },
      { kind: "heading", title: "What verification is for" },
      {
        kind: "paragraph",
        text: "An installation is verified against two different things, and only one of them reliably gets done.",
      },
      {
        kind: "paragraph",
        text: "The first check is against the drawing: is this the installation the design called for? Right wires, right routes, right connectors, right ground points, right identification. The second is against the standard: does this installation meet the requirements the drawing invoked? Correct support spacing, correct separation, correct bend radii, correct protection for the zones it passes through.",
      },
      {
        kind: "paragraph",
        text: "The second is the one that gets skipped, because the drawing is concrete and the standard is a reference. An installation can match its drawing in every respect and still be assembled in a way the standard does not permit — where the drawing left a clamp position to the installer, the drawing check passes and only the standard check would catch it.",
      },
      { kind: "heading", title: "Continuity and insulation resistance" },
      {
        kind: "paragraph",
        text: "The two basic electrical checks, and the pair most often over-interpreted.",
      },
      {
        kind: "paragraph",
        text: "Continuity demonstrates that a connection exists between two points. That is all it demonstrates. It does not show that the connection is good, that it will survive vibration, that the crimp was made with the right tool, or that the conductor is not down to a few strands inside the insulation. A high-resistance joint and a sound one both read as continuous.",
      },
      {
        kind: "paragraph",
        text: "Insulation resistance demonstrates that conductors are isolated from each other and from structure, at the voltage the test is performed at. It finds gross insulation damage, moisture ingress and conductive contamination. It does not reliably find damage that has not yet bridged — which is most of the damage that matters, because a chafe two-thirds of the way through the insulation reads as perfectly insulated.",
      },
      {
        kind: "paragraph",
        text: "Both are necessary, neither is sufficient, and knowing which failures each cannot see is what makes them useful.",
      },
      { kind: "heading", title: "Dielectric withstand" },
      {
        kind: "paragraph",
        text: "A different kind of test, and the difference matters before it is applied. Continuity and insulation resistance interrogate the installation. Dielectric withstand stresses it — a voltage substantially above working voltage is applied to see whether the insulation holds.",
      },
      {
        kind: "paragraph",
        text: "What it demonstrates is margin: that the insulation is not merely adequate at working voltage but has headroom above it. Which is also why where and when it is applied is a controlled decision rather than a routine one. A stress test consumes a little of what it is testing. Applied repeatedly, or applied to an installation containing equipment that cannot take it, it can create the condition it was meant to detect.",
      },
      { kind: "heading", title: "Bonding and shield continuity checks" },
      {
        kind: "paragraph",
        text: "Verifying what section 8 designed in — and the place where a correct-looking installation most often fails.",
      },
      {
        kind: "paragraph",
        text: "Bonding checks confirm that structure and equipment sit at a common potential through a path of adequate quality. The check is therefore about the quality of the joint, not merely its existence. Shield continuity checks confirm that a shield runs continuously from end to end, across every connector interface it crosses.",
      },
      {
        kind: "paragraph",
        text: "Neither failure is visible, and neither shows up in a functional test — because the system works. It works with more noise, or with less margin against an electromagnetic environment it has not yet met. That is precisely why these exist as separate checks rather than being folded into a functional one.",
      },
      { kind: "heading", title: "Installation inspection" },
      {
        kind: "paragraph",
        text: "The visual and dimensional inspection after installation, where most of the earlier sections are confirmed or are not. What is examined: support and clamping, clearance from structure and from hazards, separation between bundles and from fluid lines, bend radii at every change of direction, protection appropriate to the zone, strain relief and slack at terminations, identification present and legible, and ground points made at the specified locations.",
      },
      {
        kind: "paragraph",
        text: "Where the workmanship standard takes over is at the assembly rather than the installation — whether a crimp, a solder joint or a lacing pattern is acceptable in itself. Section 4 sets out that boundary, and an inspection plan has to draw it explicitly, because an inspector working to only one of the two documents will pass things the other would reject.",
      },
      {
        kind: "table",
        label: "What each verification check demonstrates and what it does not",
        caption: "Table 4 — what each check demonstrates, and what it does not",
        headers: ["Check", "What it demonstrates", "What it does not demonstrate"],
        rows: [
          ["Continuity", "That a connection exists between two points", "That it is a good connection, that the crimp was correctly made, or that the conductor is intact inside the insulation"],
          ["Insulation resistance", "That conductors are isolated from each other and from structure at the test voltage", "Damage that has not yet bridged — a chafe most of the way through reads as fully insulated"],
          ["Dielectric withstand", "That the insulation has margin above working voltage, not merely adequacy at it", "That the margin will persist; the test itself consumes a little of what it measures"],
          ["Bonding check", "That structure and equipment share a common potential through a path of adequate quality", "That it will stay that way — corrosion and vibration go to work on the joint afterwards"],
          ["Shield continuity", "That a shield is continuous end to end, across every interface it crosses", "That the shield is terminated well enough for its purpose; a continuous pigtail is still a pigtail"],
          ["Installation inspection", "That the installation matches the drawing and meets the requirements it invoked", "Whether the assembly itself is acceptable — that is the workmanship standard's question"],
        ],
      },
    ],
  },
  {
    id: "documentation",
    title: "Documentation and Configuration Control",
    blocks: [
      { kind: "heading", title: "What the wiring documentation set consists of" },
      {
        kind: "paragraph",
        text: "Five kinds of document, each doing a different job.",
      },
      {
        kind: "paragraph",
        text: "Wiring diagrams show the circuits — what connects to what, electrically, independent of how any of it is physically arranged. The wire list, or wire run list, is the line-by-line record: every wire, with its identity, its type, its gauge, its two end points and the contacts it terminates into. It is the densest and most useful document in the set. Harness drawings define each assembly as an article — its branches, lengths, connectors and build detail. Installation drawings define where that assembly goes in the vehicle, with its routing, its support points and its clearances. The bill of materials names every part, with its specification reference.",
      },
      {
        kind: "paragraph",
        text: "The first two are electrical, the next two are physical, and the last is the bridge into the component layer from section 4. A set missing any one of the five leaves a decision to be made by whoever notices it first.",
      },
      { kind: "heading", title: "Why the specification reference matters on every line" },
      {
        kind: "paragraph",
        text: "This is the mechanism by which a standard reaches the shop floor, and it is worth being exact about. AS50881 does not itself say which wire to use in a given circuit. It says how to decide. The decision is then recorded on the wire list — a wire type against a wire number, with a contact and often a tool called out alongside it.",
      },
      {
        kind: "paragraph",
        text: "So a drawing that says per AS50881 and stops there has not fully specified the installation. It has invoked a specification that requires choices to be made, and left the choices open. Whoever builds the harness then makes them, selecting a wire type that satisfies the requirement as they read it and a contact and tool that are to hand.",
      },
      {
        kind: "paragraph",
        text: "That may produce an acceptable article. It may equally produce one that is technically defensible and not what the design authority intended — and the difference will not be visible in the finished harness. A drawing that names the components line by line has made a decision. One that does not has delegated it.",
      },
      { kind: "heading", title: "Configuration control" },
      {
        kind: "paragraph",
        text: "A wiring installation is a configured item. It is defined by its documentation, and that documentation is controlled.",
      },
      {
        kind: "paragraph",
        text: "The consequence follows directly. A change to the installation is a change to a configured item, and it re-enters the approval chain. A rerouted run, a substituted wire type, an added splice, a relocated clamp, a different connector in the same cavity — each is a change to something the design authority approved, whatever its apparent size.",
      },
      {
        kind: "paragraph",
        text: "It is the same argument the indigenisation material makes about reproducing an existing item: the article is not the specification, and changing the article without changing the approved data leaves the two describing different things.",
      },
      { kind: "heading", title: "Modification and repair" },
      {
        kind: "paragraph",
        text: "Repair and modification are themselves governed, which surprises people who think of the standard as applying only to new build.",
      },
      {
        kind: "paragraph",
        text: "A repair made to a different standard than the original installation is a configuration problem rather than a workmanship problem. The repair may be well made — a sound splice, a correct crimp, a tidy sleeve — and still be wrong, because the original installation did not permit a splice at that location, or permitted one only under conditions the repair did not satisfy.",
      },
      {
        kind: "paragraph",
        text: "The same holds for modification. A new circuit added to an existing bundle inherits that bundle's separation and category constraints, and it changes the bundle's derating for everything already in it. Neither of those is visible to someone looking at the new circuit on its own.",
      },
      { kind: "heading", title: "Records and traceability" },
      {
        kind: "paragraph",
        text: "Brief, because the records side belongs elsewhere. What the requirements reach: which parts went into which assembly, which tooling was used and when it was last verified, who carried out and who inspected the work, and what was found. The purpose is to make an installation answerable after the fact — so that a problem found on one aircraft can be traced to the others that share its cause. How that is recorded and held is covered in [traceability and records](/resources/aerospace-wire-harness-manufacturing#traceability).",
      },
    ],
  },
  {
    id: "where-it-applies",
    title: "Where AS50881 Applies: Platforms and Organisations",
    blocks: [
      {
        kind: "paragraph",
        text: "Two groups of subheadings in one section, because on this subject platforms and organisations are the same list seen from two sides. Group one — platforms. What is distinctive about wiring each one.",
      },
      { kind: "heading", title: "Fixed-wing aircraft" },
      {
        kind: "paragraph",
        text: "The baseline case, and the one the specification reads as having been written around. The longest runs, the most zones, and the widest range of environments in a single installation — a transport aircraft carries wiring in a pressurised cabin, an unpressurised bay, a wing, a wheel well and an engine nacelle, all on one airframe. Almost every requirement area in sections 5 to 11 is engaged somewhere on it.",
      },
      { kind: "heading", title: "Rotary-wing aircraft" },
      {
        kind: "paragraph",
        text: "Vibration and movement dominate. A helicopter vibrates harder and across a wider spectrum than a fixed-wing aircraft, and it routes wiring across rotating and articulated structure that fixed-wing installations simply do not have. Flex life becomes a primary design parameter rather than a special case, so section 7's provisions on movement and flexing do more work here than anywhere else, and support spacing is correspondingly less forgiving.",
      },
      { kind: "heading", title: "Unmanned aircraft" },
      {
        kind: "paragraph",
        text: "Explicitly in scope, and in scope since well before most writing on the specification noticed. Three things distinguish the case. Weight sensitivity is acute, which puts pressure on every gauge and every protective covering. Installations are dense, because the airframe is small and the systems are not. And the certification environment differs — an unmanned platform may be qualified by a route that looks nothing like transport category certification, which changes what evidence the wiring has to produce.",
      },
      { kind: "heading", title: "Missiles and external pods" },
      {
        kind: "paragraph",
        text: "Also explicitly in scope, and the case that most changes what the requirements are protecting against. A missile harness has a short service life, a severe environment, and no maintenance at all. It is built once, installed once, carried for a long time, and used briefly or never. So the requirements about maintainability count for little — identification and access matter less when nothing will ever be disconnected — and the requirements about surviving storage, carriage, vibration and shock count for a great deal. A pod sits between the two: externally carried, severely loaded, and maintained.",
      },
      { kind: "heading", title: "Ground support and test equipment" },
      {
        kind: "paragraph",
        text: "Where aerospace wiring practice is applied to equipment that does not fly. The honest framing matters here. The specification addresses aerospace vehicles. Ground equipment is not an aerospace vehicle and is not within the scope as written.",
      },
      {
        kind: "paragraph",
        text: "What happens in practice is that ground equipment gets specified to it by contract — because the equipment interfaces with aircraft, because the procuring organisation wants one wiring practice across its fleet and its support equipment, or because test equipment should be at least as good as what it tests. That is a contractual route rather than a scope route, and the distinction is worth keeping.",
      },
      {
        kind: "paragraph",
        text: "Group two — organisations. Each reads the specification for a different reason, and the reason changes what they need from it. The wider range of settings is covered on [the sectors served](/industries).",
      },
      { kind: "heading", title: "Platform OEMs and design authorities" },
      {
        kind: "paragraph",
        text: "Who sets the installation design and owns the configuration. The design authority makes the decisions section 13 describes — which wire type on which line, which components named on the drawing, which separation applies — and holds the approval for any change to them. For everyone downstream, the design authority is the answer to most of the questions this page raises and cannot settle.",
      },
      { kind: "heading", title: "Harness manufacturers and Tier suppliers" },
      {
        kind: "paragraph",
        text: "Who builds to the drawing, and the group section 4 is really written for. They are governed simultaneously by AS50881 through the drawing and by the workmanship standard through the purchase order, usually at a stated class — two documents asking different questions about the same article. A supplier holding only one of the two has an incomplete requirement set. How harnesses are actually built and inspected is the subject of the manufacturing article, linked from sections 9, 12 and 13.",
      },
      { kind: "heading", title: "MRO and in-service support" },
      {
        kind: "paragraph",
        text: "Repair, modification and the configuration question from section 13. The in-service organisation meets the installation years after it was designed, usually without the design rationale, often with an incomplete data pack, and under time pressure. The specification matters to them chiefly through what it permits — whether a splice may go where the repair needs one, whether a rerouting is acceptable, and whether a substitution that looks equivalent actually is.",
      },
      { kind: "heading", title: "Defence programmes and indigenisation" },
      {
        kind: "paragraph",
        text: "Where a wiring installation is being reproduced or re-engineered domestically. This is the most natural connection between this subject and indigenisation anywhere on the site. The constraint on reproducing a harness is almost never the manufacturing. It is the documentation set from section 13, and specifically whether that set carries the component references line by line. A harness can be measured, photographed and copied; a wire type cannot be inferred from its appearance, and neither can the contact or the tool that terminated it. Section 15 develops the point: [how defence indigenisation works](/solutions/indegenization).",
      },
    ],
  },
  {
    id: "india",
    title: "How AS50881 Applies to Indian Programmes",
    blocks: [
      { kind: "heading", title: "An SAE specification is not a regulation" },
      {
        kind: "paragraph",
        text: "This comes first, because it answers a question most readers are asking without having framed it.",
      },
      {
        kind: "paragraph",
        text: "AS50881 is an industry specification. It is not law, it is not an airworthiness requirement in itself, and no authority is obliged to apply it. SAE publishes it and a committee maintains it; nobody is compelled by its existence.",
      },
      {
        kind: "paragraph",
        text: "It becomes binding when something else invokes it — a contract, a drawing, or a platform's approved design data. At that point it binds because that document binds, and to the extent that document says so.",
      },
      {
        kind: "paragraph",
        text: "That is a different mechanism from the one behind an ICAO annex adopted under a convention, or a DGCA Civil Aviation Requirement made under the Aircraft Rules. Those bind through law. AS50881 binds through agreement. A reader who holds the distinction stops asking whether AS50881 applies and starts asking what invoked it — which is a question with an answer.",
      },
      { kind: "heading", title: "What governs acceptance on an Indian military programme" },
      {
        kind: "paragraph",
        text: "Three things sit between a wiring installation and acceptance, and they do different jobs.",
      },
      {
        kind: "paragraph",
        text: "Airworthiness approval runs through the Centre for Military Airworthiness and Certification, CEMILAC, and its regional centres. This is where a design is assessed as fit to fly.",
      },
      {
        kind: "paragraph",
        text: "Quality assurance runs through the Directorate General of Aeronautical Quality Assurance, DGAQA. This is where conformance of the article to the approved design is assured.",
      },
      {
        kind: "paragraph",
        text: "Indigenous manufacture brings in the indigenous manufacturing approval procedure — the route by which an item made in India is approved for use on a military platform. That procedure is IMAP-2023, which superseded DDPMAS-2002. The name matters, because the older one is still widely cited, including in otherwise current material.",
      },
      {
        kind: "paragraph",
        text: "None of those three invokes AS50881 by itself. The specification arrives through the design data and the contract, and the approval chain then assesses the item against that data.",
      },
      { kind: "heading", title: "The civil route" },
      {
        kind: "paragraph",
        text: "On a civil programme the mechanism differs again. Wiring requirements reach an installer through the type design data and the approved maintenance data for the aircraft, rather than through a standard cited in isolation. The type certificate holder's data says what the wiring must be, the maintenance data says how it is maintained, and the DGCA is the regulator that approves and oversees. A specification like AS50881 may sit behind that data — it may be what the original design was built to — without the installer ever citing it, because what binds them is the approved data in front of them.",
      },
      { kind: "heading", title: "Wiring and indigenisation" },
      {
        kind: "paragraph",
        text: "Reproducing a wiring installation or a harness domestically is an indigenisation case in the ordinary sense, and the binding constraint is almost always the documentation rather than the manufacturing. Section 14 made the point; section 13 explains why.",
      },
      {
        kind: "paragraph",
        text: "What a harness cannot tell you by inspection: the wire type behind the insulation, the contact inside the connector, the tool and die that made the crimp, the reason a particular route was chosen, and which separation requirement that route was satisfying.",
      },
      {
        kind: "paragraph",
        text: "If the original was built to AS50881 and the data pack does not carry the component references, that gap closes by engineering rather than by measurement — by establishing what the requirement was, selecting against it afresh with the evidence that selection needs, and obtaining the design authority's approval for the result. Which is the general indigenisation argument applied to one subject: [indigenisation of an existing item](/solutions/indegenization).",
      },
      { kind: "heading", title: "What to confirm on a programme" },
      {
        kind: "paragraph",
        text: "Four questions a reader can act on. The answers are not on this page, and they are not the same on any two programmes.",
      },
      {
        kind: "list",
        items: [
          "Which revision does the drawing cite? Not which revision is current — which one is cited. Section 2's table turns that into a date.",
          "Are the component specifications called out line by line, or is there only a general note? Section 13 explains what turns on the answer.",
          "Which workmanship standard, and which class, applies alongside? Section 4 explains why the class is as load-bearing as the standard.",
          "Who holds the design authority for a change? Nearly everything in sections 13 and 14 eventually arrives at this question.",
        ],
      },
      {
        kind: "table",
        label: "The chain to acceptance on an Indian programme",
        caption: "Table 5 — the chain to acceptance",
        headers: ["Layer", "Document", "Issuing body", "What it governs"],
        rows: [
          ["The industry specification", "AS50881", "SAE International", "What aerospace wiring design and installation must achieve. Binding on no one until invoked"],
          ["The invoking document", "The contract, the drawing, or the platform's approved design data", "The customer, or the design authority", "What is actually required on this programme — the link that makes the specification binding"],
          ["Design data", "The platform's approved design data", "The design authority for the platform", "Which components, routes and requirements apply, and approval of any change to them"],
          ["Airworthiness approval", "The military airworthiness framework", "CEMILAC and its regional centres", "Whether the design is fit to fly"],
          ["Quality assurance", "The quality assurance framework", "DGAQA", "Whether the article conforms to the approved design"],
          ["Indigenous manufacture", "IMAP-2023, which superseded DDPMAS-2002", "The defence production framework", "Approval of an item manufactured in India for use on a military platform"],
        ],
      },
    ],
  },
  {
    id: "capability",
    title: "Manufacturing and Supply Capability",
    blocks: [
      { kind: "heading", title: "What Jetsys does in aerospace wiring" },
      {
        kind: "paragraph",
        text: "Jetsys Defence builds wire harnesses and cable assemblies. Stated to that extent and no further. Section 4 set out what a conformity claim has to rest on, and this is not the place to make one loosely.",
      },
      { kind: "heading", title: "Related pages" },
      {
        kind: "paragraph",
        text: "For the power this wiring carries, and the characteristics it has to be designed against: [aircraft electric power characteristics](/resources/mil-std-704-aircraft-electrical-power). For reproducing or re-engineering an existing item domestically, and what the data pack has to carry: [indigenisation solutions](/solutions/indegenization). For how a harness is built, inspected, tested and traced — the process side of this subject — see the wire harness manufacturing article, linked from sections 9, 12 and 13.",
      },
    ],
  },
];

// Rendered after the sixteen numbered sections but deliberately kept out of the
// "On this page" list, which carries the numbered sections only. The page ends
// on the last answer: no closing section, no summary, no CTA, and no values.
export const faqSection: ArticleSection = {
  id: "faqs",
  title: "Frequently Asked Questions",
  blocks: [
    {
      kind: "faq",
      entries: [
        {
          question: "What is AS50881?",
          answer: "SAE AS50881, Wiring Aerospace Vehicle, is the aerospace specification covering electrical wiring interconnection systems — from the selection of wiring, wiring devices, optical cabling and termination devices through to their installation in an aerospace vehicle. Those vehicles include manned and unmanned aeroplanes, helicopters, lighter-than-air vehicles, missiles and external pods. [What AS50881 is](#what-is-as50881) covers what it governs, and what it does not.",
        },
        {
          question: "What is the current revision of AS50881?",
          answer: "The current revision is AS50881H, revised 13 January 2023. Earlier revisions remain widely cited on drawings and in legacy specifications, and a design may legitimately be held to the revision in force when it was approved — so the revision a drawing cites is worth establishing rather than assuming. [The revision history](#lineage) lists every revision with its date and status.",
        },
        {
          question: "Did AS50881 replace MIL-W-5088?",
          answer: "Yes. AS50881 was developed as the industry replacement for MIL-W-5088, Wiring, Aerospace Vehicle, which covered the same ground for the same platform set. The transfer moved the document from a defence department's maintenance to that of an SAE industry committee. Drawings and legacy specifications still carry the MIL number, which is not an error but a superseded reference. [From MIL-W-5088 to the current revision](#lineage) sets out what changed.",
        },
        {
          question: "What is the difference between AS50881 and IPC/WHMA-A-620?",
          answer: "They do different jobs, and are specified together. AS50881 governs how wiring is designed and installed — routing, separation, support, protection, termination choice. IPC/WHMA-A-620, Requirements and Acceptance for Cable and Wire Harness Assemblies, currently at revision F of October 2025, governs whether a finished assembly is acceptable against visual and dimensional criteria, at a stated class. A harness can be flawless against one and wrong against the other. Asking which applies is the wrong question: both do. [AS50881 against the other wiring standards](#against-other-standards) sets out the layers.",
        },
        {
          question: "What does EWIS mean?",
          answer: "EWIS stands for electrical wiring interconnection system. The term covers the wire and cable, the connectors and accessories, the terminations and splices, the grounding and bonding devices, the shields, the clamps and ties, the protective sleeving and the identification — taken together, as installed, as one system. The framing matters because most wiring failures are installation and environment failures rather than conductor failures. [What AS50881 is](#what-is-as50881) explains why.",
        },
        {
          question: "Does AS50881 cover fibre optic cabling?",
          answer: "Yes. Optical cabling and termination devices are explicitly within scope, and bend radius requirements for fibre are stricter than for copper and separately specified. One point worth knowing alongside it: the civil EWIS definition in transport category airworthiness rules explicitly excludes fibre optics, so the same fibre installation can sit inside AS50881's scope and outside the civil definition of EWIS. [AS50881 against the other wiring standards](#against-other-standards) covers the difference.",
        },
        {
          question: "What does AS50881 say about wire derating?",
          answer: "That a wire's current-carrying capacity is not a single number per gauge. It depends on the environment around the wire and on what else is in the bundle, because heat has to leave the conductor — and a wire in the middle of a large bundle in a hot zone cannot shed it as freely as a single wire in free air. The derating tables are in the specification, and no values appear on this page. [Wire selection, sizing and derating](#wire-selection) explains the mechanism.",
        },
        {
          question: "Does AS50881 apply to unmanned aircraft?",
          answer: "Yes. Unmanned aeroplanes are explicitly within scope, as are missiles and external pods, and all three were added to the scope after the first issue. The specification is frequently read as a transport-aircraft document, and it is not one. [Where AS50881 applies](#where-it-applies) takes what each platform type demands of its wiring.",
        },
        {
          question: "Is AS50881 a regulation?",
          answer: "No. AS50881 is an industry specification published by SAE International. It is not law and not an airworthiness requirement in itself, and it becomes binding only when a contract, a drawing or a platform's approved design data invokes it. That is a different mechanism from a regulation made under statute — so the useful question is not whether AS50881 applies, but what invoked it. [How AS50881 applies to Indian programmes](#india) follows the chain.",
        },
        {
          question: "How does AS50881 apply in India?",
          answer: "Through the contract or the design data that invokes it, rather than directly. Acceptance on a military programme is then governed by the approval chain — CEMILAC for airworthiness, DGAQA for quality assurance, and the indigenous manufacturing approval procedure, IMAP-2023, where an item is manufactured in India. On a civil programme the requirements reach the installer through the type design data and the approved maintenance data. [How AS50881 applies to Indian programmes](#india) sets out the whole chain.",
        },
      ],
    },
  ],
};
