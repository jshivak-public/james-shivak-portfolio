export const additional = [
  {
    slug: 'maverick',
    url: 'https://github.com/jshivak-public/Maverick', linkLabel: 'View source on GitHub',
    title: 'Maverick',
    eyebrow: 'AI-native hardware engineering',
    short: 'A hardware engineering platform that turns natural-language requirements into architectures, BOMs, schematics, firmware, and interactive 3D hardware models.',
    role: 'Founder & Lead Engineer',
    dates: 'June 2026 — Present',
    tags: ['Python', 'React', 'Flask', 'EDA', 'Embedded Systems', 'AI'],
    accent: 'maverick',
    intro: 'Maverick is an AI-native hardware engineering platform built around a structured system model that keeps generated files connected. The goal is to keep requirements, components, interfaces, electrical constraints, firmware, and physical artifacts synchronized as a design evolves.',
    problem: 'Hardware teams routinely move between requirements documents, part research, schematics, firmware, CAD, and verification tools. The handoffs between those artifacts create duplicated work and make it easy for one representation of the system to drift away from the others.',
    built: [
      'A canonical hardware model linking requirements, components, interfaces, dependencies, buses, power domains, and generated artifacts.',
      'Deterministic validation engines for electrical compatibility, protocols, connectivity, and driver/load constraints.',
      'An evidence-backed component research pipeline that resolves exact parts from manufacturer documentation and tracks provenance.',
      'Electrical compilation that synthesizes support circuitry, resolves physical terminals, generates semantic netlists, and runs ERC-style checks.',
      'Stateful orchestration and dependency-aware recovery for repairing incomplete or inconsistent designs instead of regenerating blindly.',
      'Generation paths for schematics, firmware workspaces, and interactive 3D hardware representations from the same underlying model.'
    ],
    outcomes: [
      ['One model', 'requirements → implementation'],
      ['Multi-artifact', 'schematic · firmware · 3D'],
      ['Validation', 'electrical + interface checks']
    ],
    media: [
      { src: '/projects/maverick/3d-system.webp', alt: 'Maverick interactive 3D hardware system view showing a quadcopter design', caption: 'Interactive 3D hardware representation', fit: 'contain' },
      { src: '/projects/maverick/system-architecture.webp', alt: 'Maverick system architecture graph with interconnected hardware components', caption: 'Generated system architecture and interfaces', fit: 'contain' },
      { src: '/projects/maverick/workspace.webp', alt: 'Maverick engineering workspace with structured project cards and validation state', caption: 'Structured engineering workspace', fit: 'contain' },
      { src: '/projects/maverick/compiled-controller.webp', alt: 'Maverick compiled controller architecture view', caption: 'Compiled controller architecture', fit: 'contain' }
    ]
  },
  {
    slug: 'iot-sensor-hub',
    url: 'https://github.com/jshivak-public/IoT-Hub', linkLabel: 'View source on GitHub',
    title: 'IoT Sensor Hub',
    eyebrow: 'Embedded telemetry research @ UIUC',
    short: 'A Raspberry Pi + Arduino telemetry system with robust serial acquisition, sensor integration, camera control, and failure-tolerant state handling.',
    role: 'IoT Sensor Hub Researcher · Professor Matthew Caesar Lab',
    dates: 'November 2025 — Present',
    tags: ['Python', 'Embedded Linux', 'UART', 'I²C', 'Raspberry Pi'],
    accent: 'iot',
    intro: 'This research project connects microcontroller-level sensing to a Linux telemetry stack. The system emphasizes deterministic data acquisition, robust failure handling, and repeatable bring-up for field-deployed sensing workflows.',
    problem: 'Field telemetry is only useful when the acquisition path remains predictable through dropped sensors, serial errors, camera failures, and other imperfect real-world conditions.',
    built: [
      'Raspberry Pi + Arduino Nano integration over UART using /dev/serial0.',
      'Threaded serial acquisition with lock-protected shared state and deterministic polling.',
      'Continuous sensor data streaming across UART, I²C, and GPIO-connected devices.',
      'Event-driven camera capture using subprocess-based rpicam-still control.',
      'Rate limiting, fixed-width debug logs, timeouts, retries, and NA-state propagation for fault handling.',
      'BOM, wiring guide, bring-up checklist, and validation workflow supporting WSPR pico-balloon preparation.'
    ],
    outcomes: [
      ['UART', 'MCU ↔ Linux telemetry'],
      ['Fault tolerant', 'timeouts · retries · NA states'],
      ['Preparation', 'bring-up + validation workflow']
    ],
    media: [
      { type: 'video', src: '/projects/iot-sensor-hub/iot-demo.mp4', poster: '/projects/iot-sensor-hub/iot-demo-poster.webp', alt: 'IoT sensor hub hardware demo showing the sensor stack and live serial telemetry', caption: 'Live sensor-hub hardware and telemetry demo', fit: 'contain' }
    ]
  },
  {
    slug: 'echo-me',
    title: 'Echo Me',
    eyebrow: 'Embedded product prototyping',
    short: 'ESP32-based PCB prototypes combining power management, sensing, audio, and embedded firmware into a compact product system.',
    role: 'Embedded Systems Engineering Intern',
    dates: 'September 2025 — January 2026',
    tags: ['ESP32', 'PCB Design', 'I²C', 'Power', 'Firmware'],
    accent: 'echo',
    intro: 'Echo Me was an embedded product-development role spanning circuit design, PCB prototyping, power architecture, sensors, audio, and firmware bring-up.',
    problem: 'The prototype had to combine battery-powered embedded electronics, audio output, sensing, and reliable power rails in one system while staying practical to assemble and test.',
    built: [
      'ESP32-based PCB prototypes with LiPo battery protection and power budgeting.',
      'Boost regulation, load switching, rail filtering, and protection circuitry.',
      'Audio amplification and speaker integration.',
      'MPU6050 sensing and I²C firmware bring-up.',
      'System-level validation across power, sensing, and embedded firmware behavior.'
    ],
    outcomes: [
      ['ESP32', 'embedded control'],
      ['Power', 'battery + regulation'],
      ['PCB', 'prototype → validation']
    ],
    media: [
      { src: '/projects/echo-me/power-schematic.webp', alt: 'Echo Me power-system circuit schematic open in EasyEDA on a desktop monitor', caption: 'Power-management circuit schematic', fit: 'contain', position: 'center' }
    ]
  },
  {
    slug: 'portable-systems',
    title: 'Portable Systems',
    eyebrow: 'Custom handheld hardware & integration',
    short: 'A series of personal hardware builds integrating compute boards, displays, controls, power, audio, PCBs, and custom enclosures into portable systems.',
    role: 'Independent Hardware Designer & Builder',
    dates: 'Multi-year personal projects',
    tags: ['Raspberry Pi', 'PCB Design', 'CAD', 'Power', 'Embedded Linux'],
    accent: 'portables',
    intro: 'Portable Systems is a collection of end-to-end hardware projects I built while learning electronics, embedded computing, PCB design, and mechanical integration. The projects forced every subsystem—compute, display, power, controls, audio, wiring, and enclosure—to work together in a finished physical device.',
    problem: 'Turning off-the-shelf electronics into a usable handheld is a systems-integration problem. Mechanical space, thermal limits, battery power, controls, audio, connectors, and serviceability all compete for the same small enclosure.',
    built: [
      'Integrated compute boards, displays, controls, audio, and battery power into custom handheld systems.',
      'Designed supporting PCB and interconnect layouts for compact assembly and reliable power distribution.',
      'Modeled enclosure geometry and component placement around real mechanical constraints.',
      'Performed hands-on soldering, wiring, assembly, bring-up, and iterative fault isolation.',
      'Used successive builds to improve packaging, serviceability, and overall system integration.'
    ],
    outcomes: [
      ['End-to-end', 'electronics · software · enclosure'],
      ['Portable', 'power + controls + display'],
      ['Built by hand', 'prototype → working system']
    ],
    media: [
      { type: 'video', src: '/projects/portables/portable-build-video.mp4', poster: '/projects/portables/maker-overview.webp', alt: 'Video walkthrough of custom portable hardware builds and handheld systems', caption: 'Portable hardware build video', fit: 'cover' },
      { src: '/projects/portables/finished-handheld.webp', alt: 'Finished custom handheld game system running a game', caption: 'Finished handheld system', fit: 'cover', position: 'center 52%' },
      { src: '/projects/portables/internal-build.webp', alt: 'Open portable system enclosure showing compute boards, battery cells, display electronics, wiring, controls, and audio hardware', caption: 'Internal system integration', fit: 'cover' },
      { src: '/projects/portables/pcb-design.webp', alt: 'PCB design for a custom portable hardware system shown in an EDA tool', caption: 'Custom PCB and power / I-O layout', fit: 'contain' },
      { src: '/projects/portables/workbench.webp', alt: 'Portable electronics project under assembly and test on a workbench', caption: 'Assembly and bring-up', fit: 'cover', position: 'center 45%' }
    ]
  }
];

const meidaProject = {
  slug: 'meida', title: 'Meida',
  eyebrow: 'Factory automation & digital twins',
  short: 'A factory digital-twin prototype with interactive 3D model inspection, animated material flow, and project management.',
  role: 'Project Developer', dates: 'Prototype',
  tags: ['TypeScript', 'Next.js', 'Three.js', 'React Three Fiber', 'Supabase'],
  accent: 'maverick', url: 'https://github.com/jshivak-public/Meida', linkLabel: 'View source on GitHub',
  intro: 'I developed Meida as a foundation for factory digital twins and operational data aggregation. The current implementation focuses on a browser-based 3D factory viewer and user-specific project management.',
  problem: 'Factory operations are spatial systems. An interactive representation makes it possible to inspect individual assets and illustrate material movement before connecting operational data.',
  built: [
    'Loaded GLB factory models with Three.js, React Three Fiber, and Drei, including model centering, lighting, and orbit controls.',
    'Implemented mesh hover highlighting, asset selection, camera focus transitions, and information panels with predefined asset descriptions.',
    'Animated truck objects through the model to illustrate material flow, with start/stop behavior and state reset.',
    'Implemented Supabase authentication and user-specific project listing, creation, editing, and deletion in a Next.js / TypeScript application.',
    'Prototyped a separate grid workspace with camera modes and an asset sidebar. The editor shell does not yet render this workspace, and drag-and-drop placement remains planned.',
    'Positioned the project for factory automation and data aggregation. Live telemetry ingestion, physical equipment control, and factory deployments are not demonstrated by the current source.'
  ],
  outcomes: [['3D', 'interactive factory inspection'], ['Project CRUD', 'Supabase-backed application code'], ['Prototype', 'telemetry integration remains future work']],
  media: [{ src: '/projects/meida/brand.png', alt: 'Meida factory and globe logo from the project repository', caption: 'Meida project branding from the source repository', fit: 'contain' }]
};
additional.push(meidaProject);
