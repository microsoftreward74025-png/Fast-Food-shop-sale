export type ProjectCategory = 'All' | 'Residential' | 'Cultural' | 'Objects';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  year: string;
  areaOrScale: string;
  summary: string;
  brief: string;
  outcome: string;
  materials: string[];
  imageUrl?: string;
  imageAlt?: string;
  variant: 'photo' | 'drawing';
  featured?: boolean;
  metrics: ProjectMetric[];
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string;
  duration: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const HERO_MEDIA = {
  imageUrl: '/src/assets/images/hero_timber_house_1798143238310.jpg',
  imageAlt:
    'Contemporary timber and board-formed concrete residence overlooking misty Pacific Northwest evergreens at dusk',
  caption: 'Puget Sound Residence · Bainbridge Island, WA · Completed 2025',
};

export const STUDIO_MEDIA = {
  imageUrl: '/src/assets/images/studio_workspace_seattle_1798143238792.jpg',
  imageAlt:
    'Bright minimalist architecture studio with basswood scale models, rolled drawings, and material swatches on an oak drafting table',
  caption: 'Pioneer Square Drafting Room · Seattle',
};

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '14 Years',
    label: 'In Practice',
    detail: 'Founded in Seattle in 2012',
  },
  {
    value: '68',
    label: 'Completed Works',
    detail: 'Across North America and Europe',
  },
  {
    value: '1.4M sq ft',
    label: 'Built Area',
    detail: 'Timber, stone, and low-carbon concrete',
  },
  {
    value: '94%',
    label: 'Repeat Clients',
    detail: 'Commissions from returning partners',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mercer-island-pavilion',
    title: 'Mercer Island Pavilion',
    category: 'Cultural',
    location: 'Mercer Island, WA',
    year: '2025',
    areaOrScale: '6,800 sq ft',
    summary:
      'A quiet lakeside gallery and public reading room framed in slatted western red cedar and honed limestone.',
    brief:
      'Replace an aging concrete community annex with a low-slung public pavilion that honors the shoreline canopy and welcomes year-round exhibitions.',
    outcome:
      'Increased annual public attendance by 62% in its first twelve months while cutting operational heating load by 48% through passive solar orientation and radiant stone floors.',
    materials: ['Western Red Cedar', 'Honed Limestone', 'Low-Iron Glass'],
    imageUrl: '/src/assets/images/project_mercer_pavilion_1798143237684.jpg',
    imageAlt:
      'Minimalist cedar and limestone cultural pavilion reflected in a calm stone pool',
    variant: 'photo',
    featured: true,
    metrics: [
      { label: 'Attendance Growth', value: '+62% in 12 mo' },
      { label: 'Heating Reduction', value: '−48% kWh/m²' },
      { label: 'Construction Span', value: '14 Months' },
    ],
  },
  {
    id: 'cascade-ridge-residence',
    title: 'Cascade Ridge Residence',
    category: 'Residential',
    location: 'Mazama, WA',
    year: '2024',
    areaOrScale: '3,450 sq ft',
    summary:
      'A high-desert family home centered around a double-height oak volume and travertine fireplace hearth.',
    brief:
      'Design a four-season retreat capable of handling heavy winter snow loads while maintaining uninterrupted sightlines into the surrounding ponderosa pine grove.',
    outcome:
      'Completed 3% under target construction budget with locally milled white oak interiors and triple-pane glazing rated for −20°F mountain winters.',
    materials: ['White Oak', 'Honed Travertine', 'Lime Plaster'],
    imageUrl: '/src/assets/images/project_cascade_residence_1798143236302.jpg',
    imageAlt:
      'Sunlit double-height living room with oak slatted ceiling, travertine fireplace, and pine tree views',
    variant: 'photo',
    metrics: [
      { label: 'Budget Variance', value: '−3% under cap' },
      { label: 'Glazing U-Factor', value: '0.16 W/m²K' },
      { label: 'Timber Sourced', value: '100% regional' },
    ],
  },
  {
    id: 'no-04-ash-chair',
    title: 'No. 04 Ash Dining Chair',
    category: 'Objects',
    location: 'Zurich & Portland',
    year: '2025',
    areaOrScale: 'Edition of 240',
    summary:
      'Steam-bent solid white ash dining chair with exposed mortise-and-tenon joinery and hand-woven paper cord.',
    brief:
      'Develop a lightweight, repairable contract dining chair without metal fasteners for cultural cafés and private libraries.',
    outcome:
      'Adopted across six European museum cafés with zero structural warranty replacements after 18 months of daily public service.',
    materials: ['Solid White Ash', 'Danish Paper Cord', 'Natural Soap Finish'],
    imageUrl: '/src/assets/images/project_ash_chair_1798143237837.jpg',
    imageAlt:
      'Handcrafted solid white ash dining chair with woven paper cord seat on concrete floor',
    variant: 'photo',
    metrics: [
      { label: 'Chair Weight', value: '4.1 kg' },
      { label: 'Installations', value: '6 venues' },
      { label: 'Warranty Claims', value: '0 in 18 mo' },
    ],
  },
  {
    id: 'limmat-reading-room',
    title: 'Limmat Archive & Reading Room',
    category: 'Cultural',
    location: 'Zurich, CH',
    year: '2024',
    areaOrScale: '4,200 sq ft',
    summary:
      'Adaptive reuse of a nineteenth-century riverfront storehouse into an acoustic timber library and study archive.',
    brief:
      'Insert a quiet, climate-stabilized archive and 64 reading desks inside a protected masonry shell without piercing historic stone walls.',
    outcome:
      'Achieved NC-22 acoustic quiet inside the central reading hall and increased usable archival shelving capacity by 38% using freestanding Douglas fir bays.',
    materials: ['Douglas Fir', 'Acoustic Wool Felt', 'Brushed Brass'],
    variant: 'drawing',
    metrics: [
      { label: 'Archive Capacity', value: '+38% shelf linear m' },
      { label: 'Acoustic Rating', value: 'NC-22 interior' },
      { label: 'Seating', value: '64 reading desks' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Architectural Design',
    description:
      'Full-scope design for custom homes, cultural pavilions, and adaptive reuse structures—grounded in site light, local timber, and long-term durability.',
    deliverables: 'Feasibility · Concept Models · Permit Sets · Construction Docs',
    duration: '16–28 weeks',
  },
  {
    index: '02',
    title: 'Interior & Spatial Systems',
    description:
      'Cohesive millwork, natural stone detailing, acoustic planning, and daylighting strategies tailored to calm everyday use.',
    deliverables: 'Material Libraries · Custom Millwork · Lighting Plans',
    duration: '10–18 weeks',
  },
  {
    index: '03',
    title: 'Furniture & Editions',
    description:
      'Bespoke seating, tables, and architectural hardware developed directly alongside regional cabinetmakers and metalworkers.',
    deliverables: 'Full-Scale Prototypes · Joinery CAD · Small-Batch Production',
    duration: '8–14 weeks',
  },
  {
    index: '04',
    title: 'Construction Oversight',
    description:
      'Hands-on field administration from foundation pour to final hardware adjustment so built tolerances match the drawings.',
    deliverables: 'Contractor Bidding · Site Visits · Quality Sign-Off',
    duration: 'Project duration',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Our old annex felt dark and closed off from the lake. Northfield redesigned the roofline around daylight and local cedar, turning a neglected lot into the most visited room in the neighborhood.',
    author: 'Hannah Lindholm',
    role: 'Executive Director',
    organization: 'Mercer Arts Foundation',
    outcome: '62% increase in annual visitor attendance',
  },
  {
    quote:
      'Every drawing arrived clear, practical, and respected our fixed construction cap. We moved in ahead of the first winter storm and three years later the house still feels effortless to maintain.',
    author: 'David & Claire Okafor',
    role: 'Homeowners',
    organization: 'Cascade Ridge Commission',
    outcome: 'Delivered 3% under original construction budget',
  },
];

export const PROJECT_TYPE_OPTIONS = [
  'Residential',
  'Cultural',
  'Objects',
  'Adaptive Reuse',
] as const;

export const BUDGET_OPTIONS = [
  '$250k – $500k',
  '$500k – $1.2M',
  '$1.2M – $3M',
  '$3M+',
  'Furniture / Edition Inquiry',
] as const;
