-- ============================================================================
-- SONJU Metrology Solutions Inc. — Initial Seed Data (PostgreSQL)
-- ============================================================================
-- Idempotent script: safe to run multiple times without creating duplicates.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Core Services
-- ----------------------------------------------------------------------------
INSERT INTO public.services (code, title, summary, highlights, image_url, sort_order) VALUES
  (
    '01',
    'Calibration',
    'Comprehensive and reliable ISO/IEC 17025:2017 accredited calibration solutions for a wide range of industries, ensuring SI-traceable precision and compliance with global standards.',
    ARRAY[
      'In-house laboratory and onsite calibration across 6 metrology disciplines',
      'Electronic calibration certificates with traceable measurement uncertainty',
      'Fast turnaround, rush options, and free pick-up/delivery in selected areas'
    ],
    'assets/images/services/calibration.jpg',
    1
  ),
  (
    '02',
    'Sales / Outsource',
    'Streamline procurement by purchasing quality measuring and test equipment pre-calibrated to meet your exact technical and audit requirements.',
    ARRAY[
      'Instruments delivered pre-calibrated and ready for immediate deployment',
      'Expert model guidance aligned with your tolerance and scope needs',
      'Single-vendor convenience for procurement and metrology compliance'
    ],
    'assets/images/services/sales.jpg',
    2
  ),
  (
    '03',
    'Repair',
    'Diagnostic and corrective repair services available as needed to restore your measuring equipment to optimal performance before calibration.',
    ARRAY[
      'Technical troubleshooting by experienced metrology technicians',
      'Post-repair functional check and recalibration workflow',
      'Extends instrument service life and reduces replacement downtime'
    ],
    'assets/images/services/repair.jpg',
    3
  ),
  (
    '04',
    'Training',
    'Tailored metrology and calibration training programs designed to equip your engineering and quality teams with practical measurement skills.',
    ARRAY[
      'Hands-on calibration fundamentals and ISO/IEC 17025 awareness',
      'Measurement uncertainty, instrument handling, and audit readiness',
      'Custom workshops and industry symposiums ("Educate, Enlighten, Empower")'
    ],
    'assets/images/services/training.jpg',
    4
  )
ON CONFLICT (code) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  highlights = EXCLUDED.highlights,
  image_url = EXCLUDED.image_url,
  sort_order = EXCLUDED.sort_order;

-- ----------------------------------------------------------------------------
-- 2. Calibration Capabilities (All 6 Disciplines + New Capabilities)
-- ----------------------------------------------------------------------------
INSERT INTO public.calibration_capabilities
  (discipline, discipline_label, instrument_name, is_new, notes, sort_order)
VALUES
  -- Dimensional
  ('dimensional', 'Dimensional', 'Pin Gauge / Plug Gauge', false, 'Precision length & diameter inspection', 1),
  ('dimensional', 'Dimensional', 'Caliper', false, 'Vernier, dial, and digital calipers', 2),
  ('dimensional', 'Dimensional', 'Micrometer', false, 'Outside, inside, and depth micrometers', 3),
  ('dimensional', 'Dimensional', 'Microscope', false, 'Measuring & toolmaker microscopes', 4),
  ('dimensional', 'Dimensional', 'Profile Projector', false, 'Optical comparator geometric verification', 5),
  ('dimensional', 'Dimensional', 'Thread Gauge', false, 'Thread plug and ring gauges', 6),
  ('dimensional', 'Dimensional', 'Ring Gauge', false, 'Plain setting ring gauges', 7),
  ('dimensional', 'Dimensional', 'Surface Plate', false, 'Granite & cast-iron flatness verification', 8),
  ('dimensional', 'Dimensional', 'Protractor', false, 'Bevel and digital angle protractors', 9),
  ('dimensional', 'Dimensional', 'Dial Indicator', false, 'Plunger and lever test indicators', 10),
  ('dimensional', 'Dimensional', 'Setting Rod', false, 'Micrometer setting standards', 11),
  ('dimensional', 'Dimensional', 'Digital Comparator', false, 'High-resolution linear comparators', 12),
  ('dimensional', 'Dimensional', 'Depth Gauge', false, 'Vernier, dial, and digital depth gauges', 13),
  ('dimensional', 'Dimensional', 'Thickness Gauge', false, 'Dial and ultrasonic/mechanical thickness gauges', 14),
  ('dimensional', 'Dimensional', 'Bore Gauge', false, 'Dial and digital internal bore gauges', 15),
  ('dimensional', 'Dimensional', 'Height Gauge', false, 'Vernier, dial, and digital height gauges', 16),
  ('dimensional', 'Dimensional', 'Steel Ruler', false, 'Precision graduated steel rules', 17),
  ('dimensional', 'Dimensional', 'Feeler Gauge', false, 'Thickness leaf sets', 18),
  ('dimensional', 'Dimensional', 'Gauge Block', false, 'Precision reference gauge block sets', 19),
  ('dimensional', 'Dimensional', 'Sieves', false, 'Test sieve aperture inspection', 20),
  ('dimensional', 'Dimensional', 'Scale Loupe', true, 'New capability — optical scale inspection', 21),
  ('dimensional', 'Dimensional', 'Crimping Tool', true, 'New capability — dimensional crimp verification', 22),
  ('dimensional', 'Dimensional', 'Imperial Units (inch)', true, 'New capability — inch-scale dimensional calibration', 23),
  ('dimensional', 'Dimensional', 'Jigs and Fixtures', true, 'New capability — custom production fixture verification', 24),
  ('dimensional', 'Dimensional', 'Inductive Digital Comparator', true, 'New capability — high-precision inductive comparators', 25),

  -- Electrical
  ('electrical', 'Electrical', 'Multi-Product Calibrator', false, 'Multifunction electrical reference calibrators', 1),
  ('electrical', 'Electrical', 'Resistance / Inductance Box', false, 'Decade resistance & inductance boxes', 2),
  ('electrical', 'Electrical', 'Resistor', false, 'Precision standard resistors', 3),
  ('electrical', 'Electrical', 'Current Shunt', false, 'AC/DC high-accuracy current shunts', 4),
  ('electrical', 'Electrical', 'AC/DC Voltmeter', false, 'Benchtop & handheld voltage meters', 5),
  ('electrical', 'Electrical', 'AC/DC Ammeter', false, 'Benchtop & panel current meters', 6),
  ('electrical', 'Electrical', 'Wattmeter / Power Quality Analyzer', false, 'Electrical power & harmonic analyzers', 7),
  ('electrical', 'Electrical', 'Ohmmeter / Megaohmmeter', false, 'Low-resistance and high-resistance meters', 8),
  ('electrical', 'Electrical', 'LCR Meter', false, 'Inductance, capacitance, and resistance meters', 9),
  ('electrical', 'Electrical', 'Digital / Analog Multimeter', false, 'Handheld and benchtop multimeters', 10),
  ('electrical', 'Electrical', '8.5 Digit Multimeter', false, 'Automated high-precision 8.5-digit DMM calibration', 11),
  ('electrical', 'Electrical', 'Clamp Meter', false, 'AC/DC current clamp meters', 12),
  ('electrical', 'Electrical', 'Electronic Load', false, 'Programmable DC/AC electronic loads', 13),
  ('electrical', 'Electrical', 'Foot/Wrist Strap Tester', false, 'ESD personnel grounding verification', 14),
  ('electrical', 'Electrical', 'Differential HV Probe', false, 'High-voltage differential probes', 15),
  ('electrical', 'Electrical', 'High Voltage Meter', false, 'Kilovolt meters and HV testers', 16),
  ('electrical', 'Electrical', 'Current Probe', false, 'Oscilloscope & clamp current probes', 17),
  ('electrical', 'Electrical', 'Insulation Tester', false, 'Insulation resistance testers', 18),
  ('electrical', 'Electrical', 'Power Supply', false, 'Regulated DC/AC lab power supplies', 19),
  ('electrical', 'Electrical', 'Decade Capacitance', false, 'Precision capacitance standards', 20),
  ('electrical', 'Electrical', 'Surface Resistance Meter', false, 'ESD surface resistivity verification', 21),
  ('electrical', 'Electrical', 'Differential Probe', false, 'Active differential voltage probes', 22),
  ('electrical', 'Electrical', 'Impulse Winding Tester', false, 'Motor & coil surge winding testers', 23),
  ('electrical', 'Electrical', 'Ground Bond Tester', true, 'New capability — electrical safety ground bond', 24),
  ('electrical', 'Electrical', 'Ionizer', true, 'New capability — ESD ionizer balance & decay', 25),

  -- Industrial (Mechanical, Mass, Pressure, Force, Torque)
  ('industrial', 'Industrial', 'Weights', false, 'Reference & laboratory calibration weights', 1),
  ('industrial', 'Industrial', 'Balance / Weighing Scale', false, 'Analytical, precision, and industrial scales', 2),
  ('industrial', 'Industrial', 'Pressure Gauge', false, 'Analog and digital pressure gauges', 3),
  ('industrial', 'Industrial', 'Pressure Transmitter', false, 'Industrial pressure sensors & transmitters', 4),
  ('industrial', 'Industrial', 'Vacuum Gauge', false, 'Negative pressure & vacuum indicators', 5),
  ('industrial', 'Industrial', 'Relief Valve', false, 'Pressure safety & relief valve testing', 6),
  ('industrial', 'Industrial', 'Push-Pull Gauge', false, 'Mechanical and digital force gauges', 7),
  ('industrial', 'Industrial', 'Load Cell', false, 'Tension and compression load cells', 8),
  ('industrial', 'Industrial', 'Torque Driver, Wrench, and Meter', false, 'Compliant with ISO 6789-1:2017 & ISO 6789-2:2017', 9),
  ('industrial', 'Industrial', 'Tensile Machine', false, 'Tensile & compression strength testers', 10),
  ('industrial', 'Industrial', 'Anemometer', true, 'New capability — airflow velocity meters', 11),
  ('industrial', 'Industrial', 'Universal Testing Machine (up to 200 kN)', true, 'New capability — high-capacity force calibration up to 200 kN', 12),
  ('industrial', 'Industrial', 'ISO 6789-1:2017 & ISO 6789-2:2017 Torque Calibration', true, 'New capability — updated international torque standard', 13),

  -- Temperature
  ('temperature', 'Temperature', 'Thermometer / Temp. Controller / Temp. Transmitter', false, 'Contact and digital temperature devices', 1),
  ('temperature', 'Temperature', 'Thermocouple / RTD / Thermistor', false, 'Primary temperature sensors & probes', 2),
  ('temperature', 'Temperature', 'Temperature Profiler / Data Loggers', false, 'Multi-channel thermal profiling & logging', 3),
  ('temperature', 'Temperature', 'Infrared Thermometer', false, 'Non-contact IR pyrometers', 4),
  ('temperature', 'Temperature', 'Thermal Imager', false, 'Infrared thermography cameras', 5),
  ('temperature', 'Temperature', 'Oven / Chamber / Furnace / Incubator', false, 'Thermal enclosure mapping & uniformity', 6),
  ('temperature', 'Temperature', 'Thermo-hygrometer', false, 'Temperature & relative humidity meters', 7),
  ('temperature', 'Temperature', 'Temperature Controller', false, 'Panel PID & industrial controllers', 8),
  ('temperature', 'Temperature', 'Drywell', false, 'Dry-block temperature calibrators', 9),
  ('temperature', 'Temperature', 'Blackbody', false, 'Infrared reference calibration sources', 10),
  ('temperature', 'Temperature', 'Process Calibrator', false, 'Temperature loop & thermocouple calibrators', 11),
  ('temperature', 'Temperature', 'Refrigerator / Freezer', false, 'Cold-chain thermal validation', 12),
  ('temperature', 'Temperature', 'Autoclave', false, 'Sterilizer temperature & pressure profiling', 13),
  ('temperature', 'Temperature', 'Hot Plate Device', true, 'New capability — laboratory hot plate surface temp', 14),
  ('temperature', 'Temperature', 'Hot Air Gun', true, 'New capability — rework & industrial hot air tools', 15),
  ('temperature', 'Temperature', 'Moisture Balance', true, 'New capability — moisture analyzer calibration', 16),
  ('temperature', 'Temperature', 'Soldering Iron', true, 'New capability — ESD soldering station tip temp', 17),

  -- Radio Frequency
  ('radio-frequency', 'Radio Frequency', 'Frequency Meter', false, 'RF frequency measurement instruments', 1),
  ('radio-frequency', 'Radio Frequency', 'Counter', false, 'Universal frequency & time interval counters', 2),
  ('radio-frequency', 'Radio Frequency', 'Timer / Clock / Watch', false, 'Stopwatches and precision interval timers', 3),
  ('radio-frequency', 'Radio Frequency', 'Tachometer', false, 'Contact and optical rotational speed meters', 4),
  ('radio-frequency', 'Radio Frequency', 'Sound Level Meter', false, 'Acoustic decibel measurement meters', 5),
  ('radio-frequency', 'Radio Frequency', 'Waveform Generator', false, 'Function and arbitrary waveform generators', 6),
  ('radio-frequency', 'Radio Frequency', 'Network Analyzer', false, 'Vector & scalar RF network analyzers', 7),
  ('radio-frequency', 'Radio Frequency', 'Signal Generator', false, 'RF & microwave signal sources', 8),
  ('radio-frequency', 'Radio Frequency', 'Oscilloscope', false, 'Digital storage & mixed-signal oscilloscopes', 9),
  ('radio-frequency', 'Radio Frequency', 'Spectrum Analyzer', false, 'RF spectrum & signal analyzers', 10),
  ('radio-frequency', 'Radio Frequency', 'Attenuator', false, 'Step and fixed RF attenuators', 11),
  ('radio-frequency', 'Radio Frequency', 'Impulse / Surge Tester', false, 'High-frequency surge & impulse testers', 12),
  ('radio-frequency', 'Radio Frequency', 'RF Power Meter', false, 'RF power measurement meters', 13),
  ('radio-frequency', 'Radio Frequency', 'RF Power Sensor', false, 'Thermal & diode RF power sensors', 14),
  ('radio-frequency', 'Radio Frequency', 'Calibration Kit (RF)', true, 'New capability — VNA SOLT calibration kits', 15),
  ('radio-frequency', 'Radio Frequency', 'High-Frequency RF Capability (Up to 75 GHz)', true, 'New capability — upgrading frequency coverage up to 75 GHz', 16),

  -- Other Capabilities
  ('other', 'Other Capabilities', 'pH Meter', false, 'Electrochemical pH measurement devices', 1),
  ('other', 'Other Capabilities', 'Conductivity / Resistivity / TDS Meter', false, 'Water & solution conductivity meters', 2),
  ('other', 'Other Capabilities', 'Viscosity Cup / Viscosity Meter', false, 'Flow cups and rotational viscometers', 3),
  ('other', 'Other Capabilities', 'Refractometer', false, 'Optical & digital Brix refractometers', 4),
  ('other', 'Other Capabilities', 'Lux Meter / Light Meter', false, 'Illuminance and photometer calibration', 5),
  ('other', 'Other Capabilities', 'UV Light Meter (UV A)', false, 'UV-A irradiance measurement instruments', 6),
  ('other', 'Other Capabilities', 'Oxygen Level Meter', false, 'Dissolved & ambient oxygen meters', 7),
  ('other', 'Other Capabilities', 'Beaker', false, 'Volumetric laboratory glassware verification', 8),
  ('other', 'Other Capabilities', 'Graduated Cylinder', false, 'Precision volumetric cylinders', 9),
  ('other', 'Other Capabilities', 'Volumetric Flask', false, 'Class A/B volumetric flasks', 10),
  ('other', 'Other Capabilities', 'Burette / Pipette', false, 'Glass burettes and micropipettes', 11)
ON CONFLICT (discipline, instrument_name) DO UPDATE SET
  discipline_label = EXCLUDED.discipline_label,
  is_new = EXCLUDED.is_new,
  notes = EXCLUDED.notes,
  sort_order = EXCLUDED.sort_order;

-- ----------------------------------------------------------------------------
-- 3. Company Milestones (Chronological Order 2009–2026)
-- ----------------------------------------------------------------------------
INSERT INTO public.milestones (year, era, title, highlights, sort_order) VALUES
  (
    2009,
    '2009-2014',
    'Company Founded',
    ARRAY[
      'Sonju Engineering Services was officially founded by CEO John Erwin Juson and COO Ma. Victoria Juson to deliver trusted calibration and engineering solutions built on quality and reliability.'
    ],
    1
  ),
  (
    2012,
    '2009-2014',
    'First ISO/IEC 17025 Accreditation & Property Acquisition',
    ARRAY[
      'Acquired a prime commercial property near Biñan City Hall.',
      'Achieved accreditation to ISO/IEC 17025:2005 — a major step toward globally recognized laboratory competence.'
    ],
    2
  ),
  (
    2013,
    '2009-2014',
    '3-Storey Laboratory Headquarters',
    ARRAY[
      'Established a 3-storey commercial building designed to support advanced laboratory operations and expanding business offices.'
    ],
    3
  ),
  (
    2014,
    '2009-2014',
    'Technical Team Expansion',
    ARRAY[
      'Expanded manpower and strengthened technical competency through specialized metrology training.'
    ],
    4
  ),
  (
    2016,
    '2016-2022',
    'Digital HR & Payroll Modernization',
    ARRAY[
      'Adopted Salarium for efficient management of employee attendance, payroll, salaries, and benefits to streamline HR operations.'
    ],
    5
  ),
  (
    2019,
    '2016-2022',
    '8.5-Digit DMM & 18 GHz RF Accreditation',
    ARRAY[
      'Became accredited to calibrate 8.5-digit DMM calibrators and UV meters.',
      'Expanded RF capability up to 18 GHz for Spectrum Analyzers and RF Power Meters/Sensors.'
    ],
    6
  ),
  (
    2020,
    '2016-2022',
    'Transition to ISO/IEC 17025:2017',
    ARRAY[
      'Initiated full transition toward ISO/IEC 17025:2017 — embedding risk-based thinking, stronger documentation control, and next-level quality discipline across operations.'
    ],
    7
  ),
  (
    2022,
    '2016-2022',
    'Calibration Automation & Sprout HR Upgrade',
    ARRAY[
      'Implemented automation of 8.5-digit DMM and calibrator testing for higher consistency and turnaround speed.',
      'Upgraded from Salarium to Sprout for a more integrated and efficient HR platform.'
    ],
    8
  ),
  (
    2023,
    '2023-2026',
    'PSECE Debut, Cebu Lab Launch & DOST OneLab Membership',
    ARRAY[
      'Participated in the Philippine Semiconductor and Electronics Convention and Exhibition (PSECE) for the first time.',
      'Launched the SONJU Cebu satellite laboratory.',
      'Became an accredited member of the DOST OneLab nationwide laboratory network (Cert. No. 2023-ML-02).'
    ],
    9
  ),
  (
    2024,
    '2023-2026',
    'Industry Metrology Symposium',
    ARRAY[
      'Successfully conducted our free one-day industry symposium, "Educate, Enlighten, Empower," promoting measurement science awareness.'
    ],
    10
  ),
  (
    2025,
    '2023-2026',
    'ISO 6789-2:2017 Torque, EHS Department & PhilGEPS Platinum',
    ARRAY[
      'Achieved compliance with the latest international torque calibration standard, ISO 6789-2:2017.',
      'Established our dedicated Environment, Health & Safety (EHS) department.',
      'Earned PhilGEPS Platinum Membership for streamlined government and enterprise procurement.'
    ],
    11
  ),
  (
    2026,
    '2023-2026',
    'Expanding Capabilities & Nationwide Reach',
    ARRAY[
      'Advancing RF calibration upgrades up to 75 GHz, Universal Testing Machines up to 200 kN, and expanding toward Particle Counter, Flow Meter, and Optical Equipment scope.',
      'Preparing the upcoming Pampanga satellite laboratory to broaden nationwide accessibility.'
    ],
    12
  )
ON CONFLICT (year) DO UPDATE SET
  era = EXCLUDED.era,
  title = EXCLUDED.title,
  highlights = EXCLUDED.highlights,
  sort_order = EXCLUDED.sort_order;

-- ----------------------------------------------------------------------------
-- 4. Team & Admin Directory
-- ----------------------------------------------------------------------------
INSERT INTO public.team_members (full_name, role, department, bio, photo_url, sort_order) VALUES
  ('John Erwin Juson', 'Chief Executive Officer & Co-Founder', 'executive', 'Co-founded SONJU in 2009, steering national laboratory growth, ISO/IEC 17025 competence, and technical innovation.', '', 1),
  ('Ma. Victoria Juson', 'Chief Operating Officer & Co-Founder', 'executive', 'Co-founded SONJU in 2009, championing operational discipline, people-centered leadership, and customer trust.', '', 2),
  ('Paul Danniel Aquino', 'Operations Manager', 'admin-leadership', 'Leads day-to-day laboratory operations, turnaround efficiency, and multi-site service coordination.', 'assets/images/team/paul-danniel-aquino.jpg', 1),
  ('Rachel Manalo', 'Admin Manager', 'admin-leadership', 'Oversees administrative governance, client compliance documentation, and organizational support.', 'assets/images/team/rachel-manalo.jpg', 2),
  ('Ma. Florence Bautista', 'Admin Supervisor', 'admin-leadership', 'Supervises scheduling workflows, customer communications, and administrative quality control.', 'assets/images/team/ma-florence-bautista.jpg', 3),
  ('Krizia Kerstin Visayana', 'Admin Assistant', 'admin-assistants', 'Supports order processing, certificate handling, and client documentation accuracy.', 'assets/images/team/krizia-kerstin-visayana.jpg', 1),
  ('Richmond Stephen Cabasa', 'Admin Assistant', 'admin-assistants', 'Coordinates logistics documentation, client records, and administrative operations.', 'assets/images/team/richmond-stephen-cabasa.jpg', 2),
  ('Editha Patron', 'Service Counselor', 'service-counselors', 'Guides clients through RFQs, calibration scheduling, and end-to-end service updates.', 'assets/images/team/editha-patron.jpg', 1),
  ('Pamela Ann Torres', 'Service Counselor', 'service-counselors', 'Handles client inquiries, quotations, and responsive turnaround coordination.', 'assets/images/team/pamela-ann-torres.jpg', 2),
  ('Nicole Tiamzon', 'Service Counselor', 'service-counselors', 'Ensures seamless customer communication from equipment intake through certificate release.', 'assets/images/team/nicole-tiamzon.jpg', 3)
ON CONFLICT (full_name, role) DO UPDATE SET
  department = EXCLUDED.department,
  bio = EXCLUDED.bio,
  photo_url = EXCLUDED.photo_url,
  sort_order = EXCLUDED.sort_order;

-- ----------------------------------------------------------------------------
-- 5. Authentic Metrology FAQs (Replaces GoDaddy Civil Engineering Boilerplate)
-- ----------------------------------------------------------------------------
INSERT INTO public.faqs (category, question, answer, keywords, is_featured, sort_order) VALUES
  (
    'Services',
    'What services does SONJU Metrology Solutions Inc. offer?',
    'SONJU provides four core services: (1) ISO/IEC 17025:2017 accredited Calibration (both in-house and onsite), (2) Sales / Outsource of pre-calibrated measuring equipment, (3) Instrument Repair to restore optimal performance, and (4) Tailored Metrology & Calibration Training programs.',
    ARRAY['services', 'offer', 'calibration', 'sales', 'outsource', 'repair', 'training', 'metrology'],
    true,
    1
  ),
  (
    'Accreditation',
    'Is SONJU accredited to ISO/IEC 17025:2017?',
    'Yes. SONJU Metrology Solutions Inc. is accredited to ISO/IEC 17025:2017 by the DTI – Philippine Accreditation Bureau (DTI-PAB) under Accreditation No. LA-2010-304B (Scope Reference: ACAL-0322-304B), valid until March 14, 2027. We are also an accredited DOST OneLab member (Cert. No. 2023-ML-02) and hold PhilGEPS Platinum Membership.',
    ARRAY['iso', '17025', 'accreditation', 'pab', 'dti', 'certificate', 'onelab', 'dost', 'philgeps', 'valid', 'certified'],
    true,
    2
  ),
  (
    'Capabilities',
    'What instruments and calibration disciplines do you cover?',
    'We calibrate instruments across six major areas: Dimensional (calipers, micrometers, gauge blocks, jigs), Electrical (8.5-digit DMMs, power analyzers, ionizers, ground bond), Industrial (weights, scales, pressure, load cells, ISO 6789 torque, UTM up to 200 kN), Temperature (thermometers, ovens, autoclaves, soldering irons), Radio Frequency (oscilloscopes, spectrum analyzers, RF capability upgrading up to 75 GHz), and Other Capabilities (pH, conductivity, lux, UV-A, volumetric glassware).',
    ARRAY['scope', 'capabilities', 'instruments', 'dimensional', 'electrical', 'industrial', 'temperature', 'rf', 'radio frequency', 'torque', '75 ghz', '200 kn', 'ph', 'oscilloscope', 'multimeter'],
    true,
    3
  ),
  (
    'Logistics',
    'Do you offer onsite calibration, rush service, or pick-up and delivery?',
    'Yes! We offer Onsite Calibration directly at your facility, Rush Calibration Services for urgent timelines, and Free Pick-Up and Delivery in selected industrial areas. Contact our Service Counselors to confirm eligibility for your site.',
    ARRAY['onsite', 'on-site', 'pickup', 'pick-up', 'delivery', 'rush', 'turnaround', 'fast', 'logistics', 'urgent'],
    true,
    4
  ),
  (
    'Location & Hours',
    'Where is SONJU located and what are your business hours?',
    'Our main laboratory is at Blk 1 Lot 49 Jubilation Commercial Strip, Brgy. Zapote, Biñan City, Laguna 4024, Philippines. We also operate a satellite laboratory in Cebu, with Pampanga opening soon. Regular office hours are Monday to Friday, 09:00 AM – 05:00 PM PHT (Closed on Saturdays and Sundays).',
    ARRAY['location', 'address', 'laguna', 'binan', 'cebu', 'pampanga', 'hours', 'open', 'schedule', 'time', 'saan', 'oras', 'visit', 'map'],
    true,
    5
  ),
  (
    'Quotations',
    'How do I request a calibration quotation (RFQ)?',
    'You can submit your instrument list directly using the Request for Quotation form in the Location & Contact section on this page, email admin@sonju.ph or qa@sonju.ph, or call (049) 591-0807 / 0917-170-0815 / 0917-170-0231. Tip: Click "+ Add to RFQ" on any instrument in Calibration Capabilities to pre-fill your list.',
    ARRAY['quote', 'quotation', 'rfq', 'price', 'pricing', 'cost', 'magkano', 'inquire', 'contact', 'email', 'phone', 'number'],
    true,
    6
  ),
  (
    'Sustainability',
    'How does SONJU support sustainability and digital certificates?',
    'SONJU issues Electronic Calibration Certificates powered by our ERP-driven workflow. Digital certificates give quality teams faster, audit-ready access to measurement records while reducing paper consumption and supporting environmental conservation.',
    ARRAY['sustainability', 'digital', 'electronic', 'certificate', 'paperless', 'green', 'environment', 'erp', 'pdf'],
    false,
    7
  ),
  (
    'Compliance',
    'What compliance standards does SONJU follow?',
    'SONJU maintains full compliance with ISO/IEC 17025:2017 laboratory competence and impartiality requirements, ISO 6789-1:2017 & ISO 6789-2:2017 international torque calibration standards, DOST OneLab quality standards, PhilGEPS Platinum accreditation, and internal Environment, Health & Safety (EHS) governance.',
    ARRAY['compliance', 'standards', 'impartiality', 'ehs', 'safety', 'audit', 'traceability', '6789', 'statutory', 'regulatory'],
    false,
    8
  )
ON CONFLICT (question) DO UPDATE SET
  category = EXCLUDED.category,
  answer = EXCLUDED.answer,
  keywords = EXCLUDED.keywords,
  is_featured = EXCLUDED.is_featured,
  sort_order = EXCLUDED.sort_order;
