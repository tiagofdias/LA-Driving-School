# LA Driving School

A driving school's website as a small city you drive through. Press W, follow the green line, and the information is where you would expect it: prices on the wall of the school, reviews on billboards.

![The opening scene](docs/screenshots/hero.jpg)

| Driving | Inside the school |
| --- | --- |
| ![Driving](docs/screenshots/drive.jpg) | ![The school hall](docs/screenshots/school.jpg) |
| **LA Customs** | **Parking practice** |
| ![LA Customs](docs/screenshots/customs.jpg) | ![Parking practice](docs/screenshots/parking.jpg) |

## What is in the city

| Place | What happens |
| --- | --- |
| The streets | Three avenues and four cross streets with traffic, signals and stop signs. |
| The driving school | Park, get out and walk in. Prices, lessons and common questions hang on the walls, and the desk takes bookings. |
| LA Customs | Drive in to change the car, paint, finish, rims, ride height, neon, wing and plate. |
| Parking practice | A parallel park between two cars, seen from above and timed. |
| The driving test | An examiner gives directions along a fixed route and marks speeding, red lights, stop signs, curbs and collisions. |

The menu jumps straight to any of these. "Read it as a page" shows the same content as a normal page, which is also what people get if they ask for reduced motion or have no WebGL.

| Key | Action |
| --- | --- |
| W A S D or arrows | Drive or walk |
| Space | Handbrake |
| E | Get in, get out, use |
| C | Camera |
| R | Back to the road |

Phones get pedals and steering buttons.

The booking form sends requests to a Google Sheet and emails the school, once the script in [`booking`](booking/README.md) is set up. Until then it only makes the card and a calendar file, and asks the visitor to call.

## Run it

```sh
npm install
npm run dev      # local server
npm run build    # type check and production build
npm run lint
npm run deploy   # publish dist to GitHub Pages
```

## How it is built

React renders the interface. Everything 3D is plain three.js in `src/engine`, loaded after the first paint.

- `map.ts` is the city plan: streets, lots, signals and routes. Everything else reads its place from here.
- `physics.ts` is the car (a bicycle model with tyres that can slide) and the collision checks, with no rendering in it.
- `traffic.ts`, `parking.ts` and `exam.ts` hold the other cars, the parking lesson and the test.
- `city.ts` and `places.ts` build the streets and the two interiors. Buildings, palms, lamps and traffic are instanced.
- `road.ts` draws the ground, its reflections and the guide line.
- `palette.ts` holds the times of day. Every color and light comes from here.
- `engine.ts` ties it together and lowers resolution, then reflections, if frames take too long.

Useful while developing: `?quality=0` (full detail) to `?quality=3` (lowest) fixes the detail level, `?view=page` opens the plain page, and `?debug` puts the engine on `window.engine`.

## Vehicles

`scripts/build-models.mjs` turns the original Sketchfab downloads (106 MB) into the files in `public/models` (8.5 MB). It straightens and separates the wheels and doors, merges parts by material, simplifies the heavy meshes, and compresses geometry and textures. The originals are in git history; the script's header explains how to get them back.

Model authors and licences are listed in `src/fleet.ts` and in the page footer. Two need care before any commercial use: the Dodge Charger Daytona is CC BY-NC-ND (non-commercial, no edits), and the Bajaj Avenger uses the Sketchfab Standard licence.
