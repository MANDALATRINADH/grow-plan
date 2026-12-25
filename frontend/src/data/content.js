export const INITIAL_NOTES = [
  {
    id: 'n1',
    subject: 'Mathematics',
    title: 'Speed Conversion Shortcut',
    content: 'km/h * (5/18) = m/s | m/s * (18/5) = km/h. Relative speed: same direction = |v1 - v2|, opposite = v1 + v2.',
    source: 'Formula Sheet',
    pinned: true
  },
  {
    id: 'n2',
    subject: 'General Science',
    title: 'SI Units & Core Laws',
    content: 'Force: N | Work/Energy: J | Power: W | Resistance: Ohm | Ohm Law: V = I * R | Power: P = V * I = I^2 * R.',
    source: 'NCERT Quick Recall',
    pinned: false
  }
];

export const SYLLABUS_CATALOG = {
  Mathematics: [
    { topic: 'Number System & Divisibility', priority: 'High', formula: 'Dividend = Divisor * Quotient + Remainder; Sum of 1..n = n(n+1)/2' },
    { topic: 'Percentages & Net Change', priority: 'High', formula: 'Net % = a + b + (ab/100); Fraction 1/8 = 12.5%, 1/6 = 16.67%' },
    { topic: 'Ratio, Proportion & Mixtures', priority: 'High', formula: 'Alligation: (C2 - M) : (M - C1)' },
    { topic: 'Profit, Loss & Discount', priority: 'High', formula: 'SP = CP*(1 +- P/100) = MP*(1 - D/100)' },
    { topic: 'Simple & Compound Interest', priority: 'High', formula: 'SI = PRT/100; CI = P*(1 + R/100)^t - P; 2-yr CI-SI = P*(R/100)^2' },
    { topic: 'Time, Work & Pipes', priority: 'High', formula: 'M1*D1*H1/W1 = M2*D2*H2/W2; Combined rate = 1/A + 1/B' },
    { topic: 'Time, Speed, Trains & Boats', priority: 'High', formula: 'Upstream = B - S; Downstream = B + S; Boat = (U+D)/2' },
    { topic: 'Algebra & Identities', priority: 'Medium', formula: '(a+b)^2 - (a-b)^2 = 4ab; a^3 + b^3 = (a+b)(a^2 - ab + b^2)' },
    { topic: 'Trigonometry & Heights', priority: 'Medium', formula: 'sin^2 + cos^2 = 1; 1 + tan^2 = sec^2; tan 30 = 1/sqrt(3), tan 60 = sqrt(3)' },
    { topic: 'Mensuration 2D & 3D', priority: 'Medium', formula: 'Circle Area = pi*r^2; Cylinder Vol = pi*r^2*h; Cone Vol = (1/3)*pi*r^2*h' },
    { topic: 'Statistics & Data Interpretation', priority: 'Medium', formula: 'Mode = 3*Median - 2*Mean; Avg Speed for equal dist = 2ab/(a+b)' }
  ],
  'General Intelligence & Reasoning': [
    { topic: 'Number, Letter & Mixed Series', priority: 'High', formula: 'Check diffs, ratios, squares/cubes, alternating twin series' },
    { topic: 'Coding-Decoding & EJOTY', priority: 'High', formula: 'EJOTY = 5, 10, 15, 20, 25; Opposite sum = 27' },
    { topic: 'Syllogism & Venn Diagrams', priority: 'High', formula: 'All A->B does not imply All B->A; check complementary pairs' },
    { topic: 'Seating & Puzzles', priority: 'High', formula: 'Circle facing center: left = clockwise, right = anti-clockwise' },
    { topic: 'Blood Relations & Family Tree', priority: 'Medium', formula: 'Separate generation rows; lock gender only from explicit clues' },
    { topic: 'Direction & Shadow Sense', priority: 'Medium', formula: 'Morning shadow falls West; Evening shadow falls East' },
    { topic: 'Statement, Assumption & Conclusion', priority: 'Medium', formula: 'Keep assumption implicit in statement; reject extreme generalizations' }
  ],
  'General Science': [
    { topic: 'Physics: Mechanics & Gravitation', priority: 'High', formula: 'v = u + at; s = ut + 0.5*at^2; F = G*m1*m2/r^2' },
    { topic: 'Physics: Electricity & Magnetism', priority: 'High', formula: 'R_series = R1+R2; 1/R_par = 1/R1 + 1/R2; H = I^2*R*t' },
    { topic: 'Physics: Light & Sound', priority: 'High', formula: '1/f = 1/v + 1/u; m = -v/u = h_i/h_o; v = f * lambda' },
    { topic: 'Chemistry: Mole, pH & Reactions', priority: 'High', formula: 'pH = -log10[H+]; Plaster of Paris = CaSO4.0.5H2O' },
    { topic: 'Biology: Cell, Nutrition & Systems', priority: 'High', formula: 'ATP currency; RBC lifespan ~120 days; vitamins A,B,C,D,E,K' }
  ],
  'General Awareness': [
    { topic: 'Indian Polity & Constitution', priority: 'High', formula: 'Art 14-18 Equality; Art 19-22 Freedom; Art 32 Writs; Art 368 Amend' },
    { topic: 'Modern History & Freedom Struggle', priority: 'High', formula: '1857 -> 1885 INC -> 1905 Swadeshi -> 1920 NCM -> 1930 CDM -> 1942 QIM' },
    { topic: 'Geography, Rivers & Railways', priority: 'High', formula: '18 Indian Railway zones; Peninsular vs Himalayan drainage basins' },
    { topic: 'Economy, Budget & Schemes', priority: 'Medium', formula: 'Repo, SLR, CPI vs WPI, Fiscal Deficit, GST slabs' },
    { topic: 'Current Affairs (12-18 Months)', priority: 'High', formula: 'Awards, summits, sports, defence exercises, appointments, indices' }
  ]
};

export const CONCEPT_NOTES_CATALOG = {
  Mathematics: [
    {
      concept: 'Percentages, Ratio & Mixtures',
      summary: 'Convert ratios to fractions before calculating percentage shifts.',
      topics: ['Fraction-to-% table', 'Net % change', 'Successive ratio merging'],
      formula: 'Final = Initial * (1 + r1/100) * (1 + r2/100)'
    },
    {
      concept: 'Profit, Loss, SI & CI',
      summary: 'Keep CP, MP, principal, and effective annual rate separate.',
      topics: ['Marked price markup traps', 'Installment & CI/SI diff', 'Dishonest weight ratio'],
      formula: 'Effective Rate (2y CI) = r + r + r^2/100'
    }
  ],
  'General Intelligence & Reasoning': [
    {
      concept: 'Series, Coding & Syllogism',
      summary: 'Eliminate impossible conclusions first using Venn overlaps.',
      topics: ['Prime/square gaps', 'Letter shift pairs', 'Either-or cases'],
      formula: 'Opposite letter index = 27 - pos'
    }
  ],
  'General Awareness': [
    {
      concept: 'Polity, History & GK',
      summary: 'Group facts by chronology and constitutional parts.',
      topics: ['Schedules 1-12', 'Viceroys & Acts', 'Biosphere reserves'],
      formula: 'Recall via 3-pass spaced revision'
    }
  ],
  'General Science': [
    {
      concept: 'NCERT 9-10 Core',
      summary: 'Focus on units, formulas, chemical names, and diseases.',
      topics: ['Lens/mirror sign rules', 'Oxidation-reduction', 'Deficiency disorders'],
      formula: 'Power (D) = 100 / f(cm)'
    }
  ]
};

export const SCIENCE_NOTES = {
  Physics: [
    { title: 'SI Units & Constants', items: ['Force: Newton (N)', 'Energy/Work: Joule (J)', 'Power: Watt (W)', 'Resistance: Ohm', 'g ≈ 9.8 m/s^2'] },
    { title: 'Optics & Electricity', items: ['Mirror: 1/f = 1/v + 1/u', 'Lens Power: P = 1/f (m)', 'Ohm Law: V = I*R', 'Fuse wire: high resistance, low melting point'] }
  ],
  Chemistry: [
    { title: 'Acids, Bases & Salts', items: ['pH < 7 Acidic, 7 Neutral, > 7 Basic', 'Baking soda: NaHCO3', 'Washing soda: Na2CO3.10H2O', 'Bleaching powder: CaOCl2'] },
    { title: 'Metals & Periodic Trends', items: ['Most malleable: Gold', 'Best conductor: Silver', 'Amphoteric oxides: Al2O3, ZnO', 'Corrosion: redox reaction'] }
  ],
  Biology: [
    { title: 'Vitamins & Deficiency', items: ['A: Night blindness', 'B1: Beriberi', 'C: Scurvy', 'D: Rickets', 'K: Clotting delay'] },
    { title: 'Human Systems', items: ['Universal donor: O- (check Rh)', 'Master gland: Pituitary', 'Powerhouse: Mitochondria', 'Osmoregulation: Nephron'] }
  ]
};

export const PYQ_MOCK_SLOTS = Array.from({ length: 24 }, (_, idx) => {
  const num = idx + 1;
  const exam = idx < 12 ? 'NTPC' : 'Group D';
  const paperNo = idx < 12 ? num : num - 12;
  return {
    id: `pyq-slot-${num}`,
    code: `PYQ-${exam === 'NTPC' ? 'NTPC' : 'GD'}-${String(paperNo).padStart(2, '0')}`,
    exam,
    title: `RRB ${exam} Previous Year Paper Slot #${paperNo}`,
    durationMinutes: 90,
    targetQuestions: 100
  };
});