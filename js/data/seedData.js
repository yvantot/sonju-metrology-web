/**
 * Authentic SONJU Metrology Solutions Inc. Seed Data
 *
 * Mirrors supabase/seed.sql 1-to-1 so the site displays complete, accurate
 * company information immediately in Local Demo Mode and falls back cleanly
 * if a Supabase table is not yet seeded.
 */

export const COMPANY_PROFILE = Object.freeze({
  legalName: 'SONJU Metrology Solutions Inc.',
  formerName: 'Sonju Engineering Services',
  foundedYear: 2009,
  founders: 'CEO John Erwin Juson and COO Ma. Victoria Juson',
  address: 'Blk 1 Lot 49 Jubilation Commercial Strip, Brgy. Zapote, Biñan City, Laguna 4024, Philippines',
  coordinates: { lat: 14.315181, lng: 121.081856 },
  phones: ['(049) 591-0807', '0917-170-0815', '0917-170-0231'],
  emails: ['admin@sonju.ph', 'qa@sonju.ph'],
  facebookUrl: 'https://www.facebook.com/sonjuengineering',
  complianceReelUrl: 'https://www.facebook.com/reel/2171501283377066',
  branches: [
    { name: 'Laguna Main Laboratory', location: 'Biñan City, Laguna', status: 'Active HQ' },
    { name: 'Cebu Satellite Laboratory', location: 'Cebu, Philippines', status: 'Active' },
    { name: 'Pampanga Satellite Laboratory', location: 'Pampanga, Philippines', status: 'Opening Soon' },
  ],
});

export const CORE_VALUES = Object.freeze([
  {
    id: 'integrity',
    title: 'Integrity',
    description:
      'We uphold honesty, impartiality, and ethical conduct in all calibration and operational activities, ensuring trustworthy and unbiased results.',
    icon: 'shield',
  },
  {
    id: 'customer-focus',
    title: 'Customer Focus',
    description:
      'We deliver reliable, traceable, and value-adding calibration services that meet customer requirements and strengthen confidence in their operations.',
    icon: 'target',
  },
  {
    id: 'concern-for-people',
    title: 'Concern for People',
    description:
      'We value and care for our people by fostering a respectful, safe, and supportive environment where teamwork, empathy, and accountability guide how we treat colleagues, customers, and partners.',
    icon: 'heart',
  },
  {
    id: 'excellence',
    title: 'Excellence',
    description:
      'We pursue technical competence, accuracy, and continual improvement in all aspects of our work, ensuring that our services consistently meet the highest standards.',
    icon: 'award',
  },
  {
    id: 'accuracy',
    title: 'Accuracy',
    description:
      'We ensure measurement accuracy and traceability through validated methods, calibrated reference standards, and disciplined adherence to ISO/IEC 17025:2017 requirements.',
    icon: 'crosshair',
  },
  {
    id: 'impartiality',
    title: 'Impartiality',
    description:
      'We protect the integrity of our calibration results by remaining free from conflicts of interest and by actively identifying and managing risks to impartiality.',
    icon: 'scale',
  },
]);

export const BENEFITS_AND_WELLNESS = Object.freeze([
  {
    title: 'HMO Coverage Starting Day 1',
    tag: 'Healthcare',
    description:
      'Immediate healthcare coverage upon employment so every team member starts with peace of mind from day one.',
  },
  {
    title: 'Medical Reimbursement',
    tag: 'Family Care',
    description:
      'Reimbursement for medicines, medical consultations, and qualified medical expenses — extendable to eligible family members.',
  },
  {
    title: 'Dental Benefits',
    tag: 'Preventive Care',
    description:
      'Extended dental care support designed to help employees maintain long-term oral health.',
  },
  {
    title: 'Optical Benefits',
    tag: 'Vision Support',
    description:
      'Additional vision care assistance beyond standard HMO coverage — especially valuable for precision metrology work.',
  },
  {
    title: 'Zumba Sessions',
    tag: 'Active Fitness',
    description:
      'Regular group Zumba sessions that build fitness, workplace energy, and camaraderie across departments.',
  },
  {
    title: 'Yoga Activities',
    tag: 'Mind & Balance',
    description:
      'Guided yoga activities supporting physical flexibility, wellness, and healthy stress management.',
  },
]);

export const SERVICE_ADVANTAGES = Object.freeze([
  {
    id: 'operational-efficiency',
    label: 'Operational Efficiency',
    subtitle: 'Designed to minimize downtime and support your operational schedules.',
    items: [
      {
        code: '01',
        title: 'Fast Turnaround Time',
        description:
          'Efficient laboratory processes minimize equipment downtime and keep your production lines running smoothly.',
      },
      {
        code: '02',
        title: 'Free Pick-Up and Delivery',
        description:
          'Convenient logistics support in selected areas simplifies instrument transport and calibration scheduling.',
      },
      {
        code: '03',
        title: 'Onsite Calibration Services',
        description:
          'Professional calibration performed directly at your facility for maximum operational efficiency.',
      },
      {
        code: '04',
        title: 'Rush Calibration Services',
        description:
          'Priority calibration options built for urgent audit deadlines and critical operational timelines.',
      },
      {
        code: '05',
        title: 'ERP-Driven Workflow',
        description:
          'Integrated enterprise systems streamline service tracking, scheduling, and calibration reporting.',
      },
    ],
  },
  {
    id: 'technology-expertise',
    label: 'Advanced Technology & Expertise',
    subtitle: 'Delivering accurate, reliable, and SI-traceable measurement results.',
    items: [
      {
        code: '01',
        title: 'State-of-the-Art Calibration Standards',
        description:
          'Advanced reference standards deliver highly accurate, reliable, and fully traceable measurement results.',
      },
      {
        code: '02',
        title: 'Automated Calibration Systems',
        description:
          'Continuous investment in automation improves consistency, repeatability, and turnaround for high-volume instruments.',
      },
      {
        code: '03',
        title: 'Radio Frequency Calibration up to 75 GHz',
        description:
          'Expanded high-frequency capability supports demanding RF and microwave instruments across electronics and telecom.',
      },
      {
        code: '04',
        title: 'Highly Experienced Technical Team',
        description:
          'Seasoned metrologists supported by continuous training and upskilling stay ahead of evolving international standards.',
      },
      {
        code: '05',
        title: 'Continuously Expanding Scope',
        description:
          'Proactively broadening accreditation scope, including planned inclusion of Particle Counter, Flow Meter, and Optical Equipment calibration.',
      },
    ],
  },
  {
    id: 'nationwide-accessibility',
    label: 'Nationwide Accessibility',
    subtitle: 'Providing reliable calibration services wherever your operations are located.',
    items: [
      {
        code: '01',
        title: 'Strategic Location',
        description:
          'Our Biñan, Laguna headquarters sits near major CALABARZON industrial parks for fast service and responsive logistics.',
      },
      {
        code: '02',
        title: 'Growing National Network',
        description:
          'With our main laboratory in Laguna, satellite laboratory in Cebu, and upcoming Pampanga hub, we serve clients efficiently nationwide.',
      },
    ],
  },
  {
    id: 'sustainability-digital',
    label: 'Sustainability & Digital Innovation',
    subtitle: 'Supporting both operational efficiency and environmental responsibility.',
    items: [
      {
        code: '01',
        title: 'Electronic Calibration Certificates',
        description:
          'Digital certificates give quality teams faster audit access to records while reducing paper consumption and supporting environmental conservation.',
      },
    ],
  },
]);

export const COMPLIANCE_PILLARS = Object.freeze([
  {
    code: 'ISO/IEC 17025:2017',
    title: 'Laboratory Competence & Traceability',
    description:
      'Accredited by DTI-PAB (LA-2010-304B, Scope ACAL-0322-304B, valid until March 14, 2027) using validated methods and SI-traceable reference standards.',
  },
  {
    code: 'ISO 6789-1 & 6789-2:2017',
    title: 'International Torque Compliance',
    description:
      'Updated torque calibration methods aligned with ISO 6789-1:2017 and ISO 6789-2:2017 for hand torque tools, drivers, wrenches, and meters.',
  },
  {
    code: 'DOST OneLab',
    title: 'National Laboratory Network Alignment',
    description:
      'Verified DOST OneLab Member (Cert. No. 2023-ML-02) operating under a Quality Management System anchored on PNS ISO/IEC 17025:2017.',
  },
  {
    code: 'EHS Governance',
    title: 'Environment, Health & Safety',
    description:
      'Dedicated EHS department established in 2025 to enforce laboratory safety, safe onsite field practices, and responsible facility operations.',
  },
  {
    code: 'PhilGEPS Platinum',
    title: 'Regulatory & Procurement Readiness',
    description:
      'Maintains active PhilGEPS Platinum Membership along with complete statutory and local regulatory permits for enterprise and government clients.',
  },
  {
    code: 'Impartiality & Confidentiality',
    title: 'Risk-Based Quality Integrity',
    description:
      'Documented impartiality controls and confidentiality policies protect every client measurement record from bias or conflict of interest.',
  },
]);

export const SEED_SERVICES = Object.freeze([
  {
    id: 'svc-01',
    code: '01',
    title: 'Calibration',
    summary:
      'Comprehensive and reliable ISO/IEC 17025:2017 accredited calibration solutions for a wide range of industries, ensuring SI-traceable precision and compliance with global standards.',
    highlights: [
      'In-house laboratory and onsite calibration across 6 metrology disciplines',
      'Electronic calibration certificates with traceable measurement uncertainty',
      'Fast turnaround, rush options, and free pick-up/delivery in selected areas',
    ],
    image_url: 'assets/images/services/calibration.jpg',
    sort_order: 1,
  },
  {
    id: 'svc-02',
    code: '02',
    title: 'Sales / Outsource',
    summary:
      'Streamline procurement by purchasing quality measuring and test equipment pre-calibrated to meet your exact technical and audit requirements.',
    highlights: [
      'Instruments delivered pre-calibrated and ready for immediate deployment',
      'Expert model guidance aligned with your tolerance and scope needs',
      'Single-vendor convenience for procurement and metrology compliance',
    ],
    image_url: 'assets/images/services/sales.jpg',
    sort_order: 2,
  },
  {
    id: 'svc-03',
    code: '03',
    title: 'Repair',
    summary:
      'Diagnostic and corrective repair services available as needed to restore your measuring equipment to optimal performance before calibration.',
    highlights: [
      'Technical troubleshooting by experienced metrology technicians',
      'Post-repair functional check and recalibration workflow',
      'Extends instrument service life and reduces replacement downtime',
    ],
    image_url: 'assets/images/services/repair.jpg',
    sort_order: 3,
  },
  {
    id: 'svc-04',
    code: '04',
    title: 'Training',
    summary:
      'Tailored metrology and calibration training programs designed to equip your engineering and quality teams with practical measurement skills.',
    highlights: [
      'Hands-on calibration fundamentals and ISO/IEC 17025 awareness',
      'Measurement uncertainty, instrument handling, and audit readiness',
      'Custom workshops and industry symposiums ("Educate, Enlighten, Empower")',
    ],
    image_url: 'assets/images/services/training.jpg',
    sort_order: 4,
  },
]);

export const SEED_MILESTONES = Object.freeze([
  {
    id: 'ms-2009',
    year: 2009,
    era: '2009-2014',
    title: 'Company Founded',
    highlights: [
      'Sonju Engineering Services was officially founded by CEO John Erwin Juson and COO Ma. Victoria Juson to deliver trusted calibration and engineering solutions built on quality and reliability.',
    ],
    sort_order: 1,
  },
  {
    id: 'ms-2012',
    year: 2012,
    era: '2009-2014',
    title: 'First ISO/IEC 17025 Accreditation & Property Acquisition',
    highlights: [
      'Acquired a prime commercial property near Biñan City Hall.',
      'Achieved accreditation to ISO/IEC 17025:2005 — a major step toward globally recognized laboratory competence.',
    ],
    sort_order: 2,
  },
  {
    id: 'ms-2013',
    year: 2013,
    era: '2009-2014',
    title: '3-Storey Laboratory Headquarters',
    highlights: [
      'Established a 3-storey commercial building designed to support advanced laboratory operations and expanding business offices.',
    ],
    sort_order: 3,
  },
  {
    id: 'ms-2014',
    year: 2014,
    era: '2009-2014',
    title: 'Technical Team Expansion',
    highlights: [
      'Expanded manpower and strengthened technical competency through specialized metrology training.',
    ],
    sort_order: 4,
  },
  {
    id: 'ms-2016',
    year: 2016,
    era: '2016-2022',
    title: 'Digital HR & Payroll Modernization',
    highlights: [
      'Adopted Salarium for efficient management of employee attendance, payroll, salaries, and benefits to streamline HR operations.',
    ],
    sort_order: 5,
  },
  {
    id: 'ms-2019',
    year: 2019,
    era: '2016-2022',
    title: '8.5-Digit DMM & 18 GHz RF Accreditation',
    highlights: [
      'Became accredited to calibrate 8.5-digit DMM calibrators and UV meters.',
      'Expanded RF capability up to 18 GHz for Spectrum Analyzers and RF Power Meters/Sensors.',
    ],
    sort_order: 6,
  },
  {
    id: 'ms-2020',
    year: 2020,
    era: '2016-2022',
    title: 'Transition to ISO/IEC 17025:2017',
    highlights: [
      'Initiated full transition toward ISO/IEC 17025:2017 — embedding risk-based thinking, stronger documentation control, and next-level quality discipline across operations.',
    ],
    sort_order: 7,
  },
  {
    id: 'ms-2022',
    year: 2022,
    era: '2016-2022',
    title: 'Calibration Automation & Sprout HR Upgrade',
    highlights: [
      'Implemented automation of 8.5-digit DMM and calibrator testing for higher consistency and turnaround speed.',
      'Upgraded from Salarium to Sprout for a more integrated and efficient HR platform.',
    ],
    sort_order: 8,
  },
  {
    id: 'ms-2023',
    year: 2023,
    era: '2023-2026',
    title: 'PSECE Debut, Cebu Lab Launch & DOST OneLab Membership',
    highlights: [
      'Participated in the Philippine Semiconductor and Electronics Convention and Exhibition (PSECE) for the first time.',
      'Launched the SONJU Cebu satellite laboratory.',
      'Became an accredited member of the DOST OneLab nationwide laboratory network (Cert. No. 2023-ML-02).',
    ],
    sort_order: 9,
  },
  {
    id: 'ms-2024',
    year: 2024,
    era: '2023-2026',
    title: 'Industry Metrology Symposium',
    highlights: [
      'Successfully conducted our free one-day industry symposium, "Educate, Enlighten, Empower," promoting measurement science awareness.',
    ],
    sort_order: 10,
  },
  {
    id: 'ms-2025',
    year: 2025,
    era: '2023-2026',
    title: 'ISO 6789-2:2017 Torque, EHS Department & PhilGEPS Platinum',
    highlights: [
      'Achieved compliance with the latest international torque calibration standard, ISO 6789-2:2017.',
      'Established our dedicated Environment, Health & Safety (EHS) department.',
      'Earned PhilGEPS Platinum Membership for streamlined government and enterprise procurement.',
    ],
    sort_order: 11,
  },
  {
    id: 'ms-2026',
    year: 2026,
    era: '2023-2026',
    title: 'Expanding Capabilities & Nationwide Reach',
    highlights: [
      'Advancing RF calibration upgrades up to 75 GHz, Universal Testing Machines up to 200 kN, and expanding toward Particle Counter, Flow Meter, and Optical Equipment scope.',
      'Preparing the upcoming Pampanga satellite laboratory to broaden nationwide accessibility.',
    ],
    sort_order: 12,
  },
]);

export const SEED_TEAM = Object.freeze([
  {
    id: 'tm-1',
    full_name: 'John Erwin Juson',
    role: 'Chief Executive Officer & Co-Founder',
    department: 'executive',
    bio: 'Co-founded SONJU in 2009, steering national laboratory growth, ISO/IEC 17025 competence, and technical innovation.',
    photo_url: '',
    sort_order: 1,
  },
  {
    id: 'tm-2',
    full_name: 'Ma. Victoria Juson',
    role: 'Chief Operating Officer & Co-Founder',
    department: 'executive',
    bio: 'Co-founded SONJU in 2009, championing operational discipline, people-centered leadership, and customer trust.',
    photo_url: '',
    sort_order: 2,
  },
  {
    id: 'tm-3',
    full_name: 'Paul Danniel Aquino',
    role: 'Operations Manager',
    department: 'admin-leadership',
    bio: 'Leads day-to-day laboratory operations, turnaround efficiency, and multi-site service coordination.',
    photo_url: 'assets/images/team/paul-danniel-aquino.jpg',
    sort_order: 1,
  },
  {
    id: 'tm-4',
    full_name: 'Rachel Manalo',
    role: 'Admin Manager',
    department: 'admin-leadership',
    bio: 'Oversees administrative governance, client compliance documentation, and organizational support.',
    photo_url: 'assets/images/team/rachel-manalo.jpg',
    sort_order: 2,
  },
  {
    id: 'tm-5',
    full_name: 'Ma. Florence Bautista',
    role: 'Admin Supervisor',
    department: 'admin-leadership',
    bio: 'Supervises scheduling workflows, customer communications, and administrative quality control.',
    photo_url: 'assets/images/team/ma-florence-bautista.jpg',
    sort_order: 3,
  },
  {
    id: 'tm-6',
    full_name: 'Krizia Kerstin Visayana',
    role: 'Admin Assistant',
    department: 'admin-assistants',
    bio: 'Supports order processing, certificate handling, and client documentation accuracy.',
    photo_url: 'assets/images/team/krizia-kerstin-visayana.jpg',
    sort_order: 1,
  },
  {
    id: 'tm-7',
    full_name: 'Richmond Stephen Cabasa',
    role: 'Admin Assistant',
    department: 'admin-assistants',
    bio: 'Coordinates logistics documentation, client records, and administrative operations.',
    photo_url: 'assets/images/team/richmond-stephen-cabasa.jpg',
    sort_order: 2,
  },
  {
    id: 'tm-8',
    full_name: 'Editha Patron',
    role: 'Service Counselor',
    department: 'service-counselors',
    bio: 'Guides clients through RFQs, calibration scheduling, and end-to-end service updates.',
    photo_url: 'assets/images/team/editha-patron.jpg',
    sort_order: 1,
  },
  {
    id: 'tm-9',
    full_name: 'Pamela Ann Torres',
    role: 'Service Counselor',
    department: 'service-counselors',
    bio: 'Handles client inquiries, quotations, and responsive turnaround coordination.',
    photo_url: 'assets/images/team/pamela-ann-torres.jpg',
    sort_order: 2,
  },
  {
    id: 'tm-10',
    full_name: 'Nicole Tiamzon',
    role: 'Service Counselor',
    department: 'service-counselors',
    bio: 'Ensures seamless customer communication from equipment intake through certificate release.',
    photo_url: 'assets/images/team/nicole-tiamzon.jpg',
    sort_order: 3,
  },
]);

function cap(id, discipline, discipline_label, instrument_name, is_new, notes, sort_order) {
  return { id, discipline, discipline_label, instrument_name, is_new, notes, sort_order };
}

export const SEED_CAPABILITIES = Object.freeze([
  // Dimensional
  cap('cap-d01', 'dimensional', 'Dimensional', 'Pin Gauge / Plug Gauge', false, 'Precision length & diameter inspection', 1),
  cap('cap-d02', 'dimensional', 'Dimensional', 'Caliper', false, 'Vernier, dial, and digital calipers', 2),
  cap('cap-d03', 'dimensional', 'Dimensional', 'Micrometer', false, 'Outside, inside, and depth micrometers', 3),
  cap('cap-d04', 'dimensional', 'Dimensional', 'Microscope', false, 'Measuring & toolmaker microscopes', 4),
  cap('cap-d05', 'dimensional', 'Dimensional', 'Profile Projector', false, 'Optical comparator geometric verification', 5),
  cap('cap-d06', 'dimensional', 'Dimensional', 'Thread Gauge', false, 'Thread plug and ring gauges', 6),
  cap('cap-d07', 'dimensional', 'Dimensional', 'Ring Gauge', false, 'Plain setting ring gauges', 7),
  cap('cap-d08', 'dimensional', 'Dimensional', 'Surface Plate', false, 'Granite & cast-iron flatness verification', 8),
  cap('cap-d09', 'dimensional', 'Dimensional', 'Protractor', false, 'Bevel and digital angle protractors', 9),
  cap('cap-d10', 'dimensional', 'Dimensional', 'Dial Indicator', false, 'Plunger and lever test indicators', 10),
  cap('cap-d11', 'dimensional', 'Dimensional', 'Setting Rod', false, 'Micrometer setting standards', 11),
  cap('cap-d12', 'dimensional', 'Dimensional', 'Digital Comparator', false, 'High-resolution linear comparators', 12),
  cap('cap-d13', 'dimensional', 'Dimensional', 'Depth Gauge', false, 'Vernier, dial, and digital depth gauges', 13),
  cap('cap-d14', 'dimensional', 'Dimensional', 'Thickness Gauge', false, 'Dial and mechanical thickness gauges', 14),
  cap('cap-d15', 'dimensional', 'Dimensional', 'Bore Gauge', false, 'Dial and digital internal bore gauges', 15),
  cap('cap-d16', 'dimensional', 'Dimensional', 'Height Gauge', false, 'Vernier, dial, and digital height gauges', 16),
  cap('cap-d17', 'dimensional', 'Dimensional', 'Steel Ruler', false, 'Precision graduated steel rules', 17),
  cap('cap-d18', 'dimensional', 'Dimensional', 'Feeler Gauge', false, 'Thickness leaf sets', 18),
  cap('cap-d19', 'dimensional', 'Dimensional', 'Gauge Block', false, 'Precision reference gauge block sets', 19),
  cap('cap-d20', 'dimensional', 'Dimensional', 'Sieves', false, 'Test sieve aperture inspection', 20),
  cap('cap-d21', 'dimensional', 'Dimensional', 'Scale Loupe', true, 'New capability — optical scale inspection', 21),
  cap('cap-d22', 'dimensional', 'Dimensional', 'Crimping Tool', true, 'New capability — dimensional crimp verification', 22),
  cap('cap-d23', 'dimensional', 'Dimensional', 'Imperial Units (inch)', true, 'New capability — inch-scale dimensional calibration', 23),
  cap('cap-d24', 'dimensional', 'Dimensional', 'Jigs and Fixtures', true, 'New capability — custom production fixture verification', 24),
  cap('cap-d25', 'dimensional', 'Dimensional', 'Inductive Digital Comparator', true, 'New capability — high-precision inductive comparators', 25),

  // Electrical
  cap('cap-e01', 'electrical', 'Electrical', 'Multi-Product Calibrator', false, 'Multifunction electrical reference calibrators', 1),
  cap('cap-e02', 'electrical', 'Electrical', 'Resistance / Inductance Box', false, 'Decade resistance & inductance boxes', 2),
  cap('cap-e03', 'electrical', 'Electrical', 'Resistor', false, 'Precision standard resistors', 3),
  cap('cap-e04', 'electrical', 'Electrical', 'Current Shunt', false, 'AC/DC high-accuracy current shunts', 4),
  cap('cap-e05', 'electrical', 'Electrical', 'AC/DC Voltmeter', false, 'Benchtop & handheld voltage meters', 5),
  cap('cap-e06', 'electrical', 'Electrical', 'AC/DC Ammeter', false, 'Benchtop & panel current meters', 6),
  cap('cap-e07', 'electrical', 'Electrical', 'Wattmeter / Power Quality Analyzer', false, 'Electrical power & harmonic analyzers', 7),
  cap('cap-e08', 'electrical', 'Electrical', 'Ohmmeter / Megaohmmeter', false, 'Low-resistance and high-resistance meters', 8),
  cap('cap-e09', 'electrical', 'Electrical', 'LCR Meter', false, 'Inductance, capacitance, and resistance meters', 9),
  cap('cap-e10', 'electrical', 'Electrical', 'Digital / Analog Multimeter', false, 'Handheld and benchtop multimeters', 10),
  cap('cap-e11', 'electrical', 'Electrical', '8.5 Digit Multimeter', false, 'Automated high-precision 8.5-digit DMM calibration', 11),
  cap('cap-e12', 'electrical', 'Electrical', 'Clamp Meter', false, 'AC/DC current clamp meters', 12),
  cap('cap-e13', 'electrical', 'Electrical', 'Electronic Load', false, 'Programmable DC/AC electronic loads', 13),
  cap('cap-e14', 'electrical', 'Electrical', 'Foot/Wrist Strap Tester', false, 'ESD personnel grounding verification', 14),
  cap('cap-e15', 'electrical', 'Electrical', 'Differential HV Probe', false, 'High-voltage differential probes', 15),
  cap('cap-e16', 'electrical', 'Electrical', 'High Voltage Meter', false, 'Kilovolt meters and HV testers', 16),
  cap('cap-e17', 'electrical', 'Electrical', 'Current Probe', false, 'Oscilloscope & clamp current probes', 17),
  cap('cap-e18', 'electrical', 'Electrical', 'Insulation Tester', false, 'Insulation resistance testers', 18),
  cap('cap-e19', 'electrical', 'Electrical', 'Power Supply', false, 'Regulated DC/AC lab power supplies', 19),
  cap('cap-e20', 'electrical', 'Electrical', 'Decade Capacitance', false, 'Precision capacitance standards', 20),
  cap('cap-e21', 'electrical', 'Electrical', 'Surface Resistance Meter', false, 'ESD surface resistivity verification', 21),
  cap('cap-e22', 'electrical', 'Electrical', 'Differential Probe', false, 'Active differential voltage probes', 22),
  cap('cap-e23', 'electrical', 'Electrical', 'Impulse Winding Tester', false, 'Motor & coil surge winding testers', 23),
  cap('cap-e24', 'electrical', 'Electrical', 'Ground Bond Tester', true, 'New capability — electrical safety ground bond', 24),
  cap('cap-e25', 'electrical', 'Electrical', 'Ionizer', true, 'New capability — ESD ionizer balance & decay', 25),

  // Industrial
  cap('cap-i01', 'industrial', 'Industrial', 'Weights', false, 'Reference & laboratory calibration weights', 1),
  cap('cap-i02', 'industrial', 'Industrial', 'Balance / Weighing Scale', false, 'Analytical, precision, and industrial scales', 2),
  cap('cap-i03', 'industrial', 'Industrial', 'Pressure Gauge', false, 'Analog and digital pressure gauges', 3),
  cap('cap-i04', 'industrial', 'Industrial', 'Pressure Transmitter', false, 'Industrial pressure sensors & transmitters', 4),
  cap('cap-i05', 'industrial', 'Industrial', 'Vacuum Gauge', false, 'Negative pressure & vacuum indicators', 5),
  cap('cap-i06', 'industrial', 'Industrial', 'Relief Valve', false, 'Pressure safety & relief valve testing', 6),
  cap('cap-i07', 'industrial', 'Industrial', 'Push-Pull Gauge', false, 'Mechanical and digital force gauges', 7),
  cap('cap-i08', 'industrial', 'Industrial', 'Load Cell', false, 'Tension and compression load cells', 8),
  cap('cap-i09', 'industrial', 'Industrial', 'Torque Driver, Wrench, and Meter', false, 'Compliant with ISO 6789-1:2017 & ISO 6789-2:2017', 9),
  cap('cap-i10', 'industrial', 'Industrial', 'Tensile Machine', false, 'Tensile & compression strength testers', 10),
  cap('cap-i11', 'industrial', 'Industrial', 'Anemometer', true, 'New capability — airflow velocity meters', 11),
  cap('cap-i12', 'industrial', 'Industrial', 'Universal Testing Machine (up to 200 kN)', true, 'New capability — high-capacity force calibration up to 200 kN', 12),
  cap('cap-i13', 'industrial', 'Industrial', 'ISO 6789-1:2017 & ISO 6789-2:2017 Torque Calibration', true, 'New capability — updated international torque standard', 13),

  // Temperature
  cap('cap-t01', 'temperature', 'Temperature', 'Thermometer / Temp. Controller / Temp. Transmitter', false, 'Contact and digital temperature devices', 1),
  cap('cap-t02', 'temperature', 'Temperature', 'Thermocouple / RTD / Thermistor', false, 'Primary temperature sensors & probes', 2),
  cap('cap-t03', 'temperature', 'Temperature', 'Temperature Profiler / Data Loggers', false, 'Multi-channel thermal profiling & logging', 3),
  cap('cap-t04', 'temperature', 'Temperature', 'Infrared Thermometer', false, 'Non-contact IR pyrometers', 4),
  cap('cap-t05', 'temperature', 'Temperature', 'Thermal Imager', false, 'Infrared thermography cameras', 5),
  cap('cap-t06', 'temperature', 'Temperature', 'Oven / Chamber / Furnace / Incubator', false, 'Thermal enclosure mapping & uniformity', 6),
  cap('cap-t07', 'temperature', 'Temperature', 'Thermo-hygrometer', false, 'Temperature & relative humidity meters', 7),
  cap('cap-t08', 'temperature', 'Temperature', 'Temperature Controller', false, 'Panel PID & industrial controllers', 8),
  cap('cap-t09', 'temperature', 'Temperature', 'Drywell', false, 'Dry-block temperature calibrators', 9),
  cap('cap-t10', 'temperature', 'Temperature', 'Blackbody', false, 'Infrared reference calibration sources', 10),
  cap('cap-t11', 'temperature', 'Temperature', 'Process Calibrator', false, 'Temperature loop & thermocouple calibrators', 11),
  cap('cap-t12', 'temperature', 'Temperature', 'Refrigerator / Freezer', false, 'Cold-chain thermal validation', 12),
  cap('cap-t13', 'temperature', 'Temperature', 'Autoclave', false, 'Sterilizer temperature & pressure profiling', 13),
  cap('cap-t14', 'temperature', 'Temperature', 'Hot Plate Device', true, 'New capability — laboratory hot plate surface temp', 14),
  cap('cap-t15', 'temperature', 'Temperature', 'Hot Air Gun', true, 'New capability — rework & industrial hot air tools', 15),
  cap('cap-t16', 'temperature', 'Temperature', 'Moisture Balance', true, 'New capability — moisture analyzer calibration', 16),
  cap('cap-t17', 'temperature', 'Temperature', 'Soldering Iron', true, 'New capability — ESD soldering station tip temp', 17),

  // Radio Frequency
  cap('cap-r01', 'radio-frequency', 'Radio Frequency', 'Frequency Meter', false, 'RF frequency measurement instruments', 1),
  cap('cap-r02', 'radio-frequency', 'Radio Frequency', 'Counter', false, 'Universal frequency & time interval counters', 2),
  cap('cap-r03', 'radio-frequency', 'Radio Frequency', 'Timer / Clock / Watch', false, 'Stopwatches and precision interval timers', 3),
  cap('cap-r04', 'radio-frequency', 'Radio Frequency', 'Tachometer', false, 'Contact and optical rotational speed meters', 4),
  cap('cap-r05', 'radio-frequency', 'Radio Frequency', 'Sound Level Meter', false, 'Acoustic decibel measurement meters', 5),
  cap('cap-r06', 'radio-frequency', 'Radio Frequency', 'Waveform Generator', false, 'Function and arbitrary waveform generators', 6),
  cap('cap-r07', 'radio-frequency', 'Radio Frequency', 'Network Analyzer', false, 'Vector & scalar RF network analyzers', 7),
  cap('cap-r08', 'radio-frequency', 'Radio Frequency', 'Signal Generator', false, 'RF & microwave signal sources', 8),
  cap('cap-r09', 'radio-frequency', 'Radio Frequency', 'Oscilloscope', false, 'Digital storage & mixed-signal oscilloscopes', 9),
  cap('cap-r10', 'radio-frequency', 'Radio Frequency', 'Spectrum Analyzer', false, 'RF spectrum & signal analyzers', 10),
  cap('cap-r11', 'radio-frequency', 'Radio Frequency', 'Attenuator', false, 'Step and fixed RF attenuators', 11),
  cap('cap-r12', 'radio-frequency', 'Radio Frequency', 'Impulse / Surge Tester', false, 'High-frequency surge & impulse testers', 12),
  cap('cap-r13', 'radio-frequency', 'Radio Frequency', 'RF Power Meter', false, 'RF power measurement meters', 13),
  cap('cap-r14', 'radio-frequency', 'Radio Frequency', 'RF Power Sensor', false, 'Thermal & diode RF power sensors', 14),
  cap('cap-r15', 'radio-frequency', 'Radio Frequency', 'Calibration Kit (RF)', true, 'New capability — VNA SOLT calibration kits', 15),
  cap('cap-r16', 'radio-frequency', 'Radio Frequency', 'High-Frequency RF Capability (Up to 75 GHz)', true, 'New capability — upgrading frequency coverage up to 75 GHz', 16),

  // Other Capabilities
  cap('cap-o01', 'other', 'Other Capabilities', 'pH Meter', false, 'Electrochemical pH measurement devices', 1),
  cap('cap-o02', 'other', 'Other Capabilities', 'Conductivity / Resistivity / TDS Meter', false, 'Water & solution conductivity meters', 2),
  cap('cap-o03', 'other', 'Other Capabilities', 'Viscosity Cup / Viscosity Meter', false, 'Flow cups and rotational viscometers', 3),
  cap('cap-o04', 'other', 'Other Capabilities', 'Refractometer', false, 'Optical & digital Brix refractometers', 4),
  cap('cap-o05', 'other', 'Other Capabilities', 'Lux Meter / Light Meter', false, 'Illuminance and photometer calibration', 5),
  cap('cap-o06', 'other', 'Other Capabilities', 'UV Light Meter (UV A)', false, 'UV-A irradiance measurement instruments', 6),
  cap('cap-o07', 'other', 'Other Capabilities', 'Oxygen Level Meter', false, 'Dissolved & ambient oxygen meters', 7),
  cap('cap-o08', 'other', 'Other Capabilities', 'Beaker', false, 'Volumetric laboratory glassware verification', 8),
  cap('cap-o09', 'other', 'Other Capabilities', 'Graduated Cylinder', false, 'Precision volumetric cylinders', 9),
  cap('cap-o10', 'other', 'Other Capabilities', 'Volumetric Flask', false, 'Class A/B volumetric flasks', 10),
  cap('cap-o11', 'other', 'Other Capabilities', 'Burette / Pipette', false, 'Glass burettes and micropipettes', 11),
]);

export const SEED_FAQS = Object.freeze([
  {
    id: 'faq-01',
    category: 'Services',
    question: 'What services does SONJU Metrology Solutions Inc. offer?',
    answer:
      'SONJU provides four core services: (1) ISO/IEC 17025:2017 accredited Calibration (both in-house and onsite), (2) Sales / Outsource of pre-calibrated measuring equipment, (3) Instrument Repair to restore optimal performance, and (4) Tailored Metrology & Calibration Training programs.',
    keywords: ['services', 'offer', 'calibration', 'sales', 'outsource', 'repair', 'training', 'metrology'],
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 'faq-02',
    category: 'Accreditation',
    question: 'Is SONJU accredited to ISO/IEC 17025:2017?',
    answer:
      'Yes. SONJU Metrology Solutions Inc. is accredited to ISO/IEC 17025:2017 by the DTI – Philippine Accreditation Bureau (DTI-PAB) under Accreditation No. LA-2010-304B (Scope Reference: ACAL-0322-304B), valid until March 14, 2027. We are also an accredited DOST OneLab member (Cert. No. 2023-ML-02) and hold PhilGEPS Platinum Membership.',
    keywords: ['iso', '17025', 'accreditation', 'pab', 'dti', 'certificate', 'onelab', 'dost', 'philgeps', 'valid', 'certified'],
    is_featured: true,
    sort_order: 2,
  },
  {
    id: 'faq-03',
    category: 'Capabilities',
    question: 'What instruments and calibration disciplines do you cover?',
    answer:
      'We calibrate instruments across six major areas: Dimensional (calipers, micrometers, gauge blocks, jigs), Electrical (8.5-digit DMMs, power analyzers, ionizers, ground bond), Industrial (weights, scales, pressure, load cells, ISO 6789 torque, UTM up to 200 kN), Temperature (thermometers, ovens, autoclaves, soldering irons), Radio Frequency (oscilloscopes, spectrum analyzers, RF capability upgrading up to 75 GHz), and Other Capabilities (pH, conductivity, lux, UV-A, volumetric glassware).',
    keywords: ['scope', 'capabilities', 'instruments', 'dimensional', 'electrical', 'industrial', 'temperature', 'rf', 'radio', 'torque', '75', '200', 'ph', 'oscilloscope', 'multimeter'],
    is_featured: true,
    sort_order: 3,
  },
  {
    id: 'faq-04',
    category: 'Logistics',
    question: 'Do you offer onsite calibration, rush service, or pick-up and delivery?',
    answer:
      'Yes! We offer Onsite Calibration directly at your facility, Rush Calibration Services for urgent timelines, and Free Pick-Up and Delivery in selected industrial areas. Contact our Service Counselors to confirm eligibility for your site.',
    keywords: ['onsite', 'pickup', 'delivery', 'rush', 'turnaround', 'fast', 'logistics', 'urgent'],
    is_featured: true,
    sort_order: 4,
  },
  {
    id: 'faq-05',
    category: 'Location & Hours',
    question: 'Where is SONJU located and what are your business hours?',
    answer:
      'Our main laboratory is at Blk 1 Lot 49 Jubilation Commercial Strip, Brgy. Zapote, Biñan City, Laguna 4024, Philippines. We also operate a satellite laboratory in Cebu, with Pampanga opening soon. Regular office hours are Monday to Friday, 09:00 AM – 05:00 PM PHT (Closed on Saturdays and Sundays).',
    keywords: ['location', 'address', 'laguna', 'binan', 'cebu', 'pampanga', 'hours', 'open', 'schedule', 'time', 'visit', 'map'],
    is_featured: true,
    sort_order: 5,
  },
  {
    id: 'faq-06',
    category: 'Quotations',
    question: 'How do I request a calibration quotation (RFQ)?',
    answer:
      'You can submit your instrument list directly using the Request for Quotation form in the Location & Contact section on this page, email admin@sonju.ph or qa@sonju.ph, or call (049) 591-0807 / 0917-170-0815 / 0917-170-0231. Tip: Click "+ Add to RFQ" on any instrument in Calibration Capabilities to pre-fill your list.',
    keywords: ['quote', 'quotation', 'rfq', 'price', 'pricing', 'cost', 'inquire', 'contact', 'email', 'phone', 'number'],
    is_featured: true,
    sort_order: 6,
  },
  {
    id: 'faq-07',
    category: 'Sustainability',
    question: 'How does SONJU support sustainability and digital certificates?',
    answer:
      'SONJU issues Electronic Calibration Certificates powered by our ERP-driven workflow. Digital certificates give quality teams faster, audit-ready access to measurement records while reducing paper consumption and supporting environmental conservation.',
    keywords: ['sustainability', 'digital', 'electronic', 'certificate', 'paperless', 'green', 'environment', 'erp', 'pdf'],
    is_featured: false,
    sort_order: 7,
  },
  {
    id: 'faq-08',
    category: 'Compliance',
    question: 'What compliance standards does SONJU follow?',
    answer:
      'SONJU maintains full compliance with ISO/IEC 17025:2017 laboratory competence and impartiality requirements, ISO 6789-1:2017 & ISO 6789-2:2017 international torque calibration standards, DOST OneLab quality standards, PhilGEPS Platinum accreditation, and internal Environment, Health & Safety (EHS) governance.',
    keywords: ['compliance', 'standards', 'impartiality', 'ehs', 'safety', 'audit', 'traceability', '6789', 'statutory', 'regulatory'],
    is_featured: false,
    sort_order: 8,
  },
]);
