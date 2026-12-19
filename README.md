# Nitin Sharma: 3D Portfolio

3D personal portfolio of Nitin Sharma, Software Engineer (Backend & APIs). Built with React, Three.js, React Three Fiber, GSAP and Tailwind.

Vite + React · Three.js / React Three Fiber / drei · GSAP ScrollTrigger · Motion · Tailwind CSS v4

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Make it yours

All copy lives in `src/data/content.js`: name, bio, email, focus areas, stack, projects, social links.

## Structure

```
src/
  App.jsx                      layout, lazy 3D canvas, Suspense fallback
  data/content.js              all text content
  lib/sceneState.js            the 5 stage poses (rotation, position, scale, explode)
  hooks/useScrollStory.js      GSAP ScrollTrigger choreography
  hooks/usePrefersReducedMotion.js
  hooks/useWebGLSupport.js
  components/three/
    Experience.jsx             <Canvas dpr={[1, 1.5]}>, procedural studio lighting
    Rig.jsx                    scroll pose + idle rotation/float + cursor lean (damped lerp)
    ModularCore.jsx            outerFrame / gimbalRings / dataPlates / innerCore
  components/sections/         Hero, Approach, Stack, Work, Contact
  components/ui/               Header, StageRail, ProjectCard, CoreFallback (SVG), icons
```

Tune the camera story in `src/lib/sceneState.js`: each stage's `posX` is a fraction of half the
viewport width, `explode` runs 0 (assembled) to 1 (exploded).

## Project & Skills Sheet (PDF)

The public one-page PDF lives at `public/Nitin-Sharma-Project-Skills-Sheet.pdf`. Edit `sheet/skills-sheet.html`,
then regenerate it (PowerShell):

```powershell
& "$env:ProgramFiles\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\public\Nitin-Sharma-Project-Skills-Sheet.pdf" "file:///$PWD/sheet/skills-sheet.html"
```

Keep company names out of it; the full resume is shared privately via the "Request full resume" button.

## Contact form (Web3Forms)

"Start a Conversation" and "Request full resume" open a form. To have it deliver straight to your inbox:

1. Go to https://web3forms.com, enter `nitindeveloper7991@gmail.com` and click **Create Access Key**.
2. Copy the key from the email you receive.
3. Create a file named `.env.local` in this folder containing: `VITE_WEB3FORMS_KEY=your-key`
4. Restart `npm run dev` (and add the same variable in your hosting settings when you deploy).

Without a key the form still works: it opens a ready-to-send Gmail draft. The dialog also offers
Open in Gmail, Mail app and Copy email.
