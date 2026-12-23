# Portfolio review · December 2026

## Content and sources

The project order is CNH Industrial, Game Boy Advance, FPGA-Accelerated Robotic Arm, and Sign Quest. Maverick, IoT Sensor Hub, Echo Me, Portable Systems, and Meida retain their detail routes. The existing resume, personal links, Sign Quest screenshots, original videos, and public internship photograph remain available.

- **CNH** — The internship photograph shows James on a CASE 580. The functional block diagram, SPI timing example, and three-state machine are illustrations derived from the public-facing project description. The 88 µs subtotal counts only shifted bits. No bench image, private code, or internal schematic is included.
- **GBA** — The project report documents the simulation figures on pages 24–25, utilization and timing on pages 27–28, and a single-game demonstration on pages 29–30. The page includes two silent clips of startup and gameplay and links to both the Urbana port and upstream MiSTer core. The original game, ROM and full report archive are excluded.
- **Arm** — The report documents the earlier controller on page 19, planner and UART simulations on pages 25–26, and Fusion design on page 31. James separately confirmed that the newer Q9.7 RTL has been simulated. The earlier traces do not show the newer solver. New screenshots show Fusion, Vivado and the ROS 2 vision prototype. Calibration remains pending. Complete physical validation is pending.
- **Sign Quest** — Existing product screenshots, the event photo and live product link are retained. Three new screenshots show the dashboard, YES lesson and games. The December figure is 850 lifetime users.
- **General** — The board illustration is a generic technical drawing. The December resume lists 750+ beta users. The website reports 850 lifetime users.

## Optional asset placeholders

These slots stay in the handoff until real media is ready. No empty or invented screenshots are shown on the public pages.

- [ ] `public/projects/cnh/` — Only if cleared for public release, add a sanitized timing trace or joystick demo. No proprietary files are needed.
- [ ] `public/projects/gba/` — Add a short keyboard-to-HDMI demo, a labeled ILA capture, and matching baseline and final utilization reports. Review the report before publishing it.
- [ ] `public/projects/robotic-arm/` — Add a photo of printed components, a Q9.7 simulation trace with expected and actual values, and a public link to the solver if available. Reserve assembly and motion video for a validated build.
- [ ] `public/projects/sign-quest/` — Optional updated walkthrough, anonymized user-count evidence, and a recognition evaluation with its dataset and testing conditions.

## Claims to check before publication

- [ ] CNH — Confirm approved terminology, chip names, clock rates, UART and SPI settings, word lengths, control frequency, and interlock behavior. Use a real trace to substantiate any future jitter or latency claim.
- [ ] GBA — Confirm the 44.5% relative LUT reduction against comparable before and after builds. The final utilization figure alone cannot establish this improvement. Verify the 16 MiB loader limit. The report shows 80.41% LUT, 89.33% BRAM, +0.002 ns setup slack, and a low-confidence 1.425 W estimate. Avoid describing that estimate as measured power.
- [ ] Arm — Confirm the current state of ROS 2, OpenCV and camera calibration, the Q9.7 test coverage and numeric units, and any physical progress since the report.
- [ ] Sign Quest — Check the analytics definition and December 2026 snapshot for 850 lifetime users. Confirm pilot dates and permission to name the institutions.
- [ ] General — Check current roles, affiliation dates, and which projects remain active. Verify the production URL and external links before launch.
