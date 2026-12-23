import React, { useId } from 'react';

// Each connection carries its own direction. Titles and captions provide a text equivalent.
const diagrams = {
  control: {
    name: 'Joystick control loop',
    caption: 'The host sets the profile. The FPGA reads the sensors through the ADC and updates the actuator through the DAC every millisecond.',
    height: 336,
    nodes: [
      [40, 36, 'Host PC', '1 Mbps UART'], [290, 36, 'FPGA', '1 kHz controller', true],
      [540, 36, 'MCP4921 DAC', '16-bit write'],
      [540, 138, 'Motor driver', 'Drive current'], [540, 240, 'Actuator', 'Joystick torque'],
      [290, 240, 'Sensors', 'Position · current · force'], [40, 240, 'MCP3208 ADC', '24-bit reads']
    ],
    paths: ['M220 66H290', 'M470 66H540', 'M630 96V138', 'M630 198V240', 'M540 270H470', 'M290 270H220', 'M130 240V159H380V96'],
    labels: [[254, 54, 'UART'], [505, 54, 'SPI'], [245, 148, 'SPI · 1 MHz']]
  },
  spi: {
    name: 'SPI timing · Mode 0',
    caption: 'Illustrative timing for four bit periods. Data is sampled on rising edges and changes on falling edges. A full transfer continues for 24 or 16 clocks.',
    height: 260
  },
  fsm: {
    name: 'SPI state machine',
    caption: 'Start selects the peripheral. The last bit triggers a hold interval before chip select is released and the controller returns to idle.',
    height: 195,
    nodes: [[25, 44, 'Idle', 'Await start'], [290, 44, 'Clocking', 'Shift TX and RX', true], [555, 44, 'Hold CS', 'Finish transfer']],
    paths: ['M205 74H290', 'M470 74H555', 'M645 104V148H115V104'],
    labels: [[247, 62, 'Start'], [512, 62, 'Last bit'], [380, 138, 'Hold complete']]
  },
  gba: {
    name: 'Spartan-7 integration',
    caption: 'The original MiSTer logic sits between the board-specific input, memory, and video paths. The microSD loader initializes ROM storage.',
    height: 320,
    nodes: [
      [35, 30, 'USB keyboard', 'HID reports'], [35, 130, 'MicroBlaze', 'AXI GPIO'],
      [290, 130, 'MiSTer GBA', 'Upstream core', true], [290, 30, 'Framebuffer', 'Block RAM'],
      [545, 30, 'HDMI', 'Video output'], [35, 230, 'microSD', '16 MiB loader'],
      [290, 230, 'DDR3 adapter', 'FIFO + MIG'], [545, 230, 'DDR3', 'External memory']
    ],
    paths: ['M125 90V130', 'M215 160H290', 'M380 130V90', 'M470 60H545', 'M215 260H290', 'M366 190V230', 'M394 230V190', 'M470 247H545', 'M545 273H470']
  },
  memory: {
    name: 'DDR3 transaction adapter',
    caption: 'A set bit enables a write on the core side and masks a write on the MIG side. The adapter also handles address conversion and the two data beats.',
    height: 200,
    nodes: [[25, 38, 'Core request', '64 bits + 8 enables'], [290, 38, 'Adapter', 'Translate + mask', true], [555, 38, 'MIG interface', 'Command + data']],
    paths: ['M205 68H290', 'M470 68H555', 'M645 98V150H115V98'],
    labels: [[380, 140, '64-bit read data']]
  },
  cdc: {
    name: 'Clock domain crossing',
    caption: 'The GBA clock writes requests and reads responses. The MIG user clock reads requests and writes responses.',
    height: 245,
    nodes: [[30, 92, 'GBA domain', '50 MHz'], [290, 32, 'Request FIFO', '110 bits × 16', true], [290, 153, 'Response FIFO', '64 bits × 16', true], [550, 92, 'MIG domain', 'UI clock']],
    paths: ['M210 108H248V62H290', 'M470 62H512V108H550', 'M550 136H512V183H470', 'M290 183H248V136H210']
  },
  frame: {
    name: 'Framebuffer pipeline',
    caption: 'Six bits per channel become three before storage. Nineteen banks of block RAM hold the reduced pixels for display scanout.',
    height: 160,
    nodes: [[25, 50, 'RGB input', '18 bits · 6 + 6 + 6'], [290, 50, 'Block RAM', '9 bits · 3 + 3 + 3', true], [555, 50, 'HDMI output', '2× nearest neighbor']],
    paths: ['M205 80H290', 'M470 80H555'],
    labels: [[247, 68, 'Reduce'], [512, 68, 'Read']]
  },
  arm: {
    name: 'Camera-to-joint design',
    caption: 'Planned integration. The camera and ROS 2 supply a target on the work plane. The FPGA solves for joint angles and applies motion limits before the UART interface sends commands.',
    flow: [
      ['Camera', 'Image frame'], ['ROS 2 · OpenCV', 'HSV → centroid'], ['Homography', 'Pixels → work plane'],
      ['FPGA solver', 'Q9.7 inverse kinematics', true], ['Motion planner', 'Limits + trajectory'], ['ST3215 servos', 'UART commands']
    ]
  },
  sign: {
    name: 'Client-side sign recognition',
    caption: 'The browser turns landmark motion into a sign prediction and checks it against the lesson target. The webcam stream stays on the device.',
    flow: [
      ['Webcam', 'Video frames'], ['MediaPipe', '21 points per hand'], ['Preprocessing', 'Position + scale'],
      ['Sequence', '48 frames'], ['LSTM inference', 'ONNX Web · WASM', true], ['Lesson feedback', 'Prediction vs. target']
    ]
  }
};

function SpiTiming() {
  return <>
    {['CS⁻', 'SCLK', 'MOSI', 'MISO'].map((label, i) =>
      <text key={label} x="90" y={54 + 48*i} textAnchor="end">{label}</text>)}
    <g className="trace">
      <path d="M120 34H172V58H636V34H715"/>
      <path d="M120 106H225V82H277V106H329V82H381V106H433V82H485V106H537V82H589V106H715"/>
      {[130, 178].map(y => <path key={y} transform={'translate(0 '+y+')'} d="M120 12H173M589 12H715"/>)}
    </g>
    {[0,1,2,3].map(i => <g key={i} transform={'translate('+(173 + i*104)+' 0)'}>
      <path className="sample" d="M52 65V218"/>
      {[130, 178].map((y, j) => <g key={y} transform={'translate(0 '+y+')'}>
        <path className="data" d="M0 12 9 0H95L104 12 95 24H9Z"/>
        <text x="52" y="17" textAnchor="middle" className="signal">{j ? 'RX' : 'TX'} {i+1}</text>
      </g>)}
      <circle cx="52" cy="82" r="4" fill="var(--blue)"/>
    </g>)}
    <text className="signal" x="380" y="237" textAnchor="middle">Rising edge = sample · 1 µs per bit</text>
  </>;
}

function Flow({ diagram, marker }) {
  const steps = [[40,35], [290,35], [540,35], [540,158], [290,158], [40,158]];
  const nodes = diagram.nodes || diagram.flow.map((item, i) => [...steps[i], ...item]);
  const paths = diagram.paths || ['M220 65H290','M470 65H540','M630 95V158','M540 188H470','M290 188H220'];
  return <>
    <defs>
      <marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0 7 3.5 0 7Z" fill="var(--blue)"/>
      </marker>
    </defs>
    {nodes.map(([x,y,title,subtitle,active]) => <g key={title} transform={'translate('+x+' '+y+')'} className={active ? 'key-node' : ''}>
      <rect width="180" height="60" rx="6"/>
      <text x="90" y="25" textAnchor="middle">{title}</text>
      <text x="90" y="45" textAnchor="middle" className="signal">{subtitle}</text>
    </g>)}
    {paths.map(d => <path key={d} d={d} className="connection" markerEnd={'url(#'+marker+')'}/>)}
    {diagram.labels?.map(([x,y,label]) => <text className="signal" x={x} y={y} textAnchor="middle" key={label}>{label}</text>)}
  </>;
}

export default function Diagram({ id }) {
  const uid = useId();
  const diagram = diagrams[id];
  return <figure className="diagram">
    <div className="diagram-title">{diagram.name}</div>
    <div className="diagram-scroll" role="region" aria-label={diagram.name} tabIndex={0}>
      <svg viewBox={'0 0 760 '+(diagram.height || 253)} role="img" aria-labelledby={uid+'-title'} aria-describedby={uid+'-desc'}>
        <title id={uid+'-title'}>{diagram.name}</title>
        <desc id={uid+'-desc'}>{diagram.caption}</desc>
        {id === 'spi' ? <SpiTiming/> : <Flow diagram={diagram} marker={uid+'-arrow'}/>}
      </svg>
    </div>
    <figcaption><span className="swipe">Scroll horizontally to see the full diagram. </span>{diagram.caption}</figcaption>
  </figure>;
}
