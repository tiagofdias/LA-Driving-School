# LA Driving School

A landing page you drive through. Scrolling moves a car along one continuous 3D street, from sunset, through the night, to the next morning.

![The opening scene](docs/screenshots/hero.jpg)

## What is on the page

| Part | What happens |
| --- | --- |
| Opening | The car pulls in under a hillside sign that spells the school's name. |
| Lessons | Each stop is a freeway guide sign. A line of light on the road shows the way and turns amber, then red, when you scroll too fast. |
| Parking | The page demonstrates a parallel park as you scroll, then hands you the wheel (arrow keys, WASD or touch). |
| Garage | Six vehicles swap with a hologram scan. Some can be repainted, and the Centenario opens its doors and lets you sit inside. The car you pick drives the rest of the page. |
| Reviews | Quotes on roadside billboards, with the same text available to screen readers. |
| Prices and booking | Three lanes, then a learner card that fills in as you type and saves as a PNG. |

The booking form has no backend. It produces the card and a calendar file, and asks the visitor to call.

## Run it

```sh
npm install
npm run dev      # local server
npm run build    # type check and production build
npm run lint
npm run deploy   # publish dist to GitHub Pages
```

## How it is built

React renders the page. Everything 3D is plain three.js in `src/engine`, loaded after the first paint.

- `timeline.ts` is the film: a list of camera shots pinned to page sections with `data-stop`.
- `world.ts` builds the street. Buildings, palms, lamps and traffic are instanced, and they move on the GPU, so scrolling costs almost no JavaScript.
- `road.ts` draws the road, its reflections and the guide line.
- `palette.ts` holds the five times of day. Every colour and light comes from here.
- `parking.ts` is the driving model and the collision checks, with no rendering in it.
- `engine.ts` ties it together and lowers resolution, then reflections, if frames take too long.

Useful while developing: `?quality=0` (full detail) to `?quality=3` (lowest) fixes the detail level.

People who ask for reduced motion get still scenes that follow the page. Browsers without WebGL get a normal page with the same content.

## Vehicles

`scripts/build-models.mjs` turns the original Sketchfab downloads (106 MB) into the files in `public/models` (8.5 MB). It straightens and separates the wheels and doors, merges parts by material, simplifies the heavy meshes, and compresses geometry and textures. The originals are in git history; the script's header explains how to get them back.

Model authors and licences are listed in `src/fleet.ts` and in the page footer. Two need care before any commercial use: the Dodge Charger Daytona is CC BY-NC-ND (non-commercial, no edits), and the Bajaj Avenger uses the Sketchfab Standard licence.
