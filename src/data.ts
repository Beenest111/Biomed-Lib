/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Biosensor, DIYProject, JobOpportunity, ForumPost, DiscoveryArticle } from "./types";

export const BIOSENSORS_DATA: Biosensor[] = [
  {
    id: "glucose-oxidase",
    name: "Glucose Oxidase Biosensor",
    category: "Biosensors",
    type: "ELECTROCHEMICAL",
    principle: "Amperometric",
    summary: "Measures blood glucose levels through enzymatic reaction and electron transfer monitoring.",
    description: "A critical analytical device for diabetic monitoring, utilizing the specific enzymatic activity of Glucose Oxidase (GOx) to catalyze the oxidation of β-D-glucose into D-glucono-δ-lactone and hydrogen peroxide.",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80",
    equation: {
      title: "CHEMICAL EQUATION",
      text: "Glucose + O₂ → Gluconic Acid + H₂O₂"
    },
    specifications: [
      { label: "SENSITIVITY", value: "15.4 μA/mM·cm²" },
      { label: "DETECTION RANGE", value: "1.0 - 20 mM" },
      { label: "RESPONSE TIME", value: "< 15 Seconds" },
      { label: "OPERATING TEMP", value: "25°C - 40°C" },
      { label: "PH STABILITY", value: "5.5 - 7.5" }
    ],
    stages: [
      {
        title: "POTENTIOSTAT STAGE",
        description: "Maintains a constant potential difference between the working and reference electrodes to ensure stable electrolysis."
      },
      {
        title: "AMPLIFICATION",
        description: "Three-stage operational amplifier configuration to convert nano-ampere currents into measurable voltage signals."
      },
      {
        title: "FILTERING",
        description: "Active low-pass filtering (1μ3 and 0.1μF nodes) to remove high-frequency noise from the physiological environment."
      }
    ],
    clinicalApps: [
      "Continuous Glucose Monitoring (CGM) systems.",
      "Point-of-Care Testing (POCT) in hospitals.",
      "Artificial Pancreas closed-loop systems.",
      "Gestational diabetes management tools."
    ],
    referenceMaterials: [
      {
        title: "Advanced Biosensor Theory",
        source: "Journal of Electromedicine, 2023",
        url: "#"
      },
      {
        title: "Enzymatic Kinetics Study",
        source: "Biomedical Engineering Review, 2022",
        url: "#"
      },
      {
        title: "Potentiostat Design Guidelines",
        source: "Analog Circuits Quarterly, 2024",
        url: "#"
      },
      {
        title: "Clinical CGM Protocols",
        source: "Medical Instrumentation, 2023",
        url: "#"
      }
    ]
  },
  {
    id: "dna-microarray",
    name: "DNA Microarray",
    category: "Biosensors",
    type: "MOLECULAR",
    principle: "Fluorescence",
    summary: "Detects specific nucleic acid sequences through high-affinity molecular hybridization.",
    description: "Supports parallel genotyping of thousands of genes. DNA microarrays consists of microscopic spots of DNA oligonucleotides, each representing a specific gene sequence, which hybridizes with fluorescently labeled target cDNA to measure absolute genetic expression.",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1eaae6bbdb?w=800&auto=format&fit=crop&q=80",
    equation: {
      title: "PROB HYBRIDIZATION KINETICS",
      text: "Probe + Labeled Target ⇌ Target-Probe Complex (Fluorescence Intensity ∝ Concentration)"
    },
    specifications: [
      { label: "SENSITIVITY", value: "0.1 pM Target DNA" },
      { label: "GENE RESOLUTION", value: "45,000+ probe spots" },
      { label: "HYBRIDIZATION TEMP", value: "42°C - 55°C" },
      { label: "LASER EXCITATION", value: "532 nm (Cy3), 635 nm (Cy5)" },
      { label: "DISSOCIATION CONSTANT", value: "Kd ≈ 10⁻¹¹ M" }
    ],
    stages: [
      {
        title: "SAMPLE PREPARATION",
        description: "mRNA extraction followed by reverse transcription utilizing nucleotide analogs coupled with organic fluorophores (Cy3/Cy5)."
      },
      {
        title: "CONTROLLED CO-HYBRIDIZATION",
        description: "Competitive binding of test and reference samples on the solid-state scanner chip surface, optimized via mechanical rotation."
      },
      {
        title: "CONFOCAL IMAGING SCAN",
        description: "Dual photomultiplier tube (PMT) laser scanning to record separate fluorescent channel intensities to deduce relative abundance ratios."
      }
    ],
    clinicalApps: [
      "Oncological gene signature classification.",
      "Pharmacogenomics and personalized adverse drug testing.",
      "Pathogen identification in clinical bacteriology."
    ],
    referenceMaterials: [
      {
        title: "High-Density Oligonucleotide Arrays",
        source: "Nature Biotech, 2022",
        url: "#"
      },
      {
        title: "Fluorescence Imaging Calibration Protocols",
        source: "Optics in Biology, 2023",
        url: "#"
      }
    ]
  },
  {
    id: "spr-biosensor",
    name: "SPR Biosensor",
    category: "Biosensors",
    type: "OPTICAL",
    principle: "Refractive Index",
    summary: "Surface Plasmon Resonance detects label-free biomolecular interactions in real-time.",
    description: "An optical approach utilizing evanescent waves to detect minute mass changes at gold thin-film interfaces, allowing study of binding affinity, kinetics, and association-dissociation constants without requiring dyes.",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    specifications: [
      { label: "REFRACTIVE RESOLUTION", value: "10⁻⁶ Refractive Index Units" },
      { label: "ASSOCIATION RATE (ka)", value: "10³ to 10⁷ M⁻¹s⁻¹" },
      { label: "DISASSOCIATION RATE (kd)", value: "10⁻⁶ to 10⁻¹ s⁻¹" },
      { label: "LIGHT SOURCE", value: "Polarized NIR LED (650nm)" },
      { label: "CHIP REUSABILITY", value: "Up to 50 times (regenerated)" }
    ],
    stages: [
      {
        title: "LIGAND IMMOBILIZATION",
        description: "Covalent capture of primary binding receptors onto carboxymethylated dextran matrix of the sensor chip."
      },
      {
        title: "ANALYTE INJECTION",
        description: "Microfluidic handling of target analytes passing through the measurement chamber under laminar flow conditions."
      },
      {
        title: "RESONANCE ANGLE SHIFT DETECTION",
        description: "Recording light reflection dip angle shift, mapped directly over time as a biological sensor-gram."
      }
    ],
    clinicalApps: [
      "Real-time antibody-antigen binding kinetics.",
      "Antibiotic screening on pharmaceutical discovery stages.",
      "Rapid viral load serum assays."
    ],
    referenceMaterials: [
      {
        title: "Label-Free Optical Biosensors",
        source: "Physics in Medicine, 2023",
        url: "#"
      }
    ]
  },
  {
    id: "ecg-electrode",
    name: "ECG Electrode",
    category: "Physical & Vital Sensors",
    type: "ELECTROPHYSIOLOGY",
    principle: "Biopotential",
    summary: "Translates ionic heart signals into electrical voltages through Ag/AgCl interfaces.",
    description: "Provides point electrical contact for monitoring cardiac de-polarization and re-polarization. Employs a silver-silver chloride chemistry combined with chloride-rich hydrogels to transduce intracellular sodium/potassium flow into electronic currents.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80",
    specifications: [
      { label: "DC OFFSET VOLTAGE", value: "< 10 mV (Standard)" },
      { label: "AC IMPEDANCE", value: "< 3.0 kΩ @ 10 Hz" },
      { label: "ELECTRODE NOISE", value: "< 12 μV Peak-to-Peak" },
      { label: "HYDROGEL COMPOSITION", value: "4% Solid Chloride Salt" },
      { label: "BIOPOTENTIAL SPAN", value: "0.5 mV - 4.0 mV Output" }
    ],
    stages: [
      {
        title: "IONIC CONVOLUTION",
        description: "Ag/AgCl chemical redox convert fluid sodium concentration changes into electronic flows inside the cable lines."
      },
      {
        title: "OFFSET REDUCTION",
        description: "Stabilizing baseline voltage deviations using low-impedance adhesive interface layers."
      }
    ],
    clinicalApps: [
      "12-Lead Diagnostic Electrocardiography.",
      "Holter monitors for ambulatory arrhythmia surveillance.",
      "Intensive care patient vital tracking monitors."
    ],
    referenceMaterials: [
      {
        title: "Cardiopulmonary Electrode Physics",
        source: "Electromedical Weekly, 2021",
        url: "#"
      }
    ]
  },
  {
    id: "pulse-oximeter-sensor",
    name: "Pulse Oximeter",
    category: "Physical & Vital Sensors",
    type: "OPTICAL",
    principle: "Photoplethysmography",
    summary: "Calculates oxygen saturation (SpO2) by measuring differential light absorption.",
    description: "A non-invasive, clips-on device projecting dual-spectrum light beams (660nm Red and 940nm Infrared) across microvascular tissue structure, detecting functional oxygen-bound hemoglobin vs deoxygenated hemoglobin ratios.",
    imageUrl: "https://images.unsplash.com/photo-1584515901367-f1342774039a?w=800&auto=format&fit=crop&q=80",
    specifications: [
      { label: "RED WAVELENGTH", value: "660 nm ± 10 nm" },
      { label: "INFRARED WAVELENGTH", value: "940 nm ± 10 nm" },
      { label: "SPO₂ ACCURACY", value: "± 2.0% within 70-100% bounds" },
      { label: "PULSE RATE RESPONSE", value: "25 bpm - 250 bpm Range" },
      { label: "MICRO-DIODE POWER", value: "< 1.5 mW average output" }
    ],
    stages: [
      {
        title: "EMISSION STAGE",
        description: "Rapidly alternates activation of Red and Infrared miniature LEDs at kHz speeds to prevent wavelength bleeding."
      },
      {
        title: "TRANSMITTANCE SAMPLING",
        description: "High-sensitivity silicon photodiode intercepts non-absorbed light scattering across capillary pathways."
      },
      {
        title: "BEAT-INTEGRATED RATIO (R)",
        description: "Calculating standard AC/DC ratios to map photoplethysmogram waveforms matching the arterial systolic expansion."
      }
    ],
    clinicalApps: [
      "Neonatal monitoring, oxygen titration controls.",
      "Ambulance tactical emergencies.",
      "Diagnostic checks for obstructive sleep apnea syndromic severity."
    ],
    referenceMaterials: [
      {
        title: "Photoplethysmography Waveform Analysis",
        source: "Biomedical Engineering Review, 2022",
        url: "#"
      }
    ]
  },
  {
    id: "medical-thermistor",
    name: "Medical Thermistor",
    category: "Physical & Vital Sensors",
    type: "THERMAL",
    principle: "Resistive",
    summary: "Tracks precise core or surface body temperature through resistance changes.",
    description: "Utilizes negative temperature coefficient (NTC) semi-conducting ceramic beads encapsulated within sterile glass tips, ensuring high mathematical linearity and responsive read rates inside clinical settings.",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80",
    specifications: [
      { label: "ACCURACY TOLERANCE", value: "± 0.05°C within core ranges" },
      { label: "NOMINAL RESISTANCE", value: "10,000 Ω @ 25°C" },
      { label: "RESPONSE TIME CONSTANT", value: "< 0.8 Seconds inside fluids" },
      { label: "TEMPERATURE BOUNDS", value: "0°C - 70°C Safe Scope" },
      { label: "DISSIPATION CONSTANT", value: "1.2 mW/°C Still Air" }
    ],
    stages: [
      {
        title: "RESISTANCE CONVERSION",
        description: "Thermal heat stimulates localized valence electrons, causing positive carriers to decrease the overall electrical resistance of the ceramics matrix."
      },
      {
        title: "WHEATSTONE BRIDGE COMPARISON",
        description: "Placing thermistor leads inside a balanced operational bridge to measure output variances with microvolt fidelity."
      }
    ],
    clinicalApps: [
      "Intubated patient core body lung ventilation monitors.",
      "Infant incubator closed-loop heating regulators.",
      "Diagnostic handheld digital clinical thermometers."
    ],
    referenceMaterials: [
      {
        title: "NTC Semiconductor Material Theory",
        source: "Sensor Science, 2021",
        url: "#"
      }
    ]
  }
];

export const DIY_PROJECTS_DATA: DIYProject[] = [
  {
    id: "diy-ecg",
    name: "Precision DIY Electrocardiogram (ECG)",
    tagline: "Master signal processing and clinical-grade amplification by building a portable 3-lead ECG monitor from scratch.",
    difficulty: "Advanced",
    category: "Editor's Choice",
    duration: "12+ Hours",
    partsCount: 14,
    description: "Master signal processing and clinical-grade amplification by building a portable 3-lead ECG monitor from scratch using low-noise instrumentation amplifiers.",
    longDescription: "A high-fidelity project focused on biomedical signal acquisition. You will design, build, and calibrate a portable 3-lead ECG amplifier from basic op-amp blocks, filtering electronic common-mode noise, grid hum, and muscle contracting artifacts to render pristine heart waveforms.",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    isSaved: false,
    isCompleted: false,
    billOfMaterials: [
      { item: "INA128 Instrumentation Amplifier", quantity: 1 },
      { item: "OP07 Low-Offset Operational Amplifiers", quantity: 3 },
      { item: "Ag/AgCl Disposable Electrode Patches", quantity: 3 },
      { item: "3-Conductor Shielded Electrocardiogram Lead Wire", quantity: 1 },
      { item: "Custom Shielded Aluminum Enclosure Case", quantity: 1 },
      { item: "9V Low-Noise Rechargeable Battery Cells", quantity: 2 },
      { item: "Metal Film Resistors (0.1% tolerance matches)", quantity: 12 },
      { item: "Gold-Plated Audio Terminal Sockets (3.5mm)", quantity: 1 },
      { item: "Miniature Breadboard Matrix Pins", quantity: 1 }
    ],
    assemblySteps: [
      {
        stepNumber: 1,
        title: "Establish Floating Dual Power Supplies",
        content: "Construct a clean symmetric floating ground (±9V split voltage supplies) using two separate batteries and the OP07 virtual buffer. This protects the operational stages from ground loop noise and is critical for medical patient electrical isolation safety."
      },
      {
        stepNumber: 2,
        title: "Wire INA128 Front-End Inst-Amp Section",
        content: "Place the INA128 chip onto the center channel. Link the active Left Arm, Right Arm, and Left Leg electrodes through 10kΩ series safety current-limiting resistors to protect against fault current scenarios."
      },
      {
        stepNumber: 3,
        title: "Integrate a High-Gain Notch and Low-Pass Band Filter",
        content: "Implement an active second-order Sallen-Key low-pass filter with a 40Hz corner to remove muscle contraction noise, then wire a passive twin-T notch filter centered exactly on 60Hz (or 50Hz) to clear the grid hum line interference."
      },
      {
        stepNumber: 4,
        title: "Add Right-Leg Drive (RLD) Active Protection",
        content: "Deploy the second OP07 stage to sample the common-mode noise on the input leads, invert its phase, and inject it back onto the Right Leg reference electrode. This actively cancels up to 40dB of environmental ambient electrostatic noise."
      }
    ],
    troubleshooting: [
      {
        issue: "WAVEFORM BURBLES UNDER WATER POWER",
        solution: "Ensure you are using 100% batteries rather than USB wall plugs for the dual supply. Direct AC adapters bleed severe grid 60Hz hum into high-gain instrumentation stages."
      },
      {
        issue: "NOISE SPIKES WHENEVER CLIENT BREATHES",
        solution: "Apply high-quality Ag/AgCl adhesive electrodes neatly after scrubbing patient contact points with localized alcohol swabs. Poor physical impedance causes huge electro-static shifts."
      }
    ]
  },
  {
    id: "diy-pulse-oximeter",
    name: "DIY Pulse Oximeter",
    tagline: "Learn the principles of photoplethysmography by constructing a heart rate and oxygen sensor.",
    difficulty: "Beginner",
    category: "Biomedical Engineering 101",
    duration: "2.5 Hours",
    partsCount: 5,
    description: "Learn the principles of photoplethysmography by constructing a heart rate and oxygen sensor.",
    longDescription: "Learn to build a clinical-grade heart rate and SpO2 monitor. This project bridges the gap between digital electronics and physiological data acquisition using the MAX30102 high-sensitivity pulse oximetry sensor.",
    imageUrl: "https://images.unsplash.com/photo-1584515901367-f1342774039a?w=800&auto=format&fit=crop&q=80",
    isSaved: true,
    isCompleted: false,
    billOfMaterials: [
      { item: "Arduino Nano / Uno", quantity: 1 },
      { item: "MAX30102 Sensor breakout module", quantity: 1 },
      { item: "0.96\" I2C OLED Display", quantity: 1 },
      { item: "Jumper Wires (M-M)", quantity: 10 },
      { item: "Breadboard (Mini)", quantity: 1 }
    ],
    assemblySteps: [
      {
        stepNumber: 1,
        title: "Initialize Breadboard",
        content: "Mount the Arduino Nano and MAX30102 sensor onto the breadboard, ensuring pins are properly seated across the center channel."
      },
      {
        stepNumber: 2,
        title: "I2C Bus Wiring",
        content: "Connect SDA and SCL pins from both the OLED and Sensor to the A4 and A5 pins of the Arduino respectively. Share the VCC (3.3V) and GND rails."
      },
      {
        stepNumber: 3,
        title: "Power Configuration",
        content: "Bridge the 3.3V pin from the Arduino to the positive rail and GND to the negative rail. Warning: Do NOT use 5V for the MAX30102 to prevent sensor degradation."
      },
      {
        stepNumber: 4,
        title: "Code Upload",
        content: "Load the BioMed-Pulse firmware. Ensure the 'SparkFun MAX3010x' and 'Adafruit SSD1306' libraries are installed in your Arduino IDE."
      }
    ],
    troubleshooting: [
      {
        issue: "I2C CONNECTION ERROR",
        solution: "Check if SDA/SCL wires are swapped. Use an I2C scanner sketch to verify device addresses (typically 0x57)."
      },
      {
        issue: "NO HEART RATE DETECTED",
        solution: "Apply steady, light pressure. Excess pressure restricts blood flow (blanching), preventing accurate PPG readings."
      },
      {
        issue: "ERRATIC SPO2 VALUES",
        solution: "Ambient light interference. Cover the sensor with a dark cloth or 3D-printed housing to minimize infrared noise."
      }
    ]
  },
  {
    id: "smart-thermometer",
    name: "Smart Digital Thermometer",
    tagline: "Build a high-precision digital thermometer using thermistors and an Arduino microcontroller.",
    difficulty: "Beginner",
    category: "Micro-Instrumentation",
    duration: "1.5 Hours",
    partsCount: 4,
    description: "Build a high-precision digital thermometer using thermistors and an Arduino microcontroller.",
    longDescription: "Deploy a high-sensitivity 10k NTC thermistor inside a voltage-divider circuit. You will calibrate the thermometer using the Steinhart-Hart logarithmic equation in software to calculate core environmental temperature updates down to 0.1°C precision.",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80",
    isSaved: false,
    isCompleted: false,
    billOfMaterials: [
      { item: "Arduino Nano Module", quantity: 1 },
      { item: "NTC Thermistor Bead (10kΩ)", quantity: 1 },
      { item: "Metal Film Resistor (10kΩ, 0.5% Tolerance)", quantity: 1 },
      { item: "Jumper Wires & mini solderless panel", quantity: 6 }
    ],
    assemblySteps: [
      {
        stepNumber: 1,
        title: "Assemble Pin-Dividers Setup",
        content: "Create a voltage divider combining the 10k resistor and the 10k thermistor in series. Wire the junction tap directly into the analog pin A0 of the board."
      },
      {
        stepNumber: 2,
        title: "Feed Reference Levels",
        content: "Wire the resistor tail to 5V power and the thermistor tip to the Board ground pin to create safe, predictable voltage drops."
      },
      {
        stepNumber: 3,
        title: "Upload Steinhart-Hart Calculations",
        content: "Upload calibration software mapping internal logic: R = 10000.0 * (1023.0 / analogRead(A0) - 1.0) and solve the thermistor parameters."
      }
    ],
    troubleshooting: [
      {
        issue: "READINGS SKEW AFTER DURATION",
        solution: "Check self-heating factors. Avoid running analog read continuously. Pulse measurements or execute sleep modes to cool the sensor."
      }
    ]
  },
  {
    id: "bio-impedance",
    name: "Bio-Impedance Analyzer",
    tagline: "Explore body composition analysis by measuring electrical resistance through biological tissues.",
    difficulty: "Intermediate",
    category: "Biophysics",
    duration: "5 Hours",
    partsCount: 8,
    description: "Explore body composition analysis by measuring electrical resistance through biological tissues.",
    longDescription: "A fascinating project utilizing the AD5933 impedence converter. You will design a safe micro-current injection board operating at 50kHz across skin pathways, using biophysical formulas to extract cell lipid dry weights and hydration percentages.",
    imageUrl: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=800&auto=format&fit=crop&q=80",
    isSaved: false,
    isCompleted: false,
    billOfMaterials: [
      { item: "AD5933 Impedance Sweep Integrated Circuit", quantity: 1 },
      { item: "Arduino Micro Module Controller", quantity: 1 },
      { item: "Low-Impedance Bio-safety Current Limiters (100kΩ)", quantity: 4 },
      { item: "Ag/AgCl Conductive Gel Electrodes", quantity: 4 },
      { item: "Discrete capacitors block (0.1uF / 10uF balance)", quantity: 4 }
    ],
    assemblySteps: [
      {
        stepNumber: 1,
        title: "Isolate Current Injections",
        content: "Build a safe floating current source stage. Double-isolate all AC injection points with safety series capacitors and 100kΩ resistors. Limit currents strictly below 100μA."
      },
      {
        stepNumber: 2,
        title: "Wire I2C Communication Lines",
        content: "Connect the swept-frequency AD5933 chip to Arduino's SDA/SCL lines. Ground both boards under one central common metal plane."
      },
      {
        stepNumber: 3,
        title: "Software Calibration Sweep",
        content: "Run software calibration using a precision metal film 470Ω test resistor prior to sticking electrodes onto actual biological tissue."
      }
    ],
    troubleshooting: [
      {
        issue: "IMPEDANCE DRIFTS WILDLY",
        solution: "Electrode displacement or dehydration of gel layers. Secure cables with medical micropore tape to stabilize skin contact impedance."
      }
    ]
  }
];

export const JOB_OPPORTUNITIES: JobOpportunity[] = [
  {
    id: "job-1",
    title: "Junior Bioinformatics Analyst",
    company: "Global Health Research Institute",
    location: "Remote",
    type: "Full-time",
    specialty: "Bioinformatics",
    isNew: true,
    isBookmarked: false,
    category: "Internships",
    logoColor: "bg-teal-50"
  },
  {
    id: "job-2",
    title: "Prosthetics Engineering Intern",
    company: "Limbitless Solutions",
    location: "Orlando, FL",
    type: "Internship",
    specialty: "Prosthetics",
    isNew: false,
    isBookmarked: false,
    category: "Internships",
    logoColor: "bg-blue-50"
  },
  {
    id: "job-3",
    title: "Cell Culture Specialist",
    company: "BioPharma Lab Group",
    location: "Remote",
    type: "Full-time",
    specialty: "Cell Culture",
    isNew: false,
    isBookmarked: true,
    category: "Internships",
    logoColor: "bg-indigo-50"
  },
  {
    id: "job-4",
    title: "Molecular Biology Intern",
    company: "CureGen Systems",
    location: "Boston, MA",
    type: "Internship",
    specialty: "Medical Devices",
    isNew: false,
    isBookmarked: false,
    category: "Internships",
    logoColor: "bg-emerald-50"
  }
];

export const FORUM_POSTS: ForumPost[] = [
  {
    id: "post-1",
    authorName: "Dr. Sarah Chen",
    authorTitle: "Neuro-Biology Dept.",
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&auto=format&fit=crop&q=80",
    timeAgo: "2h ago",
    content: "Has anyone else noticed a significant variance in neural firing patterns when comparing the new lab simulation with the 2023 textbook data? I'm seeing a 15% discrepancy in the synaptic cleft response times.",
    attachments: {
      name: "Neural_Response_Data.xlsx",
      size: "452 KB",
      type: "Spreadsheet"
    },
    likes: 24,
    comments: 8,
    hasLiked: false,
    tags: ["Lab Simulation", "Neuroscience"]
  },
  {
    id: "post-2",
    authorName: "Mark Kovacs",
    authorTitle: "Medical Student",
    avatarUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&auto=format&fit=crop&q=80",
    timeAgo: "5h ago",
    content: "Looking for a study group for the Pharmacology final. Focusing on drug-receptor interactions and signal transduction pathways. Anyone interested in a hybrid session this Friday?",
    likes: 12,
    comments: 15,
    hasLiked: false,
    tags: ["Study Group", "Pharmacology"]
  }
];

export const DISCOVERY_ARTICLES: DiscoveryArticle[] = [
  {
    id: "art-1",
    title: "T-Cells in Chronic Autoimmune Response",
    category: "PHARMACOLOGY",
    readTime: "12 mins read",
    summary: "Studies elucidate how memory T-cells persist in peripheral tissues, causing metabolic pathway overrides leading to recurrent inflammation.",
    author: "Dr. Henry Chen",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1eaae6bbdb?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "art-2",
    title: "The Epigenetic Landscape of Aging",
    category: "GENETICS",
    readTime: "15 mins read",
    summary: "Comprehensive global atlas of DNA methylation changes mapped across multi-generation clinical subjects to identify cellular age overrides.",
    author: "Prof. William Vance",
    imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "art-3",
    title: "Robotics in Minimally Invasive Surgery",
    category: "BIO-ROBOTICS",
    readTime: "18 mins read",
    summary: "The efficacy of autonomous micro-scale tools in vascular therapeutics and delicate intraocular surgery models.",
    author: "Dr. Carlos Rodriguez",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80"
  }
];
