import React, { useEffect, useState } from 'react';
import { profile } from './profile.js';
import { featured } from './caseStudies.js';
import { additional } from './additional.js';
import { currentPath, findProject, homeHref, metadata } from './routes.js';
import { Icon, SocialLinks, ProjectLink } from './Links.jsx';
import { ProjectCard, ProjectPage } from './Projects.jsx';

const skills = [
  ['FPGA and Digital Design', 'SystemVerilog, Verilog, finite state machines, clock domain crossing, block RAM, AXI, MicroBlaze'],
  ['Embedded Systems and Firmware', 'C, C++, STM32, ESP32, embedded Linux, SPI, UART, I²C, CAN'],
  ['Robotics and Controls', 'ROS 2, inverse kinematics, trajectory planning, servo control, force feedback'],
  ['Computer Vision and Machine Learning', 'OpenCV, MediaPipe, PyTorch, LSTMs, ONNX Runtime Web, WebAssembly'],
  ['Hardware and Debugging', 'PCB bring-up, ADCs and DACs, oscilloscopes, logic analyzers, Vivado ILA, CAN diagnostics'],
  ['Engineering and Development Tools', 'Vivado, Vitis, Fusion 360, Altium, LTspice, Git, Python, Linux']
];

const experience = [
  ['cnh', 'CNH Industrial', 'Electrical Engineering Intern · Embedded Controls & HMI', 'Restored an FPGA-based haptic joystick test bench, verified an engine start/stop assembly, and diagnosed PCB faults using CAN and power-rail measurements.'],
  ['sign-quest', 'Sign Quest', 'Founder & CEO', 'Reached 850 lifetime users with a browser-based ASL platform and launched classroom pilots with UIUC and Glenbrook South High School.'],
  ['iot-sensor-hub', 'University of Illinois Urbana-Champaign', 'IoT Sensor Hub Researcher · Professor Matthew Caesar’s lab', 'Integrated Arduino and Raspberry Pi telemetry and documented sensor bring-up for a WSPR pico-balloon project.'],
  ['echo-me', 'Echo Me', 'Embedded Systems Engineering Intern', 'Built ESP32-based PCB prototypes and brought up power, audio, and motion sensing on a battery-powered device.']
];

function Work() {
  const [list, setList] = useState(false);
  return <section id="work" className="home-section">
    <div className="section-heading">
      <h2>Selected Engineering Work</h2>
      <div className="switcher" role="group" aria-label="Project layout">
        <button aria-label="Grid view" title="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
            {[2,11].map(x => [2,11].map(y => <rect key={x+'-'+y} x={x} y={y} width="7" height="7" rx="1"/>))}
          </svg>
        </button>
        <button aria-label="List view" title="List view" aria-pressed={list} onClick={() => setList(true)}>
          <svg viewBox="0 0 20 20" width="19" height="19" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M1 4h3m3 0h12M1 10h3m3 0h12M1 16h3m3 0h12"/>
          </svg>
        </button>
      </div>
    </div>
    <div className={list ? 'work-rows' : 'project-list'}>
      {featured.map((project, i) => <ProjectCard key={project.slug} project={project} priority={i < 2}/>)}
    </div>
  </section>;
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
    <main className="shell">
      <Work/>
      <section id="experience" className="home-section">
        <h2>Professional Experience</h2>
        {experience.map(([slug, org, role, text]) => {
          const project = findProject('/projects/' + slug);
          return <ProjectLink key={slug} project={project} className="job">
            <span className="date">{project.dates}</span>
            <div><h3>{org}</h3><strong>{role}</strong><p>{text}</p></div>
            <Icon name="upRight"/>
          </ProjectLink>;
        })}
      </section>
      <section id="projects" className="home-section">
        <h2>Additional Projects</h2>
        <div className="additional">
          {additional.map(project => <ProjectCard key={project.slug} project={project} compact/>)}
        </div>
      </section>
      <section id="skills" className="home-section">
        <h2>Technical Skills</h2>
        <div className="skills">{skills.map(([name, text]) =>
          <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
        </div>
      </section>
      <section className="home-section about" id="about">
        <h2>About Me</h2>
        <div>
          <p>I’m a Computer Engineering student at the University of Illinois Urbana-Champaign. I build embedded systems, FPGA logic, and firmware for robotics and real-time control. Building handheld systems taught me how much of a design comes down to fitting controls, a display, and a power supply inside one enclosure.</p>
          <p>Today I’m interested in the same integration problems in robotics. I like following a signal from the sensor, through the logic that makes a decision, to the motor that acts on it.</p>
        </div>
      </section>
    </main>
  </>;
}

function Contact() {
  return <footer className="contact-section shell" id="contact">
    <h2>Contact</h2>
    <a className="email-link" href={'mailto:' + profile.email}>{profile.email}<Icon name="upRight"/></a>
    <div className="footer-bottom"><SocialLinks compact/><span>© {new Date().getFullYear()} {profile.name}</span></div>
  </footer>;
}

export default function App({ initialPath }) {
  const [path, setPath] = useState(initialPath ?? currentPath);
  useEffect(() => {
    function onPop() { setPath(currentPath()); }
    window.addEventListener('popstate', onPop);
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    const info = metadata(path);
    document.title = info.title;
    document.querySelector('link[rel="canonical"]').href = info.url;
    document.querySelector('meta[name="description"]').content = info.description;
    for (const field of ['title', 'description', 'url', 'image', 'image:alt']) {
      document.querySelector('meta[property="og:' + field + '"]').content = field === 'image:alt' ? info.alt : info[field];
    }
  }, [path]);

  const project = findProject(path);
  if (path !== '/' && !project) return <main className="not-found"><h1>404</h1><p>That page doesn’t exist.</p><a href={homeHref()}>Back home</a></main>;
  return <>
    {project ? <ProjectPage key={project.slug} project={project}/> : <Home/>}
    <Contact/>
  </>;
}
