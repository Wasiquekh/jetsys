import type { ArticleSection } from "../ResourceReference";

export const metaTitle = "Conformal Coating Removal: Methods and Standards | Jetsys Defence";
export const metaDescription = "Conformal coating removal for avionics and defence PCBs — identifying the coating, choosing between solvent, thermal, micro-abrasive and plasma methods, and IPC-7711/7721.";
export const title = "Conformal Coating Removal: Methods, Selection and Avionics Rework";

/** The crumb the page renders, kept identical to the one in the structured data. */
export const breadcrumbLabel = "Conformal Coating Removal";

export const datePublished = "2026-12-14";
export const dateModified = "2026-12-15";

export const introduction = [
  "Conformal coating removal is decided by the coating, not by the equipment to hand, and the coating has to be identified before anything is applied to it. Most boards damaged during this work were damaged by the right method used on the wrong coating — a solvent that lifted the solder mask, a thermal tool on a film that needed abrasion, an acrylic procedure run on parylene.",
  "This page is written for anyone repairing, reworking, analysing or reverse-engineering a coated assembly, not for anyone choosing a coating to apply. It covers identification, the six families, the methods, what each one risks, and where the IPC procedures stop — which matters most in [indigenisation work](/solutions/indegenization) on assemblies no longer in production.",
];

export const sections: ArticleSection[] = [
  {
    id: "why-remove",
    title: "Why coating is removed at all",
    blocks: [
      {
        kind: "paragraph",
        text: "Four reasons, and they are four different jobs with four different tolerances for collateral damage.",
      },
      {
        kind: "paragraph",
        text: "Component replacement and repair. The commonest case: a part has failed and the joint beneath the coating has to be reached. The window can be small, the rest of the board stays coated, and the assembly goes back into service afterwards — which means it also has to be recoated.",
      },
      {
        kind: "paragraph",
        text: "Failure analysis. The coating is in the way of an investigation. The constraint here is different in kind, because whatever is being investigated may be underneath the coating, so the method must not alter the evidence. A solvent that dissolves a corrosion product, or heat that reflows a cracked joint, destroys the answer while uncovering the question.",
      },
      {
        kind: "paragraph",
        text: "Modification and retrofit. An approved change to a fielded assembly: a track cut, a component value change, a wire addition. This is planned work, so the boundary can be masked in advance and the recoat forms part of the modification instruction.",
      },
      {
        kind: "paragraph",
        text: "Reverse engineering. An assembly no longer in production has to be recorded before it can be re-manufactured or substituted. The coating hides the thing being recorded, and the component markings under it may be the only surviving documentation of what the board actually contains.",
      },
      {
        kind: "paragraph",
        text: "These four do not tolerate the same damage, and that is what decides how much method selection matters. Failure analysis tolerates almost none. A component replacement tolerates more, because a scuffed laminate beside a successfully replaced part is cosmetic. Reverse engineering tolerates physical damage but not lost markings, which is an unusual combination and rules out several methods that would otherwise be fine.",
      },
      {
        kind: "paragraph",
        text: "One option is worth naming and dismissing. Soldering through the coating rather than removing it is possible on thin acrylic, and it is not recommended: the coating decomposes under the iron, and the breakdown products contaminate the joint, the surrounding board and the tip.",
      },
    ],
  },
  {
    id: "identification",
    title: "Identification comes first",
    blocks: [
      {
        kind: "paragraph",
        text: "This is where the standard begins, and it is where most general how-to content does not. IPC-7711/7721 does not open its coating removal group with a removal method. It opens with identification of the coating type, as a numbered procedure in its own right, carrying its own defining chart for working out which family is on the board. The order is deliberate: nothing is applied to a coating until the coating is known.",
      },
      { kind: "paragraph", text: "Why it matters on real assemblies:" },
      {
        kind: "list",
        items: [
          "An acrylic and a urethane can look identical and respond to solvent in opposite directions. One dissolves; the other was formulated to resist what dissolves the first.",
          "Parylene looks like almost nothing. It is thin, uniform and transparent, and it resists both of the methods a bench reaches for first.",
          "A board reworked before may carry two coatings — the original, and whatever was reapplied over the earlier repair, which may be a different family and may not be recorded anywhere.",
          "Documentation for an older assembly may name a specification rather than a material, and that specification may be inactive. The section on qualification covers what that tells you and what it does not.",
        ],
      },
      {
        kind: "paragraph",
        text: "Where records do not exist there are practical tests, and the standard sets out six. Visual and ultraviolet inspection exploits the fluorescing tracer most coatings carry; it separates coated from uncoated, and transparent from opaque, which is a useful distinction in itself, because an opaque film hides what sits beneath it and so demands slower and more controllable methods. Thickness measurement separates a thin vapour-deposited film from a thick dipped or sprayed one. Hardness, probed with a blunt tool, sorts the families by how they will behave: the harder the film the better it suits abrasion, the softer and gummier the better it suits brushing. A controlled solvent test on a sacrificial area establishes whether chemistry will work at all — and whether it attacks the board as well as the film. IPC directs that solvent testing be limited to isopropyl alcohol unless a maintenance instruction explicitly says otherwise, and that caution is about the laminate, the mask and the components rather than about the coating.",
      },
      {
        kind: "paragraph",
        text: "That is what each test distinguishes. The procedure itself — the sequence, the parameters, the criteria — belongs to the standard, and anyone working to it should be reading it there.",
      },
      { kind: "diagram", name: "removal-sequence" },
    ],
  },
  {
    id: "coating-types",
    title: "The coating families and what each means for removal",
    blocks: [
      {
        kind: "paragraph",
        text: "Six families account for effectively all PCB conformal coating in service. The type designations used on drawings and in the qualification specifications are worth knowing, because on an old drawing they are often the only clue available: AR for acrylic, SR for silicone, UR for urethane, ER for epoxy and XY for parylene, with UV-cure materials a later addition that does not map neatly onto the older letters.",
      },
      { kind: "heading", title: "Acrylic (AR)" },
      {
        kind: "paragraph",
        text: "A thermoplastic resin applied from solvent, and the easiest family to remove. It dissolves rather than swelling, responds to a range of common solvents, and comes away without heat or abrasion. That is not accidental — acrylic is specified precisely where rework is anticipated, trading chemical and abrasion resistance for repairability. It is also the family most forgiving of a wrong first guess, which is why a bench that has only ever worked on acrylic develops habits that fail badly on everything else.",
      },
      { kind: "heading", title: "Silicone (SR)" },
      {
        kind: "paragraph",
        text: "A silicone elastomer, specified for wide temperature range, flexibility across the life of the assembly, and tolerance of thermal cycling and vibration. It resists most of the solvents that dissolve acrylic, and where a solvent does act on it the film swells rather than dissolving. That behaviour is genuinely useful: a swollen silicone can be lifted or peeled away in a sheet rather than washed off, which makes silicone one of the better families for selective work. Dedicated strippers exist for it, and mechanical removal is the common alternative.",
      },
      { kind: "heading", title: "Urethane and polyurethane (UR)" },
      {
        kind: "paragraph",
        text: "Chemically resistant by design, with good abrasion resistance and a good moisture barrier — which is exactly why it is specified on assemblies that will meet fuel, solvent or salt in service. The same properties make it awkward in rework. Chemical removal is possible and generally needs harsher chemistry than acrylic does, with the handling and extraction requirements that follow. Thermal and mechanical methods are often the practical route.",
      },
      { kind: "heading", title: "Epoxy (ER)" },
      {
        kind: "paragraph",
        text: "The hardest and most chemically resistant of the liquid-applied families: two-part, cured, with excellent moisture and abrasion resistance. It is also the most difficult to remove and carries the highest risk to the board, because the methods that work on it are the aggressive ones. Chemical removal needs harsh chemistry with real handling implications, thermal removal is frequently what gets advised instead, and both bring a risk of staining, discolouration and heat damage to the parts underneath. Epoxy rework is closer to controlled destruction than to cleaning.",
      },
      { kind: "heading", title: "Parylene (XY)" },
      {
        kind: "paragraph",
        text: "Not applied as a liquid at all. Parylene is deposited from vapour onto a room-temperature assembly, giving an exceptionally uniform, thin, pinhole-free film that covers surfaces a liquid coating cannot wet. The chemical inertness that makes it a first choice for aerospace, medical and MEMS work is the same property that defeats chemical removal: chlorine substitution on the polymer backbone makes it extremely resistant to solvents, and the one reliable chemical route below its melting point is a tetrahydrofuran-based solvent applied by immersion over hours, which separates the film from the surface rather than dissolving it. In practice removal is abrasive, plasma or laser. The consequence for a repair facility is blunt: a bench equipped only for solvent work cannot rework a parylene-coated assembly at all.",
      },
      { kind: "heading", title: "UV-cure" },
      {
        kind: "paragraph",
        text: "Cured by ultraviolet exposure in seconds rather than by solvent evaporation or a chemical cure cycle, which is why it is specified where throughput matters. The result is a hard, fast-cured film that generally needs mechanical or thermal assistance to remove. Secondary cure chemistry in shadowed areas can also mean the film under a component behaves differently from the film on open laminate.",
      },
      {
        kind: "paragraph",
        text: "The asymmetry is worth stating plainly, because it governs everything downstream. The coatings specified for the harshest environments are the ones hardest to remove. The assemblies most likely to need field repair — because they live in the environments that break things — are the assemblies that resist repair most.",
      },
    ],
  },
  {
    id: "methods",
    title: "Removal methods",
    blocks: [
      {
        kind: "paragraph",
        text: "Seven methods are in general use. Five of them, plus identification, correspond to the procedures the standard sets out; two do not appear in it at all. In rough order of how much energy each puts into the board:",
      },
      { kind: "heading", title: "Solvent" },
      {
        kind: "paragraph",
        text: "Applied by swab for a small window, by brush or bath for a larger area, or from a pen for spot work; it dissolves or swells the film. It is the most attractive method, because it is a bench-top process needing no special facility, and it is the most over-specified, because most coatings bond strongly to the substrate and many are chemically resistant enough that solvent alone will not lift them. The real constraint is rarely whether the solvent attacks the coating. It is whether the same solvent attacks the solder mask, the laminate, the component bodies, the markings or the plastics. Immersing a whole assembly in harsh solvent is the version of this that goes wrong most often.",
      },
      { kind: "heading", title: "Peeling" },
      {
        kind: "paragraph",
        text: "Where the film lifts away in a sheet, usually after a solvent has swollen it and occasionally unaided. Unaided peeling is limited in practice: coatings are formulated to adhere, and a film that peels cleanly with no chemical help was often not adhering properly in the first place — which is itself a finding worth recording rather than a convenience.",
      },
      { kind: "heading", title: "Thermal" },
      {
        kind: "paragraph",
        text: "Softening the film with controlled heat and lifting it with a parting tool. Controlled is doing real work in that sentence: a temperature-regulated parting device is a different instrument from a heat gun, and the method suits films that soften predictably. It is frequently the practical route for epoxy. The risks are staining, discolouration, heat damage to adjacent components, and thermal stress on nearby joints.",
      },
      { kind: "heading", title: "Micro-abrasion and micro-blasting" },
      {
        kind: "paragraph",
        text: "A fine abrasive medium in an air stream, directed at a small area. Fast, highly selective, effective on films that defeat chemistry, and the usual answer for a parylene window. It brings two problems to design out rather than tolerate. The media stream generates static, so ESD control on the assembly and on the tooling is not optional. And the medium is itself a contaminant that travels everywhere, including under components, so containment, extraction and post-removal cleaning are part of the method rather than afterthoughts. Media selection matters as well — it has to cut the coating without cutting the mask.",
      },
      { kind: "heading", title: "Mechanical" },
      {
        kind: "paragraph",
        text: "Scraping, grinding, picking and cutting, with blades, abrasive discs, dental-style rotary tools and wooden sticks. Crude, completely controllable, and the method that does the final clean-up around a joint regardless of how the bulk of the film came off. The risks are the obvious ones: lifted pads, scored mask, severed tracks and erased component markings.",
      },
      { kind: "heading", title: "Plasma, including oxygen plasma" },
      {
        kind: "paragraph",
        text: "A gas-phase process that chemically reduces the organic film. It removes parylene, reaches recesses nothing else reaches, and applies no mechanical or thermal stress to the board. It needs a chamber, which makes it a facility rather than a bench process; it treats the whole assembly rather than a window; and it is slow.",
      },
      { kind: "heading", title: "Laser ablation" },
      {
        kind: "paragraph",
        text: "A pulsed source taking the film off layer by layer, with positional control fine enough to work at single-micron scale. That makes it the most precise selective method available and well suited to three-dimensional assemblies. It is capital-intensive and needs programming for each assembly.",
      },
      {
        kind: "paragraph",
        text: "Now the distinction no competing page draws, and it decides what an IPC-conformant process may contain. Plasma and laser ablation are not among the methods set out in IPC-7711/7721. Both are widely used, and in microelectronics they are frequently preferred, but a procedure built around them is not a procedure the document covers. Anyone writing a process that has to be IPC-conformant — which on a defence contract is often a requirement rather than a preference — needs to know which side of that line their intended equipment sits on before it is bought, not after.",
      },
      {
        kind: "paragraph",
        text: "Across all seven: ventilation and extraction sized for the chemistry or the media, compatibility checked against the board and not only against the film, and handling and disposal arrangements that match what is actually being used.",
      },
    ],
  },
  {
    id: "matrix",
    title: "Which method for which coating",
    blocks: [
      {
        kind: "paragraph",
        text: "This is the page's reference exhibit, and it is built from the chemistry set out in the family-by-family breakdown rather than copied from anywhere. The standard carries its own method-selection guidance in its own form, and a facility working to an IPC-conformant process should be working from that directly. This table is for narrowing the field before you open it.",
      },
      {
        kind: "paragraph",
        text: "Read suitable as \"works on this family in competent hands\", limited as \"can be made to work, with a specific caveat\", and not effective as \"do not build a process around this\". The last column names what usually decides it in practice, which is rarely the coating and almost always something about the board.",
      },
      {
        kind: "table",
        label: "Removal method suitability by coating family",
        caption: "Table 1 — method against coating family",
        headers: ["Coating family", "Solvent", "Thermal", "Micro-abrasion", "Mechanical", "Plasma or laser", "What usually decides it"],
        rows: [
          ["Acrylic (AR)", "Suitable", "Suitable", "Suitable", "Suitable", "Suitable", "Whether the solvent also attacks the mask, markings or plastics"],
          ["Silicone (SR)", "Limited — swells rather than dissolves", "Limited", "Suitable", "Suitable", "Suitable", "Whether the swollen film lifts cleanly at the boundary"],
          ["Urethane (UR)", "Limited — needs harsher chemistry", "Suitable", "Suitable", "Suitable", "Suitable", "Extraction and handling for the chemistry, against heat risk to parts"],
          ["Epoxy (ER)", "Limited — harsh chemistry only", "Suitable, often preferred", "Suitable", "Suitable", "Suitable", "Heat tolerance of the components under the film"],
          ["Parylene (XY)", "Not effective, bar long THF immersion", "Not effective", "Suitable", "Limited — unreliable over large areas", "Suitable", "Whether a chamber or a laser is available at all"],
          ["UV-cure", "Limited", "Suitable", "Suitable", "Suitable", "Suitable", "Whether the film cured evenly in shadowed areas"],
        ],
      },
      {
        kind: "paragraph",
        text: "Three things about reading it. The table narrows the field; it does not select the method. The board's construction and component mix decide the rest — a family that tolerates thermal work in general does not tolerate it above a plastic-bodied connector or a film capacitor, and a solvent that is fine on a bare test coupon may be anything but on a populated assembly carrying labels, displays and printed legend. And no table substitutes for identifying the coating, because every row assumes you already know which row you are in. Used in reverse — picking a method and inferring that the coating must be one that suits it — this table does more harm than no table at all.",
      },
    ],
  },
  {
    id: "selective",
    title: "Selective removal and whole-board removal",
    blocks: [
      {
        kind: "paragraph",
        text: "Two different jobs that are routinely specified as one. The difference between them is control, not scale.",
      },
      {
        kind: "paragraph",
        text: "Selective removal opens a window around one component, one joint or one track and leaves the rest of the assembly coated and intact. The work is defined by its boundary: masking to hold the edge, a method that can be aimed, and a perimeter finish the recoat can bond to. A ragged boundary is not cosmetic — it is where the new coating fails to key onto the old, and the resulting edge is a moisture path into precisely the area that was just repaired. Selective work is judged on what it did not touch, which is why the methods that suit it are the aimable ones: swab and pen solvent application, micro-abrasion, laser, and mechanical clean-up.",
      },
      {
        kind: "paragraph",
        text: "Whole-board removal strips an entire assembly. It is the normal approach for failure analysis, reverse engineering and re-manufacture, and it is where immersion solvent, long plasma cycles and bulk abrasive work belong. There is no boundary to protect and the assembly is usually not going back into service in its present form, so the tolerances differ — though they are not absent, because in failure analysis and reverse engineering the components and their markings are the deliverable.",
      },
      {
        kind: "paragraph",
        text: "Two notes cut across both. Solvent swelling serves selective work well, because a swollen film can be lifted at a controlled edge rather than washed away at an uncontrolled one; this is why silicone, awkward in most other respects, is often easier to window cleanly than acrylic. And mechanical methods do the final clean-up regardless of how the bulk came off — whatever removed the film in quantity, something still has to clear residue from around the joint before soldering, and that something is almost always a hand tool under magnification.",
      },
      {
        kind: "paragraph",
        text: "The failure specific to confusing the two is a selective job done with a whole-board method: an assembly immersed to reach one joint, with the other three hundred joints exposed to solvent for no reason at all.",
      },
    ],
  },
  {
    id: "damage",
    title: "What goes wrong",
    blocks: [
      { kind: "paragraph", text: "The failure modes, in roughly the order they occur in practice." },
      { kind: "heading", title: "Solder mask attacked by the same solvent that attacks the coating" },
      {
        kind: "paragraph",
        text: "The two are often similar polymers, and a solvent aggressive enough to dissolve a cured film has no way of knowing where the film stops. The mask goes dull, then soft, then lifts, and the track beneath it is exposed to everything that comes afterwards.",
      },
      { kind: "heading", title: "Pads lifted by mechanical or thermal work" },
      {
        kind: "paragraph",
        text: "Pad adhesion to laminate is finite and degrades with age — which matters, because the assemblies most likely to need this work are the oldest ones. A scraper that is safe on a new board can take the pad off a thirty-year-old unit.",
      },
      { kind: "heading", title: "Component markings erased" },
      {
        kind: "paragraph",
        text: "Abrasive media, solvent and scraping all remove part numbers and date codes. On a repair that is an inconvenience. In reverse engineering it is fatal: the marking is frequently the only surviving record of what the part is, and once it has gone the identification problem cannot be solved by inspection at all.",
      },
      { kind: "heading", title: "Plastic parts, labels and displays attacked by solvent" },
      {
        kind: "paragraph",
        text: "Connector bodies, relay cases, display windows, label stock and anything carrying printed legend are all vulnerable to chemistry chosen for the coating. They are also the parts least likely to be masked, because they are not where the work is.",
      },
      { kind: "heading", title: "ESD from abrasive media" },
      {
        kind: "paragraph",
        text: "A dry media stream moving at speed across a populated board generates static, and the damage is latent rather than immediate — so it passes test and fails in service.",
      },
      { kind: "heading", title: "Residue left under components" },
      {
        kind: "paragraph",
        text: "Media, dissolved coating and cleaning agents all migrate into the gap beneath a low-standoff part and stay there. This is the one that matters most, because the next operation seals it in.",
      },
      { kind: "heading", title: "Breakdown products from working through the film" },
      {
        kind: "paragraph",
        text: "Covered in the section on why coating is removed, and it returns here as contamination of the joint, the surrounding laminate and the tooling.",
      },
      { kind: "heading", title: "Thermal stress on adjacent joints" },
      {
        kind: "paragraph",
        text: "Heat applied to soften a film also reaches the joints beside it, and a joint cycled close to reflow without being properly reflowed can finish worse than it started.",
      },
      {
        kind: "paragraph",
        text: "The costliest failure is not a separate item on this list, because it is a property of several of them: damage that is invisible at the time and is then sealed under the new coating. A scored mask, a latent ESD failure, a crack beneath a component, media trapped in a standoff — all are invisible once recoated, and all are perfectly capable of returning the unit six months later. That is why recoating, inspection and the record are not administrative. They are the part of the process that catches this.",
      },
    ],
  },
  {
    id: "ipc-7711",
    title: "Conformal coating removal under IPC-7711/7721",
    blocks: [
      {
        kind: "paragraph",
        text: "The document is IPC-7711/7721, Rework, Modification and Repair of Electronic Assemblies. The current revision is D, issued December 2023, developed by IPC's repairability subcommittee.",
      },
      {
        kind: "paragraph",
        text: "Revision history, which matters because an older process specification will cite an older revision. D of December 2023 supersedes C of January 2017; C superseded B of November 2007, with change 1 in February 2013 and change 2 in March 2014; B superseded A of October 2003; and before all of them sat IPC-R-700C of January 1988.",
      },
      {
        kind: "paragraph",
        text: "Where coating removal sits. It forms a numbered group of procedures of its own, and the group opens with identification rather than with a method. Through recent revisions that group has run from identification, through the solvent method, the peeling method, the thermal method, grinding and scraping, and micro blasting — six procedures covering the five chemical and mechanical routes plus the identification step that precedes them.",
      },
      {
        kind: "paragraph",
        text: "Board type, skill level and conformance. Every procedure in the document carries three attributes: the board types it applies to, the skill level needed to perform it, and the level of conformance. The coating removal procedures carry the advanced skill level and the high conformance level throughout. That combination is a statement about who should be doing this work and under what supervision, not a formality — a facility that hands the job to whoever is free is working outside the document it claims to follow.",
      },
      {
        kind: "paragraph",
        text: "Guideline or standard. Worth getting right, because it is misstated in both directions. IPC describes IPC-7711/7721 as a guideline rather than a standard: it sets out how to carry out rework and repair, and it does not of itself impose requirements. It also states that when it is invoked by contract as the controlling document for rework, repair, modification, overhaul or restoration, its requirements flow down. On a defence contract that invocation is common, and at that point the distinction stops being academic — the procedures, the skill levels and the conformance levels become contractual.",
      },
      {
        kind: "paragraph",
        text: "What it does not do. It is a procedures document, aimed at the technician and the process. It does not qualify the coating material itself: nothing in it tells you whether a given coating is fit to protect a given assembly, what tests it has passed, or whether it may be used on a defence programme. That belongs to a different specification, and to the next section.",
      },
      {
        kind: "paragraph",
        text: "One point on using it. The procedure text, the identification chart and the illustrations are the document's own and are not reproduced here. A facility working to it needs a current controlled copy, and a specification that cites the document without anyone on site holding one is citing something nobody can actually follow.",
      },
    ],
  },
  {
    id: "qualification",
    title: "IPC-CC-830, MIL-I-46058 and old drawings",
    blocks: [
      {
        kind: "paragraph",
        text: "Short, and for a defence audience probably the most useful four hundred words on this page.",
      },
      {
        kind: "paragraph",
        text: "MIL-I-46058 was the US defence specification setting the qualification requirements for electrical insulating compounds — conformal coatings — used on printed circuit assemblies. It was declared inactive for new designs in 1995, which is three decades ago and roughly the vintage of the assemblies this page concerns.",
      },
      {
        kind: "paragraph",
        text: "IPC-CC-830 was written to be essentially the same document, deliberately: the intent was that a coating vendor could run one set of tests and satisfy the requirements of both specifications. It is the current qualification route, and it is maintained by IPC's conformal coating task group.",
      },
      {
        kind: "paragraph",
        text: "Inactive is not the same as gone. Testing against MIL-I-46058 can still be carried out, and the qualified products list built from it is still maintained — which matters, because manufacturers working to it select coatings from that list. \"Inactive for new designs\" restricts what may be specified on a new design. It does not void what is already qualified or already in the field.",
      },
      {
        kind: "paragraph",
        text: "What this means on an old drawing. An assembly drawing from the 1980s or 1990s — exactly the vintage of an obsolete LRU — will cite a specification that has been inactive for thirty years. Finding MIL-I-46058 on a drawing is genuinely informative: it dates the assembly, and because the specification classified coatings by type, it narrows the likely family. What it does not do is tell you what to buy today, or what the qualification route is for a replacement material.",
      },
      {
        kind: "paragraph",
        text: "So the practical reading runs like this. The old citation tells you the vintage and probably the family, and it is a strong input to the identification work. The qualification route for whatever is reapplied afterwards is the current one, not the one printed on the drawing. And where the original chemistry has no obvious modern equivalent — newer materials including fluoropolymers and hybrid chemistries do not fit the classifications either specification set up — the replacement becomes a qualification question in its own right rather than a like-for-like substitution.",
      },
      {
        kind: "paragraph",
        text: "None of this is discoverable from the board. It is discoverable from the drawing, which is why the drawing package matters as much as the hardware in obsolete-unit work.",
      },
    ],
  },
  {
    id: "recoating",
    title: "Recoating after rework",
    blocks: [
      { kind: "paragraph", text: "Removal is half the job, and it is the half that gets specified." },
      {
        kind: "paragraph",
        text: "Cleaning before recoat. The repaired area has to be clean, and the common failure is residue under a component rather than on open laminate — flux, dissolved coating, abrasive media or cleaning agent sitting in a standoff where it cannot be seen and will not be reached by a wipe. Recoating over it seals a contaminant against the board for the life of the assembly, with a conductive or hygroscopic residue doing precisely what the coating was specified to prevent.",
      },
      {
        kind: "paragraph",
        text: "Matching the family, or not. The default is to reapply what was there. Where it is not matched — because the original is unavailable, unidentifiable, or no longer qualified for current use — the reason belongs in the record, and the compatibility of new coating with old has to be established rather than assumed. Not all families adhere to one another.",
      },
      {
        kind: "paragraph",
        text: "Boundary and overlap. The new film has to key onto the existing coating at the window edge, with a defined overlap. This is where the point about boundary quality gets paid for: a poorly prepared edge delaminates there first.",
      },
      {
        kind: "paragraph",
        text: "Masking what must stay uncoated. Connectors, test points, grounding points, heat sink and thermal interfaces, and anything that has to make electrical or thermal contact. A coating bridging a grounding point is a fault introduced by the repair.",
      },
      {
        kind: "paragraph",
        text: "Cure, and what it does to the rest of the assembly. A heat cure is a thermal cycle applied to a whole assembly in order to fix a film over one square centimetre of it. A UV cure does not reach shadowed areas. A moisture cure takes time and depends on humidity. Each carries a consequence beyond the repaired area, and on an old assembly with aged parts that consequence is worth checking rather than assuming.",
      },
      {
        kind: "paragraph",
        text: "Environmental re-qualification. Where the assembly's protection class has to be demonstrated again after repair — common on airborne and defence equipment, because the protection forms part of what was originally approved — the recoat is not finished when it is cured. It is finished when the assembly has been shown to still meet its environmental requirement, which for airborne units usually means [thermal vacuum and environmental testing](/resources/thermal-vacuum-testing) rather than a visual check.",
      },
      {
        kind: "paragraph",
        text: "Specifying removal without specifying the recoat produces a stripped board and an open question.",
      },
    ],
  },
  {
    id: "inspection",
    title: "Inspection and verification",
    blocks: [
      { kind: "paragraph", text: "How anyone other than the operator knows the work was done properly." },
      {
        kind: "paragraph",
        text: "Visual and ultraviolet inspection. Coverage is checked under UV using the fluorescing tracer most coatings carry — which is what makes a transparent film visible at all, and what reveals a thin spot, a pinhole, a missed area or a run. It is also the fastest check that the recoat actually reached the boundary.",
      },
      {
        kind: "paragraph",
        text: "Thickness measurement. Taken on the cured film, and worth distinguishing from wet film thickness. Wet film is what gets measured during application, and it is always greater than what remains once the solvent has flashed off or the resin has cured, with the ratio set by the material's solids content. Specifying a dry film thickness and measuring a wet one, or the reverse, is a reliable way to produce a board that passes inspection and is under-protected.",
      },
      {
        kind: "paragraph",
        text: "Adhesion at the boundary. The join between old and new coating is the weak point of every selective repair. It is the thing to inspect, and on a critical assembly the thing to test rather than only look at.",
      },
      {
        kind: "paragraph",
        text: "Electrical verification. The repair is checked — continuity, insulation resistance, [functional test](/products/aviation-equipment/ground-test-equipment) as the assembly's own procedure requires — before the recoat makes rework difficult again, not after.",
      },
      {
        kind: "paragraph",
        text: "The record. What the paperwork has to show: which coating was identified and by what means, which method was used, who performed the work and at what skill level, what the inspection found, and what was reapplied.",
      },
      {
        kind: "paragraph",
        text: "That last item is what makes this section commercially real rather than procedural. On a defence assembly the record is part of the deliverable. An assembly repaired correctly that cannot be evidenced as repaired correctly is, for acceptance purposes, an assembly that has to be done again — and by then the coating is back on.",
      },
    ],
  },
  {
    id: "avionics",
    title: "Avionics, defence electronics and obsolete LRUs",
    blocks: [
      { kind: "paragraph", text: "This is where the subject stops being general electronics work." },
      {
        kind: "paragraph",
        text: "An out-of-production LRU cannot be replaced, only repaired. Where a line replaceable unit is no longer manufactured and no stock remains, the options narrow to repairing what exists or re-engineering a substitute, and both begin with getting the coating off. The economics are unlike commercial repair: a board that would be scrapped in a consumer context justifies extended effort here, because the alternative is an aircraft on the ground.",
      },
      {
        kind: "paragraph",
        text: "Reverse engineering for indigenisation. Where a replacement has to be designed because the original source has gone, the assembly itself is the specification. The coating hides the thing being recorded — track routing, component values, part numbers, date codes — and as the failure-mode section noted, the markings beneath the film may be the only surviving data on what the board contains. The method is therefore constrained by what it has to preserve, not only by the chemistry: abrasive media that erases a part number has destroyed the deliverable while completing the task.",
      },
      {
        kind: "paragraph",
        text: "Failure analysis on a returned unit. The method must not alter the evidence. Corrosion products, migrated metal, cracked joints and discoloured laminate are all findings, and all are destroyable by solvent or heat applied before anyone has looked. The sequence on a returned unit is inspect, expose, inspect again — never expose first.",
      },
      {
        kind: "paragraph",
        text: "Defence assemblies carry the resistant families. The environment demanded it. Airborne, naval and vehicle-mounted electronics meet temperature cycling, humidity, salt, fuel, vibration and condensation, and the coatings specified against those conditions are urethane, epoxy, silicone and parylene rather than acrylic. The consequence is that defence rework rarely gets the easy family: a facility set up for acrylic solvent work is not equipped for the assemblies most likely to arrive.",
      },
      {
        kind: "paragraph",
        text: "Documentation vintage. The drawing will cite an inactive specification, and that citation is evidence rather than an instruction.",
      },
      {
        kind: "paragraph",
        text: "Traceability. The record is part of the deliverable, and the skill level at which the work was performed is part of the record.",
      },
      {
        kind: "paragraph",
        text: "Together these make the work a different activity on an airborne or defence assembly than on a commercial board. Not because the chemistry differs, but because the tolerance for error, the value of what sits under the film, and the evidence burden all sit higher. It belongs inside a controlled [repair, testing and maintenance process](/solutions/testing-maintenance) rather than at a general-purpose bench, alongside the other operations airborne assemblies need handled under the same discipline — [squib and initiator circuit testing](/resources/squib-testing) among them. The [sectors this work serves](/industries) are the ones where an assembly that cannot be repaired has no replacement to fall back on.",
      },
    ],
  },
  {
    id: "equipment",
    title: "Equipment and facility",
    blocks: [
      { kind: "paragraph", text: "What the work needs, stated as capability rather than as a shopping list." },
      {
        kind: "paragraph",
        text: "Extraction and ventilation, sized for whichever route is in use. Solvent vapour and abrasive media are different hazards needing different capture, and a bench set up for one is not set up for the other.",
      },
      {
        kind: "paragraph",
        text: "ESD-controlled bench and grounded tooling. Mandatory for abrasive work and good practice for all of it. The point from the failure modes applies: ESD damage is latent, so an inadequate bench produces failures that surface after delivery.",
      },
      {
        kind: "paragraph",
        text: "Magnification and controlled lighting, including ultraviolet. Needed for identification, for the work itself, and for inspection. UV is not optional — it is how coverage and tracer are read at both ends of the job.",
      },
      {
        kind: "paragraph",
        text: "Media handling and containment for micro-abrasion: supply, capture, filtration and disposal, plus the cleaning capability to deal with the media that escapes anyway.",
      },
      {
        kind: "paragraph",
        text: "Controlled heat. A temperature-regulated parting device, not a heat gun. That distinction decides whether the thermal method is a process or an improvisation.",
      },
      {
        kind: "paragraph",
        text: "Masking materials and the storage they need. Masks have shelf lives and adhesion characteristics that change with age, and a mask that lifts mid-operation has defined the boundary by accident.",
      },
      {
        kind: "paragraph",
        text: "Inspection equipment. Thickness measurement and UV inspection as a minimum. Removal without verification is not a process, and on a defence assembly it is not a deliverable either.",
      },
      {
        kind: "paragraph",
        text: "The underlying point is that this is a facility question rather than a tooling question. Any of the methods above can be demonstrated on a bench. Running them repeatably, on aged assemblies, at an advanced skill level, with an evidenced result, is what a facility provides and what a hand tool does not.",
      },
      {
        kind: "paragraph",
        text: "Jetsys Defence builds equipment for this work, including a [dedicated coating removal machine](/solutions/indegenization/indegenization-equipments/conformal-coating-removal-machine) developed for repair and indigenisation programmes, within a wider range of [indigenisation equipment](/solutions/indegenization/indegenization-equipments). Where a requirement is specific to one assembly or one programme rather than general, it is usually met through [custom test rig design](/solutions/custom-test-rig-design) instead.",
      },
    ],
  },
  {
    id: "how-to-choose",
    title: "How to choose an approach",
    blocks: [
      {
        kind: "paragraph",
        text: "Nine things to establish before the first solvent, blade or nozzle touches the assembly. The order matters — each row constrains the ones below it, and the first constrains all of them.",
      },
      {
        kind: "table",
        label: "What to establish before choosing a removal method",
        caption: "Table 2 — the nine inputs to method selection",
        headers: ["What to establish", "Why it decides the method", "What happens if it is assumed"],
        rows: [
          ["The coating family, confirmed not assumed", "Everything below depends on it, and the families respond in opposite directions", "The right method used on the wrong coating, which is how most boards get damaged"],
          ["Why the coating is coming off", "Sets the damage tolerance — failure analysis tolerates almost none, repair tolerates more", "Evidence destroyed while access is gained, or excessive care taken where none was needed"],
          ["Selective or whole-board", "Decides whether the method must be aimable and whether a boundary has to be held", "A whole-board method used for a one-joint window, exposing the rest for nothing"],
          ["Board construction, component mix, and what cannot be touched", "Plastics, labels, displays, low-standoff parts and aged pads each veto specific methods", "A method qualified against the coating and never against the assembly"],
          ["Whether an IPC-conformant process is contractually required", "Plasma and laser sit outside the document's methods, so conformance limits the toolset", "Equipment bought that cannot be used inside the contracted process"],
          ["Who performs the work, and to what skill level", "The procedures carry the advanced skill level and high conformance level", "Work performed outside the document the facility claims to follow"],
          ["Recoat requirement, and the family to be reapplied", "Decides boundary preparation, masking plan and cure route before removal begins", "A stripped board with no reapplication path, or a recoat that will not adhere"],
          ["Inspection and record required", "Determines what equipment and evidence the job needs from the outset", "A correct repair that cannot be shown to be correct"],
          ["Quantity — one unit, a batch, or a repair line", "Decides whether a bench process or a facility process is appropriate", "A bench method scaled to a line it cannot sustain"],
        ],
      },
      {
        kind: "paragraph",
        text: "The sentence worth keeping: every one of these that is assumed rather than established becomes visible only after the coating is off, which is exactly the point at which the decision cannot be reversed. A wrongly chosen method can be abandoned halfway through; the film it has already taken, the mask it has already lifted and the marking it has already erased cannot be put back. Establishing all nine costs an hour with the drawing package and a sacrificial area. Assuming any of them can cost the assembly.",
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
          "Reaching for a solvent before identifying the coating. It is the fastest available action and it forecloses all the others. Applied to a silicone, a solvent swells the film into an uncontrolled mess at a boundary nobody has masked; applied to an epoxy it does nothing at all, while the operator concludes — wrongly — that the answer is more solvent.",
          "Assuming isopropyl alcohol removes conformal coating. It does not remove cured film in any of the six families. IPA is a cleaner and the standard's designated test solvent rather than a stripper, and the reason IPC directs that solvent testing be limited to it is that harsher chemistry attacks the board — not that IPA does the job. What it actually does on a coated assembly is soften the surface slightly, redistribute flux residue and surface contamination, and leave a board that looks cleaner than it is. Its proper places are the solubility test on a sacrificial area, and cleaning once the coating has come off by some other means.",
          "Treating parylene as though it were acrylic. Both are thin and transparent, and that is the whole of the resemblance. Solvent work on parylene consumes hours and achieves separation at best, and the hours are usually spent before anyone questions the identification — by which point the assembly has had a long immersion for no benefit at all.",
          "Working through the coating instead of removing it. The joint is reachable with an iron, and the film decomposes rather than moving aside. The breakdown products contaminate the joint and the laminate around it, and the result cannot be cleaned afterwards because the contamination is now inside the solder.",
          "No masking plan, so the recoat boundary is decided by accident. The boundary is where new coating meets old, and it is set the moment removal starts, whether or not anyone chose it. An unplanned edge is where delamination begins, and that puts a moisture path directly into the area just repaired.",
          "No record, so a correctly repaired assembly cannot be shown to be correctly repaired. The coating identified, the method used, the operator and skill level, the inspection result, the material reapplied. Without those the work has nothing behind it, and on a defence assembly the evidence is the difference between a repair and a liability.",
        ],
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
          question: "What does removing a conformal coating involve?",
          answer: "Taking the protective polymer film off a populated circuit board so that a joint, track or component beneath it can be reached, then usually reapplying it. It is done for repair, failure analysis, modification or reverse engineering. See [why it is done at all](#why-remove).",
        },
        {
          question: "How do I identify the coating type?",
          answer: "By ultraviolet and visual inspection for the fluorescing tracer, thickness measurement, a hardness probe, and a controlled solvent test on a sacrificial area. The standard sets out six tests and a defining chart. More under [identifying the film first](#identification).",
        },
        {
          question: "Does IPA remove conformal coating?",
          answer: "No. Isopropyl alcohol is a cleaner and the standard's designated test solvent, not a stripper, and it will not remove cured film in any family. Mostly it redistributes contamination. See the [mistakes section](#mistakes).",
        },
        {
          question: "How is acrylic coating removed?",
          answer: "Acrylic dissolves in a range of common solvents and comes away without heat or abrasion, which is why it is specified where rework is expected. The constraint is solvent compatibility with the mask and markings, not with the film. [What each family does](#coating-types).",
        },
        {
          question: "How is silicone coating removed?",
          answer: "Silicone resists most solvents that dissolve acrylic and swells rather than dissolving, so it is lifted or peeled away in a sheet, or removed mechanically. Dedicated strippers exist for it. Covered in the [family-by-family breakdown](#coating-types).",
        },
        {
          question: "How is parylene removed?",
          answer: "Abrasion, oxygen plasma or laser ablation. Parylene is extremely solvent-resistant, and the only reliable chemical route below its melting point is long immersion in a tetrahydrofuran-based solvent, which separates the film rather than dissolving it. See the [method descriptions](#methods).",
        },
        {
          question: "Which standard covers coating removal?",
          answer: "IPC-7711/7721, Rework, Modification and Repair of Electronic Assemblies, revision D of December 2023. IPC describes it as a guideline, although its requirements flow down when a contract invokes it as the controlling document. [What it governs](#ipc-7711).",
        },
        {
          question: "Are plasma and laser covered by the standard?",
          answer: "No. Oxygen plasma and laser ablation are widely used and often preferred in microelectronics, but neither is among the methods IPC-7711/7721 sets out — which matters when an IPC-conformant process is contractually required. [Where that line falls](#methods).",
        },
        {
          question: "Is MIL-I-46058 still current?",
          answer: "It was declared inactive for new designs in 1995, and IPC-CC-830 is the current qualification route. Testing against it remains possible and its qualified products list is still maintained. [What an old drawing citation tells you](#qualification).",
        },
        {
          question: "Can coating be removed without damaging the board?",
          answer: "Yes, with the coating identified and the method matched to it. The damage worth worrying about is the kind that is invisible at the time and then sealed under the new film. [The failure modes](#damage).",
        },
        {
          question: "Does the board need recoating afterwards?",
          answer: "If it returns to service, yes — the protection formed part of what was originally approved. Recoating needs cleaning, a prepared boundary, a masking plan, a cure route, and often environmental re-qualification. [What recoating involves](#recoating).",
        },
        {
          question: "What decides which removal method to use?",
          answer: "The coating family, why it is coming off and the damage tolerance that follows, whether the job is selective or whole-board, what on the assembly cannot be touched, and whether an IPC-conformant process is contractually required. [The nine-point checklist](#how-to-choose).",
        },
      ],
    },
  ],
};
