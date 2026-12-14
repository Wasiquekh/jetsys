import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "ICAO Annex 14 Aerodrome Lighting Requirements Explained | Jetsys Defence";
export const metaDescription = "What ICAO Annex 14 requires for aerodrome lighting: approach, runway and taxiway systems, light characteristics, electrical supply, serviceability, and how it applies in India.";
export const title = "ICAO Annex 14 and Aerodrome Lighting: What the Standard Requires";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "ICAO Annex 14";

export const datePublished = "2026-12-14";
export const dateModified = "2026-12-14";

export const introduction = [
  "ICAO Annex 14 is the annex to the Convention on International Civil Aviation that sets international Standards and Recommended Practices for aerodromes. Volume I covers aerodrome design and operations, and its chapter on visual aids for navigation is where aerodrome lighting is specified — which systems are required, what they must show, and how they must perform.",
  "Those Standards and Recommended Practices are adopted under the Convention, and they bind contracting states rather than aerodrome operators directly. What binds an operator is the national regulation their state has made from them. Reading the Annex as though it applied directly to an aerodrome is the commonest error on this subject.",
  "The current text is the ninth edition of Volume I, July 2022, incorporating Amendment 18, which became applicable on 27 November 2025. Three corrigenda have been issued against that edition, the most recent on 8 June 2026. This page is current as at 26 November 2026.",
  "It covers how the Annex is structured, the difference between a Standard and a Recommended Practice, the reference code that drives what is required, the approach, runway and taxiway systems, the colour and performance specifications, the electrical and serviceability provisions, the FAA and IEC regimes that sit alongside it, and how it reaches an Indian operator.",
  "This page explains what the standard contains and paraphrases what its provisions require. The Annex itself, and the national regulation made from it, are the only authority for any specific aerodrome.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-is-annex-14",
    title: "What ICAO Annex 14 Is",
    blocks: [
      { kind: "heading", title: "An annex to the Chicago Convention" },
      {
        kind: "paragraph",
        text: "An ICAO Annex is a body of international Standards and Recommended Practices adopted by the Council of the International Civil Aviation Organization under the Convention on International Civil Aviation, and designated as an annex to that Convention. Annex 14 is the annex dealing with aerodromes.",
      },
      {
        kind: "paragraph",
        text: "Standards and Recommended Practices for aerodromes were first adopted by the Council on 29 May 1951, under Article 37 of the Convention, which empowers it to make them. The subject has been amended continuously ever since, which is why the edition and amendment in force matter more here than the age of the document might suggest.",
      },
      {
        kind: "paragraph",
        text: "An Annex is not a regulation in its own right. It is an instrument of the Convention, adopted by the Council and given effect by states — a distinction section 3 develops, because it changes what the document means for anyone operating an aerodrome.",
      },
      { kind: "heading", title: "The two volumes" },
      {
        kind: "paragraph",
        text: "Annex 14 is published in two volumes. Volume I covers aerodrome design and operations. Volume II covers heliports. This page is about Volume I throughout; heliport lighting is specified in Volume II and is not covered here.",
      },
      { kind: "heading", title: "What it covers, in one paragraph" },
      {
        kind: "paragraph",
        text: "Volume I runs from general provisions — definitions, applicability, certification of aerodromes and the aerodrome reference code — through aerodrome data, the physical characteristics of runways, taxiways and aprons, obstacle restriction and removal, the visual aids for navigation, the visual aids for denoting obstacles and for denoting restricted use areas, electrical systems, aerodrome operational services, equipment and installations, and finally aerodrome maintenance. That is the orientation needed before section 2 breaks the document down. Lighting touches four of those areas and is specified principally in one.",
      },
      { kind: "heading", title: "Where lighting sits within it" },
      {
        kind: "paragraph",
        text: "Aerodrome lighting is specified principally in Chapter 5, visual aids for navigation. Chapter 8, electrical systems, covers the power supply those visual aids depend on and the arrangements for monitoring them. Chapter 10, aerodrome maintenance, covers keeping them serviceable once installed. The detailed physical specifications — the colours and the characteristics of the lights themselves — sit in the appendices rather than in the chapters, which is why section 11 is a section in its own right.",
      },
      {
        kind: "paragraph",
        text: "A word on vocabulary before going further. The standard says aerodrome and aeronautical ground lighting. The industry commonly says airfield and airfield lighting, and so do most searches. They describe the same things. This page uses the standard's terms when describing what the standard says, and the everyday terms appear where the equipment itself is the subject — in the [glossary of aviation and ground support terms](/resources/aviation-ground-support-equipment-glossary) and in the equipment articles linked from the sections below.",
      },
    ],
  },
  {
    id: "structure",
    title: "How Annex 14, Volume I Is Structured",
    blocks: [
      { kind: "heading", title: "The chapters" },
      {
        kind: "paragraph",
        text: "Volume I is organised in ten chapters, in roughly the order an aerodrome is designed. Chapter 1 carries the general provisions, including definitions, applicability, certification of aerodromes and the aerodrome reference code that section 4 explains. Chapter 2 covers aerodrome data. Chapter 3 covers physical characteristics. Chapter 4 covers obstacle restriction and removal. Chapter 5 is visual aids for navigation, and is where aerodrome lighting is specified. Chapters 6 and 7 cover visual aids for denoting obstacles and for denoting restricted use areas. Chapter 8 covers electrical systems. Chapter 9 covers aerodrome operational services, equipment and installations. Chapter 10 covers aerodrome maintenance.",
      },
      {
        kind: "paragraph",
        text: "Within Chapter 5 the material is grouped by kind of aid rather than by location: indicators and signalling devices, then markings, then lights, then signs, then markers. Section 5 explains why that grouping matters.",
      },
      { kind: "heading", title: "The appendices" },
      {
        kind: "paragraph",
        text: "The detailed physical specifications sit in appendices rather than in the chapters, and that is where most of what a lighting engineer needs actually lives. One appendix specifies the colours for aeronautical ground lights, markings, signs and panels. Another specifies the characteristics of aeronautical ground lights, including the beam coverage required of each type. Further appendices cover the design of mandatory instruction markings and of taxiing guidance signs, aeronautical data quality requirements, the location of lights on obstacles, and the safety management framework.",
      },
      {
        kind: "paragraph",
        text: "Both lighting appendices are built almost entirely from tables and diagrams. Section 11 explains how those specifications are constructed and what to check against them; the values themselves are in the Annex, which is a priced ICAO publication.",
      },
      { kind: "heading", title: "Definitions, notes and attachments" },
      {
        kind: "paragraph",
        text: "An Annex is assembled from parts that do not all carry the same weight, and the distinction matters when reading one. The Annex proper consists of the Standards and Recommended Practices adopted by the Council, together with the definitions, tables and figures that form part of them. Published with the Annex, but not part of it, are the foreword, the introductions, the notes and the attachments.",
      },
      {
        kind: "paragraph",
        text: "The practical consequence is that a note is explanatory. It says why a provision reads as it does, or where guidance can be found, and it imposes nothing. Treating a note as a requirement is the second most common reading error on this subject, after the one section 3 deals with.",
      },
      { kind: "heading", title: "Editions, amendments and corrigenda" },
      {
        kind: "paragraph",
        text: "Three mechanisms change the document, and they work differently.",
      },
      {
        kind: "paragraph",
        text: "An edition consolidates. When amendments accumulate, ICAO publishes a new edition incorporating them, and it supersedes all previous editions on a stated date. The current text is the ninth edition of Volume I, July 2022, which superseded all previous editions on 3 November 2022.",
      },
      {
        kind: "paragraph",
        text: "An amendment is adopted by the Council, becomes effective on a stated date unless a majority of contracting states register disapproval before it, and becomes applicable on a later stated date. Amendment 18 was adopted on 28 March 2025, became effective on 4 August 2025 and became applicable on 27 November 2025, with later applicability dates for certain provisions outside the scope of this page. It arises from the fourth meeting of the Aerodrome Design and Operations Panel, and its lighting content is described in sections 10 and 13.",
      },
      {
        kind: "paragraph",
        text: "A corrigendum corrects an error found after publication. Three have been issued against the ninth edition, dated 20 July 2023, 18 March 2026 and 8 June 2026. Establishing which text governs means checking all three.",
      },
      { kind: "heading", title: "Related ICAO documents" },
      {
        kind: "paragraph",
        text: "Three kinds of document sit alongside the Annex and are routinely mistaken for it.",
      },
      {
        kind: "paragraph",
        text: "PANS-Aerodromes, Doc 9981, carries procedures — operating practice too detailed to sit in a Standard, which states are expected to apply. It is amended alongside Annex 14, and Amendment 18's applicability date applies to it too.",
      },
      {
        kind: "paragraph",
        text: "The Aerodrome Design Manual, Doc 9157, is guidance, published in parts; the part on visual aids and the part on electrical systems bear directly on lighting. Guidance explains how a requirement may be met. It does not create one.",
      },
      {
        kind: "paragraph",
        text: "The Manual on Certification of Aerodromes and the Manual on Notification and Publication of Differences support the certification and differences processes described in sections 3 and 15, and Annex 19 carries the safety management provisions applicable to certified aerodromes.",
      },
      {
        kind: "table",
        label: "Annex 14, Volume I structure and what bears on lighting",
        caption: "Table 1 — the document's structure, and what bears on lighting",
        headers: ["Chapter or appendix", "What it governs", "Bears on lighting"],
        rows: [
          ["Chapter 1 · General", "Definitions, applicability, certification of aerodromes, the aerodrome reference code", "Indirectly — the reference code drives what is required"],
          ["Chapter 2 · Aerodrome data", "The data an aerodrome determines and makes available, including data on its visual approach slope indicator installations", "Yes — data on lighting installations"],
          ["Chapter 3 · Physical characteristics", "Runways, strips, taxiways, aprons, holding bays and related areas", "Indirectly — fixes the geometry lighting is sited against"],
          ["Chapter 4 · Obstacle restriction and removal", "Obstacle limitation surfaces and their protection", "No"],
          ["Chapter 5 · Visual aids for navigation", "Indicators and signalling devices, markings, lights, signs and markers", "Yes — the principal chapter"],
          ["Chapter 6 · Visual aids for denoting obstacles", "Marking and lighting of obstacles", "Yes — obstacle lighting"],
          ["Chapter 7 · Visual aids for denoting restricted use areas", "Closed and otherwise restricted areas", "Yes — in part"],
          ["Chapter 8 · Electrical systems", "Power supply, system design and monitoring for air navigation facilities", "Yes — secondary power and monitoring"],
          ["Chapter 9 · Operational services, equipment and installations", "Rescue and fire fighting, apron management, ground handling, vehicle operations, surface movement guidance", "Yes — in part"],
          ["Chapter 10 · Aerodrome maintenance", "Maintenance of the movement area and of visual aids", "Yes — serviceability of lighting"],
          ["Appendix · Colours", "Colours for aeronautical ground lights, markings, signs and panels", "Yes — the colour specification"],
          ["Appendix · Light characteristics", "Characteristics of aeronautical ground lights, including beam coverage", "Yes — the performance specification"],
          ["Appendix · Lights on obstacles", "Where lights are located on an obstacle", "Yes"],
          ["Other appendices", "Mandatory instruction marking design, taxiing guidance sign design, aeronautical data quality, safety management framework", "Partly"],
        ],
      },
    ],
  },
  {
    id: "sarps",
    title: "Standards, Recommended Practices and Notified Differences",
    blocks: [
      { kind: "heading", title: "Standard against Recommended Practice" },
      {
        kind: "paragraph",
        text: "The Annex marks each of its provisions as one or the other, and the difference between them is the obligation each carries.",
      },
      {
        kind: "paragraph",
        text: "A Standard is a specification that contracting states undertake to conform to, and where conformity proves impossible, notification to the Council is compulsory. A Recommended Practice is a specification recognised as desirable in the interest of safety, regularity or efficiency of international air navigation, and one that states undertake to endeavour to conform to. Conform, against endeavour to conform — that is the whole of it.",
      },
      {
        kind: "paragraph",
        text: "Read practically: a Standard sets a floor a state has committed to, with a formal consequence for departing from it. A Recommended Practice sets a target a state has committed to aim at. Both appear in the visual aids chapter, often in adjacent provisions about the same system, so reading a lighting requirement without noticing which kind it is can lead to the wrong conclusion about whether anything is required at all.",
      },
      { kind: "heading", title: "Who Annex 14 binds" },
      {
        kind: "paragraph",
        text: "Contracting states, not aerodrome operators. The Convention is a treaty between states, and the Standards and Recommended Practices adopted under it are commitments those states make to one another. An aerodrome operator is not a party to the Convention and takes no obligation from it directly.",
      },
      {
        kind: "paragraph",
        text: "What obliges an operator is the national regulation their state has made — a regulation developed from the SARPs, and one that may differ from them. So the question does Annex 14 apply to my aerodrome has a precise answer, and the answer is not yes. Section 15 follows the chain for an Indian aerodrome, from the Convention through to the aerodrome manual.",
      },
      { kind: "heading", title: "Notified differences" },
      {
        kind: "paragraph",
        text: "Article 38 of the Convention obliges a contracting state to notify ICAO immediately where it finds it impracticable to comply in all respects with an international Standard, or where it adopts regulations or practices differing in any particular respect from one. Such a notification is known as a difference, and filing one is the formal route by which a state's regulation departs from a Standard without the state being in breach of the Convention.",
      },
      {
        kind: "paragraph",
        text: "Two details matter when reading this. Differences from Recommended Practices are not notifiable under Article 38. The Assembly has urged states to notify those as well, so some are notified and some are not, and the absence of a filed difference does not by itself mean a state's practice matches the recommendation.",
      },
      {
        kind: "paragraph",
        text: "Differences are published, in supplements to the Annex and in the state's own aeronautical information publication. They are discoverable rather than hidden, which is what makes the next point usable at all.",
      },
      {
        kind: "paragraph",
        text: "The consequence is the one this page keeps returning to. The Annex says what was agreed internationally. The state's own regulation, together with the differences it has notified, says what applies at a given aerodrome. Those are not the same document, and they are not always the same requirement.",
      },
      { kind: "heading", title: "Why this matters when reading a tender" },
      {
        kind: "paragraph",
        text: "A specification that cites Annex 14 is pointing at an international baseline. The regulator of the aerodrome in question may require something different, and a notified difference is precisely where that divergence is recorded. The two have to be reconciled before equipment is selected, because a fitting that satisfies the Annex does not automatically satisfy a national requirement, and the reverse can be true as well.",
      },
      {
        kind: "paragraph",
        text: "Who does the reconciling is not a question this page can answer. The aerodrome's regulator, its aerodrome manual and the designer of the installation decide.",
      },
    ],
  },
  {
    id: "reference-code",
    title: "The Aerodrome Reference Code and Why It Drives the Lighting",
    blocks: [
      { kind: "heading", title: "What the reference code is" },
      {
        kind: "paragraph",
        text: "The aerodrome reference code is a two-element code — a number and a letter — that classifies an aerodrome by the characteristics of the aeroplanes it is designed to serve. It appears in Chapter 1, among the general provisions, before any physical or visual requirement in the document. That placement is deliberate: almost everything downstream depends on it.",
      },
      {
        kind: "paragraph",
        text: "The code number relates to the reference field length of the aeroplanes intended to use the aerodrome. The code letter relates to their wingspan and their outer main gear wheel span, taken from whichever of the two gives the more demanding result. The Annex sets the bands for each element out in a table. Those bands are not reproduced here, and for a lighting reader they are not the point — what the two elements are based on matters more than where the boundaries fall.",
      },
      {
        kind: "paragraph",
        text: "The code is also how an aerodrome describes itself. A licence or an aerodrome manual states the code the aerodrome is designed to, which makes it the first thing to establish about any installation.",
      },
      { kind: "heading", title: "What the code determines" },
      {
        kind: "paragraph",
        text: "The code is the hinge of the whole document. It drives physical characteristics — runway and taxiway widths, strip dimensions, separation distances, shoulder and strip provision — and through those, the geometry that visual aids are sited against.",
      },
      {
        kind: "paragraph",
        text: "For lighting the causal chain runs in one direction. The aeroplanes an aerodrome is designed to serve set the code. The code and the type of approach flown to each runway together set which visual aids are required. The appendices then set what each of those aids must show and how it must perform.",
      },
      {
        kind: "paragraph",
        text: "That chain is why a lighting requirement cannot be read in isolation. Asked what Annex 14 requires for runway lighting, the honest first answer is another question: for which code, and for which type of approach?",
      },
      { kind: "heading", title: "Approach type as the other variable" },
      {
        kind: "paragraph",
        text: "The code is one axis. The type of approach is the other, and for lighting specifically it does more work than the code does. The Annex distinguishes non-instrument runways, non-precision approach runways and precision approach runways, with the precision category subdivided. Each step up that scale shortens the visual segment available to a pilot at decision height, and the lighting provision changes accordingly.",
      },
      {
        kind: "paragraph",
        text: "Together the two axes explain something that puzzles people. Two aerodromes of similar size, serving similar aeroplanes, can carry very different lighting. A long runway with a non-instrument approach needs far less than a shorter one approved for a precision approach in low visibility. Size is not the variable; the approach is. Sections 6 and 7 use both axes throughout.",
      },
      { kind: "heading", title: "Reading a code in practice" },
      {
        kind: "paragraph",
        text: "Take a code written as 4C. The number says the aerodrome is designed for aeroplanes in the highest reference field length band — the long runways used by larger transport aeroplanes. The letter says which wingspan and main gear wheel span band those aeroplanes fall into, which in turn governs taxiway widths, separation distances and the clearances around a parked aircraft.",
      },
      {
        kind: "paragraph",
        text: "What the code does not say is what lighting the aerodrome has. For that, the approach type at each runway end and the operating minima the runway is approved for have to be known as well. A code on its own answers the physical question and only half of the visual one.",
      },
      {
        kind: "paragraph",
        text: "One further caution. An aerodrome may be designed to one code and in practice serve aeroplanes below it. The code states design intent, not the traffic on any given day.",
      },
      {
        kind: "table",
        label: "The two code elements and the approach type",
        caption: "Table 2 — the two code elements, and the second axis",
        headers: ["Element", "What it is based on", "What it affects"],
        rows: [
          ["Code number", "The reference field length of the aeroplanes the aerodrome is designed to serve", "Runway and strip dimensions, and much of the physical provision that visual aids are sited against"],
          ["Code letter", "The wingspan and outer main gear wheel span of those aeroplanes, taken from whichever gives the more demanding result", "Taxiway widths and separations, clearances, and the surface guidance provision that follows from them"],
          ["Approach type — the second axis, not part of the code", "The type of approach flown to a runway end, from non-instrument through to the precision categories", "Which approach, runway and taxiway lighting systems are required, and the operating minima the runway can support"],
        ],
      },
    ],
  },
  {
    id: "visual-aids",
    title: "What the Visual Aids Chapter Covers",
    blocks: [
      { kind: "heading", title: "The families of visual aid" },
      {
        kind: "paragraph",
        text: "The visual aids chapter is grouped by the kind of aid rather than by where it sits on an aerodrome. It runs in five groups: indicators and signalling devices, markings, lights, signs, and markers. Lighting is one group among those five, and reading it in isolation is the mistake the chapter's own structure warns against.",
      },
      {
        kind: "paragraph",
        text: "A marking and a light often carry the same information in different conditions — the same holding position is painted on the surface for daylight and lit for darkness and low visibility. A sign carries it in a third form, legible from a distance a surface marking is not.",
      },
      {
        kind: "paragraph",
        text: "Wind direction indicators sit in the first group, and serve as a reminder that not every visual aid is a light or a marking. Some are mechanical devices, lit at night, conveying one piece of information continuously.",
      },
      { kind: "heading", title: "Why lighting requirements are conditional, not absolute" },
      {
        kind: "paragraph",
        text: "Nothing in the chapter says that every runway shall have a given system. Requirements attach to conditions: the type of approach flown to a runway end, the aerodrome reference code, whether operations take place by day, by night or both, and the visibility conditions the runway is approved for. Change any one of those and the set of required aids changes with it.",
      },
      {
        kind: "paragraph",
        text: "This is the most useful single idea in the chapter, and it explains the shape of everything that follows on this page. It is also why the question what lighting does Annex 14 require cannot be answered as asked. It can only be answered for a stated runway, with a stated approach type, at a stated code, approved for stated minima.",
      },
      {
        kind: "paragraph",
        text: "It is why the table in section 7 carries a column for the condition that triggers each requirement. Without that column the table would assert things the Annex does not say.",
      },
      { kind: "heading", title: "What the standard specifies about a light" },
      {
        kind: "paragraph",
        text: "Across the chapter, the standard specifies four things about a light, consistently:",
      },
      {
        kind: "list",
        items: [
          "Whether it is required — under which conditions, and whether as a Standard or as a Recommended Practice",
          "Where it goes — siting relative to the runway, taxiway or threshold, and the arrangement of the units within the system",
          "What colour it shows — and in several cases how that colour changes along the system, to convey position as well as presence",
          "How it must perform — intensity and beam coverage, specified so the light is usable from the directions a pilot will actually see it from",
        ],
      },
      {
        kind: "paragraph",
        text: "Naming that pattern here means sections 6 to 10 can use it without re-explaining it each time. Where one of the four is not stated for a particular light, that absence is itself information.",
      },
      { kind: "heading", title: "Where the detail actually lives" },
      {
        kind: "paragraph",
        text: "The chapter states requirements and siting. It does not carry the colour and performance specifications — those are in the appendices, and the chapter points across to them.",
      },
      {
        kind: "paragraph",
        text: "That division is worth holding onto when reading a tender or a datasheet. A claim that a fitting meets the chapter's requirement for a particular system is a claim about where it goes and what it is for. A claim that it meets the appendix specification is a claim about measured colour and measured beam performance. Those are different claims, and they need different evidence. Section 11 takes the appendices and what the second kind of claim rests on.",
      },
    ],
  },
  {
    id: "approach-lighting",
    title: "Approach Lighting Systems",
    blocks: [
      { kind: "heading", title: "What an approach lighting system is for" },
      {
        kind: "paragraph",
        text: "An approach lighting system extends the visual picture of the runway out along the approach, before the runway itself is in sight. It does three things: it gives alignment with the extended centre line, it gives roll guidance by presenting a horizontal reference, and it gives distance-to-go information as the pilot passes through it.",
      },
      {
        kind: "paragraph",
        text: "It exists because a pilot breaking out of cloud has a limited and shrinking amount of time to acquire the runway, decide, and correct. The lighting puts recognisable structure into the ground ahead of the threshold, so that acquisition and alignment happen earlier than the runway alone would allow.",
      },
      { kind: "heading", title: "Non-instrument and non-precision runways" },
      {
        kind: "paragraph",
        text: "Requirements here are conditional, as section 5 sets out, and for runways without a precision approach they are among the most conditional in the chapter. Where no precision approach is flown, the Annex provides for approach lighting without requiring it universally. Provision depends on the type of approach, on whether the runway is used at night or in reduced visibility, and on the code.",
      },
      {
        kind: "paragraph",
        text: "A runway served only in daylight visual conditions sits in a different position from one with a published non-precision procedure flown at night. A reader looking for a yes-or-no answer about a particular runway will not find one here, and should not. What this page can give is the shape of the question: which approach is published, flown in what conditions, to what minima. The answer follows from those, through the state's own regulation.",
      },
      { kind: "heading", title: "Simple approach lighting" },
      {
        kind: "paragraph",
        text: "The simple approach lighting system is the configuration provided where a full precision approach system is not called for. In general terms it consists of a row of lights on the extended centre line of the runway, running out from the threshold, with a crossbar forming a horizontal reference across it. The centre line gives alignment. The crossbar gives roll guidance and a position reference as the pilot passes it.",
      },
      {
        kind: "paragraph",
        text: "That is the arrangement. The lengths, the spacings and the position of the crossbar are specified in the Annex and are not reproduced here — they are exactly the kind of dimension this page does not carry. The configuration itself is what a reader needs in order to recognise what they are looking at, on a drawing or on a stand.",
      },
      {
        kind: "paragraph",
        text: "How a system of this kind is physically built — the fittings, the mounting, the frangible supports and the circuits behind them — is a different subject, covered in [how approach lighting systems are built](/resources/airfield-ground-lighting).",
      },
      { kind: "heading", title: "Precision approach category I" },
      {
        kind: "paragraph",
        text: "For a precision approach runway in the first category, the Annex specifies a more extensive system. Described by its elements rather than its measurements, it consists of a row of lights on the extended centre line running out from the threshold, together with a crossbar forming a horizontal reference across it. It is longer and carries more elements than the simple system, and the Annex specifies the form the centre line lights take at each position, along with the colour they show.",
      },
      {
        kind: "paragraph",
        text: "Colour is part of the specification here as much as arrangement is, and the appendices govern it — see section 11.",
      },
      { kind: "heading", title: "Precision approach categories II and III" },
      {
        kind: "paragraph",
        text: "What changes as the approach category increases is best stated as a cause rather than a list. As the decision height lowers and the visibility minimum reduces, the pilot's visual segment at the moment of decision gets shorter. There is less ground visible ahead, and less time between seeing it and acting on it. So the information has to be denser, and it has to be concentrated nearer the threshold, where the pilot will actually be looking.",
      },
      {
        kind: "paragraph",
        text: "The Annex answers that with added inner elements. Side rows flank the centre line over the inner portion of the system, and the centre line itself is arranged more densely there, alongside the crossbars carried over from the category I configuration. The inner region of the approach — the part a pilot sees at decision height in the worst permitted conditions — therefore carries considerably more lighting per unit of length than the outer region.",
      },
      {
        kind: "paragraph",
        text: "The same logic drives the runway lighting in section 7 and the taxiway provisions in section 8. Approach category is not a label; it is a statement about how much the pilot will be able to see, and the lighting is scaled to it.",
      },
      {
        kind: "paragraph",
        text: "Amendment 18 touched this area. Among its visual aids provisions is a harmonisation of the aerodrome lighting requirements for category II operations, aligning the runway visual range threshold at which certain runway and taxiway lights are required and removing an inconsistency between the runway and the taxiway provisions. Section 13 notes the related change on serviceability.",
      },
    ],
  },
  {
    id: "runway-lighting",
    title: "Runway Lighting",
    blocks: [
      {
        kind: "paragraph",
        text: "This is the section most readers arrive for. Each system below answers the same three questions, and table 3 gathers the answers so they can be compared. No dimension, spacing or intensity appears in either — those are in the Annex.",
      },
      { kind: "heading", title: "Runway edge lights" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "Two rows of lights running the length of the runway, parallel to and equidistant from the centre line. They define the runway's lateral extent, which is what a pilot needs to stay on it.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      {
        kind: "paragraph",
        text: "On a runway intended for use at night, and on a precision approach runway whatever the conditions. The trigger is operational, not dimensional.",
      },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "Siting along the edges and the uniformity of the two rows, the colour — variable white, changing to yellow over the final portion of the runway in the direction of landing — and the beam coverage each light must provide.",
      },
      { kind: "heading", title: "Runway threshold lights and wing bars" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "A row of lights across the runway at the threshold, marking where the landing area begins. Wing bars are groups of lights placed symmetrically outboard of the runway edges at the threshold, provided where the threshold row alone is not enough.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      {
        kind: "paragraph",
        text: "Where runway edge lights are provided, with the arrangement depending on the approach type and on whether the threshold is displaced.",
      },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "Position relative to the threshold, the arrangement of the row and of any wing bars, the colour — green — and the direction in which the lights show.",
      },
      { kind: "heading", title: "Runway end lights" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "A row of lights across the far end of the runway. It says where the usable surface stops, which matters most on a landing roll that is using the full length.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      { kind: "paragraph", text: "Where runway edge lights are provided." },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "Position at the runway end, the arrangement of the row, the colour — red, shown in the direction of the runway — and the coverage.",
      },
      { kind: "heading", title: "Runway centre line lights" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "Lights along the runway centre line, giving centreline guidance in visibility too poor for the edge lights to serve — they sit too far apart to hold a pilot on the centre line. They also carry distance-to-go information, by colour.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      {
        kind: "paragraph",
        text: "On precision approach runways in the more demanding categories, and on runways used for take-off in low visibility.",
      },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "Siting along the centre line, and a colour sequence read in the direction of landing: white over the greater part of the runway, alternating red and white over a further portion, then red over the final portion. The Annex also requires the electrical design to be such that a partial failure cannot produce a false distance-remaining indication — a lighting requirement that is really a circuit requirement, and one section 12 returns to.",
      },
      { kind: "heading", title: "Touchdown zone lights" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "Barrettes within the touchdown zone, arranged symmetrically on either side of the centre line. They give a pilot texture to judge height and alignment against through the flare, when the runway surface itself gives almost nothing.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      { kind: "paragraph", text: "On precision approach runways in the more demanding categories." },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "The arrangement in barrettes and their symmetry about the centre line, the extent of the pattern along the runway, the colour — white — and the coverage.",
      },
      { kind: "heading", title: "Rapid exit taxiway indicator lights" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "A group of lights near the runway centre line showing the distance remaining to the nearest rapid exit taxiway, so that deceleration can be managed to make the exit rather than overrun it.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      {
        kind: "paragraph",
        text: "Where a rapid exit taxiway is intended for use in low visibility, and runway occupancy time is the constraint being managed.",
      },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "Siting relative to the exit, the arrangement of the group, the colour — yellow — and the relationship to the taxiway centre line lighting that takes over beyond the exit.",
      },
      { kind: "heading", title: "Stopway and displaced threshold provisions" },
      { kind: "heading", level: 4, title: "What it is and what it tells the pilot" },
      {
        kind: "paragraph",
        text: "The two cases that confuse people. A stopway is a surface beyond the runway usable for deceleration in a rejected take-off but not for normal operations. A displaced threshold is a landing threshold set in from the physical runway end. Both need lighting that says plainly what the surface is not for.",
      },
      { kind: "heading", level: 4, title: "When it is required" },
      {
        kind: "paragraph",
        text: "Where a stopway is provided and the runway is used at night; and wherever a threshold is displaced.",
      },
      { kind: "heading", level: 4, title: "What the standard specifies about it" },
      {
        kind: "paragraph",
        text: "For a stopway, edge and end lights showing red in the direction of the runway, so the surface reads as not-runway. For a displaced threshold, the position of the threshold lights at the displaced threshold and how the surface before it is lit and from which direction it shows.",
      },
      {
        kind: "table",
        label: "Runway lighting systems by condition and colour",
        caption: "Table 3 — runway lighting systems, by condition and colour",
        headers: ["System", "What it conveys", "What triggers the requirement", "Colour shown"],
        rows: [
          ["Runway edge lights", "The lateral extent of the runway", "Use at night, or a precision approach runway", "Variable white, changing to yellow over the final portion in the direction of landing"],
          ["Threshold lights and wing bars", "Where the landing area begins", "Where runway edge lights are provided; arrangement varies with approach type and displacement", "Green, shown towards the approach"],
          ["Runway end lights", "Where the usable surface stops", "Where runway edge lights are provided", "Red, shown towards the runway"],
          ["Runway centre line lights", "Centreline guidance, and distance remaining by colour", "The more demanding precision approach categories, and take-off in low visibility", "White, then alternating red and white, then red, in the direction of landing"],
          ["Touchdown zone lights", "The touchdown area, for height and alignment through the flare", "The more demanding precision approach categories", "White"],
          ["Rapid exit taxiway indicator lights", "Distance remaining to the nearest rapid exit", "Rapid exits intended for use in low visibility", "Yellow"],
          ["Stopway lights", "That the surface is not runway", "Where a stopway is provided and the runway is used at night", "Red, shown towards the runway"],
        ],
      },
      {
        kind: "paragraph",
        text: "Which fitting form each of these takes — set into the surface or mounted above it — is a separate question from what the standard requires of the system: [inset and elevated fittings compared](/resources/inset-vs-elevated-airfield-lights).",
      },
    ],
  },
  {
    id: "taxiway-lighting",
    title: "Taxiway Lighting and Surface Guidance",
    blocks: [
      {
        kind: "paragraph",
        text: "Taxiway lighting reads best through the problem it exists to prevent. A runway incursion is an aircraft, vehicle or person on a runway without clearance, and most of the provisions in this part of the chapter are there to make the boundary between taxiway and runway unmistakable — by colour, by position, and in one case by a light a controller can switch off in front of you.",
      },
      { kind: "heading", title: "Taxiway centre line lights" },
      {
        kind: "paragraph",
        text: "Lights along the taxiway centre line, giving routing guidance from runway to stand and back again. The colour convention is the important part. Taxiway centre line lights show green, against the white and red of runway lighting, so that a pilot can tell at a glance which surface they are on. Where a taxiway centre line crosses a runway-holding position, the colour arrangement changes, to mark the boundary rather than carry the pilot smoothly across it.",
      },
      {
        kind: "paragraph",
        text: "Requirements attach to visibility conditions and to whether the taxiway is used at night. In low visibility operations the centre line lighting is the primary means of guidance, because edge lights alone cannot define a path precisely enough to follow.",
      },
      { kind: "heading", title: "Taxiway edge lights" },
      {
        kind: "paragraph",
        text: "Lights along the edges of the taxiway, showing blue. They define the taxiway's lateral extent as runway edge lights define the runway's. The Annex provides for edge lights where centre line lights are not provided, and in some circumstances alongside them. The practical distinction is that the two do different jobs: the centre line says where to go, the edge says how much room there is.",
      },
      { kind: "heading", title: "Runway-holding positions and stop bars" },
      {
        kind: "paragraph",
        text: "This is the most consequential item in the section. A runway-holding position is the point on a taxiway at which traffic must stop unless cleared to proceed further. A stop bar is a row of lights across the taxiway at that point, showing red towards the approaching aircraft — and, unlike almost everything else in the chapter, it is switchable.",
      },
      {
        kind: "paragraph",
        text: "That is the whole idea. The bar is extinguished to grant clearance onto the runway and illuminated to withhold it. A lit stop bar is an instruction not to proceed, and it carries that meaning whatever else has been heard on the radio. In low visibility, where a pilot may be unable to see the runway or judge their position on the manoeuvring area, it is the last unambiguous signal before a runway.",
      },
      {
        kind: "paragraph",
        text: "The Annex requires stop bars where a runway is used in the lower visibility conditions, and specifies their position at the holding position, the colour, the switching arrangement, and the switching relationship between the bar and the taxiway centre line lights beyond it — so that the two cannot give contradictory instructions.",
      },
      { kind: "heading", title: "Runway guard lights" },
      {
        kind: "paragraph",
        text: "Runway guard lights warn that a runway lies ahead. Readers conflate them with stop bars constantly, and the distinction is worth making plainly. A stop bar is an instruction: it is switchable, and when lit it means stop. Runway guard lights are a warning: they draw attention to the holding position itself, flashing yellow, and they convey no clearance either way.",
      },
      {
        kind: "paragraph",
        text: "A pilot who sees runway guard lights knows there is a runway ahead. A pilot who sees a lit stop bar knows not to cross it. The two are often provided at the same holding position and they are not alternatives to each other.",
      },
      {
        kind: "paragraph",
        text: "The Annex provides two configurations — one using pairs of lights either side of the taxiway, one using lights across it — and specifies where each is used, the colour, and the flashing characteristic.",
      },
      { kind: "heading", title: "Intermediate holding position lights" },
      {
        kind: "paragraph",
        text: "Where traffic has to hold at a point on the taxiway system that is not a runway-holding position — at the intersection of two taxiways, for instance — the Annex provides for lights marking that position, showing yellow. Brief in the chapter, but the colour distinction from the green of the route and the red of a stop bar is doing the same work as everywhere else in this section.",
      },
      { kind: "heading", title: "Other surface guidance provisions" },
      {
        kind: "paragraph",
        text: "The list above is not the whole of it, and presenting it as exhaustive would be misleading. The chapter also carries provisions for de-icing facility exit lights, for apron and aircraft stand lighting and the guidance provided at a stand, and for no-entry bars.",
      },
      {
        kind: "paragraph",
        text: "Beyond a point the Annex hands off: surface movement guidance and control is a subject in its own right, with separate ICAO guidance addressing how visual aids combine with procedures and with non-visual aids. Where a provision in this area looks thin in the Annex, that is usually because it is treated at length somewhere else.",
      },
    ],
  },
  {
    id: "glide-slope-indicators",
    title: "Visual Glide Slope Indicators",
    blocks: [
      { kind: "heading", title: "What a visual glide slope indicator does" },
      {
        kind: "paragraph",
        text: "A visual glide slope indicator gives a pilot approach slope guidance by colour, independently of any radio aid. It answers one question continuously: above, on, or below the correct slope?",
      },
      {
        kind: "paragraph",
        text: "The mechanism is a light unit whose beam is split, showing one colour above a set elevation and a different colour below it. A pilot flying along the boundary between the two sees the transition. Arrange several such units side by side, each set to a slightly different elevation, and the pattern of colours across the row reports position relative to the slope rather than merely which side of it the aircraft is on.",
      },
      {
        kind: "paragraph",
        text: "The guidance is there whether or not the runway has an instrument approach, and whether or not the aircraft is equipped to fly one. That independence is the point of the system.",
      },
      { kind: "heading", title: "PAPI and the abbreviated system" },
      {
        kind: "paragraph",
        text: "The Annex provides for four visual approach slope indicator systems. Two are in current use as standard systems: the precision approach path indicator, universally called PAPI, and its abbreviated form, APAPI.",
      },
      {
        kind: "paragraph",
        text: "A PAPI is a row of light units sited beside the runway, each set to a different elevation, so that the combination of colours seen across the row tells a pilot where they are relative to the approach slope. The abbreviated form uses fewer units and gives a coarser indication — fewer distinguishable patterns, and so less resolution about how far off the slope the aircraft is.",
      },
      {
        kind: "paragraph",
        text: "Where each is provided depends on the code number and on conditions the Annex lists, among them use by aeroplane types for which the guidance particularly matters, and terrain that can give a misleading visual impression of the approach slope. The unit arrangement is specified in the Annex. So are the setting angles, which are not reproduced here.",
      },
      { kind: "heading", title: "What the standard governs" },
      {
        kind: "paragraph",
        text: "Four categories of provision, which is the useful way to hold them.",
      },
      {
        kind: "paragraph",
        text: "Siting. Where the units sit relative to the runway, which side of the runway they are on, and their position relative to the threshold.",
      },
      {
        kind: "paragraph",
        text: "The obstacle protection surface. An obstacle protection surface is required to be established wherever a visual approach slope indicator system is intended. This is the provision most often missed: installing a system creates an obligation about the airspace in front of it, because guidance that leads an aircraft towards an obstacle is worse than no guidance at all.",
      },
      {
        kind: "paragraph",
        text: "The colour transition. The colours shown and the sharpness of the transition between them. A gradual transition would blur exactly the information the system exists to convey.",
      },
      {
        kind: "paragraph",
        text: "Consistency with the approach in use. The indication has to agree with the approach slope actually flown to that runway, including any instrument glide path. Two sources of slope information that disagree are a hazard, not redundancy.",
      },
      {
        kind: "paragraph",
        text: "The Annex also requires data about an installation to be made available as aerodrome data — including which side of the runway the units are on and the nominal approach slope. That is a Chapter 2 obligation rather than a Chapter 5 one, and it is why table 1 lists aerodrome data as bearing on lighting.",
      },
      { kind: "heading", title: "Systems no longer provided for as standard" },
      {
        kind: "paragraph",
        text: "A reader who learned this subject from an older text needs telling what has changed, and most pages will not tell them.",
      },
      {
        kind: "paragraph",
        text: "The Annex still defines four systems, including the two T-form ones — a T visual approach slope indicator system and its abbreviated form. But it carries a Recommended Practice that their use as standard visual approach slope indicator systems should have been discontinued as of 1 January 2020. In practice that leaves PAPI and its abbreviated form as the systems provided for new installations, while the T-form definitions remain in the document.",
      },
      {
        kind: "paragraph",
        text: "The distinction matters when reading a specification. A system can be defined in the Annex and still be one the Annex recommends against using as standard. And because it is a Recommended Practice rather than a Standard, states were urged rather than obliged — so installations remain in service, and section 3 explains why that is not a contradiction.",
      },
      {
        kind: "paragraph",
        text: "Earlier simple red-and-white indicator systems were removed from the Annex some years before that, which is why they appear in older training material but not in the current text.",
      },
    ],
  },
  {
    id: "signs-and-markers",
    title: "Signs, Markers and Markings",
    blocks: [
      {
        kind: "paragraph",
        text: "Short, because [airfield signs in detail](/resources/airfield-signs-guide) owns this subject. What follows is only what Annex 14 requires of signs, markers and markings, and how they relate to the lighting.",
      },
      { kind: "heading", title: "Mandatory instruction signs and information signs" },
      {
        kind: "paragraph",
        text: "The chapter divides signs into two families, and the colour convention is what separates them.",
      },
      {
        kind: "paragraph",
        text: "A mandatory instruction sign identifies a location beyond which an aircraft or vehicle shall not proceed without authorisation — a runway-holding position, most commonly. It carries a white inscription on a red background, and red is doing the same work here as it does on a stop bar.",
      },
      {
        kind: "paragraph",
        text: "An information sign is everything else: direction, location and destination signs, and the runway exit and distance signs. These carry black on yellow, or yellow on black for a location sign. Nothing on an information sign is an instruction; it says where a pilot is, or where a route leads.",
      },
      {
        kind: "paragraph",
        text: "Red means stop. Yellow means here is where you are. That is the whole convention, and it holds across the chapter.",
      },
      { kind: "heading", title: "What the standard governs about a sign" },
      {
        kind: "paragraph",
        text: "The same categories as for a light, with one addition. Whether the sign is required, and under which conditions. Where it goes, relative to the taxiway or runway and at what height. Its colours, by family as above. Its legend — what may appear on it and how the characters are formed, which is specified in an appendix rather than in the chapter. And whether it is illuminated or retroreflective, which turns on whether the aerodrome is used at night or in low visibility.",
      },
      {
        kind: "paragraph",
        text: "That last point ties signs back to lighting proper. An illuminated sign is part of the aeronautical ground lighting installation: fed from the same circuits, and subject to the same serviceability thinking as the lights themselves.",
      },
      { kind: "heading", title: "Runway distance remaining signs" },
      {
        kind: "paragraph",
        text: "This is the most recently changed lighting-adjacent requirement in the Annex, and it is worth dating precisely. A runway distance remaining sign tells a pilot on the runway how much usable length remains ahead.",
      },
      {
        kind: "paragraph",
        text: "Amendment 18 introduced provisions for these signs into Annex 14, Volume I. That amendment was adopted on 28 March 2025, became effective on 4 August 2025, and became applicable on 27 November 2025.",
      },
      {
        kind: "paragraph",
        text: "The sign itself is straightforward. The point is that anyone specifying signage against Annex 14 needs to know whether they are working from a text that contains these provisions. The ninth edition without Amendment 18 does not. A specification citing Annex 14 with no edition and no amendment named does not say which text is meant — and on this particular requirement, the difference is the whole provision.",
      },
      { kind: "heading", title: "Markers" },
      {
        kind: "paragraph",
        text: "Markers are used where a light or a sign is not appropriate — where the surface cannot carry a fitting, where the feature being denoted is unpaved, or where the information only needs to be available in daylight. The chapter provides for markers denoting unpaved runway and taxiway edges, boundaries, and areas under construction or otherwise unserviceable. The conditions calling for a marker rather than a light are mostly about whether the position is used at night and whether the surface can support an installation at all.",
      },
      { kind: "heading", title: "Markings, and how they work with lighting" },
      {
        kind: "paragraph",
        text: "Markings and lights carry overlapping information for different conditions, which is why the Annex treats them in one chapter rather than two. The same runway-holding position is painted on the surface, lit by a stop bar and runway guard lights, and signed. Three aids, one message, and three sets of conditions in which each is the one a pilot can actually use.",
      },
      {
        kind: "paragraph",
        text: "Designing the lighting without reference to the markings, or the reverse, produces an aerodrome where the information is inconsistent between day and night.",
      },
      {
        kind: "paragraph",
        text: "Amendment 18 reached this area too, with provisions on threshold marking for paved runways and on visual aids to denote temporary runway closures.",
      },
      {
        kind: "paragraph",
        text: "The sign families, their legends and their construction are covered in [airfield signs in detail](/resources/airfield-signs-guide).",
      },
    ],
  },
  {
    id: "light-characteristics",
    title: "Light Characteristics: Colour, Intensity and Beam Coverage",
    blocks: [
      {
        kind: "paragraph",
        text: "The appendices that specify colour and light performance are built almost entirely from tables and diagrams, none of which is reproduced here. What a reader needs is how those specifications are constructed and what to check against them — which is a better answer than a copied table in any case.",
      },
      { kind: "heading", title: "Colour" },
      { kind: "heading", level: 4, title: "What the appendix specifies" },
      {
        kind: "paragraph",
        text: "Aeronautical ground light colours are not specified as named colours. They are specified as bounded regions on a chromaticity diagram — the standard colour space in which any light source's colour can be plotted as a point. For each aviation colour, the appendix defines the boundaries of the region a compliant light's colour must fall inside. The same appendix covers the colours of markings, signs and panels, specified the same way for surface colours.",
      },
      { kind: "heading", level: 4, title: "Why it is specified that way" },
      {
        kind: "paragraph",
        text: "Because green is not a specification. A pilot has to identify a light unambiguously — green against white, red against yellow — at a distance, at an angle, through atmosphere, at any intensity setting, from any manufacturer's fitting, after years in service. A named colour cannot carry that. A bounded region in a colour space can, because it states exactly how far from the ideal a light may drift and still be the colour it claims to be. Pairs that must never be confused are given regions chosen to keep them apart.",
      },
      { kind: "heading", level: 4, title: "What to check when procuring" },
      {
        kind: "paragraph",
        text: "A fitting is compliant on colour because its measured chromaticity falls inside the specified region. That is a test result, not a description. So what to look for is the measurement: the chromaticity actually measured for that fitting, the conditions it was measured under, who measured it, and which region of which appendix it is compared against. A datasheet that states a colour name and nothing else has not made a compliance claim — it has made a description.",
      },
      { kind: "heading", title: "Intensity and brightness control" },
      { kind: "heading", level: 4, title: "What the appendix specifies" },
      {
        kind: "paragraph",
        text: "Lights are specified by intensity, and by the intensity settings a system must be able to provide. For each type of light the appendix sets out the intensity required of a new light, together with the arrangement of selectable settings the system has to offer. Brightness control is part of the specification, not an operator convenience.",
      },
      { kind: "heading", level: 4, title: "Why it is specified that way" },
      {
        kind: "paragraph",
        text: "Because the same light has to work in conditions that differ by orders of magnitude. A runway edge light must be visible against bright daylight haze and must not dazzle a pilot on a dark, clear night with nothing else lit nearby. No single output satisfies both. Selectable settings resolve it. The specification exists so that the step between settings is meaningful and consistent across an installation — if one system's lowest setting is another's middle one, a runway reads differently from one night to the next.",
      },
      { kind: "heading", level: 4, title: "What to check when procuring" },
      {
        kind: "paragraph",
        text: "Which intensity settings the fitting supports, and which its control system supports. Those are not the same question: a fitting capable of several outputs, connected to a regulator offering fewer, is limited by the regulator. Then whether a stated intensity is that of a new light or of one already in service, since the specification is written for a new one. Lamp technology bears directly on all of this, because an LED fitting produces colour and intensity differently from a filament lamp: [LED and halogen compared](/resources/led-vs-halogen-airfield-lights).",
      },
      { kind: "heading", title: "Beam coverage" },
      { kind: "heading", level: 4, title: "What the appendix specifies" },
      {
        kind: "paragraph",
        text: "Not a single intensity figure but a pattern of intensity across angles. For each type of light, the appendix specifies the intensity required within a defined envelope of horizontal and vertical angles around the beam axis — the isocandela approach, named for the contours of equal intensity that describe it. Each type of light has its own specified beam, because each is seen from a different range of directions.",
      },
      { kind: "heading", level: 4, title: "Why it is specified that way" },
      {
        kind: "paragraph",
        text: "Because a pilot's eye moves through a known envelope relative to each light, and a light is only useful where the eye actually is. A runway edge light is seen from a shallow angle far out and a steep one alongside. A touchdown zone light is seen almost from above. A light that is bright on the beam axis but falls away too quickly off it fails at exactly the moment it is needed, even though its peak intensity meets the figure. Specifying a pattern rather than a peak is what prevents that.",
      },
      { kind: "heading", level: 4, title: "What to check when procuring" },
      {
        kind: "paragraph",
        text: "That the fitting's photometric data is stated against the applicable beam coverage specification, named by light type, rather than as a peak intensity or a beam angle. That the data is independently verified rather than declared, and that the verification covers the fitting as it will be installed — lens, any filter, and the mounting. And that installed aiming is part of the conversation. A fitting with a compliant beam, aimed wrongly, puts the right pattern in the wrong place.",
      },
      {
        kind: "paragraph",
        text: "Amendment 18 reached this area as well, with provisions concerning the main beam average intensity of lights — the measure section 13 returns to when it defines what counts as a failed light.",
      },
    ],
  },
  {
    id: "electrical-systems",
    title: "Electrical Systems and Secondary Power",
    blocks: [
      { kind: "heading", title: "Why the Annex specifies the power supply at all" },
      {
        kind: "paragraph",
        text: "Because a lighting requirement that is met only while the mains holds up is not met. The level of operation a runway is approved for depends on its lighting being available. A precision approach in low visibility is flown on the understanding that the approach, runway and taxiway lighting will be lit when the aircraft arrives — not merely that it was installed at some point.",
      },
      {
        kind: "paragraph",
        text: "Availability is therefore specified alongside the lights themselves, in the chapter on electrical systems, rather than left to the designer of the installation. That is a different idea from reliability in the ordinary sense. The Annex is not asking for equipment that rarely fails. It is asking for an arrangement in which a failure of the normal supply does not take the lighting away.",
      },
      { kind: "heading", title: "Secondary power supply" },
      {
        kind: "paragraph",
        text: "The Annex requires a secondary power supply for aerodrome lighting, and what it requires scales with the operation. The principle is proportionality. A runway used only in good visibility by day needs less than one approved for a precision approach in the lowest permitted visibility, because the consequence of losing the lighting differs enormously between them. The requirement is written against the approach category and against the particular systems in use, with the more demanding operations attracting the more demanding provision.",
      },
      {
        kind: "paragraph",
        text: "The specified values — which systems, what provision, how quickly — are in the Annex. They are not published here, and that is not purely a copyright matter: they vary by system and by operating condition, and that variation is exactly why a reader needs the document rather than a number from a web page. A single figure quoted out of that structure would be wrong more often than right.",
      },
      { kind: "heading", title: "Switch-over time, and why it is the binding constraint" },
      {
        kind: "paragraph",
        text: "Switch-over time is the interval between the normal supply failing and the lighting being restored from the secondary supply. It is the concept that explains why aerodrome lighting power systems look the way they do.",
      },
      {
        kind: "paragraph",
        text: "The permitted interruption shortens as the approach category becomes more demanding. On a runway used in good visibility, an interruption of the length an office building would shrug off is acceptable — the pilot has the whole runway in sight and time to respond. On a runway approved for the lowest visibility operations, an interruption of that same length is not acceptable at all, because the pilot may be close to the surface with the lighting as their only reference, and there is no time to do anything about its absence.",
      },
      {
        kind: "paragraph",
        text: "Follow that through and the engineering follows with it. Short permitted interruptions rule out arrangements that have to start a generator and transfer load. They push an installation towards supplies already running, or towards storage that bridges the gap until a generator has picked up. The constraint is set by the operation; the equipment is chosen to meet it.",
      },
      { kind: "heading", title: "Circuit design and constant current regulation" },
      {
        kind: "paragraph",
        text: "Aeronautical ground lighting is conventionally fed on series circuits, in which a constant current regulator drives a fixed current around a loop and each fitting is coupled to that loop through its own transformer.",
      },
      {
        kind: "paragraph",
        text: "There are two reasons for the arrangement. A series loop delivers the same current to every fitting regardless of how far along the loop it sits, so a light at the far end of a long runway is as bright as one at the near end. And brightness control becomes a matter of changing the current in the loop, in defined steps, from one place — which is what the intensity settings in section 11 require.",
      },
      {
        kind: "paragraph",
        text: "Section 7 noted a provision that reads as a lighting requirement but is really a circuit requirement: the electrical design for runway centre line lights has to be such that a partial failure cannot produce a false distance-remaining indication. A circuit failing in alternate sections could leave a pilot reading the wrong colour pattern, and the Annex forecloses that at the design stage rather than in maintenance.",
      },
      {
        kind: "paragraph",
        text: "The equipment detail belongs elsewhere: [AGL circuits and constant current regulation](/resources/airfield-ground-lighting). The standards governing the regulators themselves are in section 14.",
      },
      { kind: "heading", title: "Monitoring" },
      {
        kind: "paragraph",
        text: "The Annex requires monitoring arrangements for lighting systems used for the more demanding operations. What monitoring is for is narrower than the word suggests. It is not diagnostics. It is knowing that a light, or part of a system, has failed before the next aircraft needs it — so that the operation can be restricted, or the crew told, rather than an aircraft arriving at a runway whose lighting is not what the pilot was led to expect.",
      },
      {
        kind: "paragraph",
        text: "That requirement is what makes the serviceability provisions in section 13 operable at all. A serviceability criterion is of no use to anyone who does not know which lights are out.",
      },
    ],
  },
  {
    id: "serviceability",
    title: "Serviceability, Maintenance and Monitoring",
    blocks: [
      { kind: "heading", title: "Maintenance is a requirement, not an afterthought" },
      {
        kind: "paragraph",
        text: "Annex 14, Volume I devotes a chapter to aerodrome maintenance, and visual aids have their own provisions within it. That surprises readers, so it is worth saying plainly: keeping the lighting serviceable is not a separate discipline that begins once the standard has been satisfied. It is part of what the standard requires.",
      },
      {
        kind: "paragraph",
        text: "The logic follows directly from section 12. If the operation a runway is approved for depends on its lighting being available, then it depends on the lighting working — not on the lighting having been installed correctly once. An installation that met every requirement on the day it was commissioned, and has lost a third of its lights since, does not meet them now.",
      },
      { kind: "heading", title: "Preventive maintenance and low-visibility operations" },
      {
        kind: "paragraph",
        text: "The chapter requires a system of preventive maintenance for visual aids. The word system is doing work there: not repairs as faults appear, but a planned regime, with inspection and intervention scheduled before failure rather than after it.",
      },
      {
        kind: "paragraph",
        text: "The requirement tightens for runways supporting the more demanding operations. A precision approach runway approved for low visibility operations attracts a more exacting regime than one used in good visibility by day — for the same reason the secondary power requirement does. The consequence of a failure is greater, and there is less margin for learning about it late.",
      },
      {
        kind: "paragraph",
        text: "The obligation is described here. The thresholds, intervals and serviceability levels themselves are specified values in the Annex and are not published on this page. Amendment 18 clarified the serviceability level for aerodrome lighting, which is a further reason to work from the current text rather than an older one.",
      },
      { kind: "heading", title: "What serviceability means for a lighting system" },
      {
        kind: "paragraph",
        text: "Here is the idea a reader needs, and the one almost no other page explains. Serviceability is defined at system level, not at fitting level. A system can be unserviceable with most of its lights working, and serviceable with several out. What decides it is which lights have failed, and where they sit relative to one another — because the information a pilot takes from a lighting system comes from its pattern, and a pattern degrades unevenly.",
      },
      {
        kind: "paragraph",
        text: "The structure of the rule follows from that. Failures scattered along a long row may leave the row still readable as a row. The same number of failures concentrated in one stretch can break the pattern in a way that misleads rather than merely dims. Failures disturbing a colour-coded sequence — the centre line distance-to-go coding from section 7 — are more consequential again, because they can tell a pilot something untrue rather than nothing.",
      },
      {
        kind: "paragraph",
        text: "There is also a definition of what counts as a failed light in the first place, and it is not simply a lamp that has stopped working. A light is deemed unserviceable when its main beam average intensity falls below a stated proportion of the value specified for it in the applicable beam coverage figure. A light that is lit, and visibly on, may already be unserviceable by that definition — which is why photometric measurement is part of the regime and visual inspection alone is not enough.",
      },
      { kind: "heading", title: "Why this shapes spares holding" },
      {
        kind: "paragraph",
        text: "That structure has a consequence worth drawing out, because it changes how an installation is provisioned and not merely how it is inspected. If serviceability depends on which lights are out, and for how long, then two things are operational requirements rather than procurement preferences.",
      },
      {
        kind: "paragraph",
        text: "The first is spares availability: a failed fitting that cannot be replaced because the part is not held is a failure that persists, and persistence is what turns individual failures into an unserviceable system. The second is restoration time: a regime is only as good as the interval between detecting a failure and clearing it.",
      },
      {
        kind: "paragraph",
        text: "So spares holding is a lighting requirement in substance, even though the Annex expresses it as a maintenance obligation rather than as a stock level. An operator who has read this chapter closely holds the fittings, lamps and replaceable parts for the systems whose failure would restrict the operation — [runway lights and spares](/products/runway-spares/runway-lights).",
      },
      { kind: "heading", title: "Records and reporting" },
      {
        kind: "paragraph",
        text: "Two obligations close the chapter. Records: what was inspected, what was measured, what was found and what was done — kept so that the regime can be shown to have been followed, and so that deterioration shows up as a trend rather than as a surprise.",
      },
      {
        kind: "paragraph",
        text: "Reporting: where a facility becomes unserviceable, the information has to reach the people whose decisions depend on it. That runs out through the aeronautical information arrangements rather than staying inside the maintenance organisation, and Amendment 18 added provisions on unserviceability signs to the visual side of the same problem.",
      },
    ],
  },
  {
    id: "other-regimes",
    title: "Annex 14 Against the FAA and IEC Regimes",
    blocks: [
      {
        kind: "paragraph",
        text: "Most writing treats ICAO, FAA and IEC references as interchangeable. They are not, and the difference is the thing a specifying engineer most needs from this page.",
      },
      { kind: "heading", title: "The division of labour" },
      {
        kind: "paragraph",
        text: "The idea in one paragraph, and it resolves most of the confusion a mixed tender creates.",
      },
      {
        kind: "paragraph",
        text: "ICAO specifies what the lighting must achieve. Annex 14 sets performance and siting requirements — which systems, where, what colour, what beam — for a state's regulation to adopt. It does not specify the equipment. There is no ICAO specification for a runway edge light fitting, no ICAO approval for a constant current regulator, and no ICAO certificate a manufacturer can hold.",
      },
      {
        kind: "paragraph",
        text: "The FAA and IEC regimes specify what the equipment must be, and how an installation is built and maintained. They operate a layer below the Annex — on the hardware, not on the aerodrome.",
      },
      {
        kind: "paragraph",
        text: "Once a reader has that, a specification citing Annex 14 alongside an FAA advisory circular and an IEC standard stops reading as contradictory. It is citing three layers of one stack.",
      },
      { kind: "heading", title: "The FAA regime" },
      {
        kind: "paragraph",
        text: "The FAA publishes two kinds of document that are cited worldwide, including at aerodromes with no connection to the United States.",
      },
      {
        kind: "paragraph",
        text: "Advisory circulars cover the design and installation of airport lighting systems — how a system is laid out, how it is wired, how it is commissioned. A separate numbered series covers equipment specifications: the fittings themselves, signs, constant current regulators, base and transformer assemblies, connectors, and the rest of the hardware an installation is made from. Items in that series carry designations with an L prefix, and those designations are what appear on datasheets and in tenders.",
      },
      {
        kind: "paragraph",
        text: "A fitting described by an L-designation is being described against an FAA equipment specification, not against Annex 14. That series is also why a specification can be precise about hardware in a way Annex 14 never is. Annex 14 says a runway edge light must show a particular colour within a particular beam envelope. An equipment specification says what the fitting shall be made of, how it shall be tested, and what it shall be interchangeable with.",
      },
      { kind: "heading", title: "The IEC regime" },
      {
        kind: "paragraph",
        text: "The International Electrotechnical Commission maintains standards for electrical installations for the lighting and beaconing of aerodromes, through a technical committee dedicated to that subject. The series covers installation design, power supplies, circuit components and testing.",
      },
      {
        kind: "paragraph",
        text: "Two parts matter most to a reader of this page. One covers power supplies for series circuits — the constant current regulators, and now the power electronic converter systems that have joined them. The other covers the maintenance of aeronautical ground lighting constant current series circuits, and is concerned principally with the safety of the people doing that maintenance rather than with the performance of the circuit.",
      },
      {
        kind: "paragraph",
        text: "One currency point, and it dates a great deal of published material. The standalone standard for constant current regulators was replaced in 2023 by a part of the aerodrome lighting installations series, and the older standard was withdrawn in October of that year. The replacement does more than renumber. It keeps updated requirements for the traditional regulator and adds requirements for power electronic converter systems, including systems designed specifically for LED fittings. A specification still citing the withdrawn number is citing a document that no longer exists — and on an LED installation, one that never addressed the equipment being bought.",
      },
      { kind: "heading", title: "Reading a specification that cites several" },
      {
        kind: "paragraph",
        text: "A tender referencing Annex 14, an FAA equipment specification and an IEC installation standard together is not necessarily inconsistent. The three address different layers, and all three may legitimately apply: what the lighting must achieve, what the equipment must be, and how the installation is built and maintained.",
      },
      {
        kind: "paragraph",
        text: "Where they appear to conflict, the state's own regulation governs — because that, and not the Annex, is what binds the aerodrome, as section 3 explains. A divergence between an FAA equipment specification and an IEC one is a matter for the designer and the regulator, working from what the national requirement actually says.",
      },
      {
        kind: "paragraph",
        text: "This page cannot resolve a specific conflict and does not try. What it can do is say which layer each document occupies, so that the question put to the designer is the right question.",
      },
      {
        kind: "table",
        label: "The four layers governing aerodrome lighting",
        caption: "Table 4 — the four layers",
        headers: ["Regime", "Issuing body", "What layer it governs", "How it is typically cited"],
        rows: [
          ["Annex 14, Volume I", "ICAO", "What the lighting must achieve: which systems, where, what colour, what beam", "By annex and volume — ideally with the edition and amendment named"],
          ["National regulation", "The state's civil aviation authority", "What actually binds the aerodrome, developed from the SARPs, together with any notified differences", "By the regulation's own reference; in India, by CAR section, series and part"],
          ["Equipment specifications", "The FAA", "What the hardware must be: fittings, signs, regulators, base assemblies, connectors", "By advisory circular for design and installation, and by L-prefixed designation for equipment"],
          ["Installation standards", "The IEC", "How the installation is designed, powered, tested and maintained", "By series and part — check the part cited has not been superseded"],
        ],
      },
    ],
  },
  {
    id: "india",
    title: "How Annex 14 Applies in India",
    blocks: [
      {
        kind: "paragraph",
        text: "Almost everything written about Annex 14 online reads as though the Annex itself were the operative document. For an Indian airport engineer or supplier it is not, and knowing the actual chain is the practical answer to the question most readers arrive with.",
      },
      { kind: "diagram", name: "regulatory-chain" },
      { kind: "heading", title: "The chain from the Convention to an Indian aerodrome" },
      {
        kind: "paragraph",
        text: "Annex 14 contains Standards and Recommended Practices adopted under the Convention on International Civil Aviation. India is a contracting state, so those SARPs are commitments India has made.",
      },
      {
        kind: "paragraph",
        text: "India gives them effect through its own law. The Aircraft Act 1934 and the Aircraft Rules 1937 are the primary legislation, with the aerodrome provisions in Part XI of the Rules. The detail — the design criteria, the licensing requirements, the standards an aerodrome is measured against — sits in the Civil Aviation Requirements issued by the Directorate General of Civil Aviation, which are developed from the ICAO SARPs.",
      },
      {
        kind: "paragraph",
        text: "So the chain has four links, and only the lower ones bind an aerodrome operator. The Convention binds India. Annex 14 states what India agreed to. The Aircraft Act and Rules give it legal effect. The CARs are what an operator is actually held to, and the aerodrome manual is where the operator's own commitments are recorded.",
      },
      {
        kind: "paragraph",
        text: "An Indian airport engineer reading Annex 14 is reading the source of their requirements, not the requirements themselves.",
      },
      { kind: "heading", title: "Aerodrome licensing" },
      {
        kind: "paragraph",
        text: "The Aircraft Rules provide for the licensing of aerodromes. Rule 78 is the licensing provision: an aerodrome must be licensed or approved by the DGCA to be used as a regular place of landing and departure, and a licence may be granted for public use or for private use. Rule 80 provides that an application for a licence is made to the DGCA in the form specified, accompanied by the aerodrome manual. Rule 81 provides that the licensee maintains that manual, in the specified form and with the particulars the rule requires, and that a copy or specified part of it is made available as the DGCA directs.",
      },
      {
        kind: "paragraph",
        text: "That is the framework. How an application is prepared, what an inspection looks for, how a licence is renewed, and what follows if a condition is not met are procedural questions this page does not answer. They are answered by the DGCA, by the CARs, and by the aerodrome's own manual.",
      },
      { kind: "heading", title: "Which CAR holds the design criteria" },
      {
        kind: "paragraph",
        text: "Two series of the CARs matter here, and they are easy to confuse.",
      },
      {
        kind: "paragraph",
        text: "Aerodrome design criteria sit in CAR Section 4, Series B, Part I, covering aerodrome design and operations. This is where the aerodrome reference code lives in the Indian framework — a DGCA public-use licence states the code the aerodrome meets as defined there, which is the clearest illustration on this page of a SARP arriving as a binding requirement.",
      },
      {
        kind: "paragraph",
        text: "Licensing requirements sit separately, in CAR Section 4, Series F, Part I, covering the requirements for issue of an aerodrome licence.",
      },
      {
        kind: "paragraph",
        text: "CAR numbering changes, and revisions are issued against individual parts. Anyone citing a CAR in a specification should check the current series, part and revision against the DGCA's own index rather than against any secondary source — this page included.",
      },
      { kind: "heading", title: "What a licence actually obliges" },
      {
        kind: "paragraph",
        text: "A licence is not a certificate that an aerodrome was once built correctly. It carries continuing conditions. The general conditions require the licensee to ensure that the aerodrome's facilities, equipment, services and procedures are operated and maintained properly and efficiently, in accordance with the aerodrome manual submitted to the DGCA, the applicable standards set out in the CARs, and the conditions specified in the licence itself.",
      },
      {
        kind: "paragraph",
        text: "For a lighting reader, that sentence is the whole point of section 13. The aerodrome manual is where the operator's own lighting and maintenance commitments live — the inspection regime, the serviceability standards applied, the restoration arrangements. Those commitments then become enforceable as licence conditions. An operator who writes an ambitious maintenance regime into the manual has made it binding on themselves.",
      },
      { kind: "heading", title: "Military and defence aerodromes" },
      {
        kind: "paragraph",
        text: "DGCA civil aerodrome licensing is not the route for military airfields. Indian military airfields are operated by the armed forces — most by the Indian Air Force, some by the Indian Navy — under the Ministry of Defence, with their own requirements and their own authority. A reader should not assume that DGCA licensing covers an air force station, because it does not.",
      },
      {
        kind: "paragraph",
        text: "One qualification, and it matters commercially. Where a defence aerodrome is used for scheduled air transport services — the civil enclave arrangement common in India — a Ministry of Civil Aviation notification of February 2017 required aerodromes, defence aerodromes included, to be licensed for those services from the end of that year. So the civil framework reaches parts of some defence aerodromes without governing the airfield as a whole.",
      },
      {
        kind: "paragraph",
        text: "What the armed forces' own airfield lighting requirements are is not public in the way the CARs are, and this page does not characterise them.",
      },
      { kind: "heading", title: "How the current framework came about" },
      {
        kind: "paragraph",
        text: "One paragraph of context, because it explains why the structure looks as it does. Aerodrome licensing provisions have existed in India since 1956, when the Rules provided for licensing a place other than a Government aerodrome used as a regular place of landing and departure. An ICAO amendment to Annex 14, Volume I adopted in 2001 required the certification of aerodromes, and drove the changes that produced the present framework — with aerodromes used for international operations required to be certified by November 2003. A dedicated aerodrome standards directorate was established within the DGCA to carry out the oversight that followed.",
      },
      {
        kind: "table",
        label: "The regulatory chain to an Indian aerodrome",
        caption: "Table 5 — the chain to an Indian aerodrome",
        headers: ["Layer", "Document", "Issuing body", "What it governs"],
        rows: [
          ["The treaty", "Convention on International Civil Aviation", "The contracting states", "The framework under which SARPs are adopted. Binds states"],
          ["The international standard", "Annex 14, Volume I", "ICAO", "What aerodrome lighting must achieve, as agreed internationally. Binds states, not operators"],
          ["Primary legislation", "Aircraft Act 1934 and Aircraft Rules 1937, Part XI", "Government of India", "Gives the SARPs legal effect in India, and provides for aerodrome licensing"],
          ["Design criteria", "CAR Section 4, Series B, Part I — aerodrome design and operations", "DGCA", "The criteria an Indian aerodrome is designed and measured to, including the reference code"],
          ["Licensing requirements", "CAR Section 4, Series F, Part I — requirements for issue of an aerodrome licence", "DGCA", "What an aerodrome must satisfy in order to hold a licence"],
          ["The operator's own commitments", "The aerodrome manual", "The operator, accepted by the DGCA", "The regime the operator is held to as a condition of the licence"],
        ],
      },
    ],
  },
  {
    id: "capability",
    title: "Supply and Support Capability",
    blocks: [
      { kind: "heading", title: "What Jetsys supplies into aerodrome lighting" },
      {
        kind: "paragraph",
        text: "Jetsys Defence supplies runway lights, airfield signage and the associated spares. That is stated to that extent and no further. What is deliberately absent is any claim about which specification a particular fitting conforms to — because section 11 set out what such a claim has to rest on, and this is not the place to undercut it.",
      },
      { kind: "heading", title: "Related pages" },
      {
        kind: "paragraph",
        text: "For the fittings and the spares that go with them: [runway lights](/products/runway-spares/runway-lights). For airfield signage: [airfield signage](/products/runway-spares/signbords). For how an aeronautical ground lighting installation is actually put together, as distinct from what the standard requires of it: [airfield ground lighting](/resources/airfield-ground-lighting).",
      },
    ],
  },
];

// Rendered after the sixteen numbered sections but deliberately kept out of the
// "On this page" list, which carries the numbered sections only. The page ends
// on the last answer: no closing section, no summary, no CTA.
export const faqSection: ArticleSection = {
  id: "faqs",
  title: "Frequently Asked Questions",
  blocks: [
    {
      kind: "faq",
      entries: [
        {
          question: "What is ICAO Annex 14?",
          answer: "ICAO Annex 14 is the annex to the Convention on International Civil Aviation that sets international Standards and Recommended Practices for aerodromes. It is published in two volumes: Volume I covers aerodrome design and operations, including the visual aids chapter in which aerodrome lighting is specified, and Volume II covers heliports. [What ICAO Annex 14 is](#what-is-annex-14) sets out what it contains and where lighting sits within it.",
        },
        {
          question: "Does ICAO Annex 14 apply to my aerodrome?",
          answer: "Not directly. Annex 14 contains Standards and Recommended Practices adopted under the Convention, and they bind contracting states rather than aerodrome operators. What applies to a particular aerodrome is the national regulation its state has made from those SARPs, together with any differences that state has notified to ICAO. The Annex says what was agreed internationally; the state's own regulation says what applies on the ground. [Standards, Recommended Practices and notified differences](#sarps) explains the mechanism.",
        },
        {
          question: "Which edition of Annex 14 is current?",
          answer: "The current text is the ninth edition of Annex 14, Volume I, published in July 2022, incorporating Amendment 18, which became applicable on 27 November 2025. Three corrigenda have been issued against that edition, the most recent dated 8 June 2026. This answer is current as at 26 November 2026 and should be re-checked before it is relied on. [How Annex 14, Volume I is structured](#structure) explains how editions, amendments and corrigenda work.",
        },
        {
          question: "What does Annex 14 require for runway lighting?",
          answer: "Conditionally — which is the answer, not an evasion. Annex 14 does not require a fixed set of lighting on every runway. What is required depends on the type of approach flown to the runway end, on the aerodrome reference code, and on the operating conditions the runway is approved for. The systems the chapter covers include runway edge, threshold, end, centre line and touchdown zone lights, and rapid exit taxiway indicator lights. [Runway lighting](#runway-lighting) takes each in turn.",
        },
        {
          question: "What is the aerodrome reference code?",
          answer: "The aerodrome reference code is a two-element code — a number and a letter — that classifies an aerodrome by the aeroplanes it is designed to serve. The number relates to reference field length; the letter relates to wingspan and outer main gear wheel span. Together with the type of approach, the code determines which visual aids are required. [The aerodrome reference code](#reference-code) sets out the causal chain.",
        },
        {
          question: "What is the difference between a Standard and a Recommended Practice?",
          answer: "A Standard is a specification that contracting states undertake to conform to, with notification to ICAO compulsory where conformity proves impracticable. A Recommended Practice is one that states undertake to endeavour to conform to, and differences from it are not notifiable under the same obligation. Conform, against endeavour to conform. [Standards, Recommended Practices and notified differences](#sarps) explains why the distinction changes how a provision reads.",
        },
        {
          question: "Does Annex 14 specify the lighting equipment itself?",
          answer: "No. Annex 14 specifies what the lighting must achieve and where it goes — which systems, under what conditions, in what colour, with what beam coverage. It does not specify the fittings, the signs, the regulators or the connectors. Those sit in the FAA equipment specifications and the IEC installation standards, which is why a tender may legitimately cite several documents together without being inconsistent. [Annex 14 against the FAA and IEC regimes](#other-regimes) sets out the layers.",
        },
        {
          question: "What is PAPI, and what does Annex 14 say about it?",
          answer: "PAPI is the precision approach path indicator: a row of light units beside the runway, each set to a different elevation, so that the pattern of colours a pilot sees reports their position relative to the approach slope. Annex 14 governs its siting, the obstacle protection surface that must be established where such a system is provided, the colour transition, and consistency with the approach slope in use. [Visual glide slope indicators](#glide-slope-indicators) covers it.",
        },
        {
          question: "What does Annex 14 require about maintaining aerodrome lighting?",
          answer: "A system of preventive maintenance is required for visual aids, and the requirement tightens for runways supporting the more demanding operations. The idea that matters is that serviceability is assessed at system level rather than per fitting: a lighting system can be unserviceable with most of its lights working, depending on which have failed and where they sit. [Serviceability, maintenance and monitoring](#serviceability) explains how that is structured, and what it means for spares.",
        },
        {
          question: "How does ICAO Annex 14 apply in India?",
          answer: "Through Indian law rather than directly. The Aircraft Act 1934 and the Aircraft Rules 1937 give the SARPs legal effect, and the DGCA's Civil Aviation Requirements carry the design and licensing criteria an aerodrome is actually held to. The aerodrome manual then carries the operator's own commitments, enforceable as conditions of the licence. [How Annex 14 applies in India](#india) follows the whole chain.",
        },
      ],
    },
  ],
};
