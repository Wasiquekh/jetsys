import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "Aircraft Pneumatic System Testing: Gas Quality and Control | Jetsys Defence";
export const metaDescription = "Aircraft pneumatic system testing explained — nitrogen grades and compressed air purity classes, pressure regulation and relief, and which control panel does which job.";
export const title = "Aircraft Pneumatic System Testing: Gas Quality, Pressure Control and Panels";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "Aircraft Pneumatic System Testing";

export const datePublished = "2026-12-15";
export const dateModified = "2026-12-15";

export const introduction = [
  "Aircraft pneumatic system testing turns on two questions, as the hydraulic side does: which gas, and to what purity. Everything downstream — filtration, drying, regulation, and what the panel has to carry — is derived from those two answers.",
  "Then the difference that makes this its own discipline. A hydraulic system that fails leaks. A pneumatic system that fails releases stored energy, and goes on releasing it until the volume is empty. That single property is why a [pneumatic control panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel) is sized, guarded and routed the way it is, and why relief arrangement and bleed-down discipline carry weight here that they never carry on the fluid side.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-it-covers",
    title: "What aircraft pneumatic system testing covers",
    blocks: [
      {
        kind: "paragraph",
        text: "Several distinct operations sit behind one phrase, and each asks something different of the equipment.",
      },
      { kind: "heading", title: "Regulated supply" },
      {
        kind: "paragraph",
        text: "Delivering gas at a set pressure to an aircraft system or to a test rig. Needs steady regulation and enough flow to hold it when something downstream actually moves.",
      },
      { kind: "heading", title: "Functional and actuation testing" },
      {
        kind: "paragraph",
        text: "Operating doors, canopies, valves and landing gear sequences on the ground. Needs flow in bursts rather than steadily, and control fine enough to move a mechanism slowly when that is what the check requires.",
      },
      { kind: "heading", title: "Leak and proof testing" },
      {
        kind: "paragraph",
        text: "Applying a pressure and establishing whether the system holds it. Needs accurate measurement far more than it needs capacity, and a panel that does not itself leak.",
      },
      { kind: "heading", title: "Nitrogen servicing" },
      {
        kind: "paragraph",
        text: "Charging tyres, struts and accumulators. Needs the right gas, the right grade, and controlled delivery at the pressures those components take — which come from the aircraft's manual, not from the panel.",
      },
      { kind: "heading", title: "Purging and drying" },
      {
        kind: "paragraph",
        text: "Displacing air and moisture from a system with dry inert gas. Needs volume and a known gas purity, since purging with wet gas achieves nothing at all.",
      },
      { kind: "heading", title: "Pressure decay and hold tests" },
      {
        kind: "paragraph",
        text: "Pressurising, isolating, and measuring the rate at which pressure falls. Needs stable isolation, a gauge or transducer with the resolution to see a small change, and a known temperature, because gas pressure moves with temperature whether or not anything is leaking.",
      },
      {
        kind: "paragraph",
        text: "These ask for different pressures, different flow rates and different kinds of control. A panel built for steady regulated supply is not a panel built for a controlled decay test: one is judged on how well it holds a pressure while gas flows, the other on how well it holds a pressure while nothing flows at all. The same split runs through dedicated test equipment — a [brake valve test rig](/products/aviation-equipment/ground-test-equipment/brake-valve-test-rig) is built around a component's test schedule rather than around supplying a system, and that is a different machine from the outset.",
      },
    ],
  },
  {
    id: "air-or-nitrogen",
    title: "Air or nitrogen",
    blocks: [
      {
        kind: "paragraph",
        text: "The first governing question, and in practice the one most often answered by whatever happens to be plumbed into the hangar wall.",
      },
      { kind: "heading", title: "Shop air" },
      {
        kind: "paragraph",
        text: "Available, effectively free once the compressor is installed, and carrying moisture, compressor oil and particulate unless something has been done about all three. Compressed air is not a clean gas by default; it is a clean gas after treatment, and that treatment is a separate purchase from the compressor. Where shop air is used for aircraft work the question is never whether it is available, but what class it arrives at.",
      },
      { kind: "heading", title: "Nitrogen" },
      {
        kind: "paragraph",
        text: "Inert and dry as supplied, and that is the whole of its advantage. It does not support combustion, it does not carry oxygen to a surface that could corrode, and it does not bring water into a system that will later be cold enough to freeze it. A [nitrogen trolley](/products/aviation-equipment/ground-support-equipment/nitrogen-trolley) exists because those three properties are worth more than the cost of bottled or generated gas wherever a system cannot tolerate air.",
      },
      {
        kind: "paragraph",
        text: "Where each is legitimately used. Air suits ground actuation and functional work where the gas does not stay in the system — driving a mechanism, blowing through, powering a tool. Nitrogen suits anywhere the gas remains in the component, where combustion is a credible hazard, or where the system will see altitude. In that second case the two are not interchangeable, and substituting air for nitrogen is an error rather than a convenience, because the consequence surfaces later and somewhere else.",
      },
      { kind: "heading", title: "Tyres, struts and accumulators specifically" },
      {
        kind: "paragraph",
        text: "These hold their charge for months, see large temperature swings, sit beside hot brakes, and in the case of a strut contain oil as well as gas. Air in a tyre next to a hot brake is an oxidiser in contact with a heat source. Air in a strut carries water to an oil-gas interface. Air in an accumulator leaves moisture in a vessel that is cycled constantly. Nitrogen removes all three concerns at once, which is why those applications specify it rather than merely prefer it. The pressures involved are platform-specific and come from the aircraft maintenance manual, not from a datasheet and not from this page.",
      },
      { kind: "heading", title: "The oxygen adjacency, named once" },
      {
        kind: "paragraph",
        text: "Equipment used on or near aircraft oxygen systems carries cleanliness requirements of an entirely different kind — hydrocarbon-free to a standard that has nothing to do with particulate class, with its own cleaning methods, its own materials and its own handling discipline. It shares vocabulary with the work on this page and almost none of the practice. This page does not cover it, and half-covering it would be worse than leaving it out.",
      },
      { kind: "heading", title: "The practical test" },
      {
        kind: "paragraph",
        text: "If the specification does not name the gas, the equipment gets built around whatever the supplier assumed — and the assumption is nearly always shop air, because shop air is what most pneumatic equipment is built for.",
      },
    ],
  },
  {
    id: "nitrogen-grades",
    title: "Nitrogen grades under MIL-PRF-27401",
    blocks: [
      {
        kind: "paragraph",
        text: "The specification is MIL-PRF-27401, Propellant Pressurizing Agent, Nitrogen. It covers three grades and two types, and the current revision is H of August 2023, carrying amendment 1 of 2023 and amendment 2 of January 2024 — a live document, cited as a requirement in current spacecraft propulsion standards rather than a legacy reference.",
      },
      {
        kind: "paragraph",
        text: "Two types. Type I is gaseous; Type II is liquid. The distinction is the physical form supplied, not the purity.",
      },
      {
        kind: "paragraph",
        text: "Three grades. Grade A is 99.5 per cent pure, for aerospace practices. Grade B is 99.99 per cent, for space vehicle and cabin environment use. Grade C is 99.995 per cent, for special applications. One precision worth carrying: that percentage includes trace quantities of neon, helium and argon, so it states how much of the gas is not reactive contamination rather than counting nitrogen atoms alone.",
      },
      {
        kind: "paragraph",
        text: "The part identifying number encodes both. A PIN under this specification carries the specification number, then the type, then the grade — so a correctly written requirement identifies the gas unambiguously in a single string, and an incorrectly written one identifies nothing at all.",
      },
      {
        kind: "paragraph",
        text: "What the specification was written for. Its stated purpose is purging and pressurising for propellant systems, space vehicles and support equipment, and preparing oxygen-nitrogen mixtures. That tells a specifier how far it reaches: it is the document standing behind nitrogen as an aerospace service gas, which is why it governs the ground equipment as well as the vehicles the gas goes into.",
      },
      {
        kind: "paragraph",
        text: "Why the grade is a real decision. What separates the grades is largely moisture and oxygen content, and those are exactly the contaminants that matter for anything that will get cold. A lower grade carries appreciably more water and oxygen — tolerable in a system that stays warm and pressurised, and not tolerable in one that will be cold enough to condense or freeze what the gas brought in with it. Current space-side standards reflect that directly, requiring the higher grades for propulsion systems on crewed vehicles.",
      },
      {
        kind: "paragraph",
        text: "The commercial consequence is the point of the section. A requirement that says \"nitrogen\" has not specified nitrogen. Grade A and Grade C are different products at different costs, and which one applies is decided by the system being serviced rather than by whoever is filling the order.",
      },
      {
        kind: "paragraph",
        text: "The grade limits themselves — the figures for moisture, hydrocarbons and particulate sitting behind those purity percentages — belong to the document, and a project writing against them needs a controlled copy of it.",
      },
    ],
  },
  {
    id: "air-purity",
    title: "Compressed air purity under ISO 8573-1",
    blocks: [
      {
        kind: "paragraph",
        text: "The equivalent question for air, and the equivalent answer. The standard is ISO 8573-1:2010, Compressed air — Part 1: Contaminants and purity classes. It is the third edition, published April 2010, with the series first published in 1991, and it comes from the ISO committee responsible for compressed air treatment technology. It was reviewed and confirmed in 2017 and remains the current edition, although ISO's own record now flags it for revision — worth knowing if a contract is being written against it this year.",
      },
      { kind: "heading", title: "What it classifies" },
      {
        kind: "paragraph",
        text: "Purity with respect to three contaminants: particles, water and oil. Critically, it specifies those classes independent of where in the compressed air system the air is specified or measured, which is what makes it usable as a contractual statement about a panel outlet rather than only about a compressor.",
      },
      {
        kind: "paragraph",
        text: "How each is treated. Particles by size range and count. Water by pressure dewpoint and, where liquid water is present, by concentration. Oil as liquid, aerosol and vapour together — because oil arrives in all three forms, and a treatment that removes one does not remove the others.",
      },
      { kind: "heading", title: "The three-part code" },
      {
        kind: "paragraph",
        text: "Purity is stated as three class numbers in a fixed order: particles, water, oil. A lower class number is a stricter limit. That is the entire grammar of the system, and it is what lets a requirement, a filtration design and a test report refer to the same thing without ambiguity.",
      },
      {
        kind: "paragraph",
        text: "What else sits in it. The standard also identifies gaseous and microbiological contaminants beyond the main three, and gives guidance in an annex on applying the classes in practice. The rest of the ISO 8573 series carries the measurement methods — separate parts for oil aerosol, humidity, solid particles, oil vapour, and gaseous and microbiological content. Specifying a class without the matching test method leaves verification undefined, which is how two parties end up measuring different things and both believing they complied.",
      },
      {
        kind: "paragraph",
        text: "The practical consequence, which is the same one as on the hydraulic side. \"Clean dry air\" is not a specification; it is a hope. A three-part class code is a specification, because it is testable by somebody who was not present when it was written, against a method the same series defines. Everything downstream follows from it: what filtration is needed, whether drying is refrigerant or desiccant, what the panel has to carry, and what the acceptance test at delivery actually measures.",
      },
      {
        kind: "paragraph",
        text: "The class tables and limit values are the standard's own content and are not reproduced here. What a specifier needs from this page is the structure — three contaminants, three numbers, lower is stricter — and the knowledge that naming one is the difference between a requirement and a preference.",
      },
    ],
  },
  {
    id: "moisture",
    title: "Moisture, and why it does most of the damage",
    blocks: [
      {
        kind: "paragraph",
        text: "One contaminant earns its own section, because it causes more trouble than the other two together.",
      },
      {
        kind: "paragraph",
        text: "Pressure dewpoint, not relative humidity. Relative humidity describes air at a given pressure and temperature and changes the moment either changes, which makes it useless as a specification for a gas about to be compressed, cooled and expanded. Pressure dewpoint states the temperature at which water will condense out of the gas at its working pressure. That is the number that transfers between parties, and it is the number a purity class carries.",
      },
      {
        kind: "paragraph",
        text: "What happens at altitude. Water that was vapour on a warm ramp is liquid in a cold duct and ice at altitude. Ice in a pneumatic line does not merely obstruct it — it moves, so the obstruction appears, clears and reappears, and the resulting intermittent fault gets chased as a valve or sensor problem for as long as it takes somebody to think of water.",
      },
      {
        kind: "paragraph",
        text: "Corrosion inside components never designed to be wet. Pneumatic components are built on the assumption the gas is dry. Bores, springs, spool lands and small orifices corrode where water sits, and the corrosion products then become the particulate contamination the purity class is written against.",
      },
      {
        kind: "paragraph",
        text: "Seal and lubricant degradation. Water displaces the lubricant that pneumatic seals and spools depend on, and in a system also carrying compressor oil it emulsifies with it. The resulting mixture lubricates nothing and distributes contamination everywhere.",
      },
      {
        kind: "paragraph",
        text: "Compressing air concentrates water rather than removing it. This is the part that surprises people. Ambient air contains water; compressing it reduces the volume that water occupies while leaving the quantity unchanged, so gas leaves the compressor at a far higher moisture content per unit volume than it entered. Some condenses in the receiver and drains away, which is why a receiver and an automatic drain feel as though they are doing the job. They are not a dryer. They remove water that has already condensed at receiver temperature and pressure, and do nothing about the vapour still carried in the gas — which will condense further downstream, in the first thing that is colder.",
      },
      {
        kind: "paragraph",
        text: "Where nitrogen sidesteps it. Supplied nitrogen is dry to begin with, and that is a large part of why it gets specified rather than a secondary benefit of it.",
      },
      {
        kind: "paragraph",
        text: "The equipment consequence. The panel sits downstream of whatever produced the gas, and it can only protect against what its own conditioning stage removes. A panel fed wet air and fitted with a particulate filter delivers wet air that looks dry, and the class at its outlet is set by what it was given rather than by what it was labelled.",
      },
    ],
  },
  {
    id: "regulation",
    title: "Pressure regulation",
    blocks: [
      {
        kind: "paragraph",
        text: "Three pressures. Supply pressure is what reaches the panel. Regulated pressure is what the panel sets. Test pressure is what the procedure calls for, and it may be neither of the others. A panel whose gauge reports only one of the three invites the other two to be assumed.",
      },
      {
        kind: "paragraph",
        text: "Droop. A regulator's output falls as flow through it rises. That is inherent rather than a defect, and the size of the fall is a design characteristic worth asking about. Its consequence is specific: a panel that holds its set pressure perfectly at zero flow may not hold it during an actuation, which is exactly when the pressure matters. A regulator chosen on static accuracy and used for actuation work reads correct on the gauge and delivers less than that to the mechanism.",
      },
      {
        kind: "paragraph",
        text: "Single-stage against two-stage. A single-stage regulator's output varies with supply pressure as a cylinder or receiver runs down. A second stage removes most of that, holding output steady across a falling supply, and it earns its cost wherever the supply is bottled and depletes through a job, or wherever a long test has to be repeatable from start to finish. Fed from a stable plant supply it is often unnecessary.",
      },
      {
        kind: "paragraph",
        text: "Flow capacity as its own specification line. Regulation without flow is a static capability. A panel rated to regulate at a pressure says nothing about whether it can sustain that pressure at the flow the work requires, and the two have to be specified together — pressure at flow, not a pressure and, separately, a maximum flow.",
      },
      {
        kind: "paragraph",
        text: "Lock-up and creep. With the downstream dead-ended, a regulator should close and hold. Lock-up is the small pressure rise as it closes; creep is a continued rise afterwards, through a seat that is not quite sealing. Both matter more here than in most applications, because a dead-ended downstream is precisely what a hold or decay test creates. A regulator that creeps turns a leak test into an argument about which way the needle moved.",
      },
      {
        kind: "paragraph",
        text: "Resolution of adjustment. On a test panel, how finely the pressure can be set matters more than how high it will go. A panel with a wide range and coarse adjustment cannot sit accurately at a low test pressure, and low test pressures are common. Resolution follows from the regulator's characteristics and the control's mechanical advantage, and it should be specified as a settable increment rather than inferred from the range.",
      },
    ],
  },
  {
    id: "relief",
    title: "Relief and over-pressure protection",
    blocks: [
      {
        kind: "paragraph",
        text: "Sizing against the worst credible case. The case to design for is not a gradual rise. It is a regulator failing fully open, passing supply pressure at the supply's full flow capacity into whatever sits downstream. Relief sized for a slow drift is overwhelmed by that, and the time available is short, because gas fills a volume quickly. The question to put to a design is what the relief passes with the regulator wide open and the supply at maximum — not what it passes at a nominal set point.",
      },
      {
        kind: "paragraph",
        text: "Where relief sits. Downstream of the regulator, upstream of the aircraft connection, and with nothing between it and the volume it protects that could be isolated. A relief valve behind a shut-off is protection that can be switched off by accident.",
      },
      {
        kind: "paragraph",
        text: "Discharge routing. A relief venting into the work area is a hazard in its own right — noise at close range, a high-velocity jet, and whatever the gas carries with it aimed at whoever is standing there. Discharge should be piped away from the operator position and from the aircraft, and the routing should not be capable of being obstructed.",
      },
      {
        kind: "paragraph",
        text: "Burst discs. A non-reclosing device that opens at a set pressure and stays open: a backstop rather than an alternative to a relief valve. Its place is where a relief valve's own failure has to be covered, or where a slow-seating relief would be unacceptable. It must be replaced after it operates, which is both its weakness and the reason it is trusted.",
      },
      {
        kind: "paragraph",
        text: "Isolation and bleed-down as design. The ability to isolate a section and vent it safely belongs in the panel's architecture, not in a procedure written around a panel that lacks it. A panel with no bleed valve forces somebody to crack a fitting instead — which is the stored energy problem in the next section.",
      },
      {
        kind: "paragraph",
        text: "Testing and resetting, and the record. Relief devices need periodic verification that they open at their set pressure, and that verification needs a record behind it. An untested relief is a relief of unknown condition.",
      },
      {
        kind: "paragraph",
        text: "Stated plainly: on a pneumatic panel the relief arrangement is the last thing standing between a regulator failure and aircraft structure. It deserves the same specification attention as the regulator it protects against, and it rarely receives it, because nobody buys a panel for its relief valve.",
      },
    ],
  },
  {
    id: "stored-energy",
    title: "Stored energy: why pneumatic differs",
    blocks: [
      {
        kind: "paragraph",
        text: "The section that justifies everything on this page about guarding, restraint and discipline, and the clearest contrast available with the hydraulic side.",
      },
      {
        kind: "paragraph",
        text: "Hydraulic fluid is effectively incompressible. Squeeze it and it barely yields, which means a hydraulic system at pressure holds very little energy in the fluid itself — the energy is in the pump that keeps supplying it. Break a hydraulic connection and pressure drops almost immediately: a jet, a spill and a mess, but the stored energy in the fluid is spent in a fraction of a second.",
      },
      {
        kind: "paragraph",
        text: "Gas is compressible, and that is the whole difference. Compressing gas stores energy in the gas. How much depends on the pressure and on the volume it is held in, so a pressurised volume is a charged spring that stays charged with no pump running. Break a pneumatic connection and the gas does not stop at the moment of parting — it expands, accelerating whatever it is pushing, and goes on doing so until the volume has emptied. The failure is not an event; it is a process with a duration.",
      },
      {
        kind: "paragraph",
        text: "The counter-intuitive consequence, stated once. A large volume at low pressure can hold more energy, and so be more dangerous, than a small volume at high pressure. Pressure alone does not tell you what a system can do if it lets go. A long run of large-bore hose at modest pressure is a more serious proposition than a short line at several times that pressure, and intuition reliably gets this backwards, because the gauge is the thing people look at.",
      },
      {
        kind: "paragraph",
        text: "What follows for design. Hose whip restraint, so a parted hose cannot flail. Fitting selection that cannot be assembled wrongly. Connections positioned so nobody has to stand in the line of a disconnection. Guarding where a failure would otherwise be directed at an operator.",
      },
      {
        kind: "paragraph",
        text: "What follows for procedure. Bleed down before breaking any connection, every time, with a bleed valve provided for the purpose so the instruction is actually followable.",
      },
      {
        kind: "paragraph",
        text: "On the hydraulic side, breaking a connection under pressure spills. On this side it does not spill — it converts the stored energy into motion, and the thing it moves is whichever end of the connection is free. That difference is why this page treats relief, isolation and bleed-down as design requirements rather than as operating notes.",
      },
    ],
  },
  {
    id: "panel-types",
    title: "Which panel does which job",
    blocks: [
      {
        kind: "paragraph",
        text: "Nine panel types, and the reason they are easy to confuse is that the names describe three different things. Read the table by what distinguishes each row rather than by what the rows share — because what they share is most of the hardware.",
      },
      {
        kind: "table",
        label: "Pneumatic panel types, what each is for and what it does not do",
        caption: "Table 1 — the nine panel types",
        headers: ["Panel type", "What it is for", "What it does not do"],
        rows: [
          ["[Pressure control panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/pneumatic-pressure-control-panel)", "Regulated supply at a set pressure. The baseline: set it, hold it, deliver it.", "Does not sequence, does not switch between circuits, does not record"],
          ["[Valve control panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/pneumatic-valve-control-panel)", "Directing flow between circuits and functions. Switching, not regulating.", "Does not set the pressure it is switching"],
          ["[Test control panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/pneumatic-test-control-panel)", "Controlled application, hold and decay for proof and leak testing. Built around the test.", "Not a supply panel, and not sized for sustained flow"],
          ["[Filtration panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/pneumatic-filtration-panel)", "Gas conditioning, upstream of everything else. Specified by purity class, not by pressure.", "Does not regulate, switch or test"],
          ["[Electro-pneumatic panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/electro-pneumatic-control-panel)", "Electrical command of pneumatic functions. Remote, repeatable actuation.", "Does not run a sequence by itself, and keeps no record"],
          ["[PLC-based panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/plc-based-pneumatic-control-panel)", "Programmed sequences, interlocks and recorded results. Makes a test repeatable by a different operator.", "Not an electro-pneumatic panel with a screen added — the programme is the point"],
          ["[Automation panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/pneumatic-automation-control-panel)", "Integration into a wider cell or rig, operating under that system's control.", "Not intended for standalone bench operation"],
          ["[Aircraft panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/aircraft-pneumatic-control-panel)", "Configured to one platform's connections, pressures and checks.", "Not general-purpose — the configuration is to a type"],
          ["[Defence panel](/products/aviation-equipment/ground-supply-equipment/pneumatic-control-panel/defence-pneumatic-control-panel)", "Built to a service specification and its acceptance regime.", "Not defined by function, but by the standard it is accepted against"],
        ],
      },
      {
        kind: "paragraph",
        text: "How to read it. The nine divide into three groups, and the groups answer different questions. The first four are defined by what they do to the gas — condition it, regulate it, switch it, or test with it. The next three are defined by how they are commanded — by hand, by electrical signal, or by a programme. The last two are defined by whom they are built for — a platform, or a service's acceptance regime. A requirement usually names one from each group without noticing, which is why \"we need an aircraft PLC panel\" is a coherent request and \"we need a pressure or a test panel\" is a question still to be answered.",
      },
      {
        kind: "paragraph",
        text: "The distinction that matters most, because it blurs in nearly every enquiry. Electro-pneumatic means electrical control of a pneumatic function: a solenoid opens a valve when a button is pressed or a signal arrives, and the operator can stand somewhere else. A PLC-based panel runs a sequence — step, wait, measure, decide, step again — enforces interlocks, and keeps a record of what pressure was applied, for how long, and what happened. The first makes a function remote; the second makes a test repeatable and evidenced. Anyone specifying \"automated\" almost always means one of those two in particular, and the specification is not ready until it says which. The next section takes that apart properly.",
      },
      {
        kind: "paragraph",
        text: "Configuring rather than choosing. Most real requirements do not pick one row. They take a base panel and add to it — a pressure control panel with conditioning ahead of it, a test panel with electro-pneumatic actuation, a PLC panel configured to a platform's connections. The table separates the jobs so that a conversation can start from the right base, not so that one row has to be bought whole.",
      },
    ],
  },
  {
    id: "control-architecture",
    title: "Manual, electro-pneumatic and PLC control",
    blocks: [
      {
        kind: "paragraph",
        text: "The panel types separate the three architectures. This is what each one actually buys.",
      },
      { kind: "heading", title: "Manual" },
      {
        kind: "paragraph",
        text: "Direct, transparent, and entirely dependent on the operator for repeatability. Every setting is visible, every action traces to a hand on a control, and nothing sits between intent and effect that can be misconfigured. The cost is that the test is only as repeatable as the person running it: two operators working to the same procedure will hold slightly different pressures for slightly different durations, and neither of them will be wrong.",
      },
      { kind: "heading", title: "Electro-pneumatic" },
      {
        kind: "paragraph",
        text: "Solenoid-commanded functions, operated from a console or remotely. Two things change. Actuation becomes repeatable in the narrow sense that a signal is a signal, so the valve opens the same way every time regardless of who pressed the button. And the operator can be somewhere else — which, given what stored energy does, is a safety measure rather than a convenience: the person is no longer standing at the panel during the part of the test where something might let go.",
      },
      { kind: "heading", title: "PLC-based" },
      {
        kind: "paragraph",
        text: "A programme runs the sequence: apply, hold, measure, compare, release. Three things arrive with it that neither of the others has. Interlocks, which stop a step running when a condition is not met rather than relying on the operator to notice. Repeatability in the full sense, because the sequence itself is fixed rather than the individual actions. And a record of what was applied, for how long, and what the result was.",
      },
      {
        kind: "paragraph",
        text: "What a recorded result is worth. A test that cannot be evidenced was not a test, as far as an acceptance authority is concerned. On defence work that is the whole point rather than a benefit — the deliverable is the hardware plus the evidence it was verified, and a panel producing the first without the second has done half the job.",
      },
      { kind: "heading", title: "Interlocks as a safety function" },
      {
        kind: "paragraph",
        text: "Worth separating from convenience. An interlock that prevents pressurising with a vent valve open, or stops a sequence starting with a guard removed, does safety work that no amount of operator diligence replaces — because diligence fails on the hundredth repetition rather than the first.",
      },
      { kind: "heading", title: "Where manual remains correct" },
      {
        kind: "paragraph",
        text: "Low volume, varied work, and anywhere a simpler panel is a more maintainable panel. A manual panel has no software to revalidate, no configuration to lose, and nothing needing a specialist to repair. For a workshop doing different work each week that is often the right answer, and automating it would add cost and fragility to work that does not repeat.",
      },
      {
        kind: "paragraph",
        text: "The specification question this creates is worth settling early. Automation is bought for repeatability and for evidence, not for speed. A requirement that cannot say which of the two it needs — or that it needs both — is not yet ready to be quoted against, and that is usually the point at which [custom test rig design](/solutions/custom-test-rig-design) begins with a conversation rather than a drawing.",
      },
    ],
  },
  {
    id: "filtration",
    title: "Filtration and gas conditioning",
    blocks: [
      { kind: "paragraph", text: "Three different jobs, often sold as one." },
      {
        kind: "paragraph",
        text: "Particulate filtration captures solids by size. Coalescing filtration merges fine liquid aerosol — water and oil mist — into drops large enough to drain, which a particulate filter does not do. Adsorption, usually by activated carbon, removes oil vapour, which neither of the other two touches, because vapour is not a particle or a droplet. An installation with one element has addressed one of the three.",
      },
      {
        kind: "paragraph",
        text: "Drying. Refrigerant drying cools the gas so water condenses out, and reaches a dewpoint somewhere above freezing — below which the condensate would freeze inside the dryer. Desiccant drying adsorbs water onto a medium and reaches dewpoints well below freezing, at the cost of a regeneration cycle, purge gas and a larger installation. Which one is appropriate falls straight out of the dewpoint the purity class demands: if the class calls for a sub-zero dewpoint, refrigerant drying cannot deliver it, and no amount of filtration downstream will make up the difference.",
      },
      {
        kind: "paragraph",
        text: "Where conditioning sits. At source, at the panel, or both. Conditioning at source protects the whole distribution system and is the efficient place for bulk treatment. Conditioning at the panel protects against everything the distribution system added after the source — pipework scale, condensate in low points, whatever entered during a repair. The last metre decides what reaches the aircraft, which is the argument for a final stage at the panel whatever is installed upstream.",
      },
      {
        kind: "paragraph",
        text: "Element condition and indication. An element loads across its life, and the panel should show it: differential pressure where the flow supports the reading, a service interval where it does not, and a record either way. An element changed on a schedule nobody tracks is an element of unknown age.",
      },
      {
        kind: "paragraph",
        text: "Bypass. The same hazard as on the hydraulic side, by the same mechanism. A filter in bypass reports normal flow and normal pressure and filters nothing. Nothing about the gas at the outlet announces that it is untreated, and the only thing that reveals it is a measurement.",
      },
      {
        kind: "paragraph",
        text: "Which brings it back to the purity class. The panel delivers a purity class at its outlet or it does not, and nobody knows which until somebody measures it there. A filtration specification is an input to that; the class at the outlet is the output — and it is the output that belongs in the contract.",
      },
      { kind: "diagram", name: "gas-path-boundary" },
    ],
  },
  {
    id: "instrumentation",
    title: "Instrumentation, calibration and records",
    blocks: [
      {
        kind: "paragraph",
        text: "Gauge range. A gauge is most accurate across the middle of its scale and least accurate at the bottom. A panel fitted with one large gauge covering every pressure it might ever see reads a low test pressure in the least accurate part of the range — the part nobody checks. Range should be chosen so the working pressure sits comfortably in the accurate portion, which often means more than one gauge rather than a bigger one.",
      },
      {
        kind: "paragraph",
        text: "Resolution against the tolerance. The instrument has to resolve the thing being judged. A test with a tolerance tighter than the gauge's smallest division is not a test; it is an opinion about where the needle sat. Resolution is specified against the tolerance, not against the pressure.",
      },
      {
        kind: "paragraph",
        text: "Transducers and logging. Where the result is a rate rather than a value — a decay test, or a hold with an allowable loss — a gauge read at two times by a person is a poor instrument. A transducer logged continuously gives the curve, which also shows whether the fall was a leak or a temperature effect settling out. For decay work that is the difference between a number and an understanding of it.",
      },
      {
        kind: "paragraph",
        text: "Calibration interval, traceability and marking. An interval appropriate to the duty, calibration against a traceable reference, and the status marked on the equipment where an operator reads it before use. The same logic as load test marking on handling equipment: a low-technology control that needs no system to be consulted.",
      },
      {
        kind: "paragraph",
        text: "What the record has to contain. What was tested, at what pressure, for how long, on which instrument, with what calibration status, by whom, with what result. It is a short list, and it is the entire difference between a test and an assertion.",
      },
      {
        kind: "paragraph",
        text: "Put the other way round from the control architectures: an uncalibrated gauge makes a correctly performed test unrecordable. The work may have been faultless. Without a traceable instrument behind the number there is nothing to show for it, so the test gets repeated — which costs more than the calibration would have, and costs it twice, because the aircraft is unavailable while it happens.",
      },
    ],
  },
  {
    id: "connections",
    title: "Connections, cylinders and identification",
    blocks: [
      { kind: "heading", title: "Quick disconnects and bleed-down" },
      {
        kind: "paragraph",
        text: "The connection is where stored energy stops being a principle and becomes a daily practice. Bleed down before disconnecting, every time, and specify the bleed provision so the instruction can actually be followed. Self-venting couplings exist and help, but they vent the coupling, not the volume behind it.",
      },
      { kind: "heading", title: "Hose assemblies" },
      {
        kind: "paragraph",
        text: "Rated for the working pressure with margin, restrained so a failure cannot whip, inspected on an interval, and replaced on a life rather than on appearance. A hose that looks sound is not evidence of anything — the reinforcement fails inside the cover, and the first external sign is usually the failure itself.",
      },
      { kind: "heading", title: "Cylinder handling" },
      {
        kind: "paragraph",
        text: "Where the supply is bottled rather than piped, the cylinders carry a regime of their own, separate from the panel's. MIL-STD-1411, Inspection and Maintenance of Compressed Gas Cylinders, currently revision C of March 2020, sets out the requirements and procedures for inspection, maintenance and charging of government-owned cylinders by gas suppliers, and serves as a guide when cylinders are sorted, graded and classified for storage, salvage or disposal. Note its scope: it is written around government-owned cylinders and the suppliers who charge them, so it governs the supply chain behind the gas rather than the panel the gas feeds.",
      },
      { kind: "heading", title: "Colour coding and marking" },
      {
        kind: "paragraph",
        text: "MIL-STD-101, Color Code for Pipelines and for Compressed Gas Cylinders, currently revision C of August 2014, establishes a common colour code for visual warnings on piping systems and compressed gas cylinders and for segregating cylinders at depots. One point in it is worth carrying onto the shop floor: the colour code is a visual aid and a supplement to written identification, not a replacement for it. Colour tells an operator to stop and read; the stencil tells them what the gas is. It is the same trap as two red hydraulic fluids, with the same answer — identification comes from the marking and the documentation rather than from the shade. Commercially owned cylinders are marked to the Compressed Gas Association's own standard rather than to MIL-STD-101, so a facility holding both will see two marking schemes side by side and should expect to.",
      },
      { kind: "heading", title: "Cylinder valves" },
      {
        kind: "paragraph",
        text: "Outlet and inlet connections are governed by their own standards, and deliberately so: the thread and profile differ by gas, so a regulator for one gas cannot be fitted to a cylinder of another. It is the same physical-control principle as a keyed hydraulic coupling, implemented at the cylinder instead of at the aircraft.",
      },
      { kind: "heading", title: "Preventing the wrong gas reaching the wrong system" },
      {
        kind: "paragraph",
        text: "This is the pneumatic equivalent of the hydraulic compatibility divide, and the controls that work are the same in kind: distinct connections, marking that has to be read, and segregation of the equipment itself. Procedure alone does not hold it, for the same reason it does not hold on the fluid side.",
      },
    ],
  },
  {
    id: "how-to-specify",
    title: "Specifying a pneumatic panel",
    blocks: [
      {
        kind: "paragraph",
        text: "Thirteen lines. The first carries most of the others, and every one left open becomes a supplier's assumption.",
      },
      {
        kind: "table",
        label: "What a pneumatic panel specification has to state",
        caption: "Table 2 — the thirteen specification inputs",
        headers: ["What to state", "Why it decides the equipment", "What happens if left open"],
        rows: [
          ["Gas: air or nitrogen, and the grade or purity class", "Decides wetted materials, conditioning, and whether the panel is fed from plant or from cylinders", "A panel built for shop air, because that is the default assumption"],
          ["Supply source and supply pressure available", "Sets regulator staging and whether output holds as a cylinder runs down", "A single-stage panel on a bottled supply, drifting through a long test"],
          ["Regulated pressure range and required resolution", "Decides the regulator and the control's mechanical advantage", "A wide range with coarse adjustment that cannot sit on a low test pressure"],
          ["Flow rate at regulated pressure", "Regulation without flow is static capability; droop shows up only under flow", "A panel correct on the gauge and short at the mechanism"],
          ["Which operations the panel performs", "Supply, actuation, leak test and decay test want different machines", "One panel expected to do all four, good at none"],
          ["Control architecture: manual, electro-pneumatic or PLC", "Decides repeatability, where the operator stands, and whether a sequence exists", "\"Automated\" delivered as remote actuation when a recorded sequence was wanted"],
          ["Whether results must be recorded, and in what form", "Decides instrumentation, logging and whether a PLC is needed at all", "Correct tests with no evidence, repeated for the acceptance authority"],
          ["Relief arrangement and discharge routing", "Sized against a regulator failing fully open, and vented away from people", "Relief sized for a drift, and discharge pointed at the operator position"],
          ["Filtration and drying required at the outlet", "Follows from the purity class; decides refrigerant against desiccant", "A particulate filter on wet air, delivering wet air that looks dry"],
          ["Instrumentation, calibration and traceability", "Decides whether a test can be recorded as well as performed", "An uncalibrated gauge, and a test that cannot be evidenced"],
          ["Connections, hose lengths and aircraft interfaces", "Decides couplings, keying, restraint and reach at the aircraft", "Adapters improvised on the ramp, and a hose that will not reach"],
          ["Enclosure, environment and mobility", "Hangar, dispersal or open ramp are different specifications", "A bench panel sent somewhere it cannot survive"],
          ["Acceptance test and documentation at delivery", "Defines what is demonstrated before the panel is accepted", "Delivery against a datasheet rather than against a test"],
        ],
      },
      {
        kind: "paragraph",
        text: "Where a requirement does not match anything in the table of panel types — which is common, because most real duties combine two rows — the panel is configured rather than selected, and this checklist is what turns that into a design brief. Where the work extends past pneumatics into other system checks, it usually belongs with the wider [ground test equipment](/products/aviation-equipment/ground-test-equipment) package rather than with a standalone panel.",
      },
      {
        kind: "paragraph",
        text: "The closing point is the opening one. Name the gas and name its purity class, because every other line above is derived from those two and no supplier can infer either. A specification that leaves them open has described a panel in general and ordered nothing in particular.",
      },
    ],
  },
  {
    id: "mistakes",
    title: "Common mistakes",
    blocks: [
      { kind: "paragraph", text: "Six, each one sentence of mistake and two of consequence." },
      {
        kind: "list",
        ordered: true,
        items: [
          "Specifying \"clean dry air\" instead of a purity class. The phrase has no testable content, so nobody can fail it and nobody can pass it. The panel arrives compliant with what was written, and the first time the gas is measured at the outlet — if it ever is — the result is whatever the compressor and the pipework happened to produce.",
          "Specifying \"nitrogen\" without a grade. Grade A and Grade C are different products at different prices, separated largely by moisture and oxygen content. A requirement with no grade gets filled at the cheapest grade that satisfies the word, and the difference only surfaces in a system cold enough to condense or freeze what the gas brought with it.",
          "Regulating without specifying flow. The panel holds its set pressure beautifully until something actually moves, at which point droop takes the delivered pressure below the number on the gauge. The actuation runs slow or incomplete, and the fault is investigated at the aircraft rather than at the panel, because the gauge says the supply is correct.",
          "Sizing relief for a gradual rise. The case that matters is a regulator failing fully open, passing the whole supply at full flow. Relief sized for a drift cannot pass that, so the protection that was specified, bought and signed off does not act in the one scenario it exists for — and the next thing in line is aircraft structure.",
          "Asking for an automated panel without saying what that means. Remote actuation and a recorded sequence are different machines at different costs. The requirement gets read as whichever is cheaper, and the gap appears at acceptance, when somebody asks for the test record and the panel has never produced one.",
          "Breaking a connection without bleeding down. On the hydraulic side this spills. On this side the stored energy goes into accelerating whichever end of the connection is free, and it keeps going until the volume empties. The consequence is not a mess to clean up, and it does not announce itself beforehand.",
        ],
      },
      {
        kind: "paragraph",
        text: "Five of the six are specification failures rather than operating failures, which is the pattern worth noticing: they are decided in a document, months before anyone touches a panel, and they cost the most to correct at exactly the point they become visible. The sixth is the one that injures people, and it is the only one on the list that no specification can fix — it is fixed by providing a bleed valve and by insisting it is used.",
      },
    ],
  },
];

export const faqSection: ArticleSection = {
  id: "faq",
  title: "Frequently asked questions",
  blocks: [
    {
      kind: "faq",
      entries: [
        {
          question: "What does pneumatic ground testing involve?",
          answer: "Regulated supply, functional and actuation testing, leak and proof testing, nitrogen servicing, purging and drying, and pressure decay or hold tests. Each asks something different of the equipment, so one panel rarely does all of them well. See [what the work covers](#what-it-covers).",
        },
        {
          question: "Air or nitrogen — which should be used?",
          answer: "Air suits ground actuation where the gas does not stay in the system. Nitrogen suits anything that retains its charge, sees altitude, or where combustion is a credible hazard — tyres, struts and accumulators among them. [How the two compare](#air-or-nitrogen).",
        },
        {
          question: "What are the nitrogen grades?",
          answer: "MIL-PRF-27401 defines three: Grade A at 99.5 per cent for aerospace practices, Grade B at 99.99 per cent for space vehicle and cabin use, and Grade C at 99.995 per cent for special applications. [What the grades mean](#nitrogen-grades).",
        },
        {
          question: "How is compressed air purity specified?",
          answer: "Under ISO 8573-1:2010, which classifies particles, water and oil independent of where in the system the air is measured. Naming a class is what makes a cleanliness requirement testable. [The purity standard](#air-purity).",
        },
        {
          question: "What does a three-part purity class mean?",
          answer: "Three class numbers in a fixed order — particles, water, oil — where a lower number is a stricter limit. It lets a requirement, a filtration design and a test report all refer to the same thing. [Reading the class code](#air-purity).",
        },
        {
          question: "Why does moisture matter so much?",
          answer: "Water that was vapour on a warm ramp becomes ice at altitude, corrodes components built on the assumption of dry gas, and displaces seal lubricant. Compressing air concentrates it rather than removing it. [What moisture does](#moisture).",
        },
        {
          question: "What is regulator droop?",
          answer: "The fall in regulated output as flow through the regulator rises. It is inherent, not a fault, and it means a panel holding its set pressure at zero flow may not hold it during an actuation. [How regulation behaves](#regulation).",
        },
        {
          question: "How is relief sized?",
          answer: "Against a regulator failing fully open and passing the supply at full flow — not against a gradual rise. Relief sized for a drift will not act in the scenario it exists for. [Sizing over-pressure protection](#relief).",
        },
        {
          question: "Why is pneumatic treated as more hazardous than hydraulic?",
          answer: "Gas is compressible, so a pressurised volume stores energy and keeps releasing it until empty. Hydraulic fluid is not, so a failure spends itself almost at once. [Why the difference matters](#stored-energy).",
        },
        {
          question: "What is the difference between an electro-pneumatic and a PLC-based panel?",
          answer: "Electro-pneumatic gives electrical command of a function, so actuation is remote and repeatable. A PLC-based panel runs a sequence, enforces interlocks and keeps a record of what was applied. [Comparing the panel types](#panel-types).",
        },
        {
          question: "Does a test panel need calibration?",
          answer: "Yes, with a traceable reference, an interval suited to the duty, and the status marked where an operator reads it. An uncalibrated gauge makes a correctly performed test unrecordable. [Instrumentation and records](#instrumentation).",
        },
        {
          question: "What should a panel specification state?",
          answer: "Thirteen lines, led by the gas and its grade or purity class — then supply, regulated range and resolution, flow, operations, control architecture, recording, relief, conditioning, instrumentation, connections, environment and acceptance. [The full checklist](#how-to-specify).",
        },
      ],
    },
  ],
};
