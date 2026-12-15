import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "Aircraft Hydraulic System Servicing: Fluids and Cleanliness | Jetsys Defence";
export const metaDescription = "Aircraft hydraulic system servicing explained — the three fluid families and why they cannot be mixed, cleanliness classes to AS4059, filtration, flushing and bleeding.";
export const title = "Aircraft Hydraulic System Servicing: Fluids, Cleanliness and Flushing";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "Aircraft Hydraulic System Servicing";

export const datePublished = "2026-12-14";
export const dateModified = "2026-12-15";

export const introduction = [
  "Aircraft hydraulic system servicing turns on two questions, and everything else follows from them: which fluid is in the system, and how clean that fluid has to be. Answer both and the equipment, the procedure and the acceptance criteria all fall out of them. Leave either open and no specification can be written, because a supplier cannot infer either one.",
  "Then the part a maintenance reader already half suspects. The servicing rig is among the commonest routes by which contamination enters an aircraft hydraulic system. The [hydraulic servicing trolley](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley) that exists to protect the system is frequently the thing degrading it — and nobody finds out unless somebody measures what comes out of the coupling.",
];

export const sections: ArticleSection[] = [
  {
    id: "what-it-covers",
    title: "What aircraft hydraulic system servicing covers",
    blocks: [
      {
        kind: "paragraph",
        text: "Six distinct operations get collapsed into one phrase, and each makes a different demand of the equipment.",
      },
      { kind: "heading", title: "Replenishment and top-up" },
      {
        kind: "paragraph",
        text: "Adding fluid to bring a reservoir to its correct level. Needs volume, clean delivery and a controlled rate; needs almost no pressure.",
      },
      { kind: "heading", title: "Bleeding and de-aeration" },
      {
        kind: "paragraph",
        text: "Removing entrained air after a system has been opened. Needs low, steady flow and delivery that does not itself aerate the fluid.",
      },
      { kind: "heading", title: "Flushing" },
      {
        kind: "paragraph",
        text: "Circulating fluid through the system to carry contamination out of it. Needs high flow and the ability to sustain it, which is a different machine from one that fills a reservoir.",
      },
      { kind: "heading", title: "Pressure and functional testing" },
      {
        kind: "paragraph",
        text: "Pressurising a system or a component to verify operation. Needs controlled pressure, a controlled ramp rate, measurement, and relief protection.",
      },
      { kind: "heading", title: "Fluid sampling" },
      {
        kind: "paragraph",
        text: "Drawing a representative sample for particle counting or condition analysis. Needs a sample point in the right place and a method that does not contaminate the sample on its way out.",
      },
      { kind: "heading", title: "Draining and fluid change" },
      {
        kind: "paragraph",
        text: "Removing the charge, with containment, measurement of what came out, and disposal.",
      },
      {
        kind: "paragraph",
        text: "What organises this page is that the six pull in different directions, and equipment specified around one of them performs the others badly or not at all. Replenishment wants volume and cleanliness. Testing wants pressure, flow control and instrumentation. Flushing wants both, plus enough velocity to lift debris off the wall of a pipe rather than slide past it. A [hydraulic maintenance trolley](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/hydraulic-maintenance-trolley) built for day-to-day line replenishment is not a test stand, and specifying one as though it were the other is the most expensive error available in this category — because it surfaces only when the equipment is on site and the job it was bought for cannot be done with it.",
      },
    ],
  },
  {
    id: "fluid-families",
    title: "The three fluid families",
    blocks: [
      {
        kind: "paragraph",
        text: "Three families. The specification number matters more than the name, because the name does not identify the fluid.",
      },
      { kind: "heading", title: "Mineral base — MIL-PRF-5606" },
      {
        kind: "paragraph",
        text: "The long-serving petroleum-base fluid for aircraft, missile and ordnance hydraulic systems, specified across a wide low-temperature range and carrying NATO code H-515 and military symbol OHA. It is excellent at low temperature and it is flammable, and that single deficiency drove everything that came after it. One point that belongs here and rarely appears elsewhere: MIL-PRF-5606 is inactive for new design, and the specification is itself marked as superseded by MIL-PRF-87257 or MIL-PRF-83282. It remains valid for use and a great deal of it is still in service, but a new design does not specify it — so finding it on a drawing tells you something about the vintage of the system.",
      },
      { kind: "heading", title: "Synthetic hydrocarbon, fire resistant — MIL-PRF-83282 and MIL-PRF-87257" },
      {
        kind: "paragraph",
        text: "MIL-PRF-83282 was developed as a direct replacement for 5606: compatible with 5606 and with the materials of 5606 systems, and equivalent or better on effectively every physical property except low-temperature viscosity. That one shortfall is what MIL-PRF-87257 was introduced to address, as a fire-resistant synthetic hydrocarbon fluid specified for low-temperature service and carrying NATO code H-538. The compatibility here is not incidental, it is a specified requirement: 87257 has to be miscible with 5606 and 83282 in all proportions across its temperature range, without forming gums, sludges or insoluble material. Two further hydrocarbon-base fluids, MIL-PRF-6083 and MIL-PRF-46170, sit inside the same miscibility group.",
      },
      { kind: "heading", title: "Phosphate ester — to SAE AS1241" },
      {
        kind: "paragraph",
        text: "The fire-resistant route taken by civil transport rather than by the military. It is a different chemistry altogether, and its adoption is the reason hydraulic fluid fires on large civil aircraft largely stopped being a category of accident.",
      },
      { kind: "heading", title: "The colour trap" },
      {
        kind: "paragraph",
        text: "This sits here as an operational hazard rather than as a curiosity. Mineral and synthetic hydrocarbon fluids are both red. Colour distinguishes phosphate ester, which is purple, and it does not distinguish 5606 from 83282 — two fluids on the same side of the compatibility divide with different fire properties and different approved applications. A technician identifying fluid by looking at it can tell which world a system belongs to and cannot tell which fluid is in it. Identification comes from the aircraft maintenance manual and the drum documentation, never from the colour of what comes out of the drain.",
      },
      { kind: "heading", title: "One consequence for revision control" },
      {
        kind: "paragraph",
        text: "Each of these specifications is live and periodically revised — MIL-PRF-5606 is at revision J, and MIL-PRF-87257 has moved through several revisions in recent years. A servicing instruction that names a fluid without naming a revision has left something open, so a specification should carry the number, the revision, and the date the revision was checked.",
      },
    ],
  },
  {
    id: "compatibility",
    title: "The compatibility divide",
    blocks: [
      {
        kind: "paragraph",
        text: "There are two worlds, not three, and every later section on this page refers back to that.",
      },
      { kind: "heading", title: "The hydrocarbon world" },
      {
        kind: "paragraph",
        text: "Mineral and synthetic hydrocarbon fluids share a compatibility world. The seals, hoses, paints and system materials designed around one accept the other, which is precisely why MIL-PRF-83282 could be introduced as a direct substitution into systems built for 5606 rather than as a new system design. The miscibility is specified rather than merely observed: a fluid in this group has to mix with the others in all proportions across the temperature range without forming gums, sludges or insolubles.",
      },
      { kind: "heading", title: "The phosphate ester world" },
      {
        kind: "paragraph",
        text: "Separate entirely. Different elastomers, because seal compounds that tolerate hydrocarbon fluid are attacked by phosphate ester and the reverse. Different paints and surface finishes, because phosphate ester lifts coatings that hydrocarbon fluid leaves alone. Different handling and personal protection requirements, because the fluid is more aggressive to skin and to the materials around the work.",
      },
      { kind: "heading", title: "The consequence, stated once" },
      {
        kind: "paragraph",
        text: "Converting a system from one world to the other was judged prohibitive precisely because every elastomeric seal in the system has to change. That judgement is the measure of how real the divide is — it is cheaper to live with two fluid types across a fleet than to convert one aircraft.",
      },
      {
        kind: "paragraph",
        text: "Which gives the point this page exists to make. A cross-fill is not a fluid problem that can be flushed away. Draining and flushing removes the fluid; it does not undo what the fluid did. The seals have already been in contact with it, and an elastomer that has begun to swell or harden does not recover when the fluid leaves. A cross-fill is therefore a seal replacement across the system, and it is discovered once the seals start to behave — soft, swollen and weeping, or hardened and leaking — rather than at the moment of the error. The gap between the mistake and the symptom is what makes it expensive.",
      },
      { kind: "heading", title: "Two things that get confused, separated" },
      {
        kind: "paragraph",
        text: "Substitution within a family is an engineering decision: putting 83282 into a system designed for 5606 is a change made by the aircraft's design authority, recorded in its maintenance manual, and carried out against an approved instruction. Mixing across the divide is not a decision anyone makes. It is an error, and no manual authorises it.",
      },
      {
        kind: "paragraph",
        text: "Which is why the rest of this page treats the divide as a hard boundary rather than as a caution. The equipment controls in the next section, the coupling and keying controls later on, and the first entry in the common mistakes list all exist to make the error physically difficult — because a control that depends on someone reading a label correctly at three in the morning is not a control.",
      },
      { kind: "diagram", name: "compatibility-divide" },
    ],
  },
  {
    id: "dedicated",
    title: "Why one trolley cannot serve both worlds",
    blocks: [
      {
        kind: "paragraph",
        text: "The procurement consequence of the compatibility divide, and the section that bears most directly on anyone about to buy.",
      },
      {
        kind: "paragraph",
        text: "Fluid-wetted parts retain fluid. A reservoir does not empty. Neither does a pump, a filter housing, a manifold, a gauge line, or several metres of hose. Drain a trolley and a measurable volume stays behind in low points, dead legs and on wetted surfaces — and that residue meets whatever goes in next.",
      },
      {
        kind: "paragraph",
        text: "The equipment's own seals belong to one world. Everything true of the aircraft's elastomers is true of the rig's. A unit built for hydrocarbon fluid carries hydrocarbon-compatible seals throughout — pump, valves, couplings, hose liners — and running phosphate ester through it attacks them from the inside while the outside looks entirely normal.",
      },
      {
        kind: "paragraph",
        text: "The controls that work are physical. Labelling, dedicated couplings that will not mate across types, colour coding, and physical segregation of the equipment itself. The controls that fail are procedural, because procedure depends on attention, and attention is what a night shift is short of.",
      },
      {
        kind: "paragraph",
        text: "Where a fleet spans the divide, the answer is dedicated equipment rather than a changeover procedure: one rig per fluid world, marked, and kept apart. Jetsys Defence builds its hydraulic servicing equipment as separate models per fluid family for this reason, so that the segregation sits in the hardware rather than in the paperwork. A [mobile hydraulic servicing trolley](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/mobile-hydraulic-servicing-trolley) is specified and built to one fluid world, and the wider range of [hydraulic ground support equipment](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/hydraulic-ground-support-equipment) follows the same division.",
      },
      {
        kind: "paragraph",
        text: "The honest counter-case. A changeover regime can be written, and it is worth stating what it costs rather than pretending it is impossible. It involves a full drain, multiple flushes with the incoming fluid, replacement of every elastomeric seal in the equipment, and verification by sampling before the rig goes near an aircraft. That is a workshop operation measured in days rather than a turnaround activity, and it has to be evidenced each time it is done. For most operators a second trolley costs less than running the regime even once a year — and a great deal less than one cross-fill, which is a seal replacement across an aircraft system plus the investigation that follows it.",
      },
    ],
  },
  {
    id: "cleanliness",
    title: "Fluid cleanliness and how it is classified",
    blocks: [
      {
        kind: "paragraph",
        text: "The second of the two governing questions, and the one that decides whether a specification means anything at all.",
      },
      { kind: "heading", title: "Why particulate matters in aerospace hydraulics specifically" },
      {
        kind: "paragraph",
        text: "Servo valve spool clearances are measured in microns, and a particle that bridges a clearance either jams the spool or erodes the land it passes over. Pump wear generates its own particles, so contamination is self-propagating once it has started. And the particles that do the damage are smaller than the eye can resolve — fluid that looks clear in a jar can be well outside class. Visual inspection tells you about water and gross debris, and nothing whatever about the size range that matters.",
      },
      {
        kind: "paragraph",
        text: "The aerospace classification is SAE AS4059, Aerospace Fluid Power — Contamination Classification for Hydraulic Fluids, issued by the A-6C1 Fluids and Contamination Control Committee and first published in 1988. Revision F was reaffirmed on 5 May 2020, prepared to take in international comment and principally to simplify the coding system; it also shifted the title from cleanliness classification to contamination classification. A revision G has since been issued, adding a note on the non-applicability of an ISO statistical check to new clean fluid — which bears directly on the next section, because new fluid is exactly what arrives in a drum.",
      },
      { kind: "heading", title: "Its relationship to NAS 1638" },
      {
        kind: "paragraph",
        text: "The AS4059 classes are based on NAS 1638, which is still widely cited on drawings and in maintenance manuals and will keep appearing on legacy documentation indefinitely. AS4059 defines the conversion from NAS 1638 class specifications to its own and explains where the two differ. One thing does not carry across: NAS 1638 classes based on the weight of particles are not applicable to the AS4059 classes and are not included in them. A drawing citing a weight-based class has to be resolved rather than converted.",
      },
      {
        kind: "paragraph",
        text: "ISO 4406 sits alongside both. It is the general fluid power cleanliness code rather than the aerospace one, and it is what an industrial filtration supplier will quote by default. It is not wrong; it is a different scheme. A specification that mixes schemes without saying which governs has created an argument for commissioning to have.",
      },
      {
        kind: "paragraph",
        text: "What a class actually expresses is a maximum permitted particle count within defined size ranges, per unit volume of fluid. That is the whole of the concept. The figures — the size ranges, the counts, the codes and the conversion tables — belong to the standards and are not reproduced here. Anyone who needs the numbers needs a controlled copy of the document rather than a web page, and anyone writing a contract against them needs the current revision of it.",
      },
      { kind: "heading", title: "The practical point" },
      {
        kind: "paragraph",
        text: "A specification stating that fluid will be \"clean\", or \"filtered\", or \"to aerospace standard\" has said nothing that can be tested. One naming the standard, the revision and the class has said everything, and has made the requirement measurable at the coupling by somebody who was not in the room when it was written. That is the whole of the difference.",
      },
    ],
  },
  {
    id: "trolley-contamination",
    title: "The servicing trolley as a contamination source",
    blocks: [
      {
        kind: "paragraph",
        text: "The rig exists to protect the aircraft, and it is routinely the thing that contaminates it. Six routes, in rough order of how often they are the cause.",
      },
      {
        kind: "paragraph",
        text: "New fluid from a drum is not clean to aircraft class. This surprises people and it should not. Delivered cleanliness and required cleanliness are two different numbers set by two different considerations: the fluid specification governs what a supplier has to deliver, and the aircraft system governs what the system will tolerate. The second is usually tighter. Fluid is also handled, decanted and transferred between drum and reservoir, and every one of those steps is an opportunity. New fluid is a starting point for conditioning, not a finishing point.",
      },
      {
        kind: "paragraph",
        text: "Reservoir ingress. Breathers, filler caps and filler necks are openings, and a vented reservoir breathes dust and moisture in and out with every temperature cycle in the hangar. A reservoir topped up with the cap off for ten minutes has taken in more than the top-up contributed.",
      },
      {
        kind: "paragraph",
        text: "Hoses. Stored uncapped, dragged across a ramp, coiled while wet, left in the sun, or lying on the floor between uses. The inside of a hose is part of the fluid path, and it is the part nobody inspects.",
      },
      {
        kind: "paragraph",
        text: "Couplings connected with dust on the face. The coupling face is the last surface the fluid passes before it enters the aircraft. Whatever is on it goes in with the fluid.",
      },
      {
        kind: "paragraph",
        text: "Fluid left in the rig between uses, degrading. The section on fluid condition handles this properly, because it is a distinct problem rather than a variant of the others.",
      },
      {
        kind: "paragraph",
        text: "Filters past their life, or in bypass. A filter beyond its service life is a restriction. A filter in bypass is not a filter at all, and what makes bypass dangerous is that the rig reports entirely normal flow and pressure throughout.",
      },
      {
        kind: "paragraph",
        text: "The test that settles all of it. The fluid leaving the trolley has to be cleaner than the class the aircraft system requires — not equal to it, cleaner than it, because the system itself contributes particles once the fluid is inside. If nobody has measured what comes out of the coupling then nobody knows, and the assumption almost always runs the optimistic way: the rig is taken to be clean because it was clean at commissioning, which may have been several years and several fluid batches ago.",
      },
    ],
  },
  {
    id: "filtration",
    title: "Filtration on the equipment",
    blocks: [
      {
        kind: "paragraph",
        text: "What actually delivers the cleanliness class, as distinct from what is printed on the datasheet.",
      },
      { kind: "heading", title: "Filter position" },
      {
        kind: "paragraph",
        text: "On the outlet, on a recirculating loop, or both — and each does a different job. An outlet filter catches what the rig is about to deliver and nothing else; it protects the aircraft on that delivery and does nothing about the state of the reservoir behind it. A recirculating loop cleans the rig's own charge over time, with no aircraft connected, and so conditions fluid before it is needed. Both together is the arrangement that lets a rig hold a class rather than achieve one momentarily.",
      },
      { kind: "heading", title: "Rating and efficiency" },
      {
        kind: "paragraph",
        text: "A filter is specified by how reliably it captures a given particle size, not by a single micron figure. The same element can be described by two very different numbers depending on the capture ratio chosen, which is why a bare micron rating is a marketing figure rather than an engineering one. What matters is the rating at a stated efficiency, and whether it was established by a recognised test method.",
      },
      { kind: "heading", title: "Differential pressure indication" },
      {
        kind: "paragraph",
        text: "A filter reports its loading through the pressure drop across it, and that indication has to be readable where and when somebody is actually using the equipment — not behind a panel, not only at one specific flow rate, and not in units nobody converts.",
      },
      { kind: "heading", title: "Bypass" },
      {
        kind: "paragraph",
        text: "A filter reaching its differential limit either blocks flow or opens a bypass. Bypass keeps the equipment working and stops it filtering, and the hazard is precisely that nothing announces it: flow normal, pressure normal, delivery identical, unfiltered fluid going into an aircraft. Bypass indication is a safety feature rather than a convenience.",
      },
      { kind: "heading", title: "Offline or kidney-loop filtration" },
      {
        kind: "paragraph",
        text: "A circuit that conditions the reservoir independently of any delivery, running between jobs or continuously. For a rig that stands for weeks between uses this is the difference between a charge that is ready and a charge that needs a day's conditioning first. A [hydraulic test and flushing trolley](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/hydraulic-test-and-flushing-trolley) earns the arrangement more than a replenishment unit does, because its duty involves circulating large volumes through systems that may already be contaminated.",
      },
      { kind: "heading", title: "The specification point" },
      {
        kind: "paragraph",
        text: "A filter rating is not a cleanliness class. The rating describes a component; the class describes the fluid at the point of delivery. The only thing connecting them is measurement — so a specification should ask for the class at the coupling with a sampling method to prove it, rather than for a filter.",
      },
    ],
  },
  {
    id: "degradation",
    title: "Fluid condition and degradation in the equipment",
    blocks: [
      {
        kind: "paragraph",
        text: "A short section almost nobody covers, and it is about the ground equipment rather than the aircraft.",
      },
      {
        kind: "paragraph",
        text: "A trolley is a fluid storage vessel between uses, and the storage conditions are poor. Fluid sitting in a rig is not in a sealed drum in a controlled store. It is in a vented system in a hangar, at hangar temperature and humidity, with a free surface, air above it, and elastomers and metals in contact with it. The conditions that degrade hydraulic fluid are precisely the conditions a parked trolley provides.",
      },
      {
        kind: "paragraph",
        text: "What changes. Water ingress through the breather, which is the first and most consequential. Oxidation, accelerated by temperature and by the air-fluid interface. Additive depletion, which removes anti-wear and anti-oxidation protection while changing nothing visible. Viscosity shift. And particulate generated by the equipment's own pump and valve wear — the irony of a rig that filters being that it also manufactures the thing it filters.",
      },
      {
        kind: "paragraph",
        text: "There is a document for exactly this question. SAE AIR810D, Degradation Limits of Hydrocarbon-Based Hydraulic Fluids, MIL-PRF-5606, MIL-PRF-83282, and MIL-PRF-87257 Used in Hydraulic Test Stands, revised in April 2013, presents data on the normally accepted changes in physical properties and contamination levels for those fluids in test stand service. It addresses the question this section asks: when is the fluid in a stand no longer fit to put into an aircraft.",
      },
      {
        kind: "paragraph",
        text: "Two things about its status are worth stating plainly. It is an Aerospace Information Report rather than a standard, so it carries consensus guidance rather than requirements. And it says as much itself — that the experience and judgement of the engineers and operators responsible for the equipment has to be relied on in deciding when fluid is replaced. It informs the decision; it does not make it.",
      },
      {
        kind: "paragraph",
        text: "What a regime looks like as a concept. An interval, a defined sample point drawing from circulating fluid rather than from a still reservoir, a defined set of tests, and accept criteria written down before the sample is taken. The tests and the limits belong to the operator's engineering authority and to the documents above, not to a supplier's datasheet.",
      },
      {
        kind: "paragraph",
        text: "The procurement consequence. Because a trolley holds fluid for its whole working life, the specification should state the fluid condition regime: who performs it, what is tested, at what interval, and what the accept limits are. A rig bought without one carries an unknown fluid charge from the day it arrives, and nobody finds that out until something downstream fails.",
      },
    ],
  },
  {
    id: "replenishment",
    title: "Replenishment and bleeding",
    blocks: [
      {
        kind: "paragraph",
        text: "Two operations in one section, because they are done together and for the same reason: a system that has been opened has lost fluid and gained air.",
      },
      {
        kind: "paragraph",
        text: "Replenishment. Reservoir level is read against the aircraft's configuration, not against a line on a sight glass in isolation. The level changes with the position of every actuator in the system — undercarriage up or down, flaps extended or retracted, accumulators charged or discharged. Which is why level is read at a defined system state, and why the aircraft maintenance manual specifies that state alongside the level.",
      },
      {
        kind: "paragraph",
        text: "Over-servicing is a real failure mode rather than a harmless excess. A reservoir filled above its correct level has nowhere to put the fluid returning when actuators retract, so the surplus goes out through the relief or the vent: a mess under the aircraft, and a system that is now under-serviced once it has finished expelling what it could not hold. It also compresses the air space the reservoir needs to accommodate thermal expansion.",
      },
      {
        kind: "paragraph",
        text: "Entrained air. Air matters more in aerospace hydraulics than in most industrial systems, for several reasons at once. It makes the system compliant, so control response turns spongy and imprecise in a system designed for precision. It cavitates at the pump inlet, which damages the pump. It accelerates oxidation, because oxidation needs oxygen and entrained air supplies it throughout the fluid volume rather than only at the surface. And its symptoms read as a component fault — a sluggish actuator, an unstable control loop, a noisy pump — so it gets chased as a hardware problem before anyone considers that there is simply air in the system.",
      },
      {
        kind: "paragraph",
        text: "Bleeding, in principle. Air is displaced by moving fluid through the system in a controlled way and venting it at the high points. The sequence, the vent points and the system states involved are specific to the aircraft, and they belong to the aircraft maintenance manual. This page does not set them out, and that is not a caution about liability: the manual is the only document that knows the aircraft, and a page that reads like a procedure invites somebody to follow it instead of the manual.",
      },
      {
        kind: "paragraph",
        text: "What the equipment has to do. Deliver fluid without aerating it on the way in — a matter of reservoir design, return line position and pump inlet condition on the rig itself. And allow controlled low-rate flow, because bleeding is a slow, low-flow operation and a unit that can only deliver at its service rate is the wrong tool for it.",
      },
    ],
  },
  {
    id: "flushing",
    title: "Flushing",
    blocks: [
      {
        kind: "paragraph",
        text: "When a system is flushed. After a component failure that shed debris into it — a pump breakdown being the classic case, because a failing pump distributes its own wear products everywhere the fluid goes. After contamination is found by sampling. After a repair that opened the system to atmosphere. And on a schedule for some platforms, where the maintenance programme calls for it regardless of condition.",
      },
      {
        kind: "paragraph",
        text: "What flushing is trying to achieve, and the thing that decides whether it works. The object is to pick up contamination that has settled on the inside surfaces of the system and carry it out to a filter, and that requires turbulent flow. Debris sitting in the bottom of a horizontal pipe is in the boundary layer, where laminar flow does not reach it — fluid moving at service rates passes over the debris and leaves it exactly where it was. Achieving turbulence means flow rates substantially above normal service flow, sustained long enough to move material through the whole circuit. Which is why a flushing rig is a different machine from a replenishment rig, and why \"it circulates fluid\" is not the same claim as \"it flushes\".",
      },
      {
        kind: "paragraph",
        text: "Flush to a class, not to a time. An instruction to flush for thirty minutes produces thirty minutes of flushing and an unknown result. The end point is a verified cleanliness class, measured by sampling at the end of the flush, against the standard and class the system requires. If the sample fails, the flush continues. If nobody samples, the flush has no end point at all — only a stopping point.",
      },
      {
        kind: "paragraph",
        text: "Flushing media and compatibility. Flushing with anything other than the system fluid reopens the whole of the compatibility question. A flushing fluid chosen for its solvency, its cost or its availability is a fluid being deliberately introduced into a system with specific elastomer compatibility, and unless it sits inside the same compatibility world it does the damage a cross-fill does. For most aircraft hydraulic systems the flushing medium is the system fluid, clean, in quantity.",
      },
      {
        kind: "paragraph",
        text: "The equipment question. A flushing rig needs flow, filtration sized for a dirty system rather than a clean one, and somewhere for the contamination to go. A servicing rig needs volume and cleanliness. Combining the two in one machine is a real engineering decision with a cost — a bigger pump, bigger filters, more hose, more weight, more to maintain — rather than an obvious saving. It is often the right decision, particularly for an operator who cannot justify two units, but it should be made deliberately and specified as such, rather than arrived at by buying one unit and discovering what it will not do.",
      },
      {
        kind: "paragraph",
        text: "Where flushing sits inside a wider [testing and maintenance](/solutions/testing-maintenance) programme, the equipment and the sampling capability belong in the same specification.",
      },
    ],
  },
  {
    id: "pressure-test",
    title: "Pressure and functional testing",
    blocks: [
      {
        kind: "paragraph",
        text: "Three pressures, three meanings. Service pressure is what the system operates at. Proof pressure is a higher value the system must withstand without permanent deformation or leakage, applied as a qualification or acceptance test. Test pressure is whatever the test procedure calls for, which may be either of the others or something else again. Equipment that blurs them — a gauge labelled only \"pressure\", a relief set to an unstated value, a procedure that says \"pressurise and check\" — invites somebody to apply a proof pressure during a service check, or a service pressure during a proof test. A specification should name all three for the aircraft concerned, and the rig should be able to hold each of them.",
      },
      {
        kind: "paragraph",
        text: "Controlled ramp rate. A pressure applied suddenly is a different test from the same pressure applied over thirty seconds. Rapid application produces a transient that peaks above the set value, which can exceed proof pressure on a system being checked at service pressure, and it tests dynamic response rather than static integrity. Rate control is a requirement, not a refinement.",
      },
      {
        kind: "paragraph",
        text: "Dual-circuit aircraft. Most aircraft of any size run two or more independent hydraulic systems, specifically so that one failure does not remove hydraulic power. Testing them properly means pressurising them independently, which is what [dual-circuit equipment](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/dual-circuit-hydraulic-servicing-trolley) exists for. Two single-circuit rigs do not substitute cleanly — they cannot be controlled together, they cannot hold a known differential between systems, and they double the connection count at the aircraft, which doubles the opportunity for the cross-connection problem in the next section.",
      },
      {
        kind: "paragraph",
        text: "High-pressure systems. Where system pressure is higher, more changes than the pump. Hoses and fittings need the rating. Relief protection has to act faster, because stored energy is greater. And the operator protection around the work changes, because a high-pressure fluid leak is a hazard in its own right rather than a mess to clean up. [High-pressure equipment](/products/aviation-equipment/ground-supply-equipment/hydraulic-servicing-trolley/high-pressure-hydraulic-servicing-trolley) is a different design, not a standard rig with a larger pump fitted to it.",
      },
      {
        kind: "paragraph",
        text: "Relief and over-pressure protection. The rig's relief valve is the last line of defence before aircraft structure, and it should be sized, set and verified as such. A relief set correctly and never tested since is a relief of unknown condition, which amounts to the same thing as no relief.",
      },
      {
        kind: "paragraph",
        text: "Instrumentation. Resolution appropriate to the pressure being read, calibration against a traceable reference, and a calibration record behind it. An uncalibrated gauge does not merely risk an inaccurate test — it makes the test unrecordable. The work may have been performed perfectly, and without traceable instrumentation there is nothing to show that it was. A pressure test with no traceable gauge behind it has to be done again.",
      },
    ],
  },
  {
    id: "couplings",
    title: "Connections, couplings and cross-connection",
    blocks: [
      { kind: "paragraph", text: "The interface, and the place where errors become irreversible." },
      {
        kind: "paragraph",
        text: "Self-sealing quick-disconnect couplings. Covered by MIL-DTL-25427, Coupling Assembly, Hydraulic, Self-Sealing, Quick Disconnect, General Specification for — currently revision B of May 2009, revalidated in 2019, and written for couplings used in the type I and type II hydraulic systems defined by SAE AS5440. What self-sealing achieves is worth stating, because it is often treated as a convenience: both halves close as they separate, so connecting or disconnecting happens without spilling fluid, without admitting air to the system, and without admitting dirt to either half. A coupling that does not self-seal turns every connection into a small contamination event and every disconnection into a spill.",
      },
      {
        kind: "paragraph",
        text: "Pressure and return lines. A servicing rig connects at two points, and on equipment that does not physically prevent it those two can be swapped. Reversing pressure and return drives fluid the wrong way through a system designed to be one-directional — at best achieving nothing, at worst backflowing debris from the return side into the supply. Different coupling sizes, different thread forms, or keyed shells on the two lines make the error impossible. Matching couplings on both make it available.",
      },
      {
        kind: "paragraph",
        text: "Keying and physical differentiation against cross-fluid connection. Following from the section on dedicated equipment: the control that holds across the compatibility divide is a coupling that will not mate with the wrong rig. Where a fleet spans both fluid worlds, aircraft-side and rig-side couplings should be physically distinct per fluid type, so a hydrocarbon rig cannot be connected to a phosphate ester aircraft at all. It is the only control on this page that does not depend on somebody being alert.",
      },
      {
        kind: "paragraph",
        text: "Cap and plug discipline. The cheapest contamination control available, and the first one abandoned. Every coupling and hose end takes a cap or plug when it is not connected, and the caps live on the equipment rather than in a drawer across the hangar. A rig with its hose ends capped is ready to use; one with them open has an unknown fluid path.",
      },
      {
        kind: "paragraph",
        text: "Hose length, routing and handling. Longer hose means more reach, more internal volume to keep clean, more weight to drag and more surface to damage. A hose dragged across a ramp abrades its own cover and picks up whatever is on the surface, and the damage is done to the hose and the ramp both.",
      },
    ],
  },
  {
    id: "how-to-specify",
    title: "Specifying a servicing trolley",
    blocks: [
      {
        kind: "paragraph",
        text: "Thirteen things to state. Each one left open becomes a supplier's assumption, and the first two carry the rest.",
      },
      {
        kind: "table",
        label: "What a hydraulic servicing trolley specification has to state",
        caption: "Table 1 — the thirteen specification inputs",
        headers: ["What to state", "Why it decides the equipment", "What happens if left open"],
        rows: [
          ["Fluid type, and whether the fleet spans the compatibility divide", "Decides seals, wetted materials, and whether one unit or two are needed at all", "A rig built for the wrong fluid world, found out through seal failure"],
          ["Aircraft types and their system pressures", "Sets pump capability, hose and fitting ratings, relief settings, and the three test pressures", "Equipment that reaches the ramp and cannot pressurise the aircraft"],
          ["Which of the six operations the equipment must perform", "Replenishment, testing and flushing want different machines", "One unit bought for one duty and expected to do three"],
          ["Required cleanliness class at the coupling, with standard and revision", "The only testable statement of cleanliness; drives filtration and sampling both", "\"Clean\" written into a contract, meaning nothing and proving nothing"],
          ["Reservoir capacity and replenishment duty", "Decides size, weight, mobility, and how many aircraft one charge serves", "A rig needing a refill mid-turnaround"],
          ["Single or dual circuit", "Independent systems need independent pressurisation and control", "Two rigs used where one dual unit was needed, doubling connections"],
          ["Power source — manual, electric, pneumatic or engine-driven", "Decides where it can be used, its duty cycle, and what infrastructure it needs", "Equipment that cannot be powered at the dispersal it was bought for"],
          ["Filtration arrangement and indication", "Outlet, recirculating or both, and whether loading and bypass are visible", "Filtration nobody can verify, and bypass nobody sees"],
          ["Instrumentation, calibration and traceability", "Decides whether a test can be recorded as well as performed", "Correct tests that cannot be evidenced, so get repeated"],
          ["Coupling types and keying", "The physical control against reversed lines and cross-fluid connection", "A control that depends on a label and an alert operator"],
          ["Fluid condition monitoring and sampling provision", "A sample point in the right place, or there is no regime to run", "A fluid charge of unknown condition for the life of the equipment"],
          ["Mobility, ground conditions and towing", "Wheels, clearance, tow interface, and manoeuvring room at the aircraft", "A unit that works in a hangar and cannot cross a dispersal"],
          ["Documentation, marking and spares", "Manuals, fluid-type marking, calibration records, seal and element supply", "Availability falling away in year two, and marking nobody trusts"],
        ],
      },
      {
        kind: "paragraph",
        text: "One specification worth knowing for the replenishment end of the range: MIL-PRF-32104, Mobile Hydraulic Oil Dispenser, covers a portable self-contained servicing unit that supplies clean filtered fluid to an aircraft reservoir and to related ground support equipment. Its scope is replenishment and dispensing rather than test or flush duty, which makes it a useful reference where the requirement is a dispenser and a misleading one where the requirement is a test stand. Cite it for what it actually covers.",
      },
      {
        kind: "paragraph",
        text: "Where no catalogue unit matches the combination of fluid, pressure, duty and aircraft, the answer is [custom test rig design](/solutions/custom-test-rig-design) rather than the nearest available model — and the table above is what turns that into a design brief rather than a conversation. Where the requirement runs past hydraulics into other system checks, it usually belongs with the wider [ground test equipment](/products/aviation-equipment/ground-test-equipment) package rather than with the hydraulic unit alone.",
      },
      {
        kind: "paragraph",
        text: "The sentence worth keeping: the two questions in the introduction, which fluid and how clean, have to be answered in the specification itself. Every other line in the table depends on one or both of them, and a supplier cannot infer either. A specification that leaves them open has not asked for equipment — it has asked for a quotation.",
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
          "Identifying fluid by colour. Two of the three families are red, so colour separates phosphate ester from everything else and separates nothing at all within the hydrocarbon world. A technician who checks colour and finds red has established only that the system is not phosphate ester, and the two fluids it could be have different fire properties and different approved applications.",
          "One trolley across the compatibility divide, controlled by procedure. The procedure is written, briefed and signed, and then a night shift connects the wrong rig because both are red and both stand in the same bay. The consequence is not a contaminated fluid charge that can be drained — it is elastomer damage across an aircraft system, discovered weeks later as leaks.",
          "Specifying a filter rating instead of a cleanliness class. A micron figure describes a component and says nothing testable about the fluid at the coupling. The equipment arrives fully compliant with the specification, and nobody can demonstrate the cleanliness the aircraft actually requires, because no class was named and no sampling method was asked for.",
          "Flushing to a time rather than to a verified class. Thirty minutes of flushing is thirty minutes of flushing. If the system was dirtier than assumed, the flush ends with contamination still in it and a signature saying the flush was completed — which is worse than not flushing, because the next person down the line believes it.",
          "Never sampling the fluid in the trolley. The rig's own charge is then of unknown condition for its entire service life, and the assumption runs the optimistic way. Equipment supposed to deliver to a class is delivering to an unmeasured one, and every aircraft it has touched has had whatever was in it.",
          "Uncalibrated instrumentation. The test may have been performed exactly as the procedure required. Without a traceable gauge behind it there is nothing to show that, so the test is unrecordable — and on defence work an unrecordable test is an incomplete one. It gets done again, with calibrated equipment, by somebody whose time costs more than the calibration would have.",
        ],
      },
      {
        kind: "paragraph",
        text: "All six share a shape. Each substitutes something easy to write, or easy to assume, for something that has to be established and measured — and in each case the gap between the error and its symptom is long enough that the two are not obviously connected by the time the symptom arrives. That gap is what makes this an engineering problem rather than a diligence problem, and it looks the same across every one of the [sectors this equipment serves](/industries).",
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
          question: "What does hydraulic servicing involve?",
          answer: "Six operations rather than one: replenishment, bleeding and de-aeration, flushing, pressure and functional testing, fluid sampling, and draining or fluid change. Each makes a different demand of the equipment, which is why one rig rarely does all six well. See [what the work covers](#what-it-covers).",
        },
        {
          question: "What are the three aircraft hydraulic fluid types?",
          answer: "Mineral base to MIL-PRF-5606, fire-resistant synthetic hydrocarbon to MIL-PRF-83282 and MIL-PRF-87257, and phosphate ester to SAE AS1241. The specification number identifies the fluid; the name does not. More in the [fluid families](#fluid-families).",
        },
        {
          question: "Can MIL-PRF-5606 and MIL-PRF-83282 be mixed?",
          answer: "They share a compatibility world, and miscibility across that group is a specified requirement. But substitution is an engineering decision made by the aircraft's design authority and recorded in its manual — not a judgement made at the aircraft. [How the divide works](#compatibility).",
        },
        {
          question: "Can mineral fluid and phosphate ester be mixed?",
          answer: "No. That is a cross-fill rather than a substitution, and it cannot be flushed away, because the seals have already been in contact with the wrong fluid. It becomes a seal replacement across the system. Set out under [the two fluid worlds](#compatibility).",
        },
        {
          question: "Can one trolley be used for both fluid types?",
          answer: "Not safely across the compatibility divide. Wetted parts retain fluid, and the rig's own seals belong to one world as the aircraft's do. Where a fleet spans both, dedicated equipment per fluid type is the answer. Explained in [why one unit cannot serve both](#dedicated).",
        },
        {
          question: "How is hydraulic fluid cleanliness measured?",
          answer: "By particle counting a representative sample and reporting it as a class — a maximum permitted particle count within defined size ranges. Visual inspection cannot do it, because the damaging particles are too small to see. [How cleanliness is classified](#cleanliness).",
        },
        {
          question: "What is the difference between AS4059 and NAS 1638?",
          answer: "AS4059 is the aerospace classification and its classes are based on NAS 1638, with the conversion defined inside AS4059 itself. NAS 1638 classes based on particle weight do not carry across. Covered where the [classification schemes are compared](#cleanliness).",
        },
        {
          question: "Is new fluid from a drum clean enough?",
          answer: "Usually not. Delivered cleanliness and required cleanliness are different numbers, and the aircraft's is normally the tighter of the two. New fluid is a starting point for conditioning rather than a finishing point. See [how a rig contaminates](#trolley-contamination).",
        },
        {
          question: "What does a filter rating actually tell me?",
          answer: "How reliably the element captures a given particle size, and only that. It describes a component rather than the fluid at the coupling, and a bare micron figure with no stated efficiency behind it says very little. [What filtration delivers](#filtration).",
        },
        {
          question: "How long can fluid stay in a servicing rig?",
          answer: "There is no single figure. A parked rig is a vented vessel in a hangar, and its charge takes in water, oxidises and loses additives. SAE AIR810D addresses exactly this question for test stands. [Fluid condition in the equipment](#degradation).",
        },
        {
          question: "When does a hydraulic system need flushing?",
          answer: "After a failure that shed debris, after sampling finds contamination, after a repair that opened the system, and on schedule for some platforms. It needs turbulent flow rather than service flow to work. [When and how to flush](#flushing).",
        },
        {
          question: "What should a trolley specification state?",
          answer: "Thirteen things, of which the fluid type and the required cleanliness class carry all the rest — along with the aircraft and their pressures, the operations required, circuit count, power source, filtration, instrumentation, couplings, sampling, mobility and documentation. [The full checklist](#how-to-specify).",
        },
      ],
    },
  ],
};
