import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "DO-160 Environmental Testing: Sections and Categories | Jetsys Defence";
export const metaDescription = "DO-160 environmental testing explained — what the sections cover, how category letters work, why compliance is per category, and how MIL-STD-810 tailoring differs.";
export const title = "DO-160 Environmental Testing: Sections, Categories and Qualification";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "DO-160 Environmental Testing";

export const datePublished = "2026-12-15";
export const dateModified = "2026-12-15";

export const introduction = [
  "DO-160 environmental testing never qualifies equipment to DO-160. It qualifies it to a category, within a section, under a named revision — and a claim that omits any one of those three has said nothing a specifier can check.",
  "That matters more than it sounds. Two units can both be described as DO-160 tested and be qualified for entirely different installations: one for a temperature-controlled avionics bay, the other for an unpressurised zone in the same airframe, with different severities behind each claim and nothing on either datasheet to tell them apart.",
  "What follows sets out how the category system works, what the sections cover, how the revisions interact, and what a usable qualification statement has to say. Temperature and altitude is the group [thermal vacuum testing](/resources/thermal-vacuum-testing) belongs to, and it is usually where a programme starts.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-it-is",
    title: "What DO-160 is, and what it is not",
    blocks: [
      {
        kind: "paragraph",
        text: "The document. Environmental Conditions and Test Procedures for Airborne Equipment, published by RTCA. It was first issued on 28 February 1975, superseding DO-138, with a lineage running back to environmental testing practice of the late 1950s. It is developed by RTCA Special Committee SC-135 working with EUROCAE Working Group WG-14, and SC-135 maintains change coordinators who are specialists in individual sections and advise industry on how the requirements and procedures are to be read.",
      },
      {
        kind: "paragraph",
        text: "What it provides. Minimum standard environmental test conditions — which the document itself calls categories — and the applicable test procedures that go with them. The word minimum is the document's own and is worth noticing: a category is a floor, not a ceiling, and a programme may need more than one for an unusual installation.",
      },
      {
        kind: "paragraph",
        text: "Who it is for. The whole spectrum of aircraft, from light general aviation and helicopters through to large transports and supersonic types. It is not a large-aircraft document that smaller programmes borrow.",
      },
      {
        kind: "paragraph",
        text: "Then what it is not, which is the part that decides how it should be used.",
      },
      {
        kind: "paragraph",
        text: "It is not a design specification. It does not tell a designer what to build, what margin to carry, or how to achieve anything. It describes conditions and how to apply them.",
      },
      {
        kind: "paragraph",
        text: "It does not decide which category applies. The installation decides — where the equipment sits in the airframe and what the aircraft does — and the equipment specification records that decision. The standard supplies the menu; somebody else has to order from it.",
      },
      {
        kind: "paragraph",
        text: "It is not an airworthiness approval. It is the environmental evidence supporting one. A test report is an input to a certification case, not a certificate.",
      },
      {
        kind: "paragraph",
        text: "It is a laboratory means of demonstrating performance. The tests provide a controlled way of assuring performance characteristics in conditions similar to those the equipment may encounter in service. Similar to is doing real work there. Passing a laboratory sequence is evidence about behaviour in service; it is not a guarantee of it, and the standard does not claim otherwise.",
      },
    ],
  },
  {
    id: "categories",
    title: "How DO-160 environmental testing categories work",
    blocks: [
      { kind: "paragraph", text: "Everything after this section refers back to it." },
      {
        kind: "paragraph",
        text: "Each section defines several categories. A section covers one environmental condition, and within it the standard sets out several categories — each a different severity of that same condition. They are not different tests. They are the same test at different levels, chosen to represent the different places an aircraft puts equipment.",
      },
      {
        kind: "paragraph",
        text: "Equipment is qualified per section, not to the document. This is the part that gets lost. A unit is qualified to one category for temperature, possibly a different one for vibration, possibly a third for humidity, and it may not have been tested at all against sections its installation does not require. A qualification that varies across sections is normal and expected, not a gap in the evidence.",
      },
      {
        kind: "paragraph",
        text: "The installation decides which category applies. Pressurised or unpressurised. Temperature-controlled or not. Inside the fuselage, in a wing, in an engine zone, or external to the airframe. And what the aircraft itself does — a trainer, a transport, a helicopter and a high-altitude type put the same box in materially different conditions. The engineer who knows where the equipment is going makes the decision; the standard has no opinion about it.",
      },
      {
        kind: "paragraph",
        text: "The record is therefore a list. One entry per section applied, each naming the category achieved, and the standard has a defined way of expressing that as a string so a whole qualification can be written compactly. That string is the real statement of what the equipment has been shown to withstand, and it is what belongs in a specification and on a datasheet.",
      },
      {
        kind: "paragraph",
        text: "Which brings the consequence, and it is worth stating at length, because it is the whole of this page. \"DO-160 compliant\" is not a claim that can be checked. It names a document and withholds the severity, which is the only part carrying information. The document contains categories for benign installations and categories for severe ones, and the phrase covers both identically. Two units carrying it on their datasheets can be qualified for installations with nothing in common, and nothing in the phrase distinguishes them. A specifier who writes it into a requirement has not specified an environment — they have delegated the choice of environment to the supplier, and the supplier will reasonably choose a category it has already tested to, because testing again costs money and the requirement did not ask for more.",
      },
      {
        kind: "paragraph",
        text: "The same applies to \"DO-160 tested\", \"DO-160 qualified\" and \"meets DO-160\". None of them is wrong. All of them are incomplete in the same place.",
      },
      {
        kind: "paragraph",
        text: "What to ask for instead is short and entirely practical. The revision, including any change to it. The category for each section applied. And the test report, so that the first two can be checked rather than taken on trust. Three things — and a supplier who can produce them has done the work, while one who cannot has either not done it or cannot show which parts of it were done.",
      },
      {
        kind: "paragraph",
        text: "The category system is describable, and this page describes it. The severities themselves — what each category permits, at what level, for how long — are the standard's content. They belong to the document, and anyone selecting a category needs a controlled copy of the revision they are working to rather than a summary of it.",
      },
    ],
  },
  {
    id: "sections",
    title: "How the document is organised",
    blocks: [
      {
        kind: "paragraph",
        text: "An opening section. Purpose, scope, definitions, and the method by which categories are expressed. It is the part most readers skip and the part that explains how to read everything else, including how a qualification string is constructed.",
      },
      {
        kind: "paragraph",
        text: "Then a run of numbered sections. Each covers a single environmental condition, carries its own categories, and sets out its own procedure. They are not chapters of an argument but independent units, which makes the document closer to a reference manual than to a narrative.",
      },
      {
        kind: "paragraph",
        text: "Each section is self-contained. A programme applies the sections its installation requires and does not apply the rest. There is no obligation to run everything, and running everything would be wasteful rather than thorough — a unit living permanently inside a pressurised cabin has no business being salt-fog tested unless something about its service life says otherwise.",
      },
      {
        kind: "paragraph",
        text: "Which sections apply is an engineering decision. It is recorded in the equipment specification, and it is reached by considering where the equipment is installed, what it is exposed to there, and what the certification basis requires. It is not a default, not the supplier's choice, and not a list copied from a previous programme without being checked against this one.",
      },
      {
        kind: "paragraph",
        text: "A note on how this page handles the rest. The three sections that follow group the conditions by what they test — environmental and climatic, electrical, and electromagnetic — rather than walking the document in its own order. That is deliberate. The numbering belongs to the document and can shift in meaning across revisions, so reproducing a numbered list here would create exactly the false confidence this page exists to argue against. Anyone working to the standard needs a controlled copy of the revision they are citing, and the numbering they need is the one in front of them.",
      },
      {
        kind: "paragraph",
        text: "What the groupings are good for is scoping: working out which families of condition an installation is actually exposed to, before opening the document to find the sections and the categories inside them.",
      },
    ],
  },
  {
    id: "environmental-sections",
    title: "The environmental and climatic sections",
    blocks: [
      {
        kind: "paragraph",
        text: "Twelve conditions, grouped. No levels and no category letters here — those belong to the document.",
      },
      { kind: "heading", title: "Temperature and altitude" },
      {
        kind: "paragraph",
        text: "Operating and ground survival extremes, decompression and overpressure, at altitude as well as at temperature. The combined condition is the point: a chamber that does temperature alone cannot qualify this, which is why a [thermal vacuum chamber](/solutions/indegenization/indegenization-equipments/thermal-vacuum-chamber) is a distinct capability rather than a better oven.",
      },
      { kind: "heading", title: "Temperature variation" },
      {
        kind: "paragraph",
        text: "Rate of change rather than extreme. Equipment that survives both ends of its range can still fail moving between them, because differential expansion opens joints, cracks solder and condenses moisture inside enclosures.",
      },
      { kind: "heading", title: "Humidity" },
      {
        kind: "paragraph",
        text: "Sustained exposure to warm, wet conditions. What fails is rarely the function on the day — it is insulation resistance, corrosion at dissimilar metal interfaces and tracking across boards, all of which appear later.",
      },
      { kind: "heading", title: "Operational shocks and crash safety" },
      {
        kind: "paragraph",
        text: "Two distinct things in one section. The first asks whether the equipment still works after mechanical shock. The second asks whether it stays attached in a crash rather than becoming a projectile inside the airframe — a structural question about mounting rather than a performance question about the box.",
      },
      { kind: "heading", title: "Vibration" },
      {
        kind: "paragraph",
        text: "Sustained excitation across a frequency range representing the airframe and its engines. Fatigue, fastener loosening and resonance in internal structure are the usual findings; resonance in the test fixture is the usual false one.",
      },
      { kind: "heading", title: "Explosion-proofness" },
      {
        kind: "paragraph",
        text: "Whether equipment can operate in an atmosphere where fuel vapour may be present without igniting it. Relevant anywhere near a fuel system, and a question about arcing, surface temperature and enclosure sealing.",
      },
      { kind: "heading", title: "Waterproofness" },
      {
        kind: "paragraph",
        text: "Resistance to water in the forms the installation actually meets — condensation, spray, run-off or immersion — which are different problems with different categories behind them.",
      },
      { kind: "heading", title: "Fluids susceptibility" },
      {
        kind: "paragraph",
        text: "Contact with the fluids an aircraft carries: fuel, hydraulic fluid, de-icing fluid, cleaning agents. Materials compatible with one are often attacked by another, and the failure is usually a seal, a label or a plastic housing rather than the electronics.",
      },
      { kind: "heading", title: "Sand and dust" },
      {
        kind: "paragraph",
        text: "Abrasion, blockage of vents and filters, and ingress into mechanisms. Relevant to any operator working from unprepared surfaces, which in practice means most military operators.",
      },
      { kind: "heading", title: "Fungus resistance" },
      {
        kind: "paragraph",
        text: "Whether the materials support fungal growth in warm, humid conditions. A materials question rather than a performance one, and one that matters for equipment stored or operated in the tropics.",
      },
      { kind: "heading", title: "Salt spray" },
      {
        kind: "paragraph",
        text: "Corrosion in a marine or coastal atmosphere, which reaches a long way inland in service-life terms and governs finish, plating and dissimilar metal contact.",
      },
      { kind: "heading", title: "Icing" },
      {
        kind: "paragraph",
        text: "Formation of ice on and in the equipment, and whether it still functions with ice present or after it has melted. A condition with its own section rather than a variant of the temperature work.",
      },
      {
        kind: "paragraph",
        text: "What ties these together commercially is capability. These are the sections where a facility's equipment decides what can be qualified at all — nothing can be qualified to a condition that nobody within reach can generate, so a specification has to be written against facilities that exist. That is the subject of the section on test capability, and it sits inside the wider [testing and maintenance](/solutions/testing-maintenance) question rather than apart from it.",
      },
    ],
  },
  {
    id: "electrical-sections",
    title: "The electrical sections",
    blocks: [
      {
        kind: "paragraph",
        text: "Four conditions, all about what arrives on the equipment's power and signal lines rather than about the air around it.",
      },
      { kind: "heading", title: "Power input" },
      {
        kind: "paragraph",
        text: "The largest of the four and the one with the most categories behind it. It asks what the equipment must tolerate on its supply: normal operating conditions, abnormal conditions outside that envelope, interruptions of varying duration, and emergency operation where the aircraft has lost primary generation and is running on a battery or an emergency source. Each is a different question. Normal operation asks whether the equipment works inside the supply's design envelope. Abnormal asks whether it survives excursions outside it without damage. Interruption asks whether it rides through a gap and, if not, how it fails and recovers. Emergency asks whether it does something useful on a degraded supply — which for some equipment means continuing to work and for other equipment means shutting down cleanly and not loading the bus.",
      },
      { kind: "heading", title: "Voltage spike" },
      {
        kind: "paragraph",
        text: "A short, high-amplitude transient arriving on the power line, of the kind produced by switching inductive loads elsewhere in the aircraft. It is a survival question rather than a performance one: the equipment is not expected to work through it, only to be undamaged by it.",
      },
      { kind: "heading", title: "Audio frequency conducted susceptibility" },
      {
        kind: "paragraph",
        text: "Ripple and harmonic content superimposed on the supply, in the band the aircraft's generation and conversion equipment produces. The failure mode is interference in the equipment's own analogue sections, which shows up as noise, drift or false readings rather than as a fault anyone can locate.",
      },
      { kind: "heading", title: "Induced signal susceptibility" },
      {
        kind: "paragraph",
        text: "Interference coupled into the equipment's interconnecting wiring from fields around it — power cables, other equipment, the airframe itself. This is a wiring question as much as a box question, which is why its results depend on the installation.",
      },
      {
        kind: "paragraph",
        text: "Then the connection worth making explicitly, because it joins two parts of this subject that usually get treated separately. The power input section is the civil counterpart to the military aircraft electrical power standard: both describe what a supply does and what equipment connected to it has to tolerate, and both work in terms of normal, abnormal and emergency conditions. An engineer who understands one understands the shape of the other, and the vocabulary transfers.",
      },
      {
        kind: "paragraph",
        text: "What does not transfer is compliance. [MIL-STD-704 and aircraft electrical power](/resources/mil-std-704-aircraft-electrical-power) describes a military supply and its limits; the DO-160 power input section describes civil aircraft supplies and the procedures that go with them. They are not substitutes, their categories and limits differ, and a programme works to whichever its aircraft requires. A unit qualified against one is not thereby qualified against the other, and a report against one does not answer a requirement for the other — worth settling early on any programme serving civil and military customers from the same product line.",
      },
    ],
  },
  {
    id: "emc-lightning",
    title: "EMC, lightning and electrostatic sections",
    blocks: [
      {
        kind: "paragraph",
        text: "Six conditions, and the group where results depend most on things outside the box.",
      },
      { kind: "heading", title: "Magnetic effect" },
      {
        kind: "paragraph",
        text: "How much magnetic field the equipment produces, which matters because a field can deflect a compass. It is expressed as a distance at which the effect falls below a threshold, and it governs how close to a magnetic sensor the equipment may be installed.",
      },
      { kind: "heading", title: "Radio frequency susceptibility, conducted and radiated" },
      {
        kind: "paragraph",
        text: "Whether the equipment continues to perform with RF energy present — arriving along its cables in the conducted case, and through the air in the radiated case. Aircraft are dense with transmitters and sit near many more on the ground, so this is an ordinary operating condition rather than an unusual one.",
      },
      { kind: "heading", title: "Emission of radio frequency energy" },
      {
        kind: "paragraph",
        text: "Whether the equipment radiates or conducts enough RF to interfere with anything else. The two RF sections are opposite questions and the distinction is worth holding onto: susceptibility asks whether the equipment survives its environment, emission asks whether it damages everyone else's. A unit can pass one comfortably and fail the other badly, and they are tested separately because they are different problems.",
      },
      { kind: "heading", title: "Lightning induced transient susceptibility" },
      {
        kind: "paragraph",
        text: "The indirect effects of a strike — currents and voltages induced into airframe wiring by the strike's fields, arriving at equipment well away from the attachment point. Equipment inside the airframe usually sees only this.",
      },
      { kind: "heading", title: "Lightning direct effects" },
      {
        kind: "paragraph",
        text: "The strike itself: attachment, current conduction, and the physical consequences. This applies to externally mounted equipment and to anything forming part of the aircraft's outer surface. It is a separate section testing a separate thing, and confusing the two is both common and consequential — a unit qualified for induced transients has said nothing whatever about direct attachment.",
      },
      { kind: "heading", title: "Electrostatic discharge" },
      {
        kind: "paragraph",
        text: "Discharge from a charged person or object to the equipment, typically during handling or maintenance rather than in flight. It is the one condition in this group that mostly happens on the ground, and the one most often discovered after delivery, because the damage is latent.",
      },
      {
        kind: "paragraph",
        text: "An example worth holding in mind for why this group is treated so seriously: [squib and initiator circuit testing](/resources/squib-testing) deals with electro-explosive devices, where a small induced current in a firing circuit is not an interference problem but an initiation problem. Most airborne equipment fails an RF or ESD condition by behaving oddly. An initiator fails it by functioning.",
      },
      {
        kind: "paragraph",
        text: "Then installation, which is where this group differs from every other. EMC and lightning results depend on the harness, the bonding, the grounding scheme and the enclosure as much as on the equipment itself. A box that passed in a laboratory with a representative installation can fail in an aircraft with a different one, and the test is only as representative as the installation built around it. That is why wiring practice sits alongside this work rather than after it, and why [aerospace wiring to AS50881](/resources/as50881-aerospace-wiring) belongs in the same conversation rather than being a separate trade.",
      },
    ],
  },
  {
    id: "revisions",
    title: "Revisions, and why they cannot be mixed",
    blocks: [
      {
        kind: "paragraph",
        text: "The most immediately useful section on this page for anyone writing a specification.",
      },
      {
        kind: "paragraph",
        text: "The sequence. The standard has been revised repeatedly since 1975. The revisions in current regulatory use are D of July 1997, E of December 2005, F of December 2007, and G of December 2010, with Change 1 to revision G approved at the end of 2014 and issued in January 2015. G has been the current revision for more than fifteen years, which is why most equipment in service and most specifications being written today cite it.",
      },
      {
        kind: "paragraph",
        text: "Authorities name which versions they accept. This is not left to industry. The FAA's advisory circular on the subject names versions D, E, F and G specifically, and that is what makes those four the revisions in regulatory use rather than merely the four most recent. A revision existing and a revision being accepted are different facts, and the next section turns on exactly that distinction.",
      },
      {
        kind: "paragraph",
        text: "The rule that follows, and it is explicit. Compliance must be demonstrated entirely with one version. A programme cannot take the temperature categories from one revision and the EMC procedures from another, even where the mixture would be more severe than either taken alone. This is a compliance requirement rather than a convention, and it is the single most useful thing to know when assembling evidence from more than one source.",
      },
      {
        kind: "paragraph",
        text: "Why it bites in practice. A legacy unit qualified to an older revision does not become current because a newer revision exists. It stays qualified to what it was tested against, and it stays acceptable for as long as the authority accepts that revision — but it cannot be re-badged to a later one on paper. Moving a unit between revisions is a test programme, scoped and quoted and run, not a documentation exercise. Discovering that mid-programme is the reason this section exists.",
      },
      {
        kind: "paragraph",
        text: "Mixed-vintage evidence is the trap. It arises most often where a product has been qualified in stages across years, or where a supplier assembles a case from reports produced for different customers. Each report may be perfectly sound. The set can still fail, because the set is not evidence against any single version.",
      },
      {
        kind: "paragraph",
        text: "Guidance material exists summarising what changed between successive revisions, and that is where a programme starts when it has to move between them. It identifies which sections changed substantively and which changed editorially, which in turn determines how much re-qualification is actually required — often considerably less than all of it, and never nothing.",
      },
      {
        kind: "paragraph",
        text: "The specification line is short. Name the revision, including any change to it. A requirement saying DO-160 with no letter has left the choice to the supplier, and the supplier will choose the revision it has already tested to — which may be entirely reasonable, and is still a decision the specifier did not make.",
      },
    ],
  },
  {
    id: "do-160h",
    title: "DO-160H",
    blocks: [
      {
        kind: "paragraph",
        text: "As at December 2026, DO-160H has not been published. A further revision has been in preparation through RTCA SC-135 working with EUROCAE WG-14, with a user guide and guidance material planned to follow the standard itself. Committee planning at one point targeted publication in March 2026; that date has passed. SC-135's terms of reference as approved in September 2026 still carry DO-160H and its supporting documents as deliverables rather than as published work, and reporting from late 2026 describes the standard and its European twin as in final review and comment.",
      },
      {
        kind: "paragraph",
        text: "Reported work items for the revision include provisions for higher-voltage DC generation, hybrid wire-bundle lightning testing, higher-frequency radio frequency susceptibility, volcanic ash and conductive carbon dust, and integrated modular avionics, along with revised power input testing and standardised environmental test report requirements. Those come from committee material and trade reporting rather than from a published document, and none of it should be treated as settled until the revision exists.",
      },
      {
        kind: "paragraph",
        text: "What a programme should do about it: nothing yet. Two things have to happen before DO-160H changes anything for a certification programme, and they are separate events with separate dates. The revision has to be published. Then an airworthiness authority has to name it as accepted — the FAA's advisory circular currently names versions D, E, F and G, and a new revision does not join that list simply by being published. Until both have happened, revision G remains the revision to specify, and a supplier offering compliance to an unpublished revision is offering something no authority will yet accept.",
      },
      {
        kind: "paragraph",
        text: "When it does land, the practical consequences are the ones the previous section sets out. Equipment already qualified to G stays qualified to G. Moving to H will be a test programme, scoped by the guidance material comparing the two, and the question for any product line will be whether its market requires the move rather than whether a newer revision exists.",
      },
      {
        kind: "paragraph",
        text: "This section was written on 15 December 2026 and has the shortest shelf life on this page. Confirm publication and acceptance status before relying on it.",
      },
    ],
  },
  {
    id: "ed-14",
    title: "ED-14 and the European side",
    blocks: [
      {
        kind: "paragraph",
        text: "EUROCAE publishes ED-14, which is technically identical to DO-160, revision for revision. Not equivalent, not harmonised, not broadly aligned — technically identical, which is the term the committees themselves use.",
      },
      {
        kind: "paragraph",
        text: "The two committees develop them together. RTCA SC-135 and EUROCAE WG-14 work collaboratively on the same content, which is why the documents track each other rather than drifting apart between revisions. ED-14G corresponds to DO-160G, ED-14F to DO-160F, and so on down the sequence.",
      },
      {
        kind: "paragraph",
        text: "European approvals cite the pair. A European certification basis will typically reference both together, in the form ED-14x/DO-160x — naming the revision once and both documents in the same breath.",
      },
      {
        kind: "paragraph",
        text: "There is also an international standard that endorsed sections of an earlier revision of the pair, aimed at civil and transport aircraft. It is worth knowing it exists, because it occasionally turns up in older specifications and in procurement documents drafted outside the aerospace mainstream. It is not where current work is done, and a programme finding it cited should resolve the citation back to a DO-160 or ED-14 revision rather than working to it directly.",
      },
      {
        kind: "paragraph",
        text: "The practical point for an Indian supplier, or for anyone serving both sides of the Atlantic, is straightforward and useful. A programme citing ED-14 and one citing DO-160 at the same revision are asking for the same tests, applied the same way, against the same categories. A test report produced against one answers a requirement stated in terms of the other, provided the revision matches. That removes a duplication which occasionally gets built into export programmes by people assuming two document numbers mean two test campaigns.",
      },
    ],
  },
  {
    id: "mil-std-810",
    title: "MIL-STD-810 and the military route",
    blocks: [
      {
        kind: "paragraph",
        text: "The document. MIL-STD-810, Environmental Engineering Considerations and Laboratory Tests — a US Department of Defense test method standard, maintained by a tri-service partnership rather than by any one service.",
      },
      {
        kind: "paragraph",
        text: "Current revision. H, issued 31 January 2019, superseding revision G with its Change 1 of 15 April 2014. Change Notice 1 to revision H followed on 18 May 2022 and remains the current issue.",
      },
      {
        kind: "paragraph",
        text: "Its structure. Part One covers the management, engineering and technical roles in environmental design and test tailoring, and it is the part explaining how everything else is meant to be used. Part Two contains the laboratory test methods, applied according to Part One's guidelines rather than treated as a standalone menu. A further part carries world climatic data — the raw material from which a tailored condition is derived. Revision H directs that material at three kinds of user with distinct interests: programme managers, environmental engineering specialists who prepare life cycle environmental profiles and draft tailored criteria, and the design, test and evaluation community who run the resulting programmes. The three-way split matters, because tailoring is a collaborative process rather than a document anybody reads alone.",
      },
      {
        kind: "paragraph",
        text: "Its central principle, stated in the document itself. Tailor the environmental design and test limits to the conditions the specific equipment will actually experience across its service life. Not to a generic envelope, and not to whatever the last programme happened to use.",
      },
      {
        kind: "paragraph",
        text: "Its own warning, which deserves repeating in substance. Real-world environmental stresses, singly or in combination, often cannot be duplicated practically or reliably in a laboratory. The standard therefore cautions against assuming that equipment passing laboratory tests will pass field verification, and asks for engineering judgement when extrapolating from one to the other. That is a standard telling its own users not to over-read its results, and it is worth taking at face value.",
      },
      {
        kind: "paragraph",
        text: "The history worth one line. The first edition, of June 1962, contained a single sentence allowing users to modify tests to reflect the conditions equipment would meet. Everything in the six decades since has been the expansion of that sentence into a method — which is the clearest way to see what the document is actually for.",
      },
      {
        kind: "paragraph",
        text: "The Indian frame. A defence programme working to a national route in India will usually meet JSS 55555, the Joint Services Specification on environmental test methods for electronic and electrical equipment. It was first prepared in 1979, revised in 1988 and again in 2000, with the 2012 issue the current one, and it is expressly a military document — the national standards body records it as suitable only for military purposes. It appears across the accredited scopes of Indian environmental test facilities alongside MIL-STD-810, which reflects the practical situation: a facility serving Indian defence work typically holds accreditation against both, and a programme may be asked for either.",
      },
      {
        kind: "paragraph",
        text: "None of the three substitutes for the others. Which applies is decided by the aircraft and the customer, and a product line serving civil certification, US military and Indian defence customers will meet all three in turn rather than satisfying them with one campaign.",
      },
    ],
  },
  {
    id: "categories-vs-tailoring",
    title: "Categories against tailoring",
    blocks: [
      { kind: "paragraph", text: "Two standards, the same problem, opposite philosophies." },
      {
        kind: "paragraph",
        text: "DO-160 gives fixed severities and asks which one you need. The categories are pre-defined. The work of specification is selection: establish where the equipment is installed and what the aircraft does, then choose from a list somebody else wrote. The severity is a known quantity before anyone tests anything.",
      },
      {
        kind: "paragraph",
        text: "MIL-STD-810 asks what the equipment will actually experience and derives the test from it. There is no list to choose from. The work is building a life cycle environmental profile — where this equipment goes, in what, for how long, through what — and deriving test conditions from it. The severity is calculated rather than chosen.",
      },
      {
        kind: "paragraph",
        text: "That is not a difference in rigour. It is a difference in where the engineering judgement sits: in DO-160 it sits in choosing the category, in MIL-STD-810 it sits in building the profile.",
      },
      { kind: "heading", title: "What each buys" },
      {
        kind: "paragraph",
        text: "Categories give comparability. Two suppliers' units qualified to the same category for the same section were tested the same way against the same condition, so the claims can be compared across a tender without reading both reports in full. That is worth a great deal in procurement, and it is why civil certification works as it does — an authority reviewing hundreds of approvals needs claims that mean the same thing every time.",
      },
      {
        kind: "paragraph",
        text: "Tailoring gives realism. A test derived from a life cycle profile represents what the equipment will actually meet, which a fixed category may overstate or understate depending on how unusual the installation is. For equipment going somewhere the category authors did not have in mind, a derived condition is simply a better description of the truth.",
      },
      { kind: "heading", title: "What each costs" },
      {
        kind: "paragraph",
        text: "Categories can be wrong for an unusual installation, in either direction. Too severe and the equipment is over-designed, heavier and dearer than it needs to be. Too benign and it is qualified against a condition it will exceed in service. Worse, a category chosen for convenience — because it is what the supplier already holds, or because it was on the last specification — proves nothing whatever about this installation while looking exactly like one that does.",
      },
      {
        kind: "paragraph",
        text: "Tailoring is only as good as the profile behind it. A profile built on optimistic assumptions produces a test that passes easily and means little. And tailoring makes two suppliers' claims incomparable unless both tailored to the same profile, which in practice they did not — so a procurement exercise comparing two tailored qualifications is comparing two different questions, both answered correctly.",
      },
      {
        kind: "paragraph",
        text: "Then the symmetry, which ties straight back to how the categories work. \"DO-160 compliant\" is empty because it omits the category. \"MIL-STD-810 tested\" is empty because it omits the tailored profile and the methods and procedures used. The same failure reached from opposite directions: in both cases the document name survives into the datasheet and the severity — the only part carrying information — does not. A reader taking one thing from this page should take that. Ask what was tested to, not which standard was used.",
      },
      {
        kind: "paragraph",
        text: "Which applies is not the supplier's decision. The aircraft and the customer decide. Civil certification routes to DO-160 and its European twin; military programmes generally to MIL-STD-810 or a national equivalent. A supplier serving both does both, and should not assume one report answers the other — the tests may look similar on a schedule, and the compliance cases are built differently, against different documents, for different authorities. Plan and budget for two campaigns unless somebody has confirmed otherwise in writing.",
      },
      { kind: "diagram", name: "categories-vs-tailoring" },
    ],
  },
  {
    id: "qualification-statement",
    title: "What a qualification statement has to say",
    blocks: [
      { kind: "paragraph", text: "A usable DO-160 qualification statement names:" },
      {
        kind: "list",
        items: [
          "The revision, including any change to it. First, because everything else is read against it.",
          "Each section applied. The list, not a summary of it.",
          "The category for each section applied. The severity, per section. This is the content.",
          "Which sections were not applied, and why. An absence with a reason is evidence of scoping; an absence with no reason is a gap — and a reader cannot tell which they are looking at unless the statement says.",
          "The equipment configuration tested. Mounting, orientation, connectors, cable lengths, software standard, and any accessories fitted. A unit qualified in one configuration is qualified in that configuration.",
          "The pass criteria used. These come from the equipment specification rather than from DO-160, and they are what \"passed\" actually means.",
          "The test house, the dates and the report reference. So the claim can be traced back to the document behind it.",
        ],
      },
      {
        kind: "paragraph",
        text: "The equivalent statement for MIL-STD-810 names the methods applied, the procedures used within each method, the tailored levels, and the life cycle environmental profile those levels were derived from. The profile is the part that gets left out, and it is the part that makes everything else interpretable.",
      },
      {
        kind: "paragraph",
        text: "Then the asymmetry worth stating plainly, because it catches people who otherwise read these documents carefully. DO-160 defines the environment. The equipment specification defines what counts as passing. The standard says which conditions to apply and how; it does not say what the equipment has to do while they are applied, because that depends entirely on what the equipment is for. A navigation unit and a cabin light exposed to the same vibration category have completely different definitions of acceptable behaviour.",
      },
      {
        kind: "paragraph",
        text: "Which means a report recording the conditions applied but not the performance criteria has recorded half a test. It establishes that the equipment was exposed to something. It does not establish that it worked — and without criteria stated in advance, \"it worked\" is a judgement made after the fact by whoever happened to be in the room.",
      },
      {
        kind: "paragraph",
        text: "The practical test for any qualification statement is whether a stranger could read it and know what the equipment has been shown to withstand, in what configuration, against what definition of success. If they would have to ask a question, the statement is incomplete — and the question they would ask is usually the one that matters.",
      },
    ],
  },
  {
    id: "test-facility",
    title: "What the test capability has to provide",
    blocks: [
      { kind: "paragraph", text: "Where this becomes an equipment question rather than a paper one." },
      {
        kind: "paragraph",
        text: "Temperature and altitude. Chambers capable of the combined condition, not either alone. A temperature chamber and a chamber that also pulls altitude are different machines at different costs, and the distinction decides whether a programme can be qualified locally or has to travel. Decompression and overpressure add requirements of their own on top.",
      },
      {
        kind: "paragraph",
        text: "Rate of change capability. A separate specification from extreme range, and frequently the binding one. A chamber that reaches both ends of a range slowly cannot run a temperature variation condition, and this is the capability most often assumed rather than checked.",
      },
      {
        kind: "paragraph",
        text: "Vibration and shock. The fixture is part of the test. A fixture resonating within the test band invalidates the result — either by amplifying input the equipment never sees in service, or by absorbing input it does. Fixture design and characterisation is specialist work, and it is not an overhead on the test; it is part of it.",
      },
      {
        kind: "paragraph",
        text: "Humidity, salt fog, sand and dust. Separate facilities with separate contamination problems. Salt and dust are particularly difficult to remove from a chamber, which is why facilities keep them apart rather than reconfiguring one chamber between conditions.",
      },
      {
        kind: "paragraph",
        text: "EMC. A chamber, a defined ground plane, and an installation that represents the aircraft one — harness lengths, bonding, grounding, and the position of everything relative to everything else. The point from the EMC sections returns here: the installation is part of the measurement, so the facility has to be able to build a representative one and record what it built.",
      },
      {
        kind: "paragraph",
        text: "Instrumentation, calibration and traceability across all of it, because a qualification programme produces evidence, and uncalibrated evidence is not evidence.",
      },
      {
        kind: "paragraph",
        text: "Then the part that decides programmes. A standard chamber generates a condition. A qualification needs more: the equipment under test has to be operated during the exposure and its performance monitored throughout, because the question is almost never whether the box survived — it is whether it kept working while the condition was applied, and recovered correctly afterwards. That means powering the unit inside a chamber, exercising its functions, reading its outputs and logging all of it through feedthroughs — at temperature, at altitude, under vibration. It usually means a rig built for that unit, with its connectors, its signals and its pass criteria, because no catalogue product knows what a particular LRU is supposed to do.",
      },
      {
        kind: "paragraph",
        text: "Which is the honest summary of where qualification programmes get stuck. They rarely fail on the chamber; chambers can be found or hired. They fail on the monitoring, because proving a unit still works during exposure needs equipment built around that unit — which is [custom test rig design](/solutions/custom-test-rig-design) rather than a purchase. It sits alongside the wider [ground test equipment](/products/aviation-equipment/ground-test-equipment) a programme needs, and for Indian programmes it is also where [indigenisation](/solutions/indegenization) makes the most difference, because a rig built locally for a locally supported platform is a rig that can be modified when the platform changes.",
      },
    ],
  },
  {
    id: "reading-reports",
    title: "Reading a test report",
    blocks: [
      { kind: "paragraph", text: "Six checks, in the order that saves the most time." },
      {
        kind: "paragraph",
        text: "Check the revision first. Before anything else, and before reading a single result. A report against a revision the certification basis does not accept is not a short conversation about scope — it answers a different question, and nothing further in it will change that.",
      },
      {
        kind: "paragraph",
        text: "Check which sections were applied against which the installation needs. Not against what looks thorough. A report covering twelve sections is not better than one covering six, if the six were the right six and the twelve included four that do not apply while omitting two that do.",
      },
      {
        kind: "paragraph",
        text: "Check the category per section rather than the headline. This is where the work is. A summary page often gives a single impression; the section-by-section results give the actual qualification, and those are what have to be compared against the installation's requirements one at a time.",
      },
      {
        kind: "paragraph",
        text: "Check the configuration tested against the configuration offered. Mounting, connectors, cable lengths, software standard, accessories. A unit qualified with one connector type and offered with another has a gap — it may be a small gap or a decisive one, but somebody has to decide which.",
      },
      {
        kind: "paragraph",
        text: "Check whether performance was monitored during exposure or only verified afterwards. These are different claims that read almost identically. \"Functioned correctly after exposure\" and \"functioned correctly throughout exposure\" describe different tests, and for most airborne equipment the second is the one that matters. The section on test capability explains why the first is easier to produce.",
      },
      {
        kind: "paragraph",
        text: "Check deviations and retests. These are normal. A deviation recorded with its rationale, and a retest recorded with its result, are signs of a programme run properly and documented honestly.",
      },
      {
        kind: "paragraph",
        text: "Which leads to the check that catches people. A report with no failures recorded anywhere is not necessarily a good report. A real qualification programme on real hardware usually finds something — a fixture problem, a marginal result, a retest after a fix — and a programme that found nothing at all either had unusually mature hardware or did not look very hard. The absence of any recorded difficulty is worth a question rather than confidence.",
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
          "Writing \"DO-160 compliant\" into a specification with no category and no revision. The requirement names a document and specifies no environment. The supplier qualifies to whatever it already holds, which may be entirely adequate or entirely inadequate for the installation, and nobody discovers which until the equipment is in service or an authority asks a question nobody prepared for.",
          "Mixing revisions across sections. Compliance has to be demonstrated entirely with one version, so a case assembled from reports against different revisions is not a case. The individual reports may be sound and the submission still fails — usually late, after the programme has already counted the evidence as complete.",
          "Choosing a category from what has already been tested rather than from the installation. The qualification then documents a severity nobody selected for a reason. Where the installation is less demanding than the category, the result is harmless over-design; where it is more demanding, the equipment is qualified against a condition it will exceed, and the report says so to anyone reading carefully.",
          "Assuming a MIL-STD-810 report answers a DO-160 requirement. They are different documents with different philosophies, different severities and different authorities behind them. A tailored military qualification may well be more demanding in absolute terms, and it still does not demonstrate compliance with a category, in a section, of a named civil revision — which is what the requirement asked for.",
          "Qualifying the box and ignoring the installation. Particularly for EMC and lightning, where the harness, bonding and grounding are part of what is being measured. A unit that passed in a representative installation can fail in the actual one, and the gap appears at aircraft level, where it is most expensive to close.",
          "Testing survival without monitoring performance during exposure. The report records that the equipment worked afterwards; the installation requires that it works throughout. Those are different claims, and the second needs equipment built to exercise and monitor the unit inside the chamber — which is why it is the half of a qualification programme most often under-scoped.",
        ],
      },
      {
        kind: "paragraph",
        text: "Five of the six are decided in a document before any testing begins, which is the pattern worth noticing. They cost almost nothing to avoid at specification stage and a great deal to correct afterwards, and that holds across every one of the [sectors this work serves](/industries).",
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
          question: "What is DO-160?",
          answer: "RTCA's Environmental Conditions and Test Procedures for Airborne Equipment, first published in February 1975 and developed by SC-135 with EUROCAE WG-14. It defines minimum standard environmental test conditions and the procedures that apply them. See [what it is and is not](#what-it-is).",
        },
        {
          question: "What does a DO-160 category mean?",
          answer: "A severity. Each section defines several categories representing different intensities of the same condition, and equipment is qualified to one category per section rather than to the document as a whole. [How categories work](#categories).",
        },
        {
          question: "Is \"DO-160 compliant\" a meaningful claim?",
          answer: "No. It names a document and withholds the severity, so two units carrying the phrase can be qualified for completely different installations. Ask for the category per section, the revision, and the report. [Why the phrase says nothing](#categories).",
        },
        {
          question: "Which DO-160 revision should a specification name?",
          answer: "Whichever the certification basis accepts — D, E, F and G are the revisions in current regulatory use, with G the most commonly specified. A requirement without a letter leaves the choice to the supplier. [The revision sequence](#revisions).",
        },
        {
          question: "Can two revisions be mixed in one programme?",
          answer: "No. Compliance has to be demonstrated entirely with one version, so temperature categories from one revision cannot be combined with EMC procedures from another. [Why mixing fails](#revisions).",
        },
        {
          question: "Is DO-160H published?",
          answer: "Not as at December 2026. It has been in preparation through SC-135 with WG-14 and is reported as in final review. Publication and acceptance by an authority are separate events. [Current status](#do-160h).",
        },
        {
          question: "What is ED-14?",
          answer: "EUROCAE's equivalent document, technically identical to DO-160 revision for revision, developed by the two committees together. European approvals cite the pair as ED-14x/DO-160x. [The European side](#ed-14).",
        },
        {
          question: "What is MIL-STD-810?",
          answer: "A US Department of Defense test method standard, Environmental Engineering Considerations and Laboratory Tests, currently revision H of January 2019 with Change Notice 1 of May 2022. [What the military standard covers](#mil-std-810).",
        },
        {
          question: "What is the difference between DO-160 and MIL-STD-810?",
          answer: "DO-160 offers fixed categories and asks which your installation needs. MIL-STD-810 asks what the equipment will experience and derives the test from it. Chosen severity against calculated severity. [The two philosophies](#categories-vs-tailoring).",
        },
        {
          question: "Does a MIL-STD-810 report satisfy DO-160?",
          answer: "No. A tailored military qualification may be more demanding in absolute terms and still does not demonstrate compliance with a category in a section of a named civil revision. [Why one does not answer the other](#categories-vs-tailoring).",
        },
        {
          question: "What should a qualification statement include?",
          answer: "The revision and any change, each section applied, the category per section, which sections were not applied and why, the configuration tested, the pass criteria, and the report reference. [The full list](#qualification-statement).",
        },
        {
          question: "What does an environmental test rig have to do?",
          answer: "Operate the equipment under test and monitor its performance during the exposure, not merely generate the condition. That is where programmes usually get stuck, and it needs a rig built for the specific unit. [What capability is required](#test-facility).",
        },
      ],
    },
  ],
};
