/**
 * CENTRALIZED AIRCRAFT SPECIFICATION & PROJECT CONFIGURATION
 * -----------------------------------------------------------------------------
 * Edit this file to update all text, dimensions, materials, manufacturing steps,
 * flight test data, and commercial figures across the entire application.
 *
 * All currently unfinalized engineering data uses explicit "TBD" or
 * "To be determined" placeholders.
 */

export interface SpecRow {
  code: string;
  parameter: string;
  value: string;
  unit: string;
  notes: string;
}

export interface ConceptBlock {
  code: string;
  title: string;
  value: string;
  description: string;
}

export interface MaterialComponentRow {
  componentId: string;
  componentName: string;
  material: string;
  selectionRationale: string;
  structuralMethod: string;
  keyProperties: string;
}

export interface PlaceholderMediaSlot {
  id: string;
  code: string;
  title: string;
  assetType: 'CAD DRAWING' | 'COMPONENT PHOTO' | 'WORKSHOP PHOTO' | 'SKETCH' | 'RENDER' | 'FINISHED PHOTO';
  aspectNote: string;
  description: string;
}

export interface ManufacturingStepItem {
  stepNumber: string;
  title: string;
  status: string;
  summary: string;
  toolingAndEquipment: string;
  toleranceTarget: string;
  placeholderMedia: PlaceholderMediaSlot;
}

export interface FlightMetricItem {
  code: string;
  label: string;
  value: string;
  unit: string;
  method: string;
}

export interface CommercialField {
  code: string;
  label: string;
  value: string;
  detail: string;
}

export const AIRCRAFT_CONFIG = {
  meta: {
    projectCode: 'VZL-1',
    aircraftName: 'PROJECT VZL-1 [NAME TBD]',
    modelDesignation: 'MOD-00 // REV 0.1',
    institution: 'University Aerospace Engineering Project',
    documentStatus: 'PRELIMINARY DEVELOPMENT SPECIFICATION',
    lastUpdated: 'TBD',
    viewerModelPath: null as string | null, // Set to e.g. '/models/aircraft.glb' once final 3D CAD export is ready
  },

  navigation: [
    { id: 'overview', num: '01', label: 'Overview' },
    { id: 'concept', num: '02', label: 'Design Concept' },
    { id: 'specifications', num: '03', label: 'Specifications' },
    { id: 'materials', num: '04', label: 'Materials' },
    { id: 'manufacturing', num: '05', label: 'Manufacturing' },
    { id: 'visualization', num: '06', label: 'Visualization' },
    { id: 'performance', num: '07', label: 'Performance' },
    { id: 'commercial', num: '08', label: 'Commercial' },
  ],

  hero: {
    eyebrow: 'DOC // VZL-1-SPEC-001',
    headline: 'PROJECT VZL-1',
    subDesignation: 'Model Designation: TBD // In Development',
    introduction:
      'Student-designed aircraft engineering platform currently in preliminary development for the university flight competition and product engineering evaluation. Final airframe geometry, material selection, structural sizing, and flight performance metrics are to be determined.',
    quickOverview: [
      { label: 'CLASSIFICATION', value: 'TBD' },
      { label: 'WINGSPAN', value: 'TBD' },
      { label: 'EMPTY WEIGHT', value: 'TBD' },
      { label: 'PROPULSION', value: 'TBD' },
      { label: 'DEV STAGE', value: 'CONCEPT / PRE-TEST' },
    ],
    viewerNote:
      'Temporary parametric reference geometry active. Architecture supports direct drop-in replacement with final .GLB / .GLTF CAD export.',
  },

  designConcept: {
    sectionNumber: '02',
    title: 'Design Concept',
    subtitle: 'Foundational mission requirements, aerodynamic architecture, and engineering rationale.',
    blocks: [
      {
        code: 'DC-01',
        title: 'Aircraft Type & Classification',
        value: 'To be determined',
        description:
          'Final airframe configuration (wing placement, empennage layout, and competition class) is pending trade-off analysis and preliminary sizing.',
      },
      {
        code: 'DC-02',
        title: 'Purpose & Intended Application',
        value: 'University Flight Competition & Product Concept',
        description:
          'Designed to satisfy university aerodynamic engineering competition criteria while establishing a repeatable, manufacturable product baseline.',
      },
      {
        code: 'DC-03',
        title: 'Explanation of Design Choices',
        value: 'To be determined',
        description:
          'Detailed rationale governing fuselage cross-section, wing planform geometry, tail volume coefficients, and assembly tolerances will be documented upon design freeze.',
      },
      {
        code: 'DC-04',
        title: 'Aerodynamic Characteristics & Principles',
        value: 'To be determined',
        description:
          'Operating Reynolds number regime, airfoil selection, lift-to-drag polar targets, and static/dynamic stability margins remain under evaluation.',
      },
      {
        code: 'DC-05',
        title: 'Key Design Features & Advantages',
        value: 'To be determined',
        description:
          'Primary structural and aerodynamic differentiators (e.g., modularity, maintainability, center-of-gravity adjustability, and field repairability) are pending prototype testing.',
      },
    ] as ConceptBlock[],
  },

  technicalSpecifications: {
    sectionNumber: '03',
    title: 'Technical Specifications',
    subtitle: 'Master dimensional, mass, structural, and aerodynamic specification schedule.',
    statusNotice: 'STATUS: PRELIMINARY // ALL UNFINALIZED FIGURES MARKED TBD',
    rows: [
      {
        code: 'SPEC-01',
        parameter: 'Aircraft Type',
        value: 'TBD',
        unit: '—',
        notes: 'Classification and configuration pending preliminary design review.',
      },
      {
        code: 'SPEC-02',
        parameter: 'Wingspan',
        value: 'TBD',
        unit: 'mm / in',
        notes: 'Tip-to-tip projected span to be determined after aspect ratio optimization.',
      },
      {
        code: 'SPEC-03',
        parameter: 'Overall Length',
        value: 'TBD',
        unit: 'mm / in',
        notes: 'Nose tip to trailing edge of empennage; pending tail moment arm sizing.',
      },
      {
        code: 'SPEC-04',
        parameter: 'Overall Height',
        value: 'TBD',
        unit: 'mm / in',
        notes: 'Static ground attitude from lowest fuselage point to vertical stabilizer tip.',
      },
      {
        code: 'SPEC-05',
        parameter: 'Weight (Gross Mass)',
        value: 'TBD',
        unit: 'g / oz',
        notes: 'Target airframe mass including structural adhesives and required trim ballast.',
      },
      {
        code: 'SPEC-06',
        parameter: 'Wing Area',
        value: 'TBD',
        unit: 'cm² / dm²',
        notes: 'Reference planform area governing nominal wing loading.',
      },
      {
        code: 'SPEC-07',
        parameter: 'Construction Material',
        value: 'TBD',
        unit: '—',
        notes: 'Primary airframe material system pending structural weight-stiffness trade study.',
      },
      {
        code: 'SPEC-08',
        parameter: 'Propulsion System',
        value: 'TBD (If applicable)',
        unit: '—',
        notes: 'To be determined whether unpowered hand/catapult launch or powered configuration.',
      },
      {
        code: 'SPEC-09',
        parameter: 'Expected Flight Characteristics',
        value: 'TBD',
        unit: '—',
        notes: 'Target glide ratio (L/D), sink rate, and nominal cruise airspeed to be established.',
      },
    ] as SpecRow[],
  },

  materialsAndConstruction: {
    sectionNumber: '04',
    title: 'Materials & Construction',
    subtitle: 'Component material allocation, structural assembly methods, and mechanical rationale.',
    components: [
      {
        componentId: 'MAT-01',
        componentName: 'Main Wing Assembly',
        material: 'TBD',
        selectionRationale: 'To be determined based on stiffness-to-weight requirements and airfoil shaping accuracy.',
        structuralMethod: 'TBD (e.g., solid profiled, ribbed, or composite skin)',
        keyProperties: 'Density: TBD | Bending Stiffness: TBD',
      },
      {
        componentId: 'MAT-02',
        componentName: 'Fuselage & Nose Structure',
        material: 'TBD',
        selectionRationale: 'To be determined based on impact absorption and tail boom torsional rigidity.',
        structuralMethod: 'TBD',
        keyProperties: 'Impact Resistance: TBD | Mass Budget: TBD',
      },
      {
        componentId: 'MAT-03',
        componentName: 'Empennage (Horizontal & Vertical Tail)',
        material: 'TBD',
        selectionRationale: 'To be determined; prioritizing minimal aft mass to maintain forward CG margin.',
        structuralMethod: 'TBD',
        keyProperties: 'Warp Resistance: TBD | Thickness: TBD',
      },
      {
        componentId: 'MAT-04',
        componentName: 'Joining, Adhesives & Fasteners',
        material: 'TBD',
        selectionRationale: 'To be determined based on cure time, joint shear strength, and field repairability.',
        structuralMethod: 'TBD',
        keyProperties: 'Cure Window: TBD | Joint Mass: TBD',
      },
    ] as MaterialComponentRow[],
    structuralNotes: {
      designMethod: 'To be determined — structural load paths, spar placement, and joint reinforcement will be defined once primary materials are locked.',
      advantagesSummary: 'To be determined — comparative mass, cost, and sustainability metrics will be populated after material coupon testing.',
    },
    mediaPlaceholders: [
      {
        id: 'mat-photo-1',
        code: 'FIG 04-A',
        title: 'Component Material Specimen Photograph',
        assetType: 'COMPONENT PHOTO',
        aspectNote: '16:10 // HIGH-RES MACRO',
        description: 'Placeholder for photograph showing selected raw structural materials and cross-sectional grain/layup.',
      },
      {
        id: 'mat-drawing-1',
        code: 'DWG 04-B',
        title: 'Structural Cross-Section & Joint Drawing',
        assetType: 'CAD DRAWING',
        aspectNote: '16:10 // VECTOR ORTHOGRAPHIC',
        description: 'Placeholder for technical drawing illustrating wing saddle interface, internal spars, and adhesive fillets.',
      },
    ] as PlaceholderMediaSlot[],
  },

  manufacturingProcess: {
    sectionNumber: '05',
    title: 'Manufacturing Process',
    subtitle: 'Structured fabrication sequence from raw material preparation to final assembly and inspection.',
    steps: [
      {
        stepNumber: '01',
        title: 'Material Selection & Blank Preparation',
        status: 'TBD',
        summary: 'To be determined — grading, moisture/dimension verification, and rough blank cutting according to master templates.',
        toolingAndEquipment: 'TBD',
        toleranceTarget: 'TBD',
        placeholderMedia: {
          id: 'mfg-1',
          code: 'MFG-IMG-01',
          title: 'Stage 01 — Blank Preparation & Templates',
          assetType: 'WORKSHOP PHOTO',
          aspectNote: '4:3',
          description: 'Placeholder for workshop photograph or template layout sketch.',
        },
      },
      {
        stepNumber: '02',
        title: 'Wing Profiling & Airfoil Shaping',
        status: 'TBD',
        summary: 'To be determined — forming aerodynamic camber, leading edge radius, and trailing edge taper.',
        toolingAndEquipment: 'TBD',
        toleranceTarget: 'TBD',
        placeholderMedia: {
          id: 'mfg-2',
          code: 'MFG-DWG-02',
          title: 'Stage 02 — Airfoil Jig & Shaping Sketch',
          assetType: 'SKETCH',
          aspectNote: '4:3',
          description: 'Placeholder for airfoil sanding jig CAD drawing or workshop photo.',
        },
      },
      {
        stepNumber: '03',
        title: 'Fuselage & Tail Component Fabrication',
        status: 'TBD',
        summary: 'To be determined — shaping fuselage pod/boom geometry, stabilizer slots, and nose reinforcement.',
        toolingAndEquipment: 'TBD',
        toleranceTarget: 'TBD',
        placeholderMedia: {
          id: 'mfg-3',
          code: 'MFG-CAD-03',
          title: 'Stage 03 — Fuselage Fabrication CAD',
          assetType: 'CAD DRAWING',
          aspectNote: '4:3',
          description: 'Placeholder for fuselage machining drawing or caliper QC photograph.',
        },
      },
      {
        stepNumber: '04',
        title: 'Sub-Assembly Alignment & Bonding',
        status: 'TBD',
        summary: 'To be determined — fixture-aligned assembly of wing dihedral, wing incidence, and empennage perpendicularity.',
        toolingAndEquipment: 'TBD',
        toleranceTarget: 'TBD',
        placeholderMedia: {
          id: 'mfg-4',
          code: 'MFG-IMG-04',
          title: 'Stage 04 — Alignment Fixture Assembly',
          assetType: 'WORKSHOP PHOTO',
          aspectNote: '4:3',
          description: 'Placeholder for assembly jig photograph showing incidence and dihedral alignment.',
        },
      },
      {
        stepNumber: '05',
        title: 'Surface Finishing, Ballast & Quality Control',
        status: 'TBD',
        summary: 'To be determined — surface sealing, center-of-gravity balancing, mass inspection, and competition readiness sign-off.',
        toolingAndEquipment: 'TBD',
        toleranceTarget: 'TBD',
        placeholderMedia: {
          id: 'mfg-5',
          code: 'MFG-IMG-05',
          title: 'Stage 05 — Final CG Balance & QC Check',
          assetType: 'WORKSHOP PHOTO',
          aspectNote: '4:3',
          description: 'Placeholder for final inspection checklist and CG balance rig photograph.',
        },
      },
    ] as ManufacturingStepItem[],
  },

  designAndVisualization: {
    sectionNumber: '06',
    title: 'Design & Visualization',
    subtitle: 'Three-view orthographic technical drawings, dimensional envelopes, and finished product visual slots.',
    appearanceNotes:
      'Overall external aesthetic, surface finish, and high-visibility markings are to be determined. Visual documentation below reflects placeholder orthographic projections pending final CAD release.',
    orthographicDimensions: {
      wingspan: 'B = TBD',
      length: 'L = TBD',
      height: 'H = TBD',
      wingChord: 'C = TBD',
      tailSpan: 'Bt = TBD',
      cgDatum: 'CG = TBD',
    },
    componentAndRenderSlots: [
      {
        id: 'vis-1',
        code: 'DWG 06-A',
        title: 'Detailed Component View — Wing & Saddle Interface',
        assetType: 'CAD DRAWING',
        aspectNote: '16:10',
        description: 'Placeholder for exploded CAD detail of the wing-to-fuselage junction.',
      },
      {
        id: 'vis-2',
        code: 'DWG 06-B',
        title: 'Detailed Component View — Empennage Assembly',
        assetType: 'CAD DRAWING',
        aspectNote: '16:10',
        description: 'Placeholder for close-up CAD view of horizontal and vertical tail attachment.',
      },
      {
        id: 'vis-3',
        code: 'RND 06-C',
        title: 'Studio Render — Completed Aircraft (Isometric)',
        assetType: 'RENDER',
        aspectNote: '16:10',
        description: 'Placeholder for high-resolution 3D studio render of final production livery.',
      },
      {
        id: 'vis-4',
        code: 'PHO 06-D',
        title: 'Finished Prototype Photograph — Flightline',
        assetType: 'FINISHED PHOTO',
        aspectNote: '16:10',
        description: 'Placeholder for photograph of the built prototype prior to competition launch.',
      },
    ] as PlaceholderMediaSlot[],
  },

  flightPerformance: {
    sectionNumber: '07',
    title: 'Flight Performance',
    subtitle: 'Expected aerodynamic characteristics, stability assessment, testing protocol, and competition logs.',
    metrics: [
      {
        code: 'PERF-01',
        label: 'Flight Characteristics (Glide Ratio L/D)',
        value: 'TBD',
        unit: 'ratio',
        method: 'To be measured via controlled indoor/outdoor glide slope tests.',
      },
      {
        code: 'PERF-02',
        label: 'Flight Stability (Static & Dynamic)',
        value: 'TBD',
        unit: 'qualitative / margin',
        method: 'To be evaluated across launch perturbations and trim recovery.',
      },
      {
        code: 'PERF-03',
        label: 'Flight Distance',
        value: 'TBD',
        unit: 'm / ft',
        method: 'Measured horizontal ground track from calibrated launch point.',
      },
      {
        code: 'PERF-04',
        label: 'Flight Duration',
        value: 'TBD',
        unit: 's',
        method: 'Timed airborne endurance from release to initial ground contact.',
      },
    ] as FlightMetricItem[],
    testingMethodology:
      'To be determined — structured test matrix covering initial hand-glide trim verification, incremental ballast adjustments, wind-compensated outdoor trials, and repeatability logging.',
    testResultsSummary:
      'No flight tests conducted yet. Official test logs, launch angles, weather conditions, and recorded flight trajectories will be entered here upon prototype completion.',
    competitionEvaluation:
      'Performance evaluation during the university flight competition is pending. Final competition score, ranking, and post-flight engineering review notes will be recorded after event day.',
    testLogColumns: ['TRIAL ID', 'DATE', 'CONFIGURATION', 'WIND (m/s)', 'DISTANCE (m)', 'DURATION (s)', 'NOTES'],
    testLogRows: [
      ['T-001', 'TBD', 'Baseline Trim', 'TBD', 'TBD', 'TBD', 'Pending first prototype flight'],
      ['T-002', 'TBD', 'CG Adjustment #1', 'TBD', 'TBD', 'TBD', 'Pending test execution'],
      ['T-003', 'TBD', 'Competition Config', 'TBD', 'TBD', 'TBD', 'Pending competition evaluation'],
    ],
  },

  commercialProposal: {
    sectionNumber: '08',
    title: 'Product & Commercial Proposal',
    subtitle: 'Positioning the student engineering project as a structured, viable commercial offering.',
    fields: [
      {
        code: 'COM-01',
        label: 'Product Value Proposition',
        value: 'To be determined',
        detail:
          'Core commercial benefit and engineering reliability positioning (e.g., precision-manufactured STEM learning platform or competition-grade airframe) to be finalized with project team.',
      },
      {
        code: 'COM-02',
        label: 'Target Audience',
        value: 'To be determined',
        detail:
          'Primary customer segments (e.g., university aerospace programs, secondary STEM educators, hobbyist flight clubs) to be defined.',
      },
      {
        code: 'COM-03',
        label: 'Competitive Advantages',
        value: 'To be determined',
        detail:
          'Key market differentiators compared to off-the-shelf foam or mass-market kits pending final performance and durability benchmarks.',
      },
    ] as CommercialField[],
    financialSummary: [
      {
        code: 'FIN-01',
        label: 'Estimated Unit Material Cost',
        value: 'TBD',
        notes: 'Pending final bill of materials (BOM).',
      },
      {
        code: 'FIN-02',
        label: 'Estimated Manufacturing & Assembly Cost',
        value: 'TBD',
        notes: 'Pending cycle time and tooling amortization estimates.',
      },
      {
        code: 'FIN-03',
        label: 'Total Estimated Unit Cost (COGS)',
        value: 'TBD',
        notes: 'Sum of BOM, labor, and packaging.',
      },
      {
        code: 'FIN-04',
        label: 'Proposed Retail / Batch Selling Price',
        value: 'TBD',
        notes: 'Pending target gross margin and batch volume analysis.',
      },
    ],
  },
};
