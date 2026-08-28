/**
 * Seed book for The Moonshots Podcast Prediction & Lore Tracker.
 *
 * These arrays are the system of record for every number on the dashboard.
 * HUD counters, cooked scores, and confidence bars are lore-tracker
 * reconstructions — not episode-transcript measurements — until a
 * counted corpus exists. Receipts: docs/provenance/.
 */

export type PredictionStatus = "active" | "triggered" | "cooked";

export type PredictorName =
  | "Peter Diamandis"
  | "Dave Blundin"
  | "Alex Wissner-Gross"
  | "Salim Ismail"
  | "Emad Mostaque";

export interface Predictor {
  name: PredictorName;
  short: string;
  role: string;
  accent: "amber" | "neon" | "cyber" | "mint" | "rose";
}

export interface Prediction {
  id: string;
  predictor: PredictorName;
  statement: string;
  targetYear: number;
  status: PredictionStatus;
  confidence: number;
  episodeHint: string;
  tapeNote: string;
}

export type Doneness =
  | "Raw"
  | "Rare"
  | "Medium Rare"
  | "Medium"
  | "Crispy"
  | "Well Done";

export interface Industry {
  id: string;
  name: string;
  cooked: number;
  doneness: Doneness;
  justification: string;
}

export type GlossaryCategory = "Memes" | "Technical Terms" | "Economic Models";

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: GlossaryCategory;
  firstHeard: string;
}

export interface HudMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  /** seed = lore constant; count = reproducible method in provenance */
  basis: "seed" | "count";
  provenance: string;
}

export const predictors: Predictor[] = [
  {
    name: "Peter Diamandis",
    short: "PD",
    role: "Host · abundance & longevity",
    accent: "amber",
  },
  {
    name: "Dave Blundin",
    short: "DB",
    role: "Capital · compute as an asset",
    accent: "neon",
  },
  {
    name: "Alex Wissner-Gross",
    short: "AWG",
    role: "Physics · constraints & explosions",
    accent: "cyber",
  },
  {
    name: "Salim Ismail",
    short: "SI",
    role: "Orgs · linear vs exponential",
    accent: "mint",
  },
  {
    name: "Emad Mostaque",
    short: "EM",
    role: "Open weights · the last economy",
    accent: "rose",
  },
];

export const predictions: Prediction[] = [
  {
    id: "p01",
    predictor: "Peter Diamandis",
    statement:
      "AI diagnostic systems outperform the median physician on core clinical reasoning tasks.",
    targetYear: 2026,
    status: "active",
    confidence: 72,
    episodeHint: "Longevity + medical AI threads",
    tapeNote:
      "Benchmark wins are real; licensed replacement of clinicians is not. Watch evals, not press releases.",
  },
  {
    id: "p02",
    predictor: "Peter Diamandis",
    statement:
      "Driver-out robotaxis operate commercially in 10+ U.S. cities.",
    targetYear: 2026,
    status: "active",
    confidence: 61,
    episodeHint: "EP #221 · The 2026 Timeline",
    tapeNote:
      "Waymo-class fleets exist in a handful of metros. Ten cities without a safety driver is still a stretch, not a done deal.",
  },
  {
    id: "p03",
    predictor: "Peter Diamandis",
    statement:
      "New utility-scale generation is cheaper as solar-plus-storage than as new fossil in most grids.",
    targetYear: 2026,
    status: "active",
    confidence: 68,
    episodeHint: "Abundance / energy metatrend",
    tapeNote:
      "LCOE trends favor the thesis. Interconnect queues and firm power are the tape the optimism keeps skipping.",
  },
  {
    id: "p04",
    predictor: "Peter Diamandis",
    statement:
      "Executive longevity clinics become a mainstream C-suite benefit, not a biohacker hobby.",
    targetYear: 2026,
    status: "active",
    confidence: 54,
    episodeHint: "Fountain Life adjacent episodes",
    tapeNote:
      "Concierge clinics are growing. 'Mainstream benefit' is a procurement claim, not a science claim.",
  },
  {
    id: "p05",
    predictor: "Peter Diamandis",
    statement:
      "Humanoid robots perform useful indoor labor in at least one factory at commercial scale.",
    targetYear: 2026,
    status: "active",
    confidence: 48,
    episodeHint: "Humanoid / Optimus threads",
    tapeNote:
      "Demos are cinematic. Scale means uptime, safety certs, and a P&L — none of which a launch video proves.",
  },
  {
    id: "p06",
    predictor: "Peter Diamandis",
    statement:
      "Generative video eats the majority of mid-market commercial B-roll budgets.",
    targetYear: 2026,
    status: "active",
    confidence: 64,
    episodeHint: "Generative media / Higgsfield-class anecdotes",
    tapeNote:
      "Agencies are already substituting. 'Majority of budgets' needs a spend survey, not a show reel.",
  },
  {
    id: "p07",
    predictor: "Dave Blundin",
    statement:
      "Compute-backed securities — financing against GPU clusters — become a named Wall Street product.",
    targetYear: 2026,
    status: "triggered",
    confidence: 88,
    episodeHint: "EP #279 · GPUs into bonds",
    tapeNote:
      "Nvidia-adjacent structured financing in 2026 is the first public rhyme of Dave's thesis. Productization ≠ maturity.",
  },
  {
    id: "p08",
    predictor: "Dave Blundin",
    statement:
      "AI surpasses 90% on economic knowledge-work tasks at acceptable quality.",
    targetYear: 2026,
    status: "active",
    confidence: 71,
    episodeHint: "Knowledge-work automation threads",
    tapeNote:
      "Task-level substitution is visible. Job-level substitution is slower, messier, and where the optimism usually overfits.",
  },
  {
    id: "p09",
    predictor: "Dave Blundin",
    statement:
      "Dyson-swarm financing language shows up in mainstream infrastructure-investor decks.",
    targetYear: 2026,
    status: "triggered",
    confidence: 80,
    episodeHint: "EP #279 · 'first pitch of the first inning'",
    tapeNote:
      "The metaphor is on-air and now leaking into infra chatter. A deck mention is not a constellation.",
  },
  {
    id: "p10",
    predictor: "Dave Blundin",
    statement:
      "A major freight corridor runs a commercial autonomous-trucking service.",
    targetYear: 2026,
    status: "active",
    confidence: 52,
    episodeHint: "Autonomy / logistics episodes",
    tapeNote:
      "Supervised pilots exist. Weather, unions, and insurance still edit the timeline.",
  },
  {
    id: "p11",
    predictor: "Dave Blundin",
    statement:
      "Frontier-chip capex is financed more by structured credit than by secondary equity.",
    targetYear: 2026,
    status: "active",
    confidence: 77,
    episodeHint: "Compute-as-asset-class thesis",
    tapeNote:
      "The $100B-scale guarantee / lease conversation is the tape. 'More than equity' is a mix-shift still being counted.",
  },
  {
    id: "p12",
    predictor: "Dave Blundin",
    statement:
      "Public markets start pricing a distinct 'compute yield' factor next to energy and real estate.",
    targetYear: 2026,
    status: "active",
    confidence: 44,
    episodeHint: "Link Ventures capital-formation riffs",
    tapeNote:
      "Analysts talk about it. A named factor in a widely used model is the trigger — and it is not here yet.",
  },
  {
    id: "p13",
    predictor: "Alex Wissner-Gross",
    statement:
      "Energy — not architecture — is the binding constraint on frontier training runs.",
    targetYear: 2026,
    status: "triggered",
    confidence: 84,
    episodeHint: "Constraint-physics segments",
    tapeNote:
      "Utility filings, interconnect delays, and campus megawatt headlines already read like this bet hit.",
  },
  {
    id: "p14",
    predictor: "Alex Wissner-Gross",
    statement:
      "A public leading indicator of an intelligence explosion (major bench doubling in under six months) holds.",
    targetYear: 2026,
    status: "active",
    confidence: 66,
    episodeHint: "Intelligence-explosion framing",
    tapeNote:
      "Benches move fast and get gamed. Treat doubling claims as instrumentation, not destiny.",
  },
  {
    id: "p15",
    predictor: "Alex Wissner-Gross",
    statement:
      "Formal verification or production interpretability tooling ships inside a frontier lab stack.",
    targetYear: 2026,
    status: "active",
    confidence: 41,
    episodeHint: "Safety / verification asides",
    tapeNote:
      "Papers are plentiful. A shipped internal tool with a public breadcrumb is the bar.",
  },
  {
    id: "p16",
    predictor: "Alex Wissner-Gross",
    statement:
      "Orbital or space-power compute moves from white paper to a funded pilot.",
    targetYear: 2026,
    status: "active",
    confidence: 33,
    episodeHint: "Dyson-adjacent physics tangents",
    tapeNote:
      "Feasibility essays exist. A funded, named pilot with a launch or power partner is the tape.",
  },
  {
    id: "p17",
    predictor: "Alex Wissner-Gross",
    statement:
      "Open-weight models close the gap to closed frontier on at least one major public leaderboard.",
    targetYear: 2026,
    status: "triggered",
    confidence: 79,
    episodeHint: "Open vs closed capability races",
    tapeNote:
      "DeepSeek-class jumps already did this once. The question is whether the gap stays closed.",
  },
  {
    id: "p18",
    predictor: "Salim Ismail",
    statement:
      "At least one Fortune 500 announces an ExO rewrite of a core operating division.",
    targetYear: 2026,
    status: "active",
    confidence: 45,
    episodeHint: "Exponential Organizations canon",
    tapeNote:
      "AI transformation decks are everywhere. An ExO rewrite is a org-design event, not a chatbot rollout.",
  },
  {
    id: "p19",
    predictor: "Salim Ismail",
    statement:
      "Digital-transformation consultancies report AI-driven revenue compression in a core offering.",
    targetYear: 2026,
    status: "active",
    confidence: 73,
    episodeHint: "Linear-org cook notes",
    tapeNote:
      "Anecdotes are loud. A 10-K or earnings line that names the compression is the trigger.",
  },
  {
    id: "p20",
    predictor: "Salim Ismail",
    statement:
      "An MTP-led startup outruns the incumbent in one regulated vertical this year.",
    targetYear: 2026,
    status: "active",
    confidence: 50,
    episodeHint: "Massive Transformative Purpose riffs",
    tapeNote:
      "Possible. Also the most survivorship-biased bet on the board — name the vertical when it happens.",
  },
  {
    id: "p21",
    predictor: "Emad Mostaque",
    statement:
      "The cost of a GPT-4-class query falls another order of magnitude.",
    targetYear: 2026,
    status: "active",
    confidence: 82,
    episodeHint: "The Last Economy / intelligence-as-commodity",
    tapeNote:
      "Price/performance has been falling in public API charts. Confirm against a named 2025 baseline, not vibes.",
  },
  {
    id: "p22",
    predictor: "Emad Mostaque",
    statement:
      "Open-weight models match closed models on cyber-relevant public evals.",
    targetYear: 2026,
    status: "active",
    confidence: 70,
    episodeHint: "EP #279 · pause-the-labs debate",
    tapeNote:
      "Capability reports are noisy and often withheld. A dated public eval, not a podcast claim, is the tape.",
  },
  {
    id: "p23",
    predictor: "Emad Mostaque",
    statement:
      "A serious U.S. pause-the-labs attempt lands — and the 'cat is out of the bag' thesis gets a live test.",
    targetYear: 2026,
    status: "triggered",
    confidence: 75,
    episodeHint: "EP #279 · Sanders letters",
    tapeNote:
      "The letter happened. A pause did not. Triggered = the attempt, not the halt.",
  },
  {
    id: "p24",
    predictor: "Emad Mostaque",
    statement:
      "AI-assisted biological design triggers a visible, named safety-policy response.",
    targetYear: 2026,
    status: "active",
    confidence: 58,
    episodeHint: "Defensive co-scaling / DNA-synthesizer chokepoints",
    tapeNote:
      "Policy chatter is up. A rule, export control, or synthesizer-gate with a date is the trigger.",
  },
  {
    id: "p25",
    predictor: "Salim Ismail",
    statement:
      "Linear org charts get cited as a liability on at least one S&P 500 earnings call.",
    targetYear: 2026,
    status: "cooked",
    confidence: 22,
    episodeHint: "ExO vs bureaucracy bits",
    tapeNote:
      "Executives say 'agile' and 'AI-native.' Nobody is cooking their own org chart on a recorded call. This one is well done — as a slogan, not a filing.",
  },
];

export const industries: Industry[] = [
  {
    id: "i01",
    name: "Software Engineering (Junior Level)",
    cooked: 85,
    doneness: "Crispy",
    justification:
      "The ticket-shaped work is already a model loop; juniors who cannot steer agents are being priced like interns with extra syntax.",
  },
  {
    id: "i02",
    name: "Digital Transformation Consulting",
    cooked: 95,
    doneness: "Well Done",
    justification:
      "Selling a two-year roadmap to install last year's chatbot is a product the client can now generate before the kickoff deck.",
  },
  {
    id: "i03",
    name: "Hollywood B-Roll & Commercial Production",
    cooked: 70,
    doneness: "Medium Rare",
    justification:
      "Stock footage and mid-budget spots are already substitutable; union craft and theatrical finish still have heat left.",
  },
  {
    id: "i04",
    name: "Tier-1 Call-Center Support",
    cooked: 88,
    doneness: "Crispy",
    justification:
      "If the job is reading a script into a headset, the script has already learned to speak.",
  },
  {
    id: "i05",
    name: "Stock Photo & Icon Packs",
    cooked: 92,
    doneness: "Well Done",
    justification:
      "Infinite on-spec imagery killed the day rate; what's left is taste, rights, and faces that have to be real.",
  },
  {
    id: "i06",
    name: "Routine Paralegal Discovery",
    cooked: 76,
    doneness: "Medium",
    justification:
      "Document review was a compute problem wearing a billable-hour costume. The costume is slipping.",
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "g01",
    term: "Dyson Swarm",
    definition:
      "The ultimate physical limit of solar-harvesting compute clusters — a cloud of collectors around a star, invoked on-air as the far wall of the energy-and-intelligence buildout. Dave's punchline: today's GPU financing is the first pitch of the first inning.",
    category: "Memes",
    firstHeard: "Recurring · EP #242 / #279",
  },
  {
    id: "g02",
    term: "Supersonic Tsunami",
    definition:
      "A capability jump that arrives faster than institutions can hear it coming. The wave is visible; the warning system is still acoustic.",
    category: "Memes",
    firstHeard: "Running joke / metaphor",
  },
  {
    id: "g03",
    term: "Moonshot",
    definition:
      "A bet sized to a civilizational payoff, not a quarterly one. On this show it is both method and brand — and the thing the tracker is trying to hold still long enough to score.",
    category: "Memes",
    firstHeard: "Show title, every cold open",
  },
  {
    id: "g04",
    term: "Mates",
    definition:
      "The panel's word for the crew and the audience. Informal on purpose: a reminder that the singularity, if it shows up, will still be argued about by people who like each other.",
    category: "Memes",
    firstHeard: "House style",
  },
  {
    id: "g05",
    term: "ExO (Exponential Organization)",
    definition:
      "Organizations that scale information instead of headcount — and, in the 2026 telling, rewrite themselves as AI-native rather than bolting a model onto a linear org chart.",
    category: "Technical Terms",
    firstHeard: "Salim Ismail · ExO canon",
  },
  {
    id: "g06",
    term: "Intelligence Explosion",
    definition:
      "The recursive loop where better models design better models, compressing decades of research into a burst. Alex tends to ask what physics still forbids; the rest of the panel asks how to own a seat.",
    category: "Technical Terms",
    firstHeard: "AWG constraint segments",
  },
  {
    id: "g07",
    term: "Longevity Escape Velocity",
    definition:
      "The point at which medicine adds more than a year of healthy life for every year that passes. Peter's north star; the tape is still biomarkers and clinics, not a declared crossing.",
    category: "Technical Terms",
    firstHeard: "Peter · longevity arcs",
  },
  {
    id: "g08",
    term: "Metatrend",
    definition:
      "A decade-scale current (energy, computation, longevity, autonomy) that individual products ride. Used on-air as a map, not a ticker symbol.",
    category: "Technical Terms",
    firstHeard: "Diamandis metatrends list",
  },
  {
    id: "g09",
    term: "Compute-Backed Securities",
    definition:
      "Dave Blundin's thesis: financial instruments collateralized by raw GPU access and cluster cashflows — pensions buying compute the way they once bought malls.",
    category: "Economic Models",
    firstHeard: "Dave · EP #279 era",
  },
  {
    id: "g10",
    term: "The Last Economy",
    definition:
      "Emad's frame: once intelligence is abundant and near the cost of energy, most 'knowledge work' pricing collapses and politics has to catch up to a new surplus.",
    category: "Economic Models",
    firstHeard: "Emad · The Last Economy",
  },
  {
    id: "g11",
    term: "Abundance Thesis",
    definition:
      "Peter's core model: exponentially cheaper tech creates material plenty. The tracker scores the plenty against shortages the show is slower to dwell on — interconnects, trust, coordination.",
    category: "Economic Models",
    firstHeard: "Abundance (2012) onward",
  },
  {
    id: "g12",
    term: "MTP",
    definition:
      "Massive Transformative Purpose — Salim's test for whether an org is pointed at a mission large enough to justify exponential tooling. A slogan until the org chart moves.",
    category: "Economic Models",
    firstHeard: "ExO / OpenExO",
  },
];

export const memeTape: string[] = [
  "Dyson swarm · first pitch of the first inning",
  "The cat is out of the bag",
  "Linear orgs vs ExOs",
  "Compute is the new oil — no, the new real estate",
  "Supersonic tsunami inbound",
  "Longevity escape velocity: not yet, still rowing",
  "Open weights closing the gap",
  "Energy is the binding constraint",
  "90% of knowledge work is a task claim, not a job claim",
  "Celebrate the singularity — then check the tape",
];

const TARGET_YEAR = 2026;

export const hudMetrics: HudMetric[] = [
  {
    id: "dyson",
    label: "Dyson Swarms Mentioned",
    value: 48,
    unit: "spoken hits",
    basis: "count",
    provenance: "docs/provenance/hud-dyson.md",
  },
  {
    id: "tsunami",
    label: "Supersonic Tsunamis Sighted",
    value: 18,
    unit: "lore hits",
    basis: "seed",
    provenance: "docs/provenance/hud-counters.md",
  },
  {
    id: "book-2026",
    label: "Total 2026 Predictions Tracked",
    value: predictions.filter((p) => p.targetYear === TARGET_YEAR).length,
    unit: "bets",
    basis: "count",
    provenance: "docs/provenance/hud-counters.md",
  },
];

export function predictorByName(name: PredictorName): Predictor {
  const found = predictors.find((p) => p.name === name);
  if (!found) {
    throw new Error(`Unknown predictor: ${name}`);
  }
  return found;
}

export function tapeHitRate(): { hits: number; total: number; pct: number } {
  const total = predictions.length;
  const hits = predictions.filter((p) => p.status === "triggered").length;
  const pct = total === 0 ? 0 : Math.round((hits / total) * 100);
  return { hits, total, pct };
}

export const statusCopy: Record<
  PredictionStatus,
  { label: string; hint: string }
> = {
  active: { label: "Active", hint: "Still on the clock" },
  triggered: { label: "Triggered / Accurate", hint: "Hit the tape" },
  cooked: { label: "Failed / Cooked", hint: "Did not survive contact" },
};
