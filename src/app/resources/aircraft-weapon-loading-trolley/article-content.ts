import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "Aircraft Weapon Loading Trolley: Types and Selection | Jetsys Defence";
export const metaDescription = "How an aircraft weapon loading trolley is specified — equipment categories, lift mechanisms, rated load against design load, the proof test regime, and MIL-STD-1365.";
export const title = "Aircraft Weapon Loading Trolley: Types, Selection and Safe Handling";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "Aircraft Weapon Loading Trolley";

export const datePublished = "2026-12-14";
export const dateModified = "2026-12-15";

export const introduction = [
  "Every aircraft weapon loading trolley carries a store from the armoury to the aircraft, raises it to the station, and holds it there while a crew mates it to the lug. That reads as one task. It is three, and they pull against each other — a chassis built to tow well at speed is rarely the one that lets two people make a five-millimetre correction under a wing. Most specification errors in this class of [ground handling equipment](/products/aviation-equipment/ground-handling-equipment) come from buying for one of the three jobs and meeting the other two on the flight line.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-it-is",
    title: "What this equipment is, and what it is not",
    blocks: [
      {
        kind: "paragraph",
        text: "The words in this category get used interchangeably in tender documents, and they do not mean the same thing. What separates them is function, not size.",
      },
      {
        kind: "paragraph",
        text: "A skid is a low frame the store sits on. It protects the store and spreads its weight; it does not lift and it does not travel far.",
      },
      {
        kind: "paragraph",
        text: "A dolly puts wheels under a store or under a cradle so it can be moved within a building — transport only, short distance, no lift.",
      },
      {
        kind: "paragraph",
        text: "A cradle or saddle is the shaped interface between the store's body and whatever carries it. Not transport and not lift, but the fit, and almost always specific to a store diameter and lug spacing.",
      },
      {
        kind: "paragraph",
        text: "A trolley is wheeled, lifts, and is moved by hand or towed. It carries the store and presents it to the station. It is the general term in Commonwealth usage, which is why Indian specifications tend to say trolley where a US document says loader.",
      },
      {
        kind: "paragraph",
        text: "A loader or lift truck carries its own prime mover and is driven rather than towed; it buys height and reach and spends that on bulk, so it suits larger airframes, weapons bays and depot work.",
      },
      {
        kind: "paragraph",
        text: "A trailer is optimised for the leg between the dump and the flight line — several stores, towed at speed, usually no presentation function at all.",
      },
      {
        kind: "paragraph",
        text: "A hoist lifts from above by cable or chain with the store hanging beneath it, which is how stations a wheeled unit cannot get under are loaded: internal bays, and some rotary-wing pylons.",
      },
      {
        kind: "paragraph",
        text: "The reason to get the word right is that the wrong word returns the wrong equipment. A tender that asks for a bomb trolley and means a powered loader will be answered with hand-pumped frames, and the gap shows up at trial rather than at tender evaluation.",
      },
      {
        kind: "paragraph",
        text: "This page covers equipment that carries a store and presents it to the aircraft. It does not cover the store, the pylon, or the release mechanism.",
      },
    ],
  },
  {
    id: "three-jobs",
    title: "The three jobs an aircraft weapon loading trolley has to do",
    blocks: [
      {
        kind: "paragraph",
        text: "Three jobs, numbered here and referred to by number for the rest of this page.",
      },
      {
        kind: "paragraph",
        text: "Job 1 — Transport. Move the store from the armoury or the dump to the flight line, loaded, over whatever surface lies between the two, at whatever speed the turnaround allows. On a dispersed airfield that can be a kilometre of broken concrete; in a hangar it is fifty metres of smooth floor. What follows from it: wheelbase, wheel diameter, ground clearance, tow-eye height, and restraint of the load in transit.",
      },
      {
        kind: "paragraph",
        text: "Job 2 — Lift. Raise the store from ground level to hardpoint height and hold it there — hold being the operative word — without drift, for as long as the crew needs. What follows from it: lift envelope, stowed height, and what carries the load once it has stopped moving.",
      },
      {
        kind: "paragraph",
        text: "Job 3 — Present. Put the store where the pylon can accept it: correct orientation, correct attitude, and enough fine adjustment that one or two people can make millimetre corrections against a lug they are looking at from a few inches away. What follows from it: the number of independent adjustment axes, where the controls sit, and how much force the last correction takes.",
      },
      {
        kind: "paragraph",
        text: "These three pull against each other, and the conflict is geometric rather than a matter of build quality. Job 1 wants a long wheelbase, large wheels and generous clearance, all of which raise the deck and widen the footprint. Job 3 wants a low stowed height so the store can be loaded at waist level, a narrow footprint that fits between a main-gear door and a flap, and no overhang. Job 2 sits between them and makes both harder: height comes from a deeper scissor stack or a longer actuator, which raises stowed height against job 3 and lifts the loaded centre of gravity against job 1.",
      },
      {
        kind: "paragraph",
        text: "Equipment that fails in service has usually failed at job 3. Transport and lift get tested at acceptance because they are easy to measure. Presentation gets tested on the flight line, at night, by the crew.",
      },
    ],
  },
  {
    id: "categories",
    title: "Equipment categories in armament handling",
    blocks: [
      {
        kind: "paragraph",
        text: "Six categories cover almost everything procured as armament loading equipment. Each is built for a different combination of the three jobs, and the quickest way to read a datasheet is to work out which combination its designer chose.",
      },
      { kind: "heading", title: "Bomb trolley and skid" },
      {
        kind: "paragraph",
        text: "Built for job 1 with job 2 added. A [bomb loading trolley](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley) carries one or two general-purpose stores and raises them to a wing station; the lift is usually hand-pumped or electro-hydraulic, and the presentation capability stops at a roller bed and a tilt. Good at moving and raising, and the category in which job 3 is most often the compromise.",
      },
      { kind: "heading", title: "Munitions trailer" },
      {
        kind: "paragraph",
        text: "Job 1 only, at scale. A trailer carries several stores between the dump and the line behind a tractor, generally with no lift at all. Where sortie rates are high the trailer and the trolley are separate items doing separate jobs, and specifying one as though it could do both leaves either the transport leg or the loading leg short.",
      },
      { kind: "heading", title: "Lift truck or loader" },
      {
        kind: "paragraph",
        text: "Jobs 2 and 3, at height, at the cost of job 1. A self-propelled loader carries its own drive and controls, reaches stations a hand-moved unit cannot, and takes heavier stores. It is also slower over distance, needs a driver, and brings its own maintenance burden. That trade is worth making on large airframes and in depot work, and rarely on a single-engine fighter line.",
      },
      { kind: "heading", title: "Missile loading trolley" },
      {
        kind: "paragraph",
        text: "Jobs 2 and 3 with orientation control, because the presentation problem is a different shape. A [missile loading trolley](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley/missile-loading-trolley) handles slender rail- or ejector-launched stores where the alignment tolerance is tighter than a bomb lug's, the store is long relative to its diameter, and fin clearance governs how it can approach the station at all. Roll alignment matters here in a way it does not for a bomb.",
      },
      { kind: "heading", title: "Pod and payload trolleys" },
      {
        kind: "paragraph",
        text: "Job 3 first. Targeting and designation pods, practice stores and dummy pods are lighter than a live store and markedly less tolerant of handling: optical windows, fairings and connectors that a hard set-down damages. An [LDP trolley](/products/aviation-equipment/ground-handling-equipment/ldp-trolley) is specified around precision and protection rather than capacity, and a [dummy pod trolley](/products/aviation-equipment/ground-handling-equipment/ldp-trolley/dummy_pod_trolley) earns its keep in training and configuration-change work, where the same station is loaded and unloaded repeatedly.",
      },
      { kind: "heading", title: "Adapters, cradles and saddles" },
      {
        kind: "paragraph",
        text: "Not equipment in their own right, and the item most often left out of a specification. The adapter set is what makes one chassis serve several store types; without it, a universal trolley is a trolley for whichever store its fitted saddle happens to match. It is also the long-lead item — a chassis can be built to a drawing in weeks, and a saddle for a store whose interface drawing has not been released cannot. A specification that lists the aircraft and the stores but not the adapters has deferred the hardest part of the procurement, not solved it.",
      },
      { kind: "diagram", name: "three-jobs-matrix" },
    ],
  },
  {
    id: "lift-mechanisms",
    title: "Lift mechanisms compared: scissor, cantilever and linear actuator",
    blocks: [
      {
        kind: "paragraph",
        text: "Four mechanisms account for nearly all of it, and the hydraulic scissor is the default rather than the only answer.",
      },
      { kind: "heading", title: "Single and dual-stage scissor" },
      {
        kind: "paragraph",
        text: "A scissor gives true vertical lift: the load rises without translating fore and aft, which is what lets a crew set a store under a station and raise it without re-positioning the chassis. It is stable, because the load path runs straight down through the pivots into the frame, and its envelope is fixed by geometry — a scissor cannot be asked to go higher than its arm length and pivot spacing allow. A second stage buys height and costs stowed height and stiffness: the stack is taller collapsed, and the structure is softest at full extension, where the arms approach vertical and mechanical advantage is at its worst.",
      },
      { kind: "heading", title: "Cantilever arm" },
      {
        kind: "paragraph",
        text: "Reaches under a wing and places a store where a scissor's footprint cannot go. The cost is a moment the chassis has to carry — load multiplied by reach, resisted by counterweight, by a wide track, or by outriggers. Cantilever designs are at their weakest in exactly the condition they exist for: fully extended, loaded, at height.",
      },
      { kind: "heading", title: "Linear actuator" },
      {
        kind: "paragraph",
        text: "An electro-mechanical screw holds without power and without creep, which is its real advantage; finer control is the other. It is slower than hydraulics, costs more per millimetre of stroke, and tolerates side load poorly, so it is normally paired with a guided frame rather than used alone.",
      },
      { kind: "heading", title: "Drive" },
      {
        kind: "paragraph",
        text: "Manual hand pump or screw jack, hydraulic, electro-hydraulic, and battery-electric. A [hydraulic power pack](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley/hydraulic_power_pack) sized to the duty is what makes a powered unit usable at tempo; the hand pump beside it is what makes it usable when the pack fails or there is no power at the dispersal. Battery-electric drive is where new motorised designs are heading, in part because it removes both the engine and the ordnance-area restrictions that come with one.",
      },
      {
        kind: "paragraph",
        text: "Most comparisons stop at lift height and capacity, and neither number decides usability. Holding under load matters more than lifting. A hydraulic cylinder holds by a pilot-operated check valve and a seal, both of which bypass slowly, and the oil contracts as it cools, so a hydraulic table that is not mechanically locked will settle. A mechanism that creeps while a crew aligns lugs is unusable whatever it is rated to lift. The question to put to a hydraulic design is therefore not whether it lifts, but what holds it once the hand comes off the control, and what happens to the store if a hose lets go at full height.",
      },
    ],
  },
  {
    id: "capacity",
    title: "Rated load, design load and why they differ",
    blocks: [
      {
        kind: "paragraph",
        text: "Three terms, used loosely in tenders and precisely in the standard. The difference between them is the difference between a trolley that lasts and one that is condemned at its first load test.",
      },
      {
        kind: "paragraph",
        text: "Capacity, rated load and safe working load mean the same thing. They are the maximum load the equipment is marked and approved to handle in service. This is the number on the plate, and it is the only one of the three that a user ever sees.",
      },
      {
        kind: "paragraph",
        text: "Dynamic load is the rated load multiplied by a load factor. The factor accounts for what happens to a load that is being moved rather than held: acceleration and braking, cornering, the shock of a wheel dropping into an expansion joint, and the start and stop of the lift itself.",
      },
      {
        kind: "paragraph",
        text: "Design load is the dynamic load multiplied by a safety factor. This is what the structure is actually sized to, and it is where margin against material variation, weld quality, fatigue and foreseeable misuse lives.",
      },
      {
        kind: "paragraph",
        text: "The consequence is the point of this section. A trolley whose rated load equals the store's weight is the wrong trolley, because the store is not the load. The load is the store plus everything transport does to it, and the chain from store weight to design load is multiplicative — so a specification that stops at the store has understated the structure by a factor, not by a margin. A 500 kg store on a trolley braking hard on a slope is not a 500 kg load at the saddle.",
      },
      {
        kind: "paragraph",
        text: "Two further things belong inside the rated load and routinely sit outside it. First, the adapter, cradle and any spreader are carried too; a rated load that covers the bare store but not its saddle is committed before the trolley is built. Second, multi-store carriage is not simply twice a single store. Two stores on one chassis move the combined centre of gravity, and because configuration changes load and unload one station at a time, the governing case is usually a single store at the outboard position rather than two balanced ones.",
      },
      {
        kind: "paragraph",
        text: "MIL-STD-1365 sets the load factors and the proof-load ratios, and sets them in tabular form. Those figures are the standard's content and are not reproduced here. What a specification should do is cite the standard, state the rated load being asked for, and state the configuration that rated load applies to — store, adapter, and single or multiple carriage.",
      },
      {
        kind: "paragraph",
        text: "The relationship between the three definitions is what a specifier needs to carry into a tender. The coefficients belong to the document, and the document should be read.",
      },
    ],
  },
  {
    id: "geometry",
    title: "Lift height, approach angle and ground clearance",
    blocks: [
      {
        kind: "paragraph",
        text: "Geometry decides whether a given piece of equipment works on a given aircraft, and it is the thing least often written into a specification.",
      },
      {
        kind: "paragraph",
        text: "Hardpoint height varies by aircraft and by station. It also varies on the same aircraft from hour to hour. Oleo compression changes with all-up weight, so a jet that has just been refuelled sits lower than the one the drawing describes; tyre pressure, ramp camber and attitude on uneven hardstanding move the station as well. Equipment specified to a single drawing dimension with no margin either side can come up short on a loaded aircraft and run out of downward travel on an empty one.",
      },
      {
        kind: "paragraph",
        text: "Wing pylon, fuselage centreline and internal bay are three different presentation problems. A centreline station is approached vertically with clear space beneath it. A wing station is approached under a surface that is in the way, with the trailing edge, flap and main-gear door setting the clearance envelope. An internal bay is approached in a space with a ceiling, which usually rules out a scissor altogether.",
      },
      {
        kind: "paragraph",
        text: "Approach angle follows from that. A store going onto a fuselage station rises vertically into its lugs. A store going onto a wing pylon rises into a surface that is not horizontal, because wings carry dihedral or anhedral and sit at an incidence angle. A table that cannot tilt in pitch and roll cannot serve both, and an [aircraft pylon loader](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley/aircraft_pylon_loader) is designed around that adjustment rather than around maximum height.",
      },
      {
        kind: "paragraph",
        text: "Ground clearance, track width and turning circle decide whether the equipment reaches the station at all. A unit that lifts to the right height and will not fit between the gear leg and the pylon has not solved the problem. Track width is checked against the gap it has to pass through; turning circle against the room available to approach it.",
      },
      {
        kind: "paragraph",
        text: "Castoring and lateral shift. Under a wing, a trolley is not steered into place, it is walked into place. Four-wheel castors with a lock, or a cross-travel table that shifts the load laterally over a stationary chassis, are what make the final approach possible, because reversing and shunting under an airframe is not an option. A design with fixed rear wheels can be steered across a ramp and cannot be placed under a wing.",
      },
      {
        kind: "paragraph",
        text: "The practical test for a specification is straightforward: it has to name the aircraft and the stations, not just the store. Lift height, approach angle, clearance and footprint are all derived from the airframe, and none of them can be derived from a store's weight and diameter.",
      },
    ],
  },
  {
    id: "fine-positioning",
    title: "Fine positioning and the crew",
    blocks: [
      {
        kind: "paragraph",
        text: "Job 3 in detail. Loading time is not spent on the lift. It is spent on the last twenty millimetres.",
      },
      {
        kind: "paragraph",
        text: "Controls at the lift table, not on the chassis. The person who can see the lug is the person who should be moving the store. A control panel at the far end of the frame means one person calls corrections and another makes them, which is slower, noisier and less accurate at every step. Putting the fine controls where the operator's eyes already are removes an entire communication loop.",
      },
      {
        kind: "paragraph",
        text: "Rotation, tilt and lateral adjustment as separate axes. Yaw, pitch, roll and cross-travel should each have their own control and, as far as the mechanism allows, be independent, so that correcting one does not disturb another. A design in which adjusting roll also shifts the store sideways turns alignment into an iterative hunt.",
      },
      {
        kind: "paragraph",
        text: "Single-person versus two-person operation. This is a procurement question as much as a design one. Equipment that needs three people to position a store needs three people at 0300 on a dispersal where two armourers are available, and the manning assumption belongs in the specification rather than in the trials report. An [aircraft payload trolley](/products/aviation-equipment/ground-handling-equipment/ldp-trolley/aircraft_payload_trolley) built for one-person fine positioning changes what a given crew size can turn around in a shift.",
      },
      {
        kind: "paragraph",
        text: "Night, gloves and a wing overhead. Controls should be distinguishable by feel rather than by colour or label, spaced far enough apart to be used in gloves, and legible by torchlight — with somewhere to mount the torch. None of this appears on a datasheet, and all of it decides whether the equipment is used the way it was designed to be.",
      },
      {
        kind: "paragraph",
        text: "Crew load as a design output. Push force to move the unit loaded, handle height, the number of pump strokes to full lift, and the posture the final adjustment demands are all measurable, and all of them should be specified rather than inherited. Equipment that is tiring to use gets used carelessly, and careless handling around armament is the failure mode the rest of this page exists to avoid.",
      },
    ],
  },
  {
    id: "stability",
    title: "Stability and the failure mode that matters",
    blocks: [
      {
        kind: "paragraph",
        text: "The designer's problem is not the lift. It is everything around the lift.",
      },
      {
        kind: "paragraph",
        text: "Dynamic loading in transport. The governing condition is maximum gross weight at maximum tow speed, in a turn, under braking. The load factors described in the section on rated load exist because of this case, and it is where a chassis that passed a static load test at full height quietly fails. A specification that states a tow speed, a surface and a turn radius has defined the case; one that states a rated load alone has not.",
      },
      {
        kind: "paragraph",
        text: "Centre of gravity as the store rises. A loaded table at full height raises the combined centre of gravity and, where the saddle is offset or an arm is extended, moves it outboard as well. The tipping line is the wheel contact patch, not the edge of the frame, and the margin shrinks with every millimetre of lift. This is why the stability case is worked at full height with the load at its worst position, not at mid-travel with the load centred.",
      },
      {
        kind: "paragraph",
        text: "Outriggers. They buy stability and cost setup time, and setup time is the first thing a crew under pressure gives up. A design that needs outriggers deployed to be safe at height is a design that will eventually be used unsafely. Where they are necessary they should be quick, obvious, and interlocked with the lift if the duty cycle allows it.",
      },
      {
        kind: "paragraph",
        text: "Restraint. The store has to be held to the saddle, not resting in it — laterally and longitudinally, against the same accelerations the chassis sees. Chocks, tie-downs and cradle clamps are part of the load path in transport rather than accessories, and they are what stop a store walking out of its cradle over a kerb.",
      },
      {
        kind: "paragraph",
        text: "Brakes. Parking brake behaviour on a slope is the test, not brake effectiveness on the flat. A castor brake that locks the wheel but leaves the swivel free lets a unit rotate and then walk; one that locks both holds. Brake force should be specified against the worst gradient the equipment will stand on, loaded.",
      },
      {
        kind: "paragraph",
        text: "Put plainly: the worst case is rarely the lift at full height, which is the case everyone tests. It is a loaded trolley braking hard on a slope, which is the case that happens weekly.",
      },
    ],
  },
  {
    id: "mil-std-1365",
    title: "MIL-STD-1365 and what it governs",
    blocks: [
      {
        kind: "paragraph",
        text: "The standard a specification should be citing is MIL-STD-1365, General Design Criteria for Handling Equipment Associated with Weapons and Related Items. The current revision is D, issued 20 October 2020, superseding revision C of 17 May 2010.",
      },
      {
        kind: "paragraph",
        text: "What it covers. The scope reaches across the whole family of handling items rather than the wheeled ones alone: beams, bands, strongbacks, cradles, assembly stands, slings, dollies, bomb loaders, trailers and hoists. That breadth is why the document reads as general design criteria rather than as a specification for any one item — a sling and a bomb loader share a structural philosophy and very little else.",
      },
      {
        kind: "paragraph",
        text: "AEODA. The standard works in terms of ammunition, explosives and other dangerous articles, abbreviated AEODA, which is its own term for the things being handled. It is worth knowing because it is the hook a specification uses to pull in the whole safety regime: equipment designed to handle AEODA inherits requirements that general materials-handling equipment does not.",
      },
      {
        kind: "paragraph",
        text: "The safety content. Guards over moving parts, the treatment of sharp edges and corners, protection against electrical shock, and securing the load are all addressed as design requirements. These are the provisions that separate armament handling equipment from an industrial lift table of the same capacity, and they are the ones most often skipped when a commercial product is offered against a military requirement.",
      },
      {
        kind: "paragraph",
        text: "The part most pages get wrong. MIL-STD-1365 states in its own text that it is not intended to be used directly for the acquisition of handling equipment, but as the basis from which a development specification is prepared. The distinction is not pedantic. Citing MIL-STD-1365 on a purchase order is not specifying equipment: the standard tells a designer how to design and a specification writer what to write about, and it states no capacity, no lift height, no aircraft, no store and no test interval. A purchase order that names it and nothing else has told a supplier almost nothing about what to build. A supplier who treats the two as equivalent — who answers \"compliant to MIL-STD-1365\" and considers the question closed — has not read the front of the document.",
      },
      {
        kind: "paragraph",
        text: "What a tender should receive is a development specification that cites the standard as its basis and then states, in its own numbers, what this equipment has to do.",
      },
      {
        kind: "paragraph",
        text: "The content of the standard belongs to the standard. Its clauses, tables and figures are not reproduced here, and a project writing to it should be working from a controlled copy.",
      },
    ],
  },
  {
    id: "proof-load",
    title: "Proof load and the periodic test regime",
    blocks: [
      {
        kind: "paragraph",
        text: "This is the part that decides whether equipment is still usable next year, rather than whether it was acceptable when new.",
      },
      {
        kind: "paragraph",
        text: "Design proof load. A test applied to a prototype, expressed as a ratio of test load to rated load, demonstrating that the design carries its load without permanent deformation and without breaking. Two things about it are routinely misread. It is a design qualification test, so it applies to prototypes and not to every production unit; and because it is deliberately taken to the point where damage would show, it is not a test an item is expected to go back into service after. A supplier offering \"proof tested\" production units is describing something different from design proof load, and the difference is worth settling before it reaches a contract.",
      },
      {
        kind: "paragraph",
        text: "In-service load testing. Handling equipment is load tested at an interval across its life, not once at delivery. The interval, the test load and the acceptance criteria are what the standard governs. The discipline of actually carrying it out belongs to the operator.",
      },
      {
        kind: "paragraph",
        text: "Marking. The equipment carries its own status: rated capacity, the date of the last test, and the date the next test falls due, marked where a user reads it before using the item. This is a deliberately low-technology control and it is effective for the same reason — no record system has to be consulted to know whether a trolley is in date.",
      },
      {
        kind: "paragraph",
        text: "The rule that follows. Handling equipment whose test interval has expired is not used to handle ammunition, however sound it looks. A unit in visibly good condition with a lapsed test date is unserviceable, and treating it otherwise is the kind of decision that is defensible right up until it is not.",
      },
      {
        kind: "paragraph",
        text: "The procurement consequence is the one worth carrying away. A trolley is bought once and tested for its whole service life, which makes the test regime a cost and capability question at the point of purchase rather than a maintenance conversation afterwards. A specification should state the interval, who performs the test, what equipment and facilities it requires, whether the supplier provides a test procedure and the fixtures to carry it out, and what the marking has to show. Bought without those, a fleet of trolleys reaches the end of its certification while the equipment is still almost new.",
      },
    ],
  },
  {
    id: "other-standards",
    title: "The other standards in the frame",
    blocks: [
      {
        kind: "paragraph",
        text: "Four layers, none of which substitutes for another. A specification that cites one and assumes it has covered the rest is the commonest way a compliant piece of equipment turns out to be the wrong piece of equipment.",
      },
      { kind: "heading", title: "Layer 1 — the handling equipment itself" },
      {
        kind: "paragraph",
        text: "MIL-STD-1365, covered in the section on that standard: how the equipment is designed, loaded, tested and marked. It says nothing about whether the store it carries may be flown on the aircraft it is being offered up to.",
      },
      { kind: "heading", title: "Layer 2 — whether the store is cleared on the aircraft at all" },
      {
        kind: "paragraph",
        text: "MIL-HDBK-1763, Aircraft/Stores Compatibility: Systems Engineering Data Requirements and Test Procedures, dated 15 June 1998 and superseding MIL-STD-1763A of 15 June 1992. It sets out the engineering data package and the test methodology by which compatibility between an aircraft, a specific store and its suspension equipment is established. It also carries its own caveat at the front: it is for guidance only and cannot be cited as a requirement, and if it is cited as one, the contractor is not obliged to comply. A tender that makes MIL-HDBK-1763 contractual has written something unenforceable.",
      },
      { kind: "heading", title: "Layer 3 — whether the store physically fits the station" },
      {
        kind: "paragraph",
        text: "MIL-STD-1289, Airborne Stores Ground Fit and Compatibility, Requirements, currently revision D of 24 September 2003 with change 1 of 23 April 2004. This is the ground-fit layer: store installation, clearances, alignment, sway bracing, accessibility. It sits closest to the loading problem, because the dimensions that decide whether a store can be offered up to a station are the same dimensions that decide what the equipment has to do to get it there.",
      },
      { kind: "heading", title: "Layer 4 — how the equipment behaves as a vehicle" },
      {
        kind: "paragraph",
        text: "SAE AS8090, Mobility, Towed Aerospace Ground Equipment, General Requirements For, issued in August 1997, reaffirmed in January 2011, with revision A stabilized in 2016. It covers general design and performance requirements for the mobility of towed ground support equipment — the trolley considered as something pulled behind a tractor rather than as something that lifts. MIL-STD-1365 references it, which is the clearest indication that the handling standard does not treat mobility as its own business.",
      },
      {
        kind: "paragraph",
        text: "National equivalents exist for each of these layers, and a project working to an Indian military specification will be citing its own documents rather than the US ones. The layer structure is the transferable part; the document numbers are not.",
      },
      {
        kind: "paragraph",
        text: "The argument worth taking from this section is that equipment can be entirely correct against the handling standard and wrong against the compatibility standard, and entirely correct against the compatibility standard and wrong against the handling one. Both apply. Asking which one applies is the wrong question, and a specification that cites only the layer its author happens to know is what asking it produces.",
      },
    ],
  },
  {
    id: "explosive-safety",
    title: "Explosive safety on the ground",
    blocks: [
      {
        kind: "paragraph",
        text: "Two separate questions sit here, and keeping them separate is the point of the section: what the equipment has to do, and what the operator has to do.",
      },
      {
        kind: "paragraph",
        text: "Flame and spark arresting. Anything engine-driven working in an ordnance area needs its exhaust and its ignition sources controlled. This is the clearest single reason battery-electric drive has advanced in this category: an electric power pack removes the exhaust, the hot surfaces and the fuel, and with them a set of restrictions on where and when the equipment may be used.",
      },
      {
        kind: "paragraph",
        text: "Electrical bonding and static dissipation. Equipment that touches a store is part of that store's electrical environment. Bonding straps, conductive tyres or dissipative castors, and a defined path to ground keep the equipment from holding a potential difference across the interface it is about to make. The requirement is a design one — tyre compound, castor construction, strap attachment points — and not something an operator can add afterwards.",
      },
      {
        kind: "paragraph",
        text: "Guarding, edges and pinch points. A scissor mechanism is a set of closing gaps at knee height, and the standard treats guarding, edge treatment and pinch-point protection as design requirements rather than as warning labels. Equipment handled by crews in gloves, at night, in a hurry, is where the difference between a guard and a sticker shows.",
      },
      {
        kind: "paragraph",
        text: "Securing the load as a design requirement. Restraint is engineered into the cradle and the chassis. It is not a procedure written around equipment that lacks it.",
      },
      {
        kind: "paragraph",
        text: "Then the boundary, stated once. Magazine rules, quantity-distance separation, licensing of storage and handling areas, authorised procedures for a given store on a given aircraft, and the training and supervision that go with them belong to the operator's explosive safety regime. They are set by the service, not by an equipment supplier. Equipment is specified to be compatible with that regime — usable inside it without forcing a departure from it — and not to replace any part of it. This page does not set out those procedures, and a datasheet that appears to is describing something it has no authority over.",
      },
    ],
  },
  {
    id: "electrical-interface",
    title: "Where loading equipment stops and the electrical interface begins",
    blocks: [
      {
        kind: "paragraph",
        text: "There is a clean handover point in the loading sequence, and specifications that blur it buy equipment that does neither job well.",
      },
      {
        kind: "paragraph",
        text: "Mechanical loading ends when the store is on the lug. The trolley's work is finished when the suspension lugs are engaged, the sway braces are set, and the store is carried by the aircraft rather than by the equipment. Everything after that is a different discipline with different hardware.",
      },
      {
        kind: "paragraph",
        text: "Electrical mating and continuity checking are separate operations. Connecting the umbilical, verifying continuity, checking release and jettison circuits, and any work on the safe-and-arm side are done with test equipment built for the purpose, by people qualified for it, to procedures that look nothing like a lifting procedure. The measurements are low-current and precise, and the consequences of getting them wrong are not mechanical ones. [Squib testing](/resources/squib-testing) is a worked example of how exacting that side is, and how little it shares with raising a load.",
      },
      {
        kind: "paragraph",
        text: "A loading trolley is not test equipment. This matters commercially because combining them is a tempting line to write. A tender that adds continuity-check functionality to a loading trolley specification gets a trolley with an instrument bolted to it: the instrument is harder to calibrate because it now lives on something that gets knocked about, and the trolley is harder to maintain because it now carries a calibrated item. [Ground test equipment](/products/aviation-equipment/ground-test-equipment) is specified, calibrated, stored and controlled separately for good reasons, and merging the two saves a line on a procurement schedule at the cost of both functions.",
      },
      {
        kind: "paragraph",
        text: "The useful discipline is to write two specifications. One covers carrying a store and presenting it to a station; the other covers verifying the electrical interface once it is there. They share an aircraft and a store list and very little else — not a duty cycle, not an operating environment, not a calibration regime, and not the same qualified operator.",
      },
    ],
  },
  {
    id: "indigenisation",
    title: "Indigenisation of weapon loading equipment in India",
    blocks: [
      {
        kind: "paragraph",
        text: "Why this category is being indigenised now, and what that changes for a specifier.",
      },
      {
        kind: "paragraph",
        text: "The starting position. Much of the weapon loading equipment in Indian service has been manual and imported, acquired alongside the aircraft it serves. That produces the fleet problem the current programmes are addressing: a separate trolley type per aircraft family, adapters and spares sourced abroad, and hand lifting where sortie rates now call for powered positioning.",
      },
      {
        kind: "paragraph",
        text: "The MUWLT programme. A motorised universal weapon loading trolley has been under development at the Aeronautical Development Agency, under DRDO, for the LCA Tejas Mk1 and Mk1A, with the finalised design intended for transfer to Indian manufacturers for production. Public reporting available as at late 2025 describes it as development work heading towards that transfer, not as equipment already in squadron service. Anyone citing the programme in a procurement document should confirm its current status directly rather than rely on secondary coverage.",
      },
      {
        kind: "paragraph",
        text: "The direction of travel. Across the category the movement is towards battery-electric drive in place of engine-driven or purely manual systems, powered fine positioning in place of hand adjustment, and modular saddles and adapters so that one chassis serves several store types. Each of those answers a specific pressure: ordnance-area restrictions, crew fatigue and turnaround time, and inventory.",
      },
      {
        kind: "paragraph",
        text: "Approvals. Two authorities matter and they do different things. CEMILAC, the Centre for Military Airworthiness and Certification, is the design approval authority for military air systems and airborne stores; DGAQA is the quality assurance approval authority. Ground support equipment is not an airborne store, and DGAQA maintains a dedicated ground equipment group that formulates technical specifications and vets drawings, quality assurance plans and test procedures for ground equipment against the user's stated qualitative requirements. For a loading trolley that is the route which bears directly, and a specification should name the approving authority and the acceptance test procedure explicitly rather than leave the reader to assume which one applies.",
      },
      {
        kind: "paragraph",
        text: "Why universal matters more here than elsewhere. An air force operating Su-30MKI, Jaguar, Mirage 2000, MiG-29, Rafale and LCA alongside rotary-wing and unmanned types cannot sensibly carry a separate trolley fleet per family. The cost is not only the chassis count — it is the adapters, the spares holdings, the test fixtures and the training behind each one. A chassis common across several aircraft with store-specific saddles is the only version of the problem that scales, which is why [indigenisation](/solutions/indegenization) here is being approached as a universal-equipment problem rather than a one-for-one substitution exercise.",
      },
      {
        kind: "paragraph",
        text: "The same reasoning runs past fighter lines. Transport fleets, rotary-wing units and unmanned platforms each bring their own station geometry and store set, and the [sectors this equipment serves](/industries) are wide enough that a design frozen around a single aircraft has a short working life.",
      },
    ],
  },
  {
    id: "how-to-specify",
    title: "How to specify a weapon loading trolley",
    blocks: [
      {
        kind: "paragraph",
        text: "A specification is not a wish list of features. It is a statement of the conditions the equipment has to work in, from which the features follow. Eleven things decide the design, and every one left open becomes an assumption a supplier makes — in its own favour.",
      },
      {
        kind: "table",
        label: "What a weapon loading trolley specification has to state",
        caption: "Table 1 — the eleven specification inputs",
        headers: ["What to state", "Why it decides the equipment", "What happens if left open"],
        rows: [
          ["Aircraft and stations", "Hardpoint height, approach angle, clearance and footprint all derive from the airframe, not from the store", "A unit that lifts to the right height and cannot reach the station"],
          ["Store types, weights and dimensions", "Sets saddle geometry, lug spacing, and the starting point for rated load", "Adapters designed late, or designed to the wrong interface"],
          ["Required lift height and approach angles", "Fixes the mechanism — scissor, cantilever and actuator each solve a different envelope", "A mechanism chosen for its catalogue height rather than for the station"],
          ["Ground surface and operating environment", "Wheel diameter, ground clearance, tyre type, sealing and corrosion protection", "Equipment specified for a hangar floor and used on a dispersal"],
          ["Power source, mains or battery", "Drive type, duty cycle, charging infrastructure and ordnance-area restrictions", "A powered unit that cannot be used where the work is, or charged there"],
          ["Single or multi-store handling", "Changes the centre-of-gravity case and the governing load condition, not only the capacity", "A chassis rated for two balanced stores and loaded with one outboard"],
          ["Adapters, saddles and cradles required", "The long-lead item, and what makes a universal chassis actually universal", "A universal trolley that serves one store, with the rest to follow"],
          ["Rated load, and the standard it is rated against", "Separates rated load from design load and makes the structural basis auditable", "A capacity figure with no basis, and no way to compare two bids"],
          ["Proof test and periodic test regime, with intervals", "Lifetime cost, facilities needed, and whether the fleet stays in certification", "Certification lapsing while the equipment is still almost new"],
          ["Documentation and marking required at delivery", "Capacity plate, test dates, operating and maintenance manuals, spares list, test procedure", "A serviceable unit that cannot be shown to be serviceable"],
          ["Spares and consumables", "Seals, hoses, castors, batteries and saddle wear items drive availability more than the chassis does", "Availability falling away in year two with no supply route"],
        ],
      },
      {
        kind: "paragraph",
        text: "The same checklist covers related items that are loaded the same way and too often specified as a lesser problem. A [fuel tank handling trolley](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley/fuel_tank_handling_trolley) handles a store that is large, light, awkward in wind and carried on the same pylons, and it needs the same eleven lines — not a shorter list because the store is not ordnance.",
      },
      {
        kind: "paragraph",
        text: "One sentence is worth keeping. A specification that names the store but not the aircraft, the station and the test regime is not yet a specification: it is a request for quotation against an unstated requirement, and the quotations it attracts will differ from each other for reasons nobody can see.",
      },
    ],
  },
  {
    id: "mistakes",
    title: "Common specification mistakes",
    blocks: [
      { kind: "paragraph", text: "Five, in roughly the order they appear." },
      {
        kind: "list",
        ordered: true,
        items: [
          "Rating the equipment at the store's weight rather than at the design load. The store is not the load, and the steps between rated load and design load are multiplicative rather than a margin. Equipment specified this way passes a static check and then distorts under the transport case, usually at the saddle mounting or the scissor pivots. The failure shows up as progressive misalignment rather than as a clean break, which is worse, because it gets diagnosed late.",
          "Specifying lift height but not approach angle. Height is a single number and easy to put in a tender; the angle at which a store has to meet a wing pylon is neither. A unit that reaches the station and cannot tilt into it leaves the crew packing the cradle, which is unsafe, or hand-lifting the last few degrees, which is the work the equipment exists to remove.",
          "Treating adapters and saddles as accessories to sort out later. They are the long-lead item and the thing that makes one chassis serve several stores. Deferred, they arrive after the chassis and against an interface drawing nobody checked, and a universal trolley spends its first year as a single-store trolley.",
          "No fine-adjustment capability, so loading takes more crew than planned. Job 3 is where loading time goes, and a design without independent adjustment axes transfers that work to people. The manning assumption behind the sortie generation plan quietly becomes wrong, and the equipment earns a reputation on the line that no amount of rated capacity recovers.",
          "No test interval in the contract. Load testing runs for the life of the equipment, and if the interval, the procedure and the fixtures are not contracted, they are not supplied. The fleet goes out of certification before it is out of warranty, and bringing it back in costs more than specifying it would have.",
        ],
      },
      {
        kind: "paragraph",
        text: "All five share a cause: each substitutes a number that is easy to write for a condition that is hard to describe, and each is cheap to fix at specification stage and expensive afterwards. An [aircraft bomb loader](/products/aviation-equipment/ground-handling-equipment/bomb-loading-trolley/aircraft_bomb_loader) specified against the conditions it will work in rarely needs modifying; one specified against a feature list usually does.",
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
          question: "What is a weapon loading trolley?",
          answer: "A wheeled item of ground support equipment that carries an air-launched store from the armoury to the aircraft, raises it to its station, and holds it steady while a crew mates it to the suspension lugs. See [what separates it from a skid, dolly or hoist](#what-it-is).",
        },
        {
          question: "What is the difference between a bomb trolley and a bomb loader?",
          answer: "A trolley is hand-moved or towed and built mainly to carry and raise. A loader carries its own drive, is driven rather than towed, and buys height and reach at the cost of bulk and mobility. The [equipment categories](#categories) cover both.",
        },
        {
          question: "How is the rated load of a loading trolley decided?",
          answer: "Not from the store's weight. Rated load is multiplied by a load factor to give dynamic load, and that by a safety factor to give design load, which is what the structure is sized to. Set out under [rated load against design load](#capacity).",
        },
        {
          question: "What standard applies to weapon handling equipment?",
          answer: "MIL-STD-1365, General Design Criteria for Handling Equipment Associated with Weapons and Related Items, currently revision D of 20 October 2020. Its scope and safety content are described in the [section on that standard](#mil-std-1365).",
        },
        {
          question: "Does MIL-STD-1365 apply to the purchase order?",
          answer: "No. It states that it is not intended for direct acquisition; it is the basis for preparing a development specification. Citing it alone on an order specifies almost nothing. [Why that distinction matters](#mil-std-1365).",
        },
        {
          question: "How often does loading equipment need a load test?",
          answer: "At a defined interval through its service life, not once at delivery, with rated capacity, the last test date and the next due date marked on the item itself. Covered under the [periodic test regime](#proof-load).",
        },
        {
          question: "Can one trolley serve several aircraft types?",
          answer: "Yes, where the chassis is common and the saddles and adapters are store-specific, which is the approach behind current universal designs. Discussed in the [section on Indian programmes](#indigenisation).",
        },
        {
          question: "What lift mechanism is best?",
          answer: "There is no single best one. A scissor gives true vertical lift within a fixed envelope, a cantilever reaches under a wing, and a linear actuator holds without creep. [Compare the mechanisms](#lift-mechanisms).",
        },
        {
          question: "Does a loading trolley carry out arming checks?",
          answer: "No. Mechanical loading ends at the lug. Electrical mating, continuity checks and anything on the safe-and-arm side use separate, separately calibrated equipment. See [where the handover sits](#electrical-interface).",
        },
        {
          question: "What must a weapon loading trolley specification state?",
          answer: "The aircraft and stations, the stores, lift height and approach angles, surface and environment, power source, single or multi-store carriage, adapters, rated load and its standard, the test regime, documentation and spares. Set out as a [specification checklist](#how-to-specify).",
        },
      ],
    },
  ],
};
