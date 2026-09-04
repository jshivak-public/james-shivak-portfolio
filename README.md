# James Shivak Portfolio — Minimal White Redesign

A clean React/Vite portfolio built around a full-screen identity hero, project-first homepage, and dedicated detail routes.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

Import this folder/repository into Vercel. `vercel.json` already includes the SPA rewrite needed for direct project URLs.

## Routes

- `/`
- `/projects/maverick`
- `/projects/sign-quest`
- `/projects/cnh`
- `/projects/iot-sensor-hub`
- `/projects/echo-me`
- `/projects/portable-systems`

## Project media

Real project media is stored under `public/projects/`. Portable Systems and IoT Sensor Hub include browser-friendly MP4 video. Gallery images open into a full-screen lightbox when clicked. CNH Industrial intentionally includes only the tractor photo in the website package, and Echo Me intentionally uses its single supplied circuit-schematic photo once rather than duplicating it.

## Resume

`public/resume.pdf` is currently the uploaded **Systems / Robotics Software** resume. Replace that file if you want the portfolio to link to a different resume version.

## Contact links

Edit the `profile` object at the top of `src/App.jsx` to change LinkedIn, GitHub, email, or resume location.
