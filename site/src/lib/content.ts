// Site copy. Describes the kinds of work and how it is done.
// No project figures, client names, certifications or fleet counts appear here;
// add them only once they are confirmed.

export type Img = { src: string; alt: string };

const img = (name: string, alt: string): Img => ({ src: `/images/${name}.jpg`, alt });

export const photos = {
  hero: img("hero-expressway-night", "Divided highway at night with lit carriageways and a planted median"),
  carriageway: img("highway-carriageway", "Freshly finished concrete highway carriageway under a clear sky"),
  rural: img("rural-road-earthwork", "Earthwork for a new rural road cut through wooded hills"),
  excavator: img("excavator-earthwork", "Excavator grading red soil on a road site"),
  paver: img("asphalt-paver", "Tracked asphalt paver ready for bituminous paving"),
  roller: img("tandem-roller", "Single-drum vibratory roller on a compacted base"),
  grader: img("motor-grader", "Motor grader with its blade lowered on a site"),
  milling: img("cold-milling", "Cold milling machine removing a worn road surface"),
  repair: img("road-repair-crew", "Crew in high-visibility vests spreading and raking fresh asphalt"),
  qc: img("quality-check-surface", "Engineer checking a newly laid road surface beside the edge marking"),
  survey: img("survey-total-station", "Total station and prism set up for levels and alignment"),
  drainage: img("drainage-bridge", "Road bridge and channel with lined drainage below the carriageway"),
  piles: img("pile-reinforcement", "Steel reinforcement cages for bridge piles laid out on site"),
  barriers: img("crash-barriers", "Steel crash barriers and safety blocks along a new road"),
  trails: img("traffic-light-trails", "Light trails of traffic on a curving highway at dusk"),
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  scope: string[];
  plant: string[];
  image: Img;
  icon: "route" | "trees" | "layers" | "move-horizontal" | "wrench" | "waves" | "landmark" | "traffic-cone" | "construction";
};

export const services: Service[] = [
  {
    slug: "highway-construction",
    title: "Highway construction",
    short: "New national, state and district highway stretches, from earthwork to final surface.",
    intro:
      "Highway work runs on alignment, levels and layer discipline. We take a stretch from cleared corridor to opened carriageway: embankment, subgrade, granular layers, bituminous or concrete surfacing, shoulders, drainage and marking, built to the drawings and specification in the contract.",
    scope: [
      "Clearing, grubbing and embankment construction",
      "Subgrade preparation and compaction",
      "Granular sub-base and wet mix macadam",
      "Bituminous layers or concrete pavement",
      "Shoulders, kerbs and median works",
      "Cross drainage, signage and marking",
    ],
    plant: ["Excavators", "Motor graders", "Vibratory rollers", "Asphalt pavers", "Tippers"],
    image: photos.carriageway,
    icon: "route",
  },
  {
    slug: "road-construction",
    title: "Road construction",
    short: "City roads, link roads and internal roads for townships and industrial areas.",
    intro:
      "Urban and link roads bring their own constraints: traffic that cannot stop, utilities under the surface and neighbours on both sides. We plan diversions, phase the work by section and keep the site tidy so a road can be built without closing a neighbourhood.",
    scope: [
      "New carriageway and service lanes",
      "Township, colony and industrial internal roads",
      "Footpaths, kerbs and channels",
      "Utility-aware excavation and backfill",
      "Traffic diversion and phased construction",
    ],
    plant: ["Excavators", "Rollers", "Asphalt pavers", "Tippers"],
    image: photos.excavator,
    icon: "construction",
  },
  {
    slug: "rural-road-development",
    title: "Rural road development",
    short: "All-weather roads that connect villages to markets, schools and health centres.",
    intro:
      "A rural road has to survive monsoons with little maintenance. We focus on what keeps it open: a well-compacted embankment, a sound granular base, a sealed surface and drainage that takes water away from the pavement.",
    scope: [
      "New connectivity roads and upgrades of earthen tracks",
      "Embankment raising in flood-prone stretches",
      "Granular base and bituminous surfacing",
      "Pipe and slab culverts at cross drainage points",
      "Road furniture and village approach works",
    ],
    plant: ["Motor graders", "Rollers", "Tippers", "Water tankers"],
    image: photos.rural,
    icon: "trees",
  },
  {
    slug: "asphalt-paving",
    title: "Asphalt paving",
    short: "Bituminous macadam and concrete laid at the right temperature, thickness and density.",
    intro:
      "Asphalt is unforgiving: mix temperature, laying speed and rolling pattern decide how long a surface lasts. Paving is planned from plant to paver so material arrives within its working window and every pass is compacted before it cools.",
    scope: [
      "Prime coat and tack coat",
      "Dense bituminous macadam (DBM)",
      "Bituminous concrete wearing course (BC)",
      "Overlays and resurfacing",
      "Temperature and thickness checks during laying",
    ],
    plant: ["Asphalt pavers", "Tandem and pneumatic rollers", "Bitumen sprayers", "Tippers"],
    image: photos.paver,
    icon: "layers",
  },
  {
    slug: "road-widening-strengthening",
    title: "Road widening and strengthening",
    short: "Adding lanes and structural capacity to roads that traffic has outgrown.",
    intro:
      "Widening means joining new pavement to old without creating a weak seam. We bench into the existing embankment, build the new section in layers to match, and strengthen the full width with an overlay designed for the traffic the road now carries.",
    scope: [
      "Two-lane to four-lane and intermediate widening",
      "Benching and embankment extension",
      "Matching granular and bituminous layers",
      "Strengthening overlays on the existing carriageway",
      "Shifting of utilities and drainage at the new edge",
    ],
    plant: ["Excavators", "Motor graders", "Rollers", "Asphalt pavers"],
    image: photos.grader,
    icon: "move-horizontal",
  },
  {
    slug: "road-rehabilitation-maintenance",
    title: "Rehabilitation and maintenance",
    short: "Restoring worn roads: milling, patching, resurfacing and routine upkeep.",
    intro:
      "Most roads fail at the surface first. Catching that early is far cheaper than reconstruction. We assess the distress, remove failed material, repair the base where needed and resurface, with traffic kept moving through the work zone.",
    scope: [
      "Pothole and patch repairs",
      "Cold milling of failed surfaces",
      "Base repairs and crack sealing",
      "Resurfacing and renewal coats",
      "Periodic and routine maintenance",
    ],
    plant: ["Cold milling machine", "Rollers", "Asphalt pavers", "Tippers"],
    image: photos.repair,
    icon: "wrench",
  },
  {
    slug: "drainage-culverts",
    title: "Drainage and culverts",
    short: "Side drains, pipe and box culverts that keep water out of the pavement.",
    intro:
      "Water destroys more roads than traffic does. Drainage is built as part of the road, not after it: side drains with proper fall, culverts at every natural flow path, and outlets that discharge away from the embankment.",
    scope: [
      "Lined and unlined side drains",
      "Hume pipe culverts",
      "RCC box and slab culverts",
      "Catch pits, inlets and outfalls",
      "Protection works at drain outlets",
    ],
    plant: ["Excavators", "Concrete mixers", "Cranes for pipe laying"],
    image: photos.drainage,
    icon: "waves",
  },
  {
    slug: "bridges-civil-structures",
    title: "Bridges and civil structures",
    short: "Minor bridges, retaining walls and the structures a road depends on.",
    intro:
      "Where a road meets a stream, a slope or a junction, it needs structure. We build the civil works that sit within road projects: foundations, substructure and deck for minor bridges, plus retaining walls, toe walls and approach slabs.",
    scope: [
      "Minor bridge foundations and substructure",
      "RCC decks and approach slabs",
      "Retaining walls and toe walls",
      "Reinforcement, formwork and concreting",
      "Wearing coat and expansion joints",
    ],
    plant: ["Excavators", "Concrete mixers", "Cranes", "Vibrators"],
    image: photos.piles,
    icon: "landmark",
  },
  {
    slug: "road-marking-safety",
    title: "Road marking and safety works",
    short: "Lane markings, studs, signs and crash barriers that make a road safe to use.",
    intro:
      "A finished pavement is not a finished road until drivers can read it. We install the marking and safety furniture that guides traffic by day and night: thermoplastic markings, reflective studs, signage and barriers at embankments and curves.",
    scope: [
      "Thermoplastic lane and edge markings",
      "Reflective road studs",
      "Cautionary, mandatory and informatory signs",
      "Metal beam crash barriers",
      "Delineators, hazard markers and kilometre stones",
    ],
    plant: ["Marking applicator", "Barrier installation crew", "Work-zone safety kit"],
    image: photos.barriers,
    icon: "traffic-cone",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

// The pavement cross-section, bottom to top. Thicknesses are indicative drawing proportions, not specifications.
export const layers = [
  { code: "BC", name: "Bituminous concrete", role: "Wearing course: skid resistance and a sealed, smooth surface.", service: "asphalt-paving", h: 18, color: "#151a20" },
  { code: "DBM", name: "Dense bituminous macadam", role: "Binder course: carries and spreads wheel loads.", service: "asphalt-paving", h: 30, color: "#2a3038" },
  { code: "WMM", name: "Wet mix macadam", role: "Base: graded aggregate, compacted at optimum moisture.", service: "highway-construction", h: 34, color: "#7b746b" },
  { code: "GSB", name: "Granular sub-base", role: "Drainage layer and load spread over the subgrade.", service: "highway-construction", h: 34, color: "#a59a88" },
  { code: "SG", name: "Subgrade", role: "Compacted natural or selected soil: the foundation.", service: "road-construction", h: 44, color: "#b9875a" },
];

export type Work = {
  title: string;
  setting: string;
  description: string;
  typical: string[];
  image: Img;
};

export const works: Work[] = [
  {
    title: "Highway stretches",
    setting: "National and state highways",
    description:
      "Two-lane and multi-lane carriageways with paved shoulders, medians, cross drainage and full marking, delivered section by section under live traffic.",
    typical: ["Embankment to wearing course", "Paved shoulders and medians", "Culverts and minor bridges"],
    image: photos.carriageway,
  },
  {
    title: "Rural connectivity roads",
    setting: "Village and district roads",
    description:
      "All-weather roads that replace earthen tracks, raised above flood level, with culverts wherever water crosses the alignment.",
    typical: ["Embankment raising", "Granular base and sealed surface", "Pipe and slab culverts"],
    image: photos.rural,
  },
  {
    title: "City and link roads",
    setting: "Urban roads and bypass links",
    description:
      "New roads and reconstruction inside the city, phased around traffic, utilities and frontage access, with footpaths and drains built alongside.",
    typical: ["Phased construction", "Kerbs, footpaths, channels", "Utility-aware excavation"],
    image: photos.excavator,
  },
  {
    title: "Widening and strengthening",
    setting: "Roads outgrown by traffic",
    description:
      "Extra lanes joined to the existing pavement without weak seams, followed by a strengthening overlay across the full width.",
    typical: ["Benching into old embankment", "Matched layer build-up", "Full-width overlay"],
    image: photos.grader,
  },
  {
    title: "Resurfacing and rehabilitation",
    setting: "Worn and damaged roads",
    description:
      "Failed surface milled out, base repaired where it has gone soft, and a new bituminous course laid to restore ride quality.",
    typical: ["Cold milling", "Base and patch repairs", "Bituminous resurfacing"],
    image: photos.milling,
  },
  {
    title: "Drainage and structures",
    setting: "Within road corridors",
    description:
      "Side drains, culverts, retaining walls and minor bridges: the civil works that let a road carry water and loads safely.",
    typical: ["Hume pipe and box culverts", "Retaining and toe walls", "Minor bridge works"],
    image: photos.drainage,
  },
  {
    title: "Township and industrial roads",
    setting: "Private developments",
    description:
      "Internal road networks for residential townships, warehouses and industrial estates, designed for the vehicles each site actually handles.",
    typical: ["Heavy-duty pavements", "Junctions and turning areas", "Marking and signage"],
    image: photos.paver,
  },
  {
    title: "Road safety installations",
    setting: "New and existing roads",
    description:
      "Markings, studs, signs and crash barriers added at handover or retrofitted where accident risk is high: curves, embankments and junctions.",
    typical: ["Thermoplastic marking", "Crash barriers", "Signage and studs"],
    image: photos.barriers,
  },
];

export type Machine = { name: string; role: string; stage: string; image?: Img };

export const machinery: Machine[] = [
  { name: "Excavators", stage: "Earthwork", role: "Cutting, loading and trenching for embankments, drains and culvert beds.", image: photos.excavator },
  { name: "Motor graders", stage: "Earthwork and base", role: "Shaping subgrade and granular layers to line, level and camber.", image: photos.grader },
  { name: "Vibratory rollers", stage: "Compaction", role: "Compacting soil and aggregate layers to the specified density.", image: photos.roller },
  { name: "Asphalt pavers", stage: "Surfacing", role: "Laying bituminous mixes at a uniform thickness and finish.", image: photos.paver },
  { name: "Cold milling machine", stage: "Rehabilitation", role: "Removing failed surface to a controlled depth before resurfacing.", image: photos.milling },
  { name: "Tippers and dumpers", stage: "Haulage", role: "Moving soil, aggregate and hot mix between plant, stockpile and site." },
  { name: "Water tankers", stage: "Compaction support", role: "Bringing layers to optimum moisture and controlling dust." },
  { name: "Survey instruments", stage: "Setting out", role: "Total stations and levels for alignment, levels and as-built checks.", image: photos.survey },
];

export const process = [
  { title: "Survey", body: "Site walk, levels and alignment checked against drawings before any quantity is priced." },
  { title: "Estimate", body: "Quantities, specification and programme set out item by item, so the scope is clear on both sides." },
  { title: "Mobilise", body: "Plant, material sources and crew lined up; traffic diversion and safety signage in place." },
  { title: "Build", body: "Layer by layer, each one checked and approved before the next goes down." },
  { title: "Test", body: "Density, thickness, levels and material tests recorded section by section." },
  { title: "Hand over", body: "Marking, cleanup and handover with the records for every stretch." },
];

export const reasons = [
  { title: "Roads only", body: "Road and road-related civil work is all we do, so the planning, plant and crews are built around it." },
  { title: "Layer discipline", body: "No layer is covered before it has been levelled, compacted and checked." },
  { title: "Built for the monsoon", body: "Drainage and camber are treated as part of the pavement, because water is what fails roads in Uttar Pradesh." },
  { title: "One point of contact", body: "The proprietor stays involved from estimate to handover, so decisions are made quickly on site." },
];

export const qualityChecks = [
  { title: "Before work", items: ["Levels and alignment surveyed against drawings", "Material sources sampled and approved", "Mix designs and specifications agreed"] },
  { title: "During work", items: ["Layer thickness and camber checked", "Field density tested after compaction", "Hot mix temperature checked at laying"] },
  { title: "After work", items: ["Surface regularity checked with straightedge", "Cores taken where the contract requires", "Records kept for every stretch handed over"] },
];

export const safety = [
  { title: "Work-zone traffic management", body: "Signs, cones, barricades and flagmen set out before work starts, with diversions planned so traffic keeps moving." },
  { title: "Protective equipment", body: "Helmets, high-visibility vests and safety shoes on every site; extra protection around hot mix and machinery." },
  { title: "Plant safety", body: "Machines checked daily, operated only by trained operators, with a banksman when reversing." },
  { title: "Night work", body: "Lighting towers, reflective signage and blinkers whenever work runs after dark." },
];

export const environment = [
  "Dust kept down with regular water sprinkling on haul roads and open layers.",
  "Milled asphalt reused in base or shoulders where the specification allows.",
  "Natural drainage paths kept open; no debris left in channels.",
  "Sites cleared and reinstated at handover.",
];

export const values = [
  { title: "Do it to drawing", body: "The specification is the minimum, not the target." },
  { title: "Say it straight", body: "Clear estimates, honest timelines, and problems raised early." },
  { title: "Keep people safe", body: "Crews, road users and neighbours go home unhurt." },
  { title: "Leave it better", body: "A clean site and a road the public is glad to drive on." },
];
