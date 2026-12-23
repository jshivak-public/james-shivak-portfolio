const practice = [
  figure('sign-quest/yes.webp', 'Practicing YES with live hand tracking', 'A reference sign beside the learner’s camera feed with hand landmarks and a prompt to move the fist up and down'),
  figure('sign-quest/dashboard.webp', 'Lesson path and progress', 'Sign Quest Learn dashboard with First Conversations and XP balance'),
  figure('sign-quest/games.webp', 'Vocabulary practice', 'Sign Match and Boss Battle in the Sign Quest games menu'),
  { src: '/projects/sign-quest/live-practice.webp', alt: 'Sign Quest practice screen showing a reference ASL video beside a webcam feed and live feedback', caption: 'Camera-based sign practice with live feedback', fit: 'contain' },
  { src: '/projects/sign-quest/lesson-loop.webp', alt: 'Sign Quest lesson screen with a quick tip overlay during an ASL lesson', caption: 'Guided lesson flow', fit: 'contain' },
  { src: '/projects/sign-quest/quiz-feedback.webp', alt: 'Sign Quest quiz result screen asking the learner to choose the correct sign', caption: 'Interactive quiz and scoring flow', fit: 'contain' },
  { src: '/projects/sign-quest/cozad-stage.webp', alt: 'Sign Quest team on stage at a University of Illinois entrepreneurship event', caption: 'Sign Quest at the Cozad New Venture Challenge', fit: 'cover', position: 'center 40%' }
];
const internship = [
  { src: '/projects/cnh/tractor-platform.webp', alt: 'James seated inside a CASE 580 backhoe loader during his CNH Industrial internship', caption: 'CASE 580 backhoe loader during my CNH internship', fit: 'cover', position: 'center 52%' }
];

function figure(src, caption, alt) {
  return { src: '/projects/' + src, caption, alt, fit: 'contain' };
}

export const featured = [
  {
    slug: 'cnh',
    title: 'FPGA Haptic Joystick Test Bench',
    eyebrow: 'CNH Industrial',
    role: 'Electrical Engineering Intern, Embedded Controls & HMI',
    dates: 'May – August 2026',
    tags: ['SystemVerilog', 'SPI', 'UART', 'ADC / DAC'],
    short: 'I restored a force-feedback joystick bench that reads position, current, and force and updates motor torque at 1 kHz.',
    media: internship,
    outcomes: [
      ['1 kHz', 'Control loop'], ['100 MHz', 'FPGA clock'],
      ['1 MHz', 'SPI clock'], ['1 Mbps', 'Host UART']
    ],
    intro: 'An engineer can specify a force profile on a PC and feel the resulting resistance through a joystick. At CNH, I inherited the bench in a nonfunctional state with no documentation. I traced the electrical connections and reverse-engineered the SystemVerilog to reconstruct the signal path.',
    problem: 'The PC could send a new profile at any time, but the FPGA had to read three sensor channels and update the motor every millisecond. The ADC and DAC needed different transaction lengths, and a lost host connection had to stop the drive.',
    diagram: 'control',
    built: [
      ['One controller for two converters', 'I wrote a parameterized SPI master with separate transmit and receive shift registers. A configurable divider toggles the serial clock every 50 system cycles. At 100 MHz, that produces a 1 MHz SPI clock.', 'spi'],
      ['Three states per transaction', 'The master waits for a request, clocks a configured number of bits, then holds chip select active after the last clock edge. The same state machine handles a 24-bit MCP3208 read and a 16-bit MCP4921 write.', 'fsm'],
      ['Force feedback and interlocks', 'Each tick starts three ADC reads for Hall position, current, and force. The FPGA computes the drive command and writes it to the DAC. A host heartbeat feeds the watchdog. A timeout, emergency stop, or driver fault inhibits motor drive.']
    ],
    testing: 'I checked the serial timing against the 1 ms control period. Three 24-bit reads and one 16-bit write require 88 serial clocks, or 88 µs at 1 MHz. That calculation covers wire time only. Chip-select delays, computation, and state transitions also consume part of the period.',
    results: 'I restored programmable force feedback with deterministic 1 kHz acquisition and control, then documented the interfaces, operating sequence, and test procedures. Tracing one complete sample from sensor to actuator gave the next engineer a way to isolate faults at each interface.',
    note: 'These diagrams describe the interfaces at a functional level. CNH source code, electrical schematics, and bench imagery are private.'
  },
  {
    slug: 'gba',
    title: 'Game Boy Advance on FPGA',
    eyebrow: 'FPGA hardware implementation',
    role: 'FPGA design and system integration',
    dates: 'Fall 2026',
    tags: ['Spartan-7', 'SystemVerilog', 'DDR3 / MIG', 'MicroBlaze', 'Vivado'],
    short: 'I ported the MiSTer core to a Xilinx Spartan-7 with a custom DDR3 adapter, asynchronous FIFOs, and a smaller framebuffer.',
    media: [
      { src: '/projects/gba/setup.webp', alt: 'Urbana FPGA, keyboard, and monitor displaying the Pokémon Emerald title screen', caption: 'My Urbana board and HDMI setup', position: 'center 36%' },
      ...[['7208', 'Opening sequence'], ['7211', 'In-game movement']].map(([id, caption]) => ({
        type: 'video', src: '/projects/gba/demo-' + id + '.mp4', poster: '/projects/gba/demo-' + id + '.webp',
        caption, alt: 'Pokémon Emerald on the Urbana board · ' + caption
      })),
      { src: '/projects/gba/startup.webp', alt: 'The Urbana board below the HDMI monitor during game startup', caption: 'Startup on the Urbana board' },
      figure('gba/ddr-read.png', 'DDR3 read simulation', 'Vivado waveform of the DDR3 request, MIG read data and response ready signal'),
      figure('gba/ddr-write.png', 'Masked write simulation', 'Vivado waveform showing the two write beats and byte masks'),
      figure('gba/keyboard.png', 'USB input simulation', 'Keyboard decoder waveform for HID keycodes and GBA buttons'),
      figure('gba/resources.png', 'Resource utilization', 'Vivado reports 80.41% LUT and 89.33% block RAM utilization'),
      figure('gba/timing.png', 'Timing summary', 'Vivado implementation timing report with 0.002 ns worst setup slack'),
      figure('gba/power.png', 'Estimated on-chip power', 'Vivado estimates 1.425 watts with low confidence')
    ],
    outcomes: [
      ['44.5%', 'Reduction in LUT use'], ['64-bit', 'Memory transfers'],
      ['9 bits', 'Stored per pixel'], ['1.425 W', 'Estimated FPGA power']
    ],
    intro: 'I ported the open-source MiSTer Game Boy Advance core to the Urbana board. MiSTer provided the console logic. My work focused on the Spartan-7 memory interface, clock crossings, framebuffer, and peripheral integration.',
    problem: 'The core expected a different memory interface from the one exposed by Xilinx’s Memory Interface Generator (MIG). A direct connection would misinterpret addresses and write masks. The core and controller also ran on independent clocks, and the full design strained the FPGA’s logic budget.',
    diagram: 'gba',
    built: [
      ['Translating memory transactions', 'I built a DDR3 adapter to translate addresses, handle bursts, and track command and write-data acceptance separately. Each 64-bit transfer has eight byte enables. MIG masks a lane with a 1, so the adapter inverts the corresponding enable bits.', 'memory'],
      ['Moving complete requests between clocks', 'I used an asynchronous FIFO in each direction. The request queue carries the address, burst count, operation, payload, and byte enables together. The return queue carries read data back to the core. Each queue holds 16 entries.', 'cdc'],
      ['Fitting video in block RAM', 'I moved storage into block RAM and reduced each RGB channel from six bits to three. The framebuffer stores half as many bits per pixel, at the cost of color precision. The display path scales the image using nearest-neighbor sampling.', 'frame'],
      ['Loading the ROM and reading the keyboard', 'I integrated a 16 MiB microSD ROM loader and MicroBlaze-based USB keyboard controls. Firmware writes HID keycodes to AXI GPIO, where a hardware decoder maps simultaneous key presses to console buttons.']
    ],
    testing: 'In behavioral simulation, a read at 0x20 translated to MIG address 0x80. A write with byte enable 0x0F produced masks of 0xFF and 0xF0 across two beats. I used Vivado synthesis and utilization reports to guide changes and the Integrated Logic Analyzer to inspect internal signals. I demonstrated Pokémon Emerald on the Urbana board. Compatibility with other games remains untested.',
    results: 'Memory optimization and framebuffer compression reduced LUT use by 44.5%. The final design occupied 80.41% of LUTs and 89.33% of block RAM. Worst setup slack was only +0.002 ns, so fitting the design left very little timing margin. Vivado’s 1.425 W figure is a low-confidence estimate. I did not measure board power.',
    url: 'https://github.com/jshivak-public/GBA-FPGA-Urbana',
    linkLabel: 'View source on GitHub',
    upstream: 'https://github.com/MiSTer-devel/GBA_MiSTer',
    note: 'My repository contains the Urbana port. The original Game Boy Advance core comes from the open-source MiSTer project.'
  },
  {
    slug: 'robotic-arm',
    title: 'FPGA-Accelerated Robotic Arm',
    eyebrow: 'Robotics',
    status: 'In development',
    role: 'Mechanical design and digital control',
    dates: 'Fall 2026 – Present',
    tags: ['Fusion 360', 'SystemVerilog', 'ROS 2', 'OpenCV', 'C++'],
    short: 'I designed and printed components for a three-joint arm and simulated its Q9.7 inverse kinematics engine in SystemVerilog. Physical integration is next.',
    media: [
      figure('robotic-arm/fusion.webp', 'Fusion 360 assembly model', 'Angled view of the arm, gripper and mounting plate in Fusion 360'),
      figure('robotic-arm/vivado.webp', 'SystemVerilog hierarchy in Vivado', 'Top-level design showing the inverse kinematics solver, joint limits, planner and servo bus'),
      figure('robotic-arm/vision.webp', 'ROS 2 target detection in C++', 'OpenCV code for HSV filtering, contour selection and centroid calculation'),
      { fit: 'contain', src: '/projects/robotic-arm/side.webp', caption: 'Fusion 360 model of the three-joint arm', alt: 'Side view of the Fusion 360 design with a rotating base, shoulder, elbow, and gripper' },
      figure('robotic-arm/front.webp', 'Front view in Fusion 360', 'Front view of the digital arm assembly and base plate'),
      figure('robotic-arm/trajectory.png', 'Motion planner simulation', 'Simulation showing incremental updates to the base and elbow angles'),
      figure('robotic-arm/servo-uart.png', 'Servo command simulation', 'Testbench waveform of a serial position packet for an ST3215 servo')
    ],
    outcomes: [
      ['3 DOF', 'Mechanical design'], ['1°', 'Simulated step per tick'],
      ['1 Mbps', 'Simulated UART'], ['Q9.7', 'Simulated angle format']
    ],
    intro: 'I designed a three-axis arm in Fusion 360 and 3D-printed mechanical components. The goal is to locate a target with a camera and move a gripper to it. The complete arm is still unassembled, and the camera-to-servo path has yet to run on hardware.',
    problem: 'A camera gives a point in pixels. The arm needs three reachable joint angles and a sequence of commands that respects its motion limits. A target on the work surface can still be out of reach or require a joint to move beyond its allowed range.',
    diagram: 'arm',
    built: [
      ['Built · Mechanical design', 'The base rotates the arm toward the target. The shoulder and elbow set reach and height. I modeled the linkages, gripper, and servo mounts for ST3215 serial bus servos before printing the mechanical parts.'],
      ['Simulated · Motion control', 'I used preset Q8.8 angles in my first motion controller. Joint-limit logic rejects invalid commands, and a trajectory planner steps toward valid targets. A UART packet generator encodes position commands for the servo bus.'],
      ['Prototype · ROS 2 vision', 'The ROS 2 C++ pipeline uses OpenCV to threshold the image in HSV, extract contours, and compute the target centroid from image moments. The node publishes candidate coordinates only. Mapping a pixel to the work plane requires a homography calibrated for a fixed camera pose. Target height is a separate input.'],
      ['Simulated · Inverse kinematics', 'I implemented and simulated a newer Q9.7 inverse kinematics engine in SystemVerilog. Its FSM sequences an integer square root for radial distance and CORDIC atan2 operations for joint angles. Seven fractional bits give the angle representation a resolution of 1/128 of a degree. The controller must reject unreachable targets and enforce joint limits before sending UART commands.']
    ],
    testing: 'The Q9.7 simulation is separate from the earlier trajectory planner and ST3215 UART simulations shown below. In the planner trace, the base and elbow advance one degree per motion tick while the shoulder holds position. The serial testbench decodes a 13-byte position command at 1 Mbps. These tests cover individual RTL blocks.',
    results: 'The simulations separate two questions I can check before assembly. Does the planner choose a valid next step, and does the packet encode it correctly? Next I’ll assemble the arm, calibrate the camera, and compare commanded targets with measured gripper positions.',
    url: 'https://github.com/jshivak-public/FPGA-Robot-Arm',
    linkLabel: 'View source on GitHub',
    note: 'I simulated the controller and inverse kinematics engine separately. Physical assembly and end-to-end validation are pending.'
  },
  {
    slug: 'sign-quest',
    title: 'Sign Quest',
    eyebrow: 'Computer vision & machine learning',
    role: 'Founder & CEO',
    dates: 'December 2025 – Present',
    tags: ['MediaPipe', 'PyTorch', 'LSTM', 'ONNX Runtime Web', 'WebAssembly', 'React', 'Flask', 'OpenCV'],
    short: 'I built an ASL learning platform with 850 lifetime users. It tracks hand motion and gives real-time feedback in the browser.',
    media: practice,
    outcomes: [
      ['850', 'Lifetime users · December 2026'], ['21', 'Landmarks per hand'],
      ['48', 'Frames per sequence'], ['2', 'Educational pilots']
    ],
    intro: 'I founded Sign Quest to give American Sign Language learners feedback between classes. Learners watch a reference sign, perform it in front of their webcam, and get feedback within the lesson. Recognition runs locally in the browser.',
    problem: 'A still frame can miss the movement that distinguishes two signs. Learners also stand at different distances from the camera and sign at different speeds. The classifier needs to retain meaningful motion while accounting for differences in scale and timing.',
    diagram: 'sign',
    built: [
      ['From webcam video to hand motion', 'MediaPipe extracts 21 landmarks per hand in real time. I normalize the landmark coordinates for position and scale, then resample the motion into a sequence of 48 frames.'],
      ['Training and browser inference', 'I trained an LSTM classifier in PyTorch to recognize changes across the sequence. I exported the model to ONNX and used ONNX Runtime Web with WebAssembly so recognition can run without uploading webcam video.'],
      ['Connecting predictions to a lesson', 'The practice flow checks the predicted sign against the lesson target. In the YES lesson, a learner can have the right handshape and position but miss the movement. The React interface then prompts them to move their fist up and down.']
    ],
    testing: 'I examined false positives during live practice and adjusted preprocessing for different camera aspect ratios. I also checked how temporal smoothing affected the point at which a learner received feedback. I piloted the practice flow at UIUC and Glenbrook South High School.',
    results: 'Sign Quest reached 850 lifetime users by December 2026. Building the lessons taught me to evaluate the timing of feedback alongside the prediction itself. A correct classification that arrives before a learner finishes the movement can still teach the wrong motion.',
    url: 'https://signquest.app',
    linkLabel: 'Visit signquest.app'
  }
];
