import React, { useEffect, useMemo, useState } from 'react';

const profile = {
  name: 'James Shivak',
  subtitle: 'Computer Engineering @ UIUC · Embedded Systems, Robotics & AI',
  email: 'jshivak@illinois.edu',
  linkedin: 'https://www.linkedin.com/in/james-shivak/',
  github: 'https://github.com/jshivak-public',
  resume: '/resume.pdf',
};

const projects = [
  {
    slug: 'maverick',
    index: '01',
    title: 'Maverick',
    eyebrow: 'AI-native hardware engineering',
    short: 'A hardware engineering platform that turns natural-language requirements into architectures, BOMs, schematics, firmware, and interactive 3D hardware models.',
    role: 'Founder & Lead Engineer',
    dates: 'June 2026 — Present',
    tags: ['Python', 'React', 'Flask', 'EDA', 'Embedded Systems', 'AI'],
    accent: 'maverick',
    intro: 'Maverick is an AI-native hardware engineering platform built around a structured system model rather than disconnected generated files. The goal is to keep requirements, components, interfaces, electrical constraints, firmware, and physical artifacts synchronized as a design evolves.',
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
    slug: 'sign-quest',
    index: '02',
    title: 'Sign Quest',
    eyebrow: 'Real-time computer vision for learning ASL',
    short: 'A full-stack ASL training platform that recognizes signs from a webcam, scores users in real time, and turns practice into interactive lessons.',
    role: 'Founder & CEO',
    dates: 'December 2025 — Present',
    tags: ['PyTorch', 'OpenCV', 'MediaPipe', 'React', 'Flask'],
    accent: 'signquest',
    intro: 'Sign Quest combines computer vision, temporal gesture recognition, and a gamified lesson system into a browser-based ASL learning experience. Users practice signs on camera and receive live feedback from the recognition pipeline.',
    problem: 'Most self-guided language tools can tell a learner what to practice, but sign-language learning also needs visual feedback. The product needed a low-latency pipeline that could interpret motion over time while remaining usable inside an interactive lesson experience.',
    built: [
      'Browser webcam capture connected to Flask inference services and live scoring APIs.',
      'MediaPipe landmark extraction normalized into 48-frame temporal windows.',
      'Per-sign PyTorch LSTM binary classifiers with confidence gating, hold-duration validation, and unknown-state rejection.',
      'Low-latency MJPEG streaming, model hot-swapping, prediction polling, and hand-landmark visualization.',
      'Stateful mirror-practice and recall-practice lesson flows with synchronized scoring and progression.',
      'Product and technical leadership across a 16-person team spanning ML, frontend, curriculum, and design.'
    ],
    outcomes: [
      ['$400K+', 'startup support'],
      ['16', 'person team led'],
      ['48 frames', 'temporal inference window']
    ],
    media: [
      { src: '/projects/sign-quest/live-practice.webp', alt: 'Sign Quest practice screen showing a reference ASL video beside a webcam feed and live feedback', caption: 'Camera-based sign practice with live feedback', fit: 'contain' },
      { src: '/projects/sign-quest/lesson-loop.webp', alt: 'Sign Quest lesson screen with a quick tip overlay during an ASL lesson', caption: 'Guided lesson flow', fit: 'contain' },
      { src: '/projects/sign-quest/quiz-feedback.webp', alt: 'Sign Quest quiz result screen asking the learner to choose the correct sign', caption: 'Interactive quiz and scoring flow', fit: 'contain' },
      { src: '/projects/sign-quest/cozad-stage.webp', alt: 'Sign Quest team on stage at a University of Illinois entrepreneurship event', caption: 'Sign Quest at the Cozad New Venture Challenge', fit: 'cover', position: 'center 40%' }
    ]
  },
  {
    slug: 'cnh',
    index: '03',
    title: 'CNH Industrial',
    eyebrow: 'Embedded controls & HMI engineering',
    short: 'Designed, debugged, and validated electronics and operator-control systems for next-generation agricultural equipment.',
    role: 'Electrical Engineering Intern, Embedded Controls & HMI',
    dates: 'May 2026 — August 2026',
    tags: ['CAN', 'LTspice', 'DAQ', 'Hardware Validation', 'HMI'],
    accent: 'cnh',
    intro: 'At CNH Industrial I worked across embedded controls, operator interfaces, electronics validation, and production-focused hardware engineering. The work ranged from component release ownership to bench systems used to validate HMI and electrical behavior.',
    problem: 'Production hardware has to survive more than a prototype demo. Designs need electrical and mechanical verification, supplier components need to be understood deeply enough to support sourcing decisions, and test systems need to expose faults before release.',
    built: [
      'Owned electrical and mechanical verification for an engine start/stop push-button assembly headed toward production use.',
      'Reverse-engineered a supplier-built armrest and produced a detailed BOM and assembly guide for an in-house manufacturing path.',
      'Designed and validated an FPGA-based Hall-effect programmable-haptic joystick test bench.',
      'Built and evaluated an 18 V photovoltaic / MPPT test setup and documented system architecture, interfaces, operation, and test procedures for R&D engineers.',
      'Debugged embedded control electronics through CAN diagnostics, power-rail analysis, component verification, LTspice simulation, and hardware fault isolation.'
    ],
    outcomes: [
      ['$2M+', 'projected in-house savings'],
      ['Release', 'electrical + mechanical verification'],
      ['Bench → field', 'production-focused validation']
    ],
    media: [
      { src: '/projects/cnh/tractor-platform.webp', alt: 'James seated inside a CASE 580 backhoe loader during his CNH Industrial internship', caption: 'During my CNH Industrial internship', fit: 'cover', position: 'center 55%' }
    ]
  },
  {
    slug: 'iot-sensor-hub',
    index: '04',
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
      ['Field ready', 'bring-up + validation workflow']
    ],
    media: [
      { type: 'video', src: '/projects/iot-sensor-hub/iot-demo.mp4', poster: '/projects/iot-sensor-hub/iot-demo-poster.webp', alt: 'IoT sensor hub hardware demo showing the sensor stack and live serial telemetry', caption: 'Live sensor-hub hardware and telemetry demo', fit: 'contain' }
    ]
  },
  {
    slug: 'echo-me',
    index: '05',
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
    index: '06',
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

function navigate(path) {
  if (window.location.pathname === path) return;
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

function Icon({ name }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name === 'linkedin') return <svg {...common}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
  if (name === 'github') return <svg {...common}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.5 5.5 0 0 0 19.3 4 5.1 5.1 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5.1 5.1 0 0 0 3.7 4a5.5 5.5 0 0 0-1.5 3.8c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4"/><path d="M8 19c-3 .9-3-1.5-4-2"/></svg>;
  if (name === 'mail') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>;
  if (name === 'resume') return <svg {...common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>;
  if (name === 'arrow') return <svg {...common}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>;
  if (name === 'upRight') return <svg {...common}><path d="M7 17 17 7M7 7h10v10"/></svg>;
  if (name === 'back') return <svg {...common}><path d="m15 18-6-6 6-6"/></svg>;
  return null;
}

function SocialLinks({ compact = false }) {
  const links = [
    ['linkedin', 'LinkedIn', profile.linkedin],
    ['github', 'GitHub', profile.github],
    ['resume', 'Resume', profile.resume],
    ['mail', 'Email', `mailto:${profile.email}`]
  ];
  return (
    <div className={`social-links ${compact ? 'compact' : ''}`}>
      {links.map(([icon, label, href]) => (
        <a key={label} href={href} target={href.startsWith('http') || href.endsWith('.pdf') ? '_blank' : undefined} rel="noreferrer" aria-label={label} title={label}>
          <Icon name={icon} />
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}

function ProjectVisual({ project, large = false, mediaIndex = 0, bare = false }) {
  const media = project.media?.[mediaIndex];

  if (media) {
    const isVideo = media.type === 'video';
    return (
      <div className={`project-visual visual-${project.accent} has-media fit-${media.fit || 'cover'} ${isVideo ? 'has-video' : ''} ${bare ? 'bare-media' : ''} ${large ? 'large' : ''}`} aria-label={`${project.title} project visual`}>
        {isVideo ? (
          <video
            className="project-image project-video"
            src={media.src}
            poster={media.poster}
            aria-label={media.alt}
            autoPlay
            muted
            loop
            playsInline
            controls={bare}
            preload={bare ? 'metadata' : 'auto'}
            style={{ objectPosition: media.position || 'center' }}
          />
        ) : (
          <img
            className="project-image"
            src={media.src}
            alt={media.alt}
            loading={bare ? 'lazy' : 'eager'}
            style={{ objectPosition: media.position || 'center' }}
          />
        )}
        {!bare && <>
          <div className="media-shade" />
          <div className="visual-topline"><span>{project.index}</span><span>{project.eyebrow}</span></div>
          <div className="visual-caption">{project.title.toUpperCase()} / {project.tags.slice(0, 3).join(' · ').toUpperCase()}</div>
        </>}
      </div>
    );
  }

  return (
    <div className={`project-visual visual-${project.accent} ${large ? 'large' : ''}`} aria-label={`${project.title} project visual`}>
      <div className="visual-topline"><span>{project.index}</span><span>{project.eyebrow}</span></div>
      {project.slug === 'iot-sensor-hub' && <div className="iot-window"><div className="pi-board"><i/><i/><i/><i/><b/><em/></div><div className="wire w1"/><div className="wire w2"/><div className="nano"><i/><i/><i/><i/><i/></div><div className="telemetry"><span>UART</span><b>RX  18.42</b><b>TEMP 24.8</b><b>CAM OK</b></div></div>}
      <div className="visual-caption">{project.title.toUpperCase()} / {project.tags.slice(0, 3).join(' · ').toUpperCase()}</div>
    </div>
  );
}

function Home() {
  return <>
    <a className="skip-link" href="#work">Skip to work</a>
    <header className="hero">
      <div className="hero-inner">
        <p className="hero-kicker">ENGINEER / FOUNDER</p>
        <h1>{profile.name}</h1>
        <p className="hero-subtitle">{profile.subtitle}</p>
        <SocialLinks />
      </div>
      <a className="scroll-cue" href="#work"><span>Scroll to see my work</span><Icon name="arrow" /></a>
    </header>

    <main id="work">
      <section className="work-section shell">
        <div className="section-heading"><p>Selected work</p><h2>Systems that cross the line between software and the physical world.</h2></div>
        <div className="project-list">
          {projects.map(project => <ProjectCard project={project} key={project.slug} />)}
        </div>
      </section>

      <section className="about-section shell">
        <div className="about-label">About</div>
        <div className="about-copy">
          <h2>I like building at the boundaries.</h2>
          <p>I’m a Computer Engineering student at the University of Illinois Urbana-Champaign interested in systems where software meets the physical world. My work spans embedded systems, robotics, hardware design, computer vision, and AI-assisted engineering.</p>
          <p className="education"><strong>University of Illinois Urbana-Champaign</strong><br/>B.S. Computer Engineering · Expected May 2028</p>
          <div className="skills-line">C/C++ · Python · STM32 · Embedded Linux · FPGA · PyTorch · OpenCV · React · Altium · LTspice</div>
        </div>
      </section>

      <Contact />
    </main>
  </>;
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <button className="project-click" onClick={() => navigate(`/projects/${project.slug}`)} aria-label={`View ${project.title} project`}>
        <ProjectVisual project={project} />
        <div className="project-card-copy">
          <div>
            <p className="eyebrow">{project.eyebrow}</p>
            <h3>{project.title}</h3>
          </div>
          <Icon name="upRight" />
        </div>
        <p className="project-short">{project.short}</p>
        <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="view-project">View {project.slug === 'cnh' ? 'experience' : 'project'} <span>→</span></div>
      </button>
    </article>
  );
}

function ProjectPage({ project }) {
  const [lightboxMedia, setLightboxMedia] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxMedia(null);
  }, [project.slug]);

  useEffect(() => {
    if (!lightboxMedia) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxMedia(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxMedia]);

  return <main className="detail-page">
    <nav className="detail-nav shell">
      <button onClick={() => navigate('/')}><Icon name="back" /> Back</button>
      <SocialLinks compact />
    </nav>

    <article className="detail shell">
      <header className="detail-hero">
        <div className="detail-hero-copy">
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <div className="detail-meta"><span>{project.role}</span><span>{project.dates}</span></div>
          <p className="detail-intro">{project.intro}</p>
          <div className="tag-row detail-hero-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <div className="detail-hero-visual">
          {project.media?.[0] && project.media[0].type !== 'video' ? (
            <button className="hero-media-button" type="button" onClick={() => setLightboxMedia(project.media[0])} aria-label={`Enlarge ${project.media[0].caption}`}>
              <ProjectVisual project={project} />
            </button>
          ) : (
            <ProjectVisual project={project} />
          )}
        </div>
      </header>

      <section className="detail-grid">
        <h2>The problem</h2>
        <p>{project.problem}</p>
      </section>

      <section className="detail-grid">
        <h2>What I built</h2>
        <div className="built-list">{project.built.map((item, i) => <div key={item}><span>{String(i + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div>
      </section>

      <section className="outcomes">
        {project.outcomes.map(([big, small]) => <div key={big + small}><strong>{big}</strong><span>{small}</span></div>)}
      </section>

      <section className="gallery-section">
        <div className="gallery-heading"><p className="eyebrow">Gallery</p><h2>{project.media?.length ? 'Project media.' : 'System views and implementation details.'}</h2></div>
        <div className={`gallery-grid ${project.media?.length === 1 ? 'single' : ''}`}>
          {project.media?.length
            ? project.media.map((media, i) => (
              <div className="gallery-slot" key={media.src}>
                {media.type === 'video' ? (
                  <ProjectVisual project={project} mediaIndex={i} bare />
                ) : (
                  <button className="gallery-media-button" type="button" onClick={() => setLightboxMedia(media)} aria-label={`Enlarge ${media.caption}`}>
                    <ProjectVisual project={project} mediaIndex={i} bare />
                    <span className="zoom-hint">Click to enlarge</span>
                  </button>
                )}
                <p>{String(i + 1).padStart(2, '0')} — {media.caption}</p>
              </div>
            ))
            : project.galleryNotes.map((note, i) => <div className="gallery-slot" key={note}><ProjectVisual project={project} /><p>{String(i + 1).padStart(2, '0')} — {note}</p></div>)}
        </div>
      </section>

      <section className="detail-grid tech-section">
        <h2>Technologies</h2>
        <div className="detail-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </section>

      <div className="next-project">
        <span>Next project</span>
        <button onClick={() => {
          const i = projects.findIndex(p => p.slug === project.slug);
          navigate(`/projects/${projects[(i + 1) % projects.length].slug}`);
        }}>{projects[(projects.findIndex(p => p.slug === project.slug) + 1) % projects.length].title} <Icon name="upRight" /></button>
      </div>
    </article>
    <Contact />
    {lightboxMedia && <ImageLightbox media={lightboxMedia} onClose={() => setLightboxMedia(null)} />}
  </main>;
}

function ImageLightbox({ media, onClose }) {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={media.caption || media.alt} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close enlarged image">×</button>
      <div className="lightbox-content">
        <img src={media.src} alt={media.alt} />
        {media.caption && <p>{media.caption}</p>}
      </div>
    </div>
  );
}

function Contact() {
  return <footer className="contact-section shell">
    <p className="eyebrow">Contact</p>
    <h2>Want to build something interesting?</h2>
    <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <Icon name="upRight" /></a>
    <div className="footer-bottom"><SocialLinks compact/><span>© {new Date().getFullYear()} James Shivak</span></div>
  </footer>;
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const project = useMemo(() => {
    const match = path.match(/^\/projects\/([^/]+)\/?$/);
    return match ? projects.find(p => p.slug === match[1]) : null;
  }, [path]);

  if (path === '/' || path === '') return <Home />;
  if (project) return <ProjectPage project={project} />;
  return <main className="not-found"><h1>404</h1><p>That page doesn’t exist.</p><button onClick={() => navigate('/')}>Back home</button></main>;
}
