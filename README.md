# LA Driving School

A driving school's website as a small city you drive through. You start behind the wheel in front of the school, pick up your examiner, and take a driving exam that ends at LA Customs. Prices hang on the wall of the school, reviews stand on billboards.

[![Watch the demo](demo/preview.webp)](demo/la-driving-school-demo.mp4)

[Watch the video](demo/la-driving-school-demo.mp4), [see the pictures](demo) or [drive it yourself](https://tiagofdias.github.io/LA-Driving-School/).

## What is in the city

| Place | What happens |
| --- | --- |
| The driving exam | The examiner walks out of the school and gets in. First come two maneuvers in the training yard across the avenue, then the road: another route than last time, always to LA Customs. People step onto the crosswalk, cars pull out or brake, someone runs after a ball, roadworks close a lane, a police car wants past, the traffic lights fail. On a strange day the examiner's mom calls and knows a better way, a film star needs the lane, a sofa falls off a car, a dog would like a lift, a flash mob takes over the crosswalk, or the examiner falls asleep. Two more maneuvers follow on the street. If the examiner has you stop at once, their stomach may not take it well. All four are drawn at random. You only see how many errors you made. What they were comes at the end. |
| The practice yard | Drive in and an instructor picks a maneuver: parking, turning around, slaloms, a figure eight and more, with cones, parked cars and medals. |
| The streets | Three avenues and four cross streets with traffic, people, signals and stop signs. Click the map to mark a spot and a green line shows the way. |
| Los Angeles | Downtown towers, City Hall, the observatory, a record tower, a giant donut and a walk of fame. Seven golden cones and a few other surprises are hidden in the city (`eggs.ts` knows where). |
| The driving school | Park, get out and walk in. Prices, lessons and common questions hang on the walls, and the desk takes bookings. |
| The written test | Sit down at a desk in the school for a knowledge test like the one at the DMV: 36 questions for adults, 46 for those under 18, on signs, right-of-way, speed, parking and alcohol. `written.ts` has the questions, and each names the page of the California Driver's Handbook it follows. |
| LA Customs | A short film takes the car in and out. Change the car, paint, finish, rims, ride height, neon, wing and plate. |
| Thirteen stories | Honk three times at the top of Broadway, facing the hill sign, and the ground answers. Do the same at night, and something else does. Bump into the curb in front of the giant donut. Wait on a dark side street at night. Drive through the "Closed set" barrier on Hill Street. Stop at the "Moon exams" sign on Broadway. Turn the corner of Broadway and 8th in reverse, against the sign. Speed past the patrol car at the doughnut shop, and do not stop. Hit a fire hydrant, for instance the one on Broadway that has a sign. Drive into the tunnel at the east end of 6th Street, down to the dry river, and honk. Drive into the "Tiny Bubbles" car wash at the east end of 7th Street, just north of the school. Stop next to the phone that rings on Broadway, just south of 6th Street. The thirteenth is in the next row. |
| Other times | One car in LA Customs does more than drive. At 88 mph it leaves for 1879, 2085 or the last days of the dinosaurs, through a tunnel where freeway signs count the years. Another 88 mph brings it home. |
| 66 million years ago | A fern jungle, a long-neck that you can drive under, a herd with the right of way, and a T. rex in the mirror. Only the beach is hard enough for 88 mph. Check the back of the car afterwards. |

The menu jumps straight to any of these. "Read it as a page" shows the same content as a normal page, which is also what people get if they ask for reduced motion or have no WebGL.

| Key | Action |
| --- | --- |
| W A S D | Drive or walk |
| Shift | Run |
| Space | Handbrake. On the boat, a torpedo. In the mansion, crouch |
| ← and →, or J and L | Turn signals (they turn you when you walk) |
| F | Get in, get out, use. On the boat, the laser |
| M | Map |
| C | Camera |
| H | Horn |
| R | Back to the road, or start the maneuver over |

Phones get pedals, steering and turn signals as buttons.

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
- `traffic.ts` and `people.ts` are everyone else on the road and on the pavement.
- `exam.ts` marks the exam, `route.ts` draws its way and `events.ts` holds what can happen on it, with the stranger things in `surprises.ts`, `doze.ts` and `sick.ts`. `dog.ts` moves the dog's bones. `drills.ts` has the maneuvers.
- `stage.ts` puts the scene together from `ground.ts`, `buildings.ts`, `street.ts`, `backdrop.ts`, `landmarks.ts`, `downtown.ts`, `signs.ts`, `places.ts`, `props.ts` and `sky.ts`. Buildings, trees, lamps, furniture, cars and cones are instanced.
- `times.ts` runs the trip to another time and `jump.ts` draws its light, tunnel and signs. `west.ts` (with `timber.ts` and `horses.ts`) and `future.ts` are the two worlds, loaded when somebody picks the car. `era.ts` says what a world has to offer.
- `adventure.ts` is what a story needs: it can take over the camera and the car, and lift it into the air. `ufo.ts`, `movie.ts` and `moon.ts` are built on it. `quake.ts` and `donut.ts` are older and smaller. `blast.ts` has fire, smoke and things that fly about.
- `chase.ts` is the police chase, and `chopper.ts` its helicopter. Police cars behind the visitor (`pack.ts`) follow the trail of the visitor's own car, so they never cut a corner. The two roofs of the last jump are `ROOFS` in `map.ts`.
- `sunken.ts` puts the city under water, with the submarine and the diver. `water.ts` has the surface, the light and the bubbles, and `sea.ts` says who swims where. The water between the eye and a thing is part of `haze` in `shared.ts`, so everything in the city gets it.
- `giants.ts` tells the fight between the robot and the turtle, and `titans.ts` has their bodies: every pose is worked out in code. The parts of the robot know their own middle, so the shader can let them fly out of the car and into place.
- `dino.ts` is Los Angeles 66 million years ago and its plot, `jungle.ts` its plants, ground, water and mountains, and `beasts.ts` moves the animals: every step, bite and wing beat is worked out in code. A world with a plot tells the engine what it wants through `Tale` in `era.ts`. The mirror is a second small picture on top of the first.
- `river.ts` brings the LA River back, `channel.ts` is the river itself (its bends, weirs, bridges and water, measured in metres downstream) and `boat.ts` the hull that unfolds out of the car, with the torpedoes and the laser of `arms.ts`. `gator.ts` moves the alligator: its body follows the path of its head. `surface` there and the water's shader hold the same waves, so the boat rides exactly what is drawn: change both together.
- `small.ts` tells how the car shrinks and the school's cat hunts it. `wash.ts` is the car wash on the street, `room.ts` the front desk and the floor at 40 times their size, far outside the city, and `cat.ts` the cat: every pose and step is worked out in code. What the cat can jump on and where the car can hide are lists in `room.ts`, so a moved piece of furniture has to move there too.
- `heist.ts` tells the story of the stolen statue: the phone, the guards, the theft and the drive home, with a camera for every scene. `thief.ts` has the thief, whose hands can reach for things, `loot.ts` the statue, her pedestal and the duffel bag, and `lasers.ts` the beams with the devices that they come from. `palace.ts` has the mansion, whose rooms are real ones, scanned. `PLANS` there says where the guards walk and the beams hang. Every room file carries a map of its floor, so walking, hiding and the light of the flashlights all agree. Only one room is in memory besides the next one. `pack.ts` drives the police cars here and in `chase.ts`.
- `bend.ts` folds the city over itself for `fold.ts`. Only the picture bends, in the vertex shaders (`FOLD` in `shared.ts`): the map, the cars and the light stay flat, and the picture is turned so that the street under the car is always the floor. Long triangles are cut into slices first, and stand in for the whole ones only while the city is folded. Every new shader that draws something in the city needs `seen(place)` instead of `viewMatrix * place`.
- `materials.ts` gives every material the same air and street light. `film.ts` is how the camera turns light into color. `palette.ts` holds the times of day.
- Shadows close to the car are drawn all the time. Those of the rest of the city are drawn once for every position of the sun (`drawCity` in `stage.ts`). Windows sink into the flat wall with distance, so nothing pops in.
- `engine.ts` ties it together. It loads and compiles everything before the first frame, so nothing has to be prepared while driving. That only holds while new models use shaders that exist already: `complete` in `materials.ts` fills missing textures with plain ones, so all cars and all furniture share a few. Background loading rests during the films at LA Customs. The buildings start with small pictures (`facade-*-small.webp`) and get the sharp ones a moment later. It also lowers the resolution if frames take too long, and takes that back if it did not help. On phones the city is drawn in a corner of the canvas and `upscale.ts` stretches it along its edges, after AMD FidelityFX Super Resolution 1 (MIT).

Useful while developing: `?quality=0` (full detail) to `?quality=4` (lowest) fixes the detail level, `?view=page` opens the plain page, and `?debug` puts the engine on `window.engine`. `?debug=check` also reports shader errors and measures the cars again (see `fit.json`). `?lag` records every frame while you play: press 9 when it stutters, then copy the result.

## Models and textures

The scripts that made the files are in `scripts`, and each one explains how to run it:

| Files | Script | Source |
| --- | --- | --- |
| The garage | `build-models.mjs` | Sketchfab, authors and licences in `src/fleet.ts` |
| Traffic | `build-traffic.mjs` | Simplified from the garage |
| People | `build-people.mjs` | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT |
| The dog | `build-dog.mjs` | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT |
| Marty and Doc | `build-travelers.mjs` | [Marty](https://sketchfab.com/3d-models/fortnite-marty-mcfly-1985-2ebb26ef9a054c3ca2ebf9328055bb9a) and [Doc](https://sketchfab.com/3d-models/fortnite-doc-brown-599ec378b0f8413b8e9b8edc8aca26c7) by Zorg_Sinister, listed as CC BY 4.0. They look copied from a game, so the uploader may not have had the right to share them |
| Horses | `build-horses.mjs` | Bodies from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT. Movement from "Bay Horse" by [vinish.dev](https://vinish.dev/free-3d-models/), CC BY 4.0 |
| Wood, sand and rock of the Old West | `build-west.py` | CC0 textures, named in the script |
| The Earth, seen from the Moon | `build-earth.mjs` | [Terra-X Planet Earth in 3D](https://sketchfab.com/3d-models/terra-x-planet-earth-in-3d-b48fffecf5984478b1fb943df6ec92d1) by Arif \| 3D Assets, CC BY 4.0. Its maps, made smaller, on a plain sphere |
| The galaxy, seen from the Moon | `build-galaxy.mjs` | [Need some space?](https://sketchfab.com/3d-models/need-some-space-d6521362b37b48e3a82bce4911409303) by [Loïc Norgeot](https://sketchfab.com/norgeotloic), CC BY 4.0. A blurred picture of its 50,000 stars, with stronger colors |
| The sea | `build-sea.mjs` | [Blue Whale](https://sketchfab.com/3d-models/blue-whale-textured-d24d19021c724c3a9134eebcb76b0e0f) by Bohdan Lvov, [Killer Whale](https://sketchfab.com/3d-models/killer-whale-63b680d7e58f463a9868ed7bf163094a) by Abner Wu, [Tiger Shark](https://sketchfab.com/3d-models/tiger-shark-galeocerdo-cuvier-9cb1b98c288f41cc822a8894933b061c) by Major, [Sailfish](https://sketchfab.com/3d-models/sailfish-5c7b14e21fba4eefad77c84edccfc9d2) by Mateus Schwaab, [Dolphin](https://sketchfab.com/3d-models/dolphin-c24dc835a6aa4d3c827450513525cdb8) by Alex_Pfe, [Seahorse](https://sketchfab.com/3d-models/seahorse-sf-a803bd39df534becb587453c27a0a9a9) by kenchoo, [Hermit Crab](https://sketchfab.com/3d-models/hermit-crab-a2c561fb309144f8bb72d5e1f9b3410c) by ChoochooLi, [Sea Turtle](https://sketchfab.com/3d-models/sea-turtle-442800e6cfe0447ba51327f863c45d7e) by C.J..Goldman, [Bobtail Squid](https://sketchfab.com/3d-models/bobtail-squid-df3e65475a744dddac249df2c267a0ea) by Penny, [Diver](https://sketchfab.com/3d-models/diver-9a415258dec4449c9faf28f11a5b6831) by ucdavisterc, all CC BY 4.0, and [Inflated Balloonfish](https://sketchfab.com/3d-models/cc0-inflated-balloonfish-6e73c83cf10f4c6f8189dff3b4936ff6) by ffish.asia / floraZia.com, CC0. Made smaller, with new movement for the turtle and new paint for the turtle and the balloonfish |
| The giants | `build-giants.mjs` | [Yellow heavy robot](https://sketchfab.com/3d-models/yellow-heavy-robot-8k-downloadable-8fe08c70a9e1479e8d35d47e68b15afc) by [🌴𝓜𝓪𝓻𝓽𝓪𝓻𝓴🌴](https://sketchfab.com/adyatttt) and [Giant Armored Turtle Monster](https://sketchfab.com/3d-models/giant-armored-turtle-monster-f72a396176d047d0826a0f9430bfcad8) by [Pigcraft](https://sketchfab.com/s8819296), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Made lighter, and given bones |
| The dinosaurs | `build-dinos.mjs` | [Animated T-Rex Dinosaur Biting Attack Loop](https://sketchfab.com/3d-models/animated-t-rex-dinosaur-biting-attack-loop-5bbcadb7d9274843abb5ada35767dba1) and [Animated Flying Pteradactal Dinosaur Loop](https://sketchfab.com/3d-models/animated-flying-pteradactal-dinosaur-loop-09f6b1ff7bfd4a2d8d9c0b9827f2a708) by [LasquetiSpice](https://sketchfab.com/LasquetiSpice), [Triceratops dinosaur](https://sketchfab.com/3d-models/triceratops-dinosaur-87527079bad44917ab1b98a456b46c7e) and [Stegosaur dinosaur](https://sketchfab.com/3d-models/stegosaur-dinosaur-34e641dcf62c437c844156d7ad2e68b8) by [wojciechmiedziocha](https://sketchfab.com/wojciechmiedziocha), CC BY 4.0. All got new bones and fewer triangles. The long-neck and the mosasaur are sculpted in code |
| The jungle | `build-jungle.py`, `build-props.mjs` | Ground, bark and rocks from [Poly Haven](https://polyhaven.com/), CC0. The leaves are painted in code |
| The river | `build-sea.mjs`, `build-gator.mjs` | [Rainbow Trout, Redband](https://sketchfab.com/3d-models/rainbow-trout-redband-442ab10476d0486e8eb689941bc4ad6e) by [eb78](https://sketchfab.com/E.A.Cornell), [Lahontan Cutthroat Trout](https://sketchfab.com/3d-models/lahontan-cutthroat-trout-328ab52be1aa4e6aa9f843a47f2d0acb) by [ucdavisterc](https://sketchfab.com/ucdavisterc) and [Mississippi Alligator (Animated, downloadable)](https://sketchfab.com/3d-models/mississippi-alligator-animated-downloadable-f0cc55fd5e4448e6bbd2ee65b2f1ea66) by [Андрей](https://sketchfab.com/andrey.), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Carp](https://sketchfab.com/3d-models/cc0-carp-cyprinus-carpio-animation-c79dcd2ce7074bac9ce3cb0c11eccb6b) by [ffish.asia / floraZia.com](https://sketchfab.com/ffishAsia-and-floraZia), CC0. Made lighter, and the alligator has new bones |
| The mansion | `build-palace.mjs` | [The Stables](https://sketchfab.com/3d-models/the-stables-82abdb57429b4074a9b42eb6f74eeb49), [The Armoury](https://sketchfab.com/3d-models/the-armoury-adbe88dcf04d4a87a4c2f62ed6ca0880), [The Smoking Room](https://sketchfab.com/3d-models/the-smoking-room-2247ed77976a40b6ae81271cd6b149c8), [The Billiards Room](https://sketchfab.com/3d-models/the-billiards-room-79615d823a9149069dcd06c20bc9707f), [The Great Drawing Room](https://sketchfab.com/3d-models/the-great-drawing-room-feb9ad17e042418c8e759b81e3b2e5d7), [The Picture Gallery](https://sketchfab.com/3d-models/the-picture-gallery-231fdb3e9e354c6faaa3c250f8c9988f), [The Dining Room](https://sketchfab.com/3d-models/the-dining-room-da3e970d523a46e4974b2357b6a9538e) and [The Morning Room](https://sketchfab.com/3d-models/the-morning-room-338cfb58457f41078fc8af7730b52482) by [The Hallwyl Museum](https://sketchfab.com/TheHallwylMuseum), Stockholm, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Made lighter, without the outer shell of the scans, and shown at night. The story is made up |
| The thief | `build-thief.mjs` | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT. The mask, the gloves and the strap are made by the script |
| The statue | `build-statue.mjs` | [Figure of a Dancer](https://3d.si.edu/object/3d/figure-dancer:88de08dd-b8ab-470a-b987-ed6fe35def04) from "The Scarf Dance" by Agathon Léonard for Sèvres, around 1900, scanned by the Smithsonian (Cooper Hewitt, 1910-41-1). Public domain, made lighter. Her story is made up |
| Trees | `build-trees.mjs` | [EZ-Tree](https://github.com/dgreenheck/ez-tree), MIT |
| Facades | `build-facades.py` | Modelled and baked in Blender by the script, with wall materials and tower photos from [ambientCG](https://ambientcg.com) and photos of real rooms behind the glass from [Poly Haven](https://polyhaven.com/hdris), CC0 |
| Shop signs, faded wall paint | `build-signs.mjs` | Lettered by the script with fonts from [Fontsource](https://fontsource.org), OFL |
| Neon of 2085, old west boards, river murals | `build-paint.mjs` | Lettered by the script with Overpass and Rye from [Fontsource](https://fontsource.org), OFL |
| Billboard photos | `build-road.py` | Panoramas from [Poly Haven](https://polyhaven.com/hdris), CC0 |
| Cornices and other relief | `build-relief.mjs` | Cut from the same facades |
| The buildings of the city and the skyline | `build-downtown.py` | [Downtown Los Angeles](https://sketchfab.com/3d-models/downtown-los-angeles-4b1be5196c0d44e39cf86aebcaf099d8) by ztrztr, CC BY 4.0. Moved onto our streets by the script. Windows, shops and moldings are ours |
| The cat | `build-cat.mjs` | [Bicolor Cat](https://sketchfab.com/3d-models/bicolor-cat-e623a618ca344a8393d7ba4d63ec23cf) by [kenchoo](https://sketchfab.com/kenchoo), CC BY 4.0. The script turns its mesh right side out and draws hairs over its fur |
| The giant front desk | `build-props.mjs`, `build-room.py` | Furniture from [Poly Haven](https://polyhaven.com/models), wood, carpet and walls from [Poly Haven](https://polyhaven.com/textures) and [ambientCG](https://ambientcg.com), CC0 |
| Furniture, tools, street furniture | `build-props.mjs` | [Poly Haven](https://polyhaven.com/models), CC0 |
| Asphalt, concrete, palm leaves | `build-ground.py` | Painted by the script |

## Vehicles

`scripts/build-models.mjs` turns the original Sketchfab downloads into the files in `public/models` (24 MB; visitors load only the car they drive, four more in the background, and the rest inside LA Customs). It straightens and separates the wheels and doors, merges parts by material, simplifies the heavy meshes, and compresses geometry and textures. The originals are in git history; the script's header explains how to get them back. The DeLorean and the eleven cars from the Ferrari California to the Packard Hawk were supplied for this project and are not in git: download them from the links in `src/fleet.ts`.

Model authors and licences are listed in `src/fleet.ts` and in the page footer. The Porsche 911 and the hovercar are CC BY-SA, so `public/models/porsche.glb` and `public/models/hover.glb` stay under that licence too. The Ferrari California, the Porsche GT3 R, the SLS, the S800 and the DeLorean are listed as CC BY, but their parts look copied from games, so the uploader may not have had the right to share them. Two more need care before any commercial use: the Dodge Charger Daytona is CC BY-NC-ND (non-commercial, no edits), and the Bajaj Avenger uses the Sketchfab Standard licence.
