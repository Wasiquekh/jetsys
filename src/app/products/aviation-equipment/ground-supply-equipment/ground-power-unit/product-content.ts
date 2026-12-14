import type { ArticleSection } from "@/app/resources/ResourceReference";

export const metaTitle = "Ground Power Unit (GPU) for Aircraft | 400 Hz & 28.5 V DC | Jetsys Defence";
export const metaDescription = "Ground power units supplying 400 Hz 115/200 V AC and 28.5 V DC to parked aircraft. Output types, ratings, connectors, standards and how to size a GPU for your fleet.";
export const title = "Ground Power Unit (GPU) for Aircraft";

/**
 * The crumb this page renders. Without it the generated index would shorten the
 * meta title to "Ground Power Unit (GPU) for Aircraft", which is the H1 rather
 * than the crumb the site has always shown here.
 */
export const breadcrumbLabel = "Ground Power Unit";

export const introduction = [
  "A ground power unit supplies electrical power to a parked aircraft so that its systems can be run without the engines or the auxiliary power unit. Ground power units deliver two standard outputs — 400 Hz three-phase AC and 28 V DC — and that power is used for systems power-up, avionics and instrument servicing, line maintenance, pre-flight preparation and turnaround at the stand.",
  "This page covers both output types, the unit types and configurations available, the ratings, connectors and interfaces that define a unit, the standards that govern aircraft ground power, and how to size a ground power unit against a fleet, a duty cycle and a cable run. It is written to specification depth rather than to overview depth.",
  "One point shapes every decision that follows. The output characteristics of an aircraft ground power supply are specified at the aircraft attaching connector, not at the unit's own output terminals. Cable length, and the voltage drop along that cable, therefore sit inside the specification rather than outside it as a site detail. Section 6 develops the consequence, and section 15 says how it is verified.",
  "Jetsys Defence supplies ground power units in 400 Hz AC, 28.5 V DC and dual-output configurations, with 400 Hz cables, cable heads, DC leads, caps, reels and trolleys.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-is-a-gpu",
    title: "What a Ground Power Unit Is",
    blocks: [
      { kind: "heading", title: "Definition" },
      {
        kind: "paragraph",
        text: "A ground power unit is ground support equipment that supplies electrical power to an aircraft on the ground, so that the aircraft's systems can operate without running its engines or its auxiliary power unit. The unit draws power from a prime mover or from a mains supply, conditions it to the voltage and frequency the airframe expects, and delivers it along a cable to a receptacle on the aircraft.",
      },
      {
        kind: "paragraph",
        text: "The abbreviation GPU is used for the same equipment throughout this page. Aircraft ground power, external power and aircraft external power supply all describe the same function seen from the aircraft's side.",
      },
      { kind: "heading", title: "What a GPU is not" },
      {
        kind: "paragraph",
        text: "Three distinctions are worth making early, because each one leads to different equipment.",
      },
      {
        kind: "paragraph",
        text: "A ground power unit is not an engine starting unit, although some units provide both functions. A DC unit with a high short-duration current rating can support electric starting, which is why the two categories are often treated as one: [engine starting equipment compared with a GPU](/resources/engine-starting-trolley-vs-ground-power-unit).",
      },
      {
        kind: "paragraph",
        text: "It is not an air start unit. An air start unit delivers compressed air to spin a turbine engine for starting, and supplies no electrical power at all.",
      },
      {
        kind: "paragraph",
        text: "It is not a pre-conditioned air unit. A PCA supplies conditioned air to the cabin through a hose and does nothing electrically. On many stands a GPU and a PCA sit side by side and serve the aircraft together.",
      },
      { kind: "heading", title: "Where ground power comes from" },
      {
        kind: "paragraph",
        text: "An aircraft on the ground has three ways to obtain electrical power.",
      },
      {
        kind: "paragraph",
        text: "A mobile or towable ground power unit is brought to the aircraft, parked beside it and connected by cable. It is the flexible answer, and the only one available where there is no stand infrastructure.",
      },
      {
        kind: "paragraph",
        text: "A fixed ground power system is installed at the stand, gate or hangar bay, with the cable delivered from a pit, a mast, a passenger boarding bridge or a reel. The equipment stays put and the aircraft comes to it.",
      },
      {
        kind: "paragraph",
        text: "The aircraft's own auxiliary power unit can supply the aircraft itself. The APU is the alternative that ground power exists to displace, and the reasons are commercial as much as technical: an APU burns fuel at the stand, it is noisy on the apron, it emits at ground level, and every hour it runs counts against its maintenance life. Ground power moves that duty off the aircraft and onto equipment that costs less to run and less to overhaul.",
      },
      { kind: "heading", title: "The two standard outputs" },
      {
        kind: "paragraph",
        text: "Aircraft ground power is supplied in two standard forms. 400 Hz three-phase AC, at a nominal 115/200 V or 230/400 V, serves transport aircraft and most military types. 28 V DC serves smaller aircraft, helicopters, and the DC systems and starting circuits of larger ones. A combination unit provides both outputs from one machine. Section 4 takes each output in turn.",
      },
    ],
  },
  {
    id: "why-ground-power",
    title: "Why Aircraft Need Ground Power",
    blocks: [
      { kind: "heading", title: "What the power is used for" },
      {
        kind: "paragraph",
        text: "Ground power does for a parked aircraft what the engine-driven generators do in flight. In practice that covers:",
      },
      {
        kind: "list",
        items: [
          "Systems power-up before flight, and shutdown after it",
          "Avionics and instrument servicing, including built-in test routines",
          "Cabin systems during turnaround — lighting, ventilation fans, entertainment systems and cabin crew panels",
          "Galley loads at the gate, which on a wide-body aircraft account for a large share of the total",
          "Flight deck displays, navigation database loading and flight plan uplink",
          "Functional checks of hydraulic, flight control, landing gear and door systems during line maintenance",
          "Cargo and fuelling systems that run on aircraft power",
        ],
      },
      { kind: "heading", title: "Why not the APU" },
      {
        kind: "paragraph",
        text: "The auxiliary power unit can do all of this, and on a remote stand with no ground power available it is the right answer. Where ground power is available it is usually preferred, and the reasons stack up.",
      },
      {
        kind: "paragraph",
        text: "Fuel. An APU burns jet fuel to generate electricity. A mains-fed ground power unit converts electricity that is already at the stand. The difference across one turnaround is modest; across a fleet across a year it is not.",
      },
      {
        kind: "paragraph",
        text: "Noise. An APU runs and exhausts at the stand, where ramp crews work and where airports measure noise.",
      },
      {
        kind: "paragraph",
        text: "Emissions. APU operation puts combustion products at ground level, in a confined area, next to people.",
      },
      {
        kind: "paragraph",
        text: "APU life. Running hours drive APU inspection and overhaul intervals. Hours spent supplying a parked aircraft are hours not available for flight, and the overhaul cost attached to them is real.",
      },
      {
        kind: "paragraph",
        text: "Local restrictions. Many airports limit how long an APU may run once ground power is connected, and some restrict APU use at particular stands altogether.",
      },
      {
        kind: "paragraph",
        text: "The case for the APU is also real: remote stands, stands with no ground power, equipment unavailability, and redundancy during a long maintenance task. A ground power unit does not replace an APU. It takes the routine duty off it.",
      },
      { kind: "heading", title: "Why not the aircraft battery" },
      {
        kind: "paragraph",
        text: "The aircraft battery exists for engine starting and for emergency loads, not for sustained ground operation. Its capacity is measured in minutes of flight-critical load rather than hours of cabin and avionics load, and discharging it on the ground leaves the aircraft unable to start and the battery itself degraded. Any ground task longer than a few minutes needs external power.",
      },
      { kind: "heading", title: "Maintenance and workshop power" },
      {
        kind: "paragraph",
        text: "A second case has nothing to do with turnaround. Hangar and base maintenance, avionics bay servicing, component testing and post-maintenance functional checks all need aircraft systems powered for hours at a stretch, often with the aircraft's own generators and APU out of service or deliberately isolated. In an avionics workshop the same requirement applies to equipment removed from the aircraft and sitting on a bench.",
      },
      {
        kind: "paragraph",
        text: "This is a different duty cycle from gate work. Gate work is many short connections a day; hangar work is a few long ones. The same nominal rating behaves differently under each, which is why duty cycle is treated as a selection input in its own right in section 13.",
      },
    ],
  },
  {
    id: "how-it-works",
    title: "How a Ground Power Unit Works",
    blocks: [
      {
        kind: "paragraph",
        text: "Two quite different machines share the name ground power unit. One generates 400 Hz with an engine and an alternator. The other converts a mains supply to 400 Hz with power electronics. They deliver the same output at the aircraft by entirely different means, and the differences between them drive most of the selection decisions later on this page.",
      },
      { kind: "heading", title: "Engine-driven units: how 400 Hz is generated" },
      {
        kind: "paragraph",
        text: "A diesel engine drives an alternator, and the alternator's output frequency is set by how fast its shaft turns. A governor holds that speed as load changes; a voltage regulator holds the output voltage.",
      },
      {
        kind: "paragraph",
        text: "The consequence is worth stating plainly: in an engine-driven unit the output frequency is mechanically tied to engine speed, so a load change is a frequency-stability problem as well as a voltage one. A unit that recovers cleanly when a galley load is thrown on is a unit whose governor and regulator are working together. Shaft speed itself depends on the alternator's pole count, so no single rpm figure describes all engine-driven units, and none is needed to specify one.",
      },
      { kind: "heading", title: "Solid-state units: how 400 Hz is converted" },
      {
        kind: "paragraph",
        text: "A solid-state unit takes a mains supply at 50 or 60 Hz and converts it. The incoming AC is rectified to a DC link, and the DC link is inverted to 400 Hz through switching power electronics under closed-loop control. Frequency is set electronically from a reference rather than mechanically from a shaft.",
      },
      {
        kind: "paragraph",
        text: "That one difference is the root of most of the power-quality gap between the two types: there is no rotating mass whose speed has to be held, so output frequency does not move with load. Much else follows from it — noise, emissions at the point of use, the maintenance regime, and the dependence on a mains supply being available where the aircraft is parked: [diesel and electric units compared](/resources/diesel-vs-electric-ground-power-unit).",
      },
      { kind: "heading", title: "How 28 V DC is produced" },
      {
        kind: "paragraph",
        text: "There are two routes. In a mains-fed unit, a transformer-rectifier steps the incoming AC down and rectifies it to DC. In an engine-driven unit, DC is rectified from the alternator output, through a dedicated winding or through an auxiliary rectifier unit fitted to the machine.",
      },
      {
        kind: "paragraph",
        text: "Two numbers appear in this subject and both are correct in context. The nominal DC voltage in the international standard for aircraft ground support electrical supplies is 28 V. Ground equipment is commonly rated at 28.5 V, slightly above nominal, so that the voltage arriving at the aircraft after cable drop still sits where the aircraft's own system expects it. Jetsys DC units are rated at 28.5 V.",
      },
      {
        kind: "paragraph",
        text: "The DC duty also looks different from the AC duty. DC loads are high-current and often short, with engine starting the extreme case, which is why a DC specification is written as a continuous current plus a separate short-term overload current and its permitted duration.",
      },
      { kind: "heading", title: "Output sensing and voltage drop compensation" },
      {
        kind: "paragraph",
        text: "Current flowing along a cable drops voltage, and the drop grows with both current and length. A unit that regulated only at its own terminals would deliver less than nominal at the aircraft whenever the cable was long or the load high. So it does not. The unit senses voltage at or near the aircraft end of the cable and raises its own output to compensate, holding the aircraft-end voltage at nominal while its own terminal voltage sits above it.",
      },
      {
        kind: "paragraph",
        text: "This is the reason cable length is a specification parameter and not a site detail: a unit is specified to meet its output tolerance at a stated maximum cable length, and the compensation range is part of what is being specified. Section 6 develops the consequence for selection.",
      },
      { kind: "heading", title: "The interlock" },
      {
        kind: "paragraph",
        text: "An AC ground power unit does not energise the moment it is plugged in. Before power appears at the connector, the aircraft side has to confirm that it is present and ready to accept power, through dedicated contacts in the connector that are separate from the power contacts. The international standard for aircraft ground support electrical supplies covers an aircraft interlock supply for AC facilities for exactly this purpose.",
      },
      {
        kind: "paragraph",
        text: "The intent is straightforward: it prevents power appearing on an unprepared aircraft, or on a connector lying on the apron. It also gives the unit a signal to act on if the connection is broken while power is flowing. The connector arrangement that makes this work — control contacts that make last and break first — is covered in section 8, and what the unit does when the interlock opens mid-supply is covered in section 9.",
      },
    ],
  },
  {
    id: "output-types",
    title: "Output Types: 400 Hz AC and 28.5 V DC",
    blocks: [
      { kind: "heading", title: "400 Hz three-phase AC" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "The international standard for aircraft ground support electrical supplies defines a three-phase, four-wire, wye-connected output with a phase sequence of A-B-C at a nominal frequency of 400 Hz. Nominal voltage is either 115/200 V or 230/400 V. That second option is worth stating, because it is routinely left out. The 1982 edition of the standard covered 115/200 V only; the current 2017 edition adds the 230/400 V option. Jetsys AC units supply 400 Hz at 115/200 V.",
      },
      {
        kind: "paragraph",
        text: "Why 400 Hz rather than 50 or 60 Hz? Transformers, motors and generators can be built smaller and lighter as frequency rises, because the magnetic core needed to transfer a given power shrinks. On an aircraft, where weight is the binding constraint on every component, that saving is worth the cost of a non-standard frequency. Ground equipment follows the aircraft, not the other way round.",
      },
      { kind: "heading", level: 4, title: "Which aircraft use it" },
      {
        kind: "paragraph",
        text: "Transport category aircraft — narrow-body and wide-body airliners, freighters, military transports and tankers — and most modern combat aircraft. Any aircraft whose own electrical system is built around a 400 Hz AC bus needs 400 Hz on the ground.",
      },
      { kind: "heading", level: 4, title: "What it powers" },
      {
        kind: "paragraph",
        text: "Everything the aircraft's AC bus feeds: galley equipment, cabin lighting and ventilation, entertainment and cabin management systems, flight deck displays, avionics through the aircraft's own transformer-rectifiers, electrically driven pumps, and the built-in test routines run during maintenance. On a wide-body at the gate, galley load alone can dominate the total.",
      },
      { kind: "heading", title: "28.5 V DC" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "A direct current output at a nominal 28 V in the standard, supplied by ground equipment at 28.5 V — slightly above nominal, so that the voltage reaching the aircraft after cable drop still sits where the aircraft's system expects it.",
      },
      {
        kind: "paragraph",
        text: "A DC rating is written in two parts: a continuous current the unit holds indefinitely at its rated ambient, and a higher short-term overload current with a stated permitted duration. Jetsys DC units are rated at 28.5 V, 800 A continuous, with a 1,000 A overload for five minutes. That two-part form is what makes a DC specification look different on paper from an AC one, and an overload current quoted without its duration is not a specification at all.",
      },
      { kind: "heading", level: 4, title: "Which aircraft use it" },
      {
        kind: "paragraph",
        text: "Helicopters, business and general aviation aircraft, trainers and unmanned aircraft, together with the 28 V DC systems and starting circuits of larger types. Many aircraft that run on 400 Hz in service still need 28 V DC on the ground during maintenance.",
      },
      { kind: "heading", level: 4, title: "What it powers" },
      {
        kind: "paragraph",
        text: "Avionics and instruments, lighting, control and indication circuits, built-in test, and — on aircraft that start electrically — the starter itself. That last load is what drives the short-duration overload rating; nothing else on a DC unit asks for current in that way.",
      },
      { kind: "heading", title: "Combination units" },
      { kind: "heading", level: 4, title: "What it is" },
      {
        kind: "paragraph",
        text: "One machine providing both outputs. Whether the two channels can be operated at the same time or only selected one at a time is a real specification difference rather than a detail, because it decides whether a single unit can serve an aircraft that needs both at once. Confirm which applies to the unit being specified.",
      },
      { kind: "heading", level: 4, title: "Which aircraft use it" },
      {
        kind: "paragraph",
        text: "A combination unit is the answer to a mixed fleet rather than to a particular aircraft: a stand or hangar bay serving both transport aircraft and helicopters, a flight line with several types on it, or a workshop that has to power whatever arrives. One machine replaces two, with one footprint and one maintenance regime.",
      },
      { kind: "heading", level: 4, title: "What it powers" },
      {
        kind: "paragraph",
        text: "Both of the loads above, within the rating of each channel. Where the channels are selected rather than simultaneous, the unit powers one aircraft type at a time.",
      },
      {
        kind: "table",
        label: "The three output types",
        caption: "Table 1 — the three output types",
        headers: ["Output", "Nominal voltage", "Frequency", "Phase configuration", "Rating basis", "What it powers"],
        rows: [
          ["400 Hz three-phase AC", "115/200 V or 230/400 V", "400 Hz", "Three-phase, four-wire, wye-connected, sequence A-B-C", "Apparent power in kVA, with power factor stated", "Galley, cabin, flight deck and avionics loads on transport and combat aircraft"],
          ["28.5 V DC", "28.5 V on ground equipment; 28 V nominal in the standard", "Direct current", "Two-pole, positive and negative", "Continuous current in amps, plus overload current with its permitted duration", "Avionics, lighting, control circuits and electric engine start on smaller aircraft and helicopters"],
          ["Combination", "Both of the above", "400 Hz and DC", "As above, one per channel", "Both bases, one per channel; confirm simultaneous or selected operation", "Mixed fleets, shared stands and workshops serving more than one aircraft type"],
        ],
      },
      {
        kind: "paragraph",
        text: "Where the specification applies. One point governs every figure in the table above. These output characteristics are specified at the aircraft attaching connector, not at the unit's own output terminals. The cable, the connector and the contact resistance all sit inside the specification rather than outside it. Section 6 sets out what that means in practice.",
      },
    ],
  },
  {
    id: "types-and-configurations",
    title: "Types of Ground Power Unit and Available Configurations",
    blocks: [
      {
        kind: "paragraph",
        text: "Ground power units differ in two ways that matter more than any others: where the power comes from, and whether the unit moves. The six configurations below are combinations of those two choices, and most selection decisions resolve into picking the right pair.",
      },
      { kind: "heading", title: "Diesel engine-driven units" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "A diesel engine drives an alternator, as section 3 describes. The unit carries its own fuel and needs no external supply, so it works anywhere it can be towed or driven.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Remote and overflow stands, airfields with no stand power, flight line operations, and dispersed or expeditionary military use where infrastructure cannot be assumed.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "Fuel, noise and exhaust at the point of use, and an engine to maintain. Output frequency is tied to shaft speed, so power quality depends on how well the governor and regulator work together: [diesel and electric units compared](/resources/diesel-vs-electric-ground-power-unit).",
      },
      { kind: "heading", title: "Solid-state frequency converters" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "A mains supply is rectified and inverted to 400 Hz through switching power electronics. No engine, no fuel, and frequency set electronically from a reference rather than from a rotating shaft. Jetsys supplies a solid-state rectifier unit in this family, rated 28.5 V DC.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Hangars, workshops, maintenance bays and any stand with a mains supply at the point of use. It is the default wherever noise and emissions are constrained.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "It needs a mains supply of adequate capacity where the aircraft is actually parked. Where that supply does not already exist, installing it is part of the cost of the unit.",
      },
      { kind: "heading", title: "Fixed electrical ground power" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "The converter is installed at the stand, gate or hangar bay, and the cable is delivered to the aircraft from a pit, a mast, a bridge-mounted unit or a reel. Jetsys supplies a fixed electrical ground power option.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Stands and bays with predictable traffic, where the same aircraft positions are served many times a day and the equipment never needs to move.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "Civil and electrical works up front, and a fixed serving radius: an aircraft parked outside the cable's reach is an aircraft without power. [Fixed electrical ground power](/resources/fixed-electrical-ground-power-fegp) covers the installation in depth.",
      },
      { kind: "heading", title: "Mobile and towable units" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "The unit is built on a trolley, trailer or towable chassis and brought to the aircraft. Towing arrangement, parking brake, cable stowage and handling are part of the specification, not afterthoughts to it.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Flight lines, overflow and remote stands, hangars without fixed provision, and any operation where the equipment has to follow the aircraft rather than the reverse.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "Someone has to move it, position it and stow the cable. That handling time sits inside the turnaround, and cables on a unit that moves wear faster than cables on one that does not.",
      },
      { kind: "heading", title: "Vehicle-mounted units" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "The unit is mounted on a vehicle chassis and driven to the aircraft, powered either from the vehicle's engine through a power take-off or by a prime mover carried on the deck.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Large aprons where response time across a wide area matters, and operations that already run and maintain a ramp vehicle fleet.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "Availability is now tied to a vehicle's availability and its servicing schedule, and the rating is constrained by what the chassis can carry and cool.",
      },
      { kind: "heading", title: "Battery and hybrid units" },
      { kind: "heading", level: 4, title: "How it works" },
      {
        kind: "paragraph",
        text: "A battery pack supplies the output through power electronics and recharges from mains between uses. A hybrid pairs the pack with an engine that runs only when the pack needs support, rather than continuously.",
      },
      { kind: "heading", level: 4, title: "What it suits" },
      {
        kind: "paragraph",
        text: "Stands with emissions or noise limits, night operations, and sites that have mains available for charging but not a supply adequate for continuous output at the aircraft.",
      },
      { kind: "heading", level: 4, title: "The trade-off" },
      {
        kind: "paragraph",
        text: "Energy capacity against duty cycle, honestly stated. A pack sized for short turnarounds is not a pack sized for a hangar shift, and recharge time and charging provision have to be planned rather than assumed.",
      },
      {
        kind: "table",
        label: "The six ground power unit configurations",
        caption: "Table 2 — the six configurations",
        headers: ["Type", "Power source", "Mobility", "Typical setting", "Main trade-off"],
        rows: [
          ["Diesel engine-driven", "Onboard diesel engine and alternator", "Towable or self-propelled", "Remote stands, flight line, dispersed operations", "Fuel, noise, exhaust and an engine to maintain"],
          ["Solid-state frequency converter", "Mains supply", "Static or wheeled", "Hangars, workshops, stands with mains", "Needs an adequate mains supply at the point of use"],
          ["Fixed electrical ground power", "Mains supply, installed", "None — cable reaches the aircraft", "Gates, stands, hangar bays", "Civil works up front and a fixed serving radius"],
          ["Mobile and towable", "Either, on a trolley or trailer", "Towed", "Flight line, overflow stands, hangars", "Handling time and faster cable wear"],
          ["Vehicle-mounted", "Vehicle engine or onboard prime mover", "Driven", "Large aprons, wide-area response", "Tied to vehicle availability; rating limited by the chassis"],
          ["Battery and hybrid", "Battery pack, recharged from mains", "Towable or driven", "Emissions and noise constrained stands, night work", "Energy capacity against duty cycle, and recharge logistics"],
        ],
      },
    ],
  },
  {
    id: "power-quality",
    title: "Power Quality, and Why the Measurement Point Matters",
    blocks: [
      {
        kind: "paragraph",
        text: "This section changes how the rest of the page is read, and it rests on one line in the governing standard.",
      },
      { kind: "heading", title: "The specification applies at the aircraft connector" },
      {
        kind: "paragraph",
        text: "Output characteristics for aircraft ground power are specified at the aircraft attaching connector. That is where the standard sets them, and it is the only place the aircraft actually experiences them.",
      },
      {
        kind: "paragraph",
        text: "That sounds like a formality and it is not. It means the cable, the connector and the contact resistance at every pin sit inside the specification rather than outside it. A unit that holds its tolerances at its own output terminals has satisfied nothing the standard asks for. What is being specified is not the box alone; it is the box, the cable and the connector together, assessed where the power arrives.",
      },
      { kind: "heading", title: "What that means for cable length" },
      {
        kind: "paragraph",
        text: "Voltage drop along the cable is therefore the unit's problem to solve, which is why output sensing and compensation exist at all. The drop rises with conductor resistance, with length and with the current flowing.",
      },
      {
        kind: "paragraph",
        text: "The practical consequence is one a specifying engineer can act on. A unit is specified to hold its output tolerance up to a stated maximum cable length. Within that length it performs as published. Beyond it, the compensation range runs out before the aircraft-end voltage does — a unit that meets specification on a short cable may not meet it on a long one, and a published tolerance means little without the cable length it was measured at.",
      },
      {
        kind: "paragraph",
        text: "So the cable run is gathered as a specification input at the start, alongside the aircraft type and the load, rather than discovered during installation. Section 13 treats it that way.",
      },
      { kind: "heading", title: "The parameters that define power quality" },
      {
        kind: "paragraph",
        text: "Power quality is not one number. Six parameters define it, and each matters to the aircraft for its own reason.",
      },
      {
        kind: "list",
        items: [
          "Steady-state voltage. How close the voltage sits to nominal under a settled load. Aircraft equipment is designed around nominal with limited margin either side.",
          "Voltage transients. What happens at the instant of connection, and on a sudden load step such as a galley or an electrically driven pump coming on. A transient outside what the aircraft tolerates can trip equipment or stress it.",
          "Frequency stability. How far frequency moves as load changes. On a solid-state unit frequency is set electronically and barely moves; on an engine-driven unit it follows shaft speed, so it is a governor question.",
          "Phase balance. Whether the three phases carry comparable voltage. An imbalance makes three-phase motors and transformers draw unequal current and run hot.",
          "Phase displacement. Whether the phases sit at the correct angular spacing. Equipment that depends on phase relationships is sensitive to departures from it.",
          "Harmonic distortion. How far the waveform departs from a sine. Distortion heats magnetic components and couples into sensitive avionics.",
        ],
      },
      {
        kind: "paragraph",
        text: "The standard sets tolerance bands for these parameters, with separate normal and limit columns. Those bands belong in the standard and are not reproduced here. What matters on this page is where they are assessed — at the aircraft connector — and what the units themselves hold, which is given in section 7.",
      },
      { kind: "heading", title: "Why the aircraft is sensitive to this" },
      {
        kind: "paragraph",
        text: "The aircraft's own electrical system is designed against its own power characteristics standard, which defines what the equipment on board may expect to be fed. Ground power has to arrive inside that envelope, or the aircraft is being supplied with something its designers did not plan for.",
      },
      {
        kind: "paragraph",
        text: "That standard draws the same distinction one layer up: it separates the point of regulation from the equipment input terminals, because voltage at a bus and voltage at a box are not the same number once there is wiring between them. Ground power is the same idea with a cable in place of a loom, and it is worth reading alongside this section: [aircraft electric power characteristics](/resources/mil-std-704-aircraft-electrical-power).",
      },
      { kind: "heading", title: "Protection against bad power" },
      {
        kind: "paragraph",
        text: "Bad power is not only out-of-tolerance power. It is also faulted power, and the standard does not leave that to the equipment designer's discretion: a protective system must be provided that disconnects the facility from the aircraft electrical system. Section 9 sets out what that system has to do and what it watches for.",
      },
      { kind: "diagram", name: "measurement-point" },
      {
        kind: "paragraph",
        text: "The unit's own terminal voltage sits above nominal by whatever the cable drops, so that nominal is what reaches the aircraft. Lengthen the cable and the unit has to raise its output further — which is why a maximum cable length is part of the specification and not a site note.",
      },
    ],
  },
  {
    id: "specifications",
    title: "Technical Specifications",
    blocks: [
      {
        kind: "paragraph",
        text: "This section is a reference to scan rather than prose to read. Every figure below is for a Jetsys-supplied unit, with the variant named where figures differ between units.",
      },
      { kind: "heading", title: "Output specifications" },
      {
        kind: "table",
        label: "Output specifications",
        caption: "Table 3 — output specifications",
        headers: ["Parameter", "Value", "Unit", "Variant where it differs"],
        rows: [
          ["AC output voltage", "115/200", "V, three-phase", "AC and combination units"],
          ["AC output frequency", "400", "Hz", "AC and combination units"],
          ["AC phase configuration", "Three-phase, four-wire, wye-connected, phase sequence A-B-C", "—", "AC and combination units"],
          ["DC output voltage", "28.5", "V", "DC and combination units"],
          ["DC continuous current", "800", "A", "DC and combination units"],
          ["DC overload current and duration", "1,000 A for 5 minutes", "A, with duration", "DC and combination units"],
        ],
      },
      {
        kind: "paragraph",
        text: "Units are supplied as trolley-mounted, towable or fixed installations, by variant.",
      },
      { kind: "heading", title: "How to read a GPU specification" },
      {
        kind: "paragraph",
        text: "Three checks separate a specification from a headline figure, and they apply to a unit from any source.",
      },
      {
        kind: "paragraph",
        text: "Is the rating continuous or intermittent, and at what ambient? A current or a kVA figure means one thing if the unit holds it all day at high ambient and something else if it holds it for twenty minutes in a temperate workshop. A rating without its ambient temperature is incomplete, and a rating without its duty is not a rating at all.",
      },
      {
        kind: "paragraph",
        text: "Does every overload figure carry a duration? The overload current says what the unit can deliver; the duration says for how long. The two belong in the same cell, which is why they appear that way in table 3. An overload current quoted without a time cannot be sized against.",
      },
      {
        kind: "paragraph",
        text: "At which point is the output tolerance specified? This is the check most often left unanswered. A regulation figure measured at the unit's output terminals is not comparable with one measured at the aircraft attaching connector, and only the second is what the aircraft experiences — section 6 explains why. Where a tolerance is quoted, the cable length it was verified at should be quoted with it.",
      },
    ],
  },
  {
    id: "cables-and-connectors",
    title: "Cables, Connectors and Interfaces",
    blocks: [
      { kind: "heading", title: "The connector standards" },
      {
        kind: "paragraph",
        text: "Connectors for aircraft ground electrical supplies are covered by a two-part international standard published by the International Organization for Standardization. ISO 461-1 sets the design, performance and test requirements; ISO 461-2 sets the dimensions. Both parts are dated 1985, and both were revised from a 1965 recommendation.",
      },
      {
        kind: "paragraph",
        text: "The standard defines connector styles in pairs — an aircraft fixed connector and a matching ground supply free connector for each supply type. Styles 1A and 1B cover 28 V DC. Styles 3A and 3B cover 200 V AC at 400 Hz, three-phase. Styles 2A and 2B cover a 112 V DC supply that is now of historical interest, and appears here because it is in the standard rather than because it will be met on a modern ramp.",
      },
      {
        kind: "paragraph",
        text: "Specifying by style is more dependable than specifying by part number. Published part numbers for ground power receptacles are inconsistently documented across sources, and a mismatch between a quoted part number and the hardware actually on the airframe is the kind of problem that gets discovered on the apron rather than on paper.",
      },
      { kind: "heading", title: "The 400 Hz AC connector" },
      {
        kind: "paragraph",
        text: "The AC connector is a multi-pin arrangement carrying the three phases and neutral on large power contacts, together with smaller contacts carrying the interlock and control functions described in section 3.",
      },
      {
        kind: "paragraph",
        text: "The design detail that makes the whole safety scheme work is the length of those control contacts. They are shorter or recessed relative to the power contacts, so that on insertion the interlock contact makes last, after the power contacts are fully engaged, and on withdrawal it breaks first, before the power contacts separate. The unit therefore de-energises before any power contact can part under load. That sequence is what prevents arcing at the pins and the progressive damage to both connector halves that follows it.",
      },
      { kind: "heading", title: "The 28 V DC connector" },
      {
        kind: "paragraph",
        text: "The DC connector carries a positive and a negative contact rated for high continuous current, with a much higher short-duration peak for engine starting. Contact area matters more here than on the AC connector, because the current is higher and the voltage lower: a contact resistance that would be negligible at 200 V is significant at 28 V, where there is no voltage headroom to lose. Contact condition on a DC connector is a maintenance item, not an inspection formality.",
      },
      { kind: "heading", title: "Cables: sizing, length and wear" },
      {
        kind: "paragraph",
        text: "Conductor size follows from the current to be carried and the distance it has to be carried over, through the voltage drop relationship set out in section 6. A longer run needs a larger conductor to hold the same drop, which is why a published maximum cable length is only meaningful alongside the conductor size it applies to.",
      },
      {
        kind: "paragraph",
        text: "These cables live on an apron. They are driven over, dragged, coiled, dropped, and exposed to fuel, de-icing fluid, sunlight and temperature cycling. They are a wear item, not a fixture. Three features decide how long they last and how cheaply they are kept serviceable:",
      },
      {
        kind: "list",
        items: [
          "A replaceable nose section, so that a worn cable head does not condemn the whole cable",
          "Thermal protection in the nose, which detects a connector running hot before it damages the aircraft receptacle",
          "Protective caps, which keep contamination out of the contacts between uses",
        ],
      },
      {
        kind: "paragraph",
        text: "Jetsys supplies 400 Hz cables, cable heads, DC leads and protective caps as orderable items. Cables and heads are the most frequent service requirement on any ground power installation.",
      },
      { kind: "heading", title: "Delivery arrangements" },
      {
        kind: "paragraph",
        text: "How the cable reaches the aircraft is a choice in its own right. A hand-carried cable from a mobile unit is the simplest arrangement and the one with the most handling. A cable reel, manual or powered, keeps the cable off the ground and controls how it is coiled, which is the largest single influence on cable life. A mast or gantry carries the cable above the apron. A pit delivers it from below, at the aircraft position. A bridge-mounted unit hangs the converter and its cable from the passenger boarding bridge.",
      },
      {
        kind: "paragraph",
        text: "The fixed arrangements are covered in depth in [fixed electrical ground power](/resources/fixed-electrical-ground-power-fegp). Jetsys supplies cable reels and trolleys alongside the cables themselves.",
      },
      {
        kind: "table",
        label: "Connector styles by supply type",
        caption: "Table 4 — connector styles by supply type",
        headers: ["Supply type", "Connector style reference", "Contact arrangement", "Used for"],
        rows: [
          ["28 V DC", "ISO 461-2 styles 1A, aircraft fixed, and 1B, ground supply free", "Large power contacts, with control and indication contacts", "DC supply and electric engine start"],
          ["400 Hz three-phase AC, 200 V", "ISO 461-2 styles 3A, aircraft fixed, and 3B, ground supply free", "Three phase contacts and neutral on power contacts, with shorter interlock and control contacts", "AC supply to transport and combat aircraft"],
          ["112 V DC", "ISO 461-2 styles 2A and 2B", "Power contacts", "Legacy supply type, defined in the standard but not in current service"],
        ],
      },
    ],
  },
  {
    id: "protection-and-safety",
    title: "Protection, Safety and Interlocks",
    blocks: [
      { kind: "heading", title: "Why protection is specified rather than optional" },
      {
        kind: "paragraph",
        text: "The international standard for aircraft ground support electrical supplies requires that a protective system be provided which disconnects the facility from the aircraft electrical system. It is a requirement on the equipment, not an item on a features list.",
      },
      {
        kind: "paragraph",
        text: "The reason is where fault current has somewhere to go. A ground power unit is connected directly into an aircraft's electrical system. A fault on the ground side does not stop at the connector; it propagates into airframe wiring, transformer-rectifiers and avionics, where damage is counted in aircraft-on-ground days rather than in parts.",
      },
      { kind: "heading", title: "Electrical protection functions" },
      {
        kind: "paragraph",
        text: "A ground power unit watches its own output and disconnects when it leaves the envelope the aircraft can accept. The functions normally provided:",
      },
      {
        kind: "list",
        items: [
          "Over-voltage and under-voltage — the first stresses aircraft equipment, the second causes it to misbehave in ways that are harder to diagnose",
          "Over-frequency and under-frequency — principally a concern on engine-driven units, where frequency follows shaft speed",
          "Overcurrent and short circuit — protecting the unit, the cable and the connector as well as the aircraft",
          "Phase sequence and phase loss — a reversed sequence runs three-phase motors backwards; a lost phase leaves the remaining two carrying the load",
          "Open neutral — treated separately below",
          "Earth fault — covered in the next subsection",
        ],
      },
      {
        kind: "paragraph",
        text: "Open neutral earns its own paragraph, because it is the fault mode that does the most damage and the one least likely to have been considered. On a three-phase, four-wire wye output the neutral carries the imbalance between phases and holds each phase voltage at its proper value relative to it. Lose the neutral and those voltages are no longer held: lightly loaded phases rise towards line voltage while heavily loaded phases collapse. Equipment on the rising phases sees substantially more than its nominal voltage, and sees it for as long as the condition persists. Detecting an open neutral, and disconnecting on it, is not optional on a wye output.",
      },
      { kind: "heading", title: "Earthing, bonding and ground fault" },
      {
        kind: "paragraph",
        text: "The unit and the aircraft are bonded before power is applied, so that both sit at the same potential and no difference appears across the connector or across a person touching both. The standard is specific about what that connection has to survive: the tie must withstand the maximum ground fault current for a minimum of five seconds.",
      },
      {
        kind: "paragraph",
        text: "The distinction between conducting a fault and surviving one is worth stating. A conductor that carries fault current for a few cycles and then fails has protected nothing, because the protective device upstream needs the path to stay intact long enough to detect the fault and operate. Withstand is a duration requirement, not a current requirement.",
      },
      { kind: "heading", title: "The interlock chain" },
      {
        kind: "paragraph",
        text: "The interlock is a continuous circuit, not a one-time check. Before the unit energises, the circuit has to be complete through the connector and through the aircraft's own interlock provision — confirming that the connector is fully home and that the aircraft is configured to accept external power.",
      },
      {
        kind: "paragraph",
        text: "It breaks on partial withdrawal, on a damaged control contact, on loss of the aircraft-side provision, and on a connector that has worked loose. When it opens during supply, the unit removes power before the power contacts can separate under load, which is the whole purpose of the arrangement described in section 8.",
      },
      { kind: "heading", title: "Operator safety" },
      {
        kind: "paragraph",
        text: "The equipment properties that bear on operator safety: an emergency stop that removes output, isolation provision so the unit can be made safe before connection or disconnection, cable handling and stowage arrangements that keep cables off walkways and away from vehicle paths, and — on engine-driven units — guarded hot surfaces and a directed exhaust. How a unit is operated is governed by its own manual and by the operator's procedures, not by a web page, and this section does not substitute for either.",
      },
    ],
  },
  {
    id: "applications",
    title: "Applications and Use Cases",
    blocks: [
      {
        kind: "paragraph",
        text: "Each use case below is followed by what it demands of the unit, because the demand is what turns an application into a specification.",
      },
      { kind: "heading", title: "Turnaround and gate operations" },
      {
        kind: "paragraph",
        text: "Short connections, repeated many times a day, while the aircraft is on stand. Cabin lighting and ventilation, galley loads, flight deck systems and cabin crew panels all run from the unit for the length of the turnaround, and the APU stays shut down.",
      },
      {
        kind: "paragraph",
        text: "Demands: a connection that can be made and broken quickly, cable handling that does not add minutes to the turnaround, and a duty cycle rated for many cycles a day rather than for a few long ones. Availability matters more than peak capability here, because a unit out of service puts an APU straight back on.",
      },
      { kind: "heading", title: "Line maintenance" },
      {
        kind: "paragraph",
        text: "Systems powered for longer periods while faults are traced, components changed and checks completed — usually outdoors, and at whatever ambient temperature the day provides.",
      },
      {
        kind: "paragraph",
        text: "Demands: a sustained rating at site ambient rather than at a laboratory one, output stable enough that a power quality problem is never mistaken for an aircraft fault, and enough cable to reach the aircraft wherever it is parked.",
      },
      { kind: "heading", title: "Hangar and base maintenance" },
      {
        kind: "paragraph",
        text: "Long-duration work across several bays, usually with a mains supply available and with the aircraft in one position for days or weeks at a time.",
      },
      {
        kind: "paragraph",
        text: "Demands: a continuous rating rather than an intermittent one, and in practice a solid-state or fixed solution. An engine-driven unit running inside a hangar is a ventilation problem as well as a noise one.",
      },
      { kind: "heading", title: "Avionics and component workshops" },
      {
        kind: "paragraph",
        text: "Bench and bay power for testing equipment removed from the aircraft, where the unit is a test power supply in all but name.",
      },
      {
        kind: "paragraph",
        text: "Demands: clean output above all, because a bench test is only as trustworthy as the supply behind it; low noise, because people work beside it all day; and a compact footprint. Workshops of this kind normally pair a ground power supply with [ground test equipment](/products/aviation-equipment/ground-test-equipment).",
      },
      { kind: "heading", title: "Aircraft power-up and functional checks" },
      {
        kind: "paragraph",
        text: "Powering aircraft systems in order to verify them — before release to service, after maintenance, and during the built-in test routines the aircraft runs on itself.",
      },
      {
        kind: "paragraph",
        text: "Demands: output quality inside what the aircraft's own power characteristics standard expects, verified at the aircraft connector rather than at the unit, as section 6 sets out; and protection that will disconnect rather than pass a fault into a system that has just been worked on.",
      },
      { kind: "heading", title: "Engine start support" },
      {
        kind: "paragraph",
        text: "Where a unit supports starting, it supplies the starter directly, and the current drawn for those few seconds is far above anything the aircraft takes in normal ground operation.",
      },
      {
        kind: "paragraph",
        text: "Demands: a DC rating written as continuous current plus a short-duration overload with its duration stated, cables and connectors sized for the peak rather than the average, and a voltage that holds up at the aircraft while that peak is flowing. [Engine starting equipment compared with a GPU](/resources/engine-starting-trolley-vs-ground-power-unit) sets out where the two categories separate.",
      },
      { kind: "heading", title: "Military airfields and dispersed operations" },
      {
        kind: "paragraph",
        text: "Operation away from fixed infrastructure, including deployed and austere sites where mains power is not available and will not be installed.",
      },
      {
        kind: "paragraph",
        text: "Demands: independence from mains, which means engine-driven or battery; mobility, which means towable or vehicle-mounted; a wide ambient operating range; and ruggedness in handling, transport and storage. Procurement for these roles usually brings its own qualification and documentation expectations alongside the technical specification.",
      },
    ],
  },
  {
    id: "industries",
    title: "Industries Served",
    blocks: [
      {
        kind: "paragraph",
        text: "Ground power is the same equipment everywhere and a different problem in each setting. What follows is what distinguishes each one; [the sectors served](/industries) covers the wider range.",
      },
      { kind: "heading", title: "Airlines and ground handling" },
      {
        kind: "paragraph",
        text: "The economics are measured per turnaround and then multiplied by the schedule. Fleet mix decides whether AC alone will do or whether DC units are needed alongside it, and APU restrictions at the airports flown to often make ground power a compliance requirement rather than a cost choice. Handling agents working across several airlines need equipment that suits the whole mix on the apron, not one carrier's fleet.",
      },
      { kind: "heading", title: "Airport operators" },
      {
        kind: "paragraph",
        text: "The question here is infrastructure rather than equipment: which stands get fixed provision, what the electrical supply at each one can actually carry, and how the cable reaches aircraft of different sizes at the same position. Energy cost and emissions targets at the stand now sit alongside availability as the measures that matter. [Ground power for airport stands](/products/aviation-equipment/ground-supply-equipment/ground-power-unit/ground-power-unit-for-airports) covers the gate and stand application in detail.",
      },
      { kind: "heading", title: "Military aviation" },
      {
        kind: "paragraph",
        text: "Mobility and independence from infrastructure come first, because the aircraft may not be where the power is. Wide ambient operating ranges, transportability and ruggedness in handling follow from that. Procurement adds a layer of its own: qualification evidence, documentation, spares provisioning and support arrangements are assessed alongside the technical specification, and a claim that cannot be evidenced is a claim that costs marks.",
      },
      { kind: "heading", title: "Naval aviation" },
      {
        kind: "paragraph",
        text: "Shipboard and coastal operation puts salt, humidity and motion into the specification. Corrosion protection, enclosure sealing and connector behaviour in a salt-laden atmosphere matter more than they do inland, and deck or hangar space constrains footprint in a way an open apron never does. Stowage and tie-down arrangements matter for the same reason: a unit that is moved and secured repeatedly is handled far more than one that lives on a stand.",
      },
      { kind: "heading", title: "MRO and overhaul organisations" },
      {
        kind: "paragraph",
        text: "Duty is long and continuous rather than short and repeated, often across several bays at once, and the aircraft on those bays may be of any type. The combination of long duration, mixed fleet and multiple positions is what pushes maintenance organisations towards fixed or solid-state provision with dual-output capability.",
      },
      {
        kind: "paragraph",
        text: "Availability is measured differently here too. A unit out of service does not delay a departure; it delays a bay, and a bay can hold an aircraft for weeks.",
      },
      { kind: "heading", title: "Business, general and rotary-wing aviation" },
      {
        kind: "paragraph",
        text: "Smaller aircraft, predominantly 28 V DC, and operators without a ground support department to run the equipment. Portability, simplicity and the ability to move and connect a unit without specialist handling outweigh raw capacity. [Portable 28 V ground power units](/products/aviation-equipment/ground-supply-equipment/portable-engine-starting-trolley/portable-aircraft-ground-ower-unit) cover that end of the range.",
      },
    ],
  },
  {
    id: "standards",
    title: "Standards and Compliance",
    blocks: [
      { kind: "heading", title: "The governing output standard" },
      {
        kind: "paragraph",
        text: "The international standard for aircraft ground support electrical supplies is ISO 6858, published by the International Organization for Standardization. It specifies the electrical output characteristics of a ground supply and the interface requirements between an aircraft and that supply. Everything in sections 4, 6 and 9 of this page traces back to it.",
      },
      {
        kind: "paragraph",
        text: "The edition matters. The current edition is ISO 6858:2017, the second edition, published in November 2017. It replaced ISO 6858:1982, which is cancelled. The difference is not cosmetic: the 1982 edition covered 115/200 V only, and the 230/400 V option described in section 4 appears in the 2017 edition. A specification quoting the 1982 edition is quoting a cancelled document and a narrower set of voltages.",
      },
      {
        kind: "paragraph",
        text: "Beyond the output characteristics, the 2017 edition covers obligations that fall on the ground facility rather than on the aircraft: the protective system that must disconnect the facility from the aircraft electrical system, the aircraft interlock supply for AC facilities, and the requirement that the earth tie withstand the maximum ground fault current for a minimum of five seconds. Those requirements are developed in section 9.",
      },
      {
        kind: "paragraph",
        text: "In the United Kingdom the standard is implemented as BS ISO 6858:2017, incorporating a corrigendum issued in August 2019. It supersedes BS 2G 219:1983, which is withdrawn.",
      },
      { kind: "heading", title: "Connector standards" },
      {
        kind: "paragraph",
        text: "Connectors are covered by the two-part standard introduced in section 8: ISO 461-1 for design, performance and test requirements, and ISO 461-2 for dimensions and the connector styles. Both parts are dated 1985, and both were revised from a 1965 ISO recommendation on the same subject.",
      },
      { kind: "heading", title: "The aircraft side" },
      {
        kind: "paragraph",
        text: "The aircraft's own electrical power characteristics standard defines what the equipment on board may expect to be fed. Ground power has to arrive inside that envelope, which makes the aircraft standard the requirement a ground power unit serves.",
      },
      {
        kind: "paragraph",
        text: "It is worth being precise about the relationship, because it is routinely misstated. MIL-STD-704 governs the aircraft's electrical power system. It is a requirement on the airframe, not a certification scheme for ground support equipment. A ground power unit is not certified against MIL-STD-704; it is specified so that what arrives at the aircraft sits inside what MIL-STD-704 allows the aircraft's equipment to see. [The aircraft's own power standard](/resources/mil-std-704-aircraft-electrical-power) sets that distinction out.",
      },
      { kind: "heading", title: "Equipment, electrical safety and environmental compliance" },
      {
        kind: "paragraph",
        text: "Beyond the aircraft interface, a ground power unit is a piece of electrical equipment and carries the obligations that go with being one: an enclosure protection rating appropriate to where it will live, electromagnetic compatibility so that it neither emits into nor is disturbed by its surroundings, and electrical safety for the equipment itself and for the people operating it. Each belongs in the specification with its rating or standard named, rather than as a general assurance.",
      },
      {
        kind: "paragraph",
        text: "Engine-driven units are additionally subject to the emission and noise norms applicable to diesel generating sets in the country of use.",
      },
      {
        kind: "table",
        label: "Standards register",
        caption: "Table 5 — standards register",
        headers: ["Document", "Issuing body", "What it governs", "Status"],
        rows: [
          ["ISO 6858:2017", "International Organization for Standardization", "Electrical output characteristics and the aircraft-to-ground-supply interface", "Current. Edition 2, November 2017"],
          ["ISO 6858:1982", "International Organization for Standardization", "The previous edition, covering 115/200 V only", "Cancelled, replaced by the 2017 edition"],
          ["BS ISO 6858:2017", "BSI", "UK implementation of ISO 6858:2017, incorporating a corrigendum of August 2019", "Current"],
          ["BS 2G 219:1983", "BSI", "Earlier UK standard for aircraft ground electrical supplies", "Withdrawn, superseded by BS ISO 6858:2017"],
          ["ISO 461-1:1985", "International Organization for Standardization", "Connector design, performance and test requirements", "Dated 1985"],
          ["ISO 461-2:1985", "International Organization for Standardization", "Connector dimensions and styles", "Dated 1985"],
          ["MIL-STD-704", "US Department of Defense", "Aircraft electric power characteristics — the airframe's own system", "A requirement the GPU serves, not one it is certified against"],
        ],
      },
    ],
  },
  {
    id: "selection-and-sizing",
    title: "How to Select and Size a Ground Power Unit",
    blocks: [
      {
        kind: "paragraph",
        text: "Selection runs in a fixed order, because each input constrains the next. Gathered in this order the answer tends to fall out; gathered out of order it has to be done again.",
      },
      { kind: "heading", title: "Start with the aircraft" },
      {
        kind: "paragraph",
        text: "The fleet decides the output type before anything else does, and nothing downstream can be settled until it is answered. There are three possible answers: AC only, DC only, or both. A single-type operation usually needs one. A mixed fleet, a stand serving different aircraft types, or a workshop that takes whatever arrives needs both — which is what combination units exist for.",
      },
      {
        kind: "paragraph",
        text: "Get this wrong and no amount of capacity rescues it. A 400 Hz unit cannot power a 28 V DC aircraft at any rating.",
      },
      { kind: "heading", title: "Work out the electrical load" },
      {
        kind: "paragraph",
        text: "AC capacity in kVA and DC current in amps, for the aircraft types identified, plus how many aircraft the unit has to serve at once. On a combination unit, establish whether both channels can run simultaneously or whether they are selected, because that decides whether one unit covers an aircraft that needs both.",
      },
      {
        kind: "paragraph",
        text: "Size on peak alone and the unit spends its working life lightly loaded, which costs capital and, on an engine-driven unit, efficiency. Size on average and it falls short exactly when load is highest, which is usually the moment that matters. The working figure sits between the two, with the headroom stated rather than assumed.",
      },
      { kind: "heading", title: "Define the duty cycle" },
      {
        kind: "paragraph",
        text: "Many short connections a day, against a few sustained hours in a hangar. The same nominal rating behaves differently under each: a unit sized for short cycles can run hot on a long one, and a unit built for continuous duty is over-specified for a stand it occupies for twenty minutes at a time.",
      },
      {
        kind: "paragraph",
        text: "This is the input most often skipped, because it does not appear as a number on a datasheet. Write it down explicitly — connections per day, the duration of each, and the longest single connection expected.",
      },
      { kind: "heading", title: "Check what supply is available" },
      {
        kind: "paragraph",
        text: "Is there a mains supply of adequate capacity at the point of use? Not somewhere on the airfield — at the aircraft position. This single fact decides engine-driven against solid-state more often than any preference does.",
      },
      {
        kind: "paragraph",
        text: "Where the supply exists, a solid-state unit is usually the better answer. Where it does not, the choice is an engine-driven or battery unit, or installing the supply, and the cost of installing it belongs in the comparison rather than outside it.",
      },
      { kind: "heading", title: "Measure the cable run" },
      {
        kind: "paragraph",
        text: "The distance from the unit's parked or installed position to the aircraft attaching connector — the routed distance, not the straight line, and allowing for the largest aircraft that will use the position.",
      },
      {
        kind: "paragraph",
        text: "Section 6 explains why this is a specification input and not a site detail. A unit has to be specified with the cable length it will actually be used at, and with the conductor size that goes with it. A cable run measured after the unit arrives is a cable run the unit may not support.",
      },
      { kind: "heading", title: "Allow for the environment" },
      {
        kind: "paragraph",
        text: "Ambient temperature and the derating that follows from it, altitude, dust, humidity, salt, and whether the unit lives outdoors or under cover. A rating quoted at a temperate laboratory ambient is not a rating at an Indian apron in May, and it is more useful to say so than to leave it implied. Ask for the rated ambient or the derating curve, not just the rating. Enclosure protection and corrosion protection follow from the same answer.",
      },
      { kind: "heading", title: "Then the practical constraints" },
      {
        kind: "paragraph",
        text: "Last, because these filter rather than determine: towing and mobility arrangements and what will tow the unit; noise and emission limits at the site; footprint, including where the unit stands when it is not in use; spares and accessory availability, cables and heads in particular; operator training; and any requirement a tender imposes that does not appear in the technical specification at all.",
      },
      {
        kind: "paragraph",
        text: "These rarely change which unit is right. They frequently change which unit is possible.",
      },
      {
        kind: "table",
        label: "The seven selection inputs",
        caption: "Table 6 — the seven selection inputs",
        headers: ["Input", "Why it matters", "What happens if it is got wrong"],
        rows: [
          ["Aircraft types", "Decides the output type: AC, DC or both", "A unit that cannot power the aircraft at all, at any rating"],
          ["Electrical load", "Sets the kVA and amp ratings, and the headroom above them", "Oversized and idle, or short of capacity at peak"],
          ["Duty cycle", "Decides whether the rating needs to be continuous or intermittent", "Running hot on long connections, or capital spent on capability never used"],
          ["Supply at the point of use", "Decides engine-driven against solid-state", "A solid-state unit with nothing to plug into, or a diesel unit running where it did not need to"],
          ["Cable run", "A specification input — output tolerance holds only to the stated length", "Low voltage at the aircraft, and an aircraft that rejects external power"],
          ["Environment", "Sets the derated rating, the enclosure and the corrosion protection", "A unit that meets its rating in a test house and not on the apron"],
          ["Practical constraints", "Decides what is workable on the site", "Equipment that cannot be positioned, moved, stowed or supported"],
        ],
      },
    ],
  },
  {
    id: "comparison",
    title: "Choosing Between the Main Options",
    blocks: [
      {
        kind: "paragraph",
        text: "Four decisions come up in almost every ground power conversation. The one-line answer to each is below. Each is argued properly in an article of its own, and the article is where the reasoning lives.",
      },
      {
        kind: "table",
        label: "The four decisions",
        caption: "Table 7 — the four decisions",
        headers: ["Decision", "The short answer", "What it depends on", "The full comparison"],
        rows: [
          ["400 Hz AC or 28 V DC", "The aircraft decides, not preference. Check which bus the aircraft runs on; a mixed fleet needs both, from a combination unit", "Aircraft type, and whether one unit has to serve more than one type", "[28 V DC and 400 Hz ground power compared](/resources/28v-dc-vs-400hz-ground-power)"],
          ["Diesel or electric", "Whether there is a mains supply of adequate capacity at the aircraft position. Where there is, solid-state; where there is not, engine-driven or battery", "Supply availability at the point of use, then noise and emission limits at the site", "[Diesel and electric ground power units compared](/resources/diesel-vs-electric-ground-power-unit)"],
          ["Fixed or mobile", "Whether the same aircraft positions are served repeatedly. Repeated positions justify fixed provision; variable ones need equipment that moves", "The traffic pattern at the position, and the civil and electrical works a fixed installation needs", "[Fixed electrical ground power](/resources/fixed-electrical-ground-power-fegp)"],
          ["Ground power unit or engine starting equipment", "Whether the requirement is to power aircraft systems or to turn an engine. Some DC units do both; aircraft needing air start need different equipment entirely", "The aircraft's starting method, and whether ground power is needed alongside it", "[Engine starting trolley and GPU compared](/resources/engine-starting-trolley-vs-ground-power-unit)"],
        ],
      },
    ],
  },
  {
    id: "installation-and-maintenance",
    title: "Installation, Commissioning and Maintenance",
    blocks: [
      { kind: "heading", title: "Siting and installation" },
      {
        kind: "paragraph",
        text: "For a fixed installation the questions are where the converter sits, how the cable reaches the aircraft — pit, mast, bridge or bay mounting — and what supply the unit needs at that position, including its capacity and its protective arrangements. Cable management is designed in rather than added afterwards: how the cable is routed, where it rests when it is not in use, and how it is kept clear of vehicle paths. [Fixed installation](/resources/fixed-electrical-ground-power-fegp) covers this work in detail.",
      },
      {
        kind: "paragraph",
        text: "For a mobile unit the questions are different ones: where it stands between uses, whether it is under cover, how it is charged where that applies, and how it moves around the apron without obstructing anything or being driven into.",
      },
      { kind: "heading", title: "Commissioning and acceptance" },
      {
        kind: "paragraph",
        text: "A unit enters service once its performance has been demonstrated rather than assumed. What is verified before it does:",
      },
      {
        kind: "list",
        items: [
          "Output under load across the range the unit will actually see, not at no load",
          "Each protection function exercised individually, rather than taken on trust from a datasheet",
          "Interlock operation, including what happens when the interlock is broken while power is flowing",
          "Output measured at the aircraft attaching connector, through the cable that will be used, at the length it will be used at",
        ],
      },
      {
        kind: "paragraph",
        text: "That last item is the practical payoff of section 6. A unit verified at its own output terminals has been verified in the wrong place, and the discrepancy tends to surface when an aircraft rejects the supply rather than during commissioning.",
      },
      { kind: "heading", title: "Routine maintenance" },
      {
        kind: "paragraph",
        text: "What the regime consists of depends on the type of unit. An engine-driven unit carries the servicing any diesel engine carries: oil and filters, coolant, fuel filtration and water separation, air filtration, and the inspections tied to running hours. A solid-state unit has no engine and correspondingly little, but it does have filters, fans and heat exchangers whose condition decides whether it still holds its rating. A battery unit adds cell condition and charge management to the list.",
      },
      {
        kind: "paragraph",
        text: "Intervals come from the unit's own manual and from how hard the unit is worked. This section describes what a maintenance regime consists of; the manual governs what it actually is.",
      },
      { kind: "heading", title: "Cables and connectors as consumables" },
      {
        kind: "paragraph",
        text: "Cables, heads and leads are the parts that wear out, and they are the most common service requirement on any ground power installation. What is inspected: abrasion and cuts along the cable, contact condition and contact tension in the head, wear at the nose, and the security of the head to the cable.",
      },
      {
        kind: "paragraph",
        text: "There is also a replace-or-repair judgement to make. A damaged nose section on a cable designed for a replaceable one is replaced. Contacts that no longer grip, a head that runs hot, or insulation damage along the cable are reasons to change the cable rather than repair it, because the failure they lead to happens at the aircraft end.",
      },
      { kind: "heading", title: "Output verification over life" },
      {
        kind: "paragraph",
        text: "Output quality is checked periodically rather than assumed, because it drifts, and it drifts differently by type. On an engine-driven unit the governor and the voltage regulator both drift, so frequency and voltage move together. On a solid-state unit the reference and the control loop are stable, but capacitors age and cooling performance falls as filters load — which shows up as a rating that no longer holds at ambient rather than as a wrong voltage.",
      },
      {
        kind: "paragraph",
        text: "On either type, connector and cable condition change what actually reaches the aircraft whatever the unit is doing at its terminals. Periodic verification under load, measured at the aircraft connector, is what confirms that a unit is still doing what its specification says.",
      },
    ],
  },
  {
    id: "quality-and-support",
    title: "Manufacturing, Quality and Support",
    blocks: [
      { kind: "heading", title: "Build and supply" },
      {
        kind: "paragraph",
        text: "Jetsys Defence supplies ground power units in 400 Hz AC, 28.5 V DC and dual-output configurations, together with the cables, heads, leads, caps, reels and trolleys that go with them, and supports them in service.",
      },
      { kind: "heading", title: "Testing before despatch" },
      {
        kind: "paragraph",
        text: "What matters to a specifying engineer is which parameters are measured before a unit leaves, and what documentation travels with it. A factory acceptance test on a ground power unit normally covers output voltage and frequency under load, voltage regulation, the operation of each protection function, interlock operation and insulation resistance, with results recorded against the unit's serial number.",
      },
      { kind: "heading", title: "Support, spares and accessories" },
      {
        kind: "paragraph",
        text: "Available alongside the units:",
      },
      {
        kind: "list",
        items: [
          "400 Hz cables and cable heads",
          "DC leads",
          "Protective caps",
          "Cable reels",
          "Trolleys",
        ],
      },
      {
        kind: "paragraph",
        text: "Replacement cables and heads are the most frequently ordered of these, for the reasons set out in section 15.",
      },
    ],
  },
];

// Rendered after the sixteen numbered sections but deliberately kept out of the
// "On this page" list. The page ends on the last answer: no closing section, no
// summary, no CTA.
export const faqSection: ArticleSection = {
  id: "faqs",
  title: "Frequently Asked Questions",
  blocks: [
    {
      kind: "faq",
      entries: [
        {
          question: "What is a ground power unit?",
          answer: "A ground power unit is ground support equipment that supplies electrical power to a parked aircraft, so that its systems can be operated without running the engines or the auxiliary power unit. The power is used for systems power-up, avionics servicing, cabin and galley loads during turnaround, and functional checks during maintenance. Units supply 400 Hz three-phase AC, 28 V DC, or both. [What a ground power unit is](#what-is-a-gpu) covers the definition in full.",
        },
        {
          question: "What is the difference between 400 Hz AC and 28 V DC ground power?",
          answer: "400 Hz three-phase AC powers transport and most combat aircraft, whose electrical systems are built around a 400 Hz bus. 28 V DC powers helicopters, business and general aviation aircraft, and the DC systems and starting circuits of larger types. A combination unit supplies both. The comparison is set out properly in [28 V DC and 400 Hz ground power compared](/resources/28v-dc-vs-400hz-ground-power).",
        },
        {
          question: "What voltage and frequency does an aircraft ground power unit supply?",
          answer: "An aircraft ground power unit supplies three-phase 400 Hz AC at a nominal 115/200 V or 230/400 V, and 28 V DC nominal — 28.5 V on most ground equipment. The AC output is three-phase, four-wire and wye-connected, with a phase sequence of A-B-C. These figures are specified at the aircraft attaching connector, not at the unit's own output terminals. [Output types](#output-types) gives the detail.",
        },
        {
          question: "How do I size a ground power unit?",
          answer: "Four inputs, in this order: the aircraft types to be served, which fixes the output type; the electrical load in kVA and amps; the duty cycle, meaning how many connections a day and how long each lasts; and the cable run from the unit to the aircraft connector. Environment and site constraints follow after those. [How to select and size a ground power unit](#selection-and-sizing) sets out all seven inputs.",
        },
        {
          question: "Diesel or electric ground power unit — which is better?",
          answer: "Neither in general. It depends on whether a mains supply of adequate capacity exists at the aircraft position. Where it does, a solid-state unit is usually the better answer; where it does not, an engine-driven or battery unit is, and the cost of installing a supply belongs inside the comparison. [Diesel and electric ground power units compared](/resources/diesel-vs-electric-ground-power-unit) argues it in full.",
        },
        {
          question: "What is fixed electrical ground power?",
          answer: "Fixed electrical ground power is a ground power installation built into the stand, gate or hangar bay, with the cable delivered to the aircraft from a pit, mast, boarding bridge or reel rather than brought to it on a mobile unit. It suits positions with predictable, repeated traffic. [Fixed electrical ground power](/resources/fixed-electrical-ground-power-fegp) covers it in depth.",
        },
        {
          question: "Why do aircraft use 400 Hz instead of 50 or 60 Hz?",
          answer: "Because transformers, motors and generators can be built smaller and lighter as frequency rises — the magnetic core needed to transfer a given power shrinks. Weight is the binding constraint on every aircraft component, so that saving is worth the cost of a non-standard frequency, and ground equipment follows the aircraft rather than the mains. [Output types](#output-types) explains it alongside the voltages.",
        },
        {
          question: "Can a ground power unit start an aircraft engine?",
          answer: "It depends on the unit and on the aircraft. DC units with a high short-duration current rating can support electric engine starting; turbine aircraft that need air start require an air start unit instead, which supplies compressed air rather than electricity. [Engine starting trolley and GPU compared](/resources/engine-starting-trolley-vs-ground-power-unit) sets out where the categories separate.",
        },
        {
          question: "Does cable length affect ground power unit performance?",
          answer: "Yes. Current flowing along the cable drops voltage, and the drop rises with both current and length, so a unit is specified to hold its output tolerance only up to a stated maximum cable length. Beyond that length its compensation runs out and the voltage reaching the aircraft falls below nominal. Output is therefore verified at the aircraft connector rather than at the unit. [Power quality and the measurement point](#power-quality) explains why.",
        },
        {
          question: "Which standard applies to aircraft ground power units?",
          answer: "The international standard for aircraft ground support electrical supplies is ISO 6858, published by the International Organization for Standardization. The current edition is ISO 6858:2017, which replaced the 1982 edition; that earlier edition is cancelled. Connectors are covered separately, by the two-part ISO 461 standard. [Standards and compliance](#standards) lists the full register with the status of each document.",
        },
      ],
    },
  ],
};
