export type ServiceLine = {
  id: string;
  name: string;
  price: number;
  variableCost: number;
  fixedCost: number;
  note: string;
};

export type CaseOption = {
  id: string;
  label: string;
  note: string;
};

export type TeachingCase = {
  slug: string;
  kicker: string;
  title: string;
  narrative: string;
  question: string;
  options: CaseOption[];
};

export const sampleLearner = {
  id: "demo-learner",
  displayName: "Alex Quispe",
  role: "Sample learner",
  fictional: true,
} as const;

export const modules = [
  {
    href: "/learn/operations",
    index: "01",
    title: "Operations lab",
    summary: "An M/M/c queue calculator for a fictional emergency desk. Change arrivals and staffing and read the steady-state wait.",
  },
  {
    href: "/learn/finance",
    index: "02",
    title: "Service-line finance",
    summary: "Contribution margin and break-even volume in soles for invented procedure prices. Nothing here is a hospital’s books.",
  },
  {
    href: "/learn/cases",
    index: "03",
    title: "Peruvian case sketches",
    summary: "Three short classroom composites: a highland emergency night, a private operating room, and a polyclinic backlog.",
  },
] as const;

export const defaultQueue = {
  arrivalPerHour: 7.5,
  servicePerHour: 3,
  servers: 4,
} as const;

export const serviceLines: ServiceLine[] = [
  {
    id: "consult",
    name: "Outpatient consult (fictional)",
    price: 80,
    variableCost: 28,
    fixedCost: 12000,
    note: "Invented ambulatory visit. Fixed cost is the sample monthly clinic overhead assigned to this line.",
  },
  {
    id: "day-surgery",
    name: "Day-surgery bundle (fictional)",
    price: 2400,
    variableCost: 1450,
    fixedCost: 48000,
    note: "Invented day-surgery bundle. Supplies and anesthesia time sit in variable cost; the block fee sits in fixed cost.",
  },
  {
    id: "imaging",
    name: "Plain imaging study (fictional)",
    price: 150,
    variableCost: 40,
    fixedCost: 18000,
    note: "Invented imaging study. The fixed cost stands in for a leased machine in this sample, not a quote.",
  },
];

export const teachingCases: TeachingCase[] = [
  {
    slug: "highland-night",
    kicker: "Fictional highland district hospital",
    title: "Festival weekend in the emergency desk",
    narrative:
      "A made-up district hospital normally sees about 4 arrivals an hour overnight. On a festival weekend the teaching scenario raises that to 9 an hour. Each clinician can complete about 3 consultations an hour. The night roster is the decision. These rates are classroom numbers, not a census from a real facility.",
    question: "Which roster keeps a steady-state queue when arrivals are 9 per hour and each clinician serves 3 per hour?",
    options: [
      {
        id: "two",
        label: "Keep 2 clinicians",
        note: "Offered load is 9/3 = 3, which is above 2 servers. The queue has no steady state. In the model, waits grow through the night.",
      },
      {
        id: "three",
        label: "Call in a third clinician",
        note: "Three servers equal the offered load of 3. Utilization would be 100%. Erlang C still has no steady state at rho = 1. The desk is saturated.",
      },
      {
        id: "four",
        label: "Staff 4 clinicians",
        note: "Utilization is 9 / (4 × 3) = 75%. A steady state exists. The lab can then show the waiting time; staffing does not by itself set a clinical standard.",
      },
    ],
  },
  {
    slug: "or-block",
    kicker: "Fictional private clinic, Lima",
    title: "Whether to open another operating block",
    narrative:
      "A fictional clinic already covers its monthly operating-room fixed cost at the current volume. An extra afternoon block would add variable cost only for the cases that actually run. The sample day-surgery line prices a bundle at S/ 2,400 with S/ 1,450 variable cost. Empty minutes still consume the calendar, but they do not add that variable cost.",
    question: "Using only this sample line, what is the contribution of one extra bundle that actually runs?",
    options: [
      {
        id: "full-price",
        label: "S/ 2,400, the sticker price",
        note: "Price is not contribution. Supplies, drugs, and direct time are already counted in the S/ 1,450 variable cost.",
      },
      {
        id: "contribution",
        label: "S/ 950, price minus variable cost",
        note: "Contribution is 2,400 − 1,450 = 950 soles per bundle that runs. Whether to open the block still depends on whether that volume exists. This sample does not say it does.",
      },
      {
        id: "fixed",
        label: "S/ 48,000, the monthly fixed cost",
        note: "The monthly fixed cost is not the margin on one more case. In this sketch the fixed cost is already covered, so the extra case is judged on contribution.",
      },
    ],
  },
  {
    slug: "polyclinic-backlog",
    kicker: "Fictional social-security polyclinic",
    title: "Slots, no-shows, and a growing backlog",
    narrative:
      "A fictional polyclinic publishes 100 appointment slots a day and sees a 30% no-show rate in this sketch. Effective throughput is about 70 visits. Demand in the sketch is 80 requests a day. The backlog is a capacity gap, not a mystery of the booking software. No real insurance roster is used.",
    question: "Which reading matches the sample arithmetic?",
    options: [
      {
        id: "paper",
        label: "100 published slots cover 80 requests, so the backlog should shrink",
        note: "Published slots are not completed visits. 100 × (1 − 0.30) = 70 completed visits, which is under the 80 requests.",
      },
      {
        id: "gap",
        label: "Effective capacity is about 70 visits, short of 80 requests",
        note: "The gap is about 10 requests a day in this sketch. Overbooking or a lower no-show rate are separate operational choices; neither is prescribed here.",
      },
      {
        id: "demand",
        label: "Demand must be 30 because the no-show rate is 30%",
        note: "The no-show rate applies to booked slots, not to the count of new requests. The sample demand stays 80.",
      },
    ],
  },
];

export const labStations = [
  { name: "Triage", detail: "First contact in the fictional emergency flow." },
  { name: "Consult", detail: "The servers in the queue model sit here." },
  { name: "Observation", detail: "A holding step before exit. Not a bed census." },
] as const;
