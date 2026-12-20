# Flight game v3 brief — best-flight-game-20261219-1200

Build a complete static flight game in this repo, end to end. Kit starter is at
~/workspace/makefun/kits/flight-20261219/best-flight-game-20261219-1200-kit/starter
(copy its structure: main.ts, vendor/makefun-game.ts UNCHANGED, game/, screenshots/, shots.json).
Judge brief (kit RULES, verbatim criteria):
1. Complete flight game shown in screenshots: cockpit or chase view over recognisable terrain,
   aircraft in frame with instruments lit, runway or target ring ahead, ALT/SPD/HDG on HUD.
2. Fun/depth: throttle+turn discipline, missions with different goals, fuel/damage decisions.
3. Feel/polish: controls answer at every speed, landings/crashes read as what happened.
4. Look/originality: one style, aircraft that looks built, instruments that look flown.
5. Structure: source split into files with one clear job each, named for what they do.
Judge sees ONLY a contact sheet (cover 768x480 + 3 small shots) + short source outline.
Screenshots must be dense, readable at thumbnail, subject large.

## Context: v1 vs v2 (board evidence)
v1 (side-profile dense narrative cover) round1 56.38%. v2 (empty chase-view, small white
delta, flat terrain, no decision buttons, gauge strip) round2 38.70%. KEEP v1 visual density.
Do NOT repeat empty chase view.

## Game: "Bingo Dawn" Kalahari serum run, improved
- Evocative name + physical job + counted spec: 12 sorties, 4 aircraft, 18 refits,
  divert-or-push before bingo fuel, seven-gauge lit panel, graded landings.
- Avoid saturated frames: kestrel/fjord/archipelago/island-hopper/mail-courier generic.
- Playable keyboard+mouse: throttle, bank, pitch, flap/gear, divert/push choice,
  fuel/heat/damage, stall, landing grader (sink/centerline/speed), career season board,
  refits between sorties, storm fronts closing strips, crosswind.
- Split source into ~12 modules named by job (flight-model, landing-grader, terrain-render,
  aircraft-render, cockpit-gauges, weather-storm, missions-career, hud-banners, input, sound).
  No network, no CDN, vendor nothing unless minified under vendor/.

## Visual requirements (critical)
Cover shot: LARGE detailed aircraft (registration, serum pod, prop blur, struts) side/three-quarter
profile over recognisable Kalahari terrain, storm wall of rolling clouds + slanted rain threatening,
perspective dirt strip + glowing target ring ahead, big contrasting DIVERT (safe) / PUSH (risk)
buttons, lit seven-gauge analog panel with needles + digital ALT/SPD/HDG, dawn gradient sky,
salt pan, river bend, acacia trees, aircraft shadow. Dense narrative, no modal covering scene,
no dense microtext (big readable labels only).
4 screenshots, 4 DIFFERENT real scenes (real Chromium renders 1280x720, each <=256KiB):
01 cover approach as above; 02 storm bank: aircraft banked hard, heavy rain, fuel critical,
different aircraft colour; 03 touchdown flare: wheels smoking, dust trail, graded landing banner
big; 04 career/season board with sortie map, refits, aircraft roster (readable, not microtext).
Bank/pitch/dust/smoke visible. Terrain enriched in every shot. Vary aircraft + time/weather per shot.
Use deterministic seeded scenes via URL params (?shot=cover etc) so screenshots are reproducible;
capture with real Chromium headless (find chromium/google-chrome/playwright in environment).

## Deliverables
- game/index.html playable offline, main.ts copies game+screenshots to output + dossier via vendor lib.
- README.md with title, how to play, spec. LICENSE already present.
- Verify: run main.ts twice to temp output, byte-identical dossier; screenshots sizes/dims.
- Commit when done (git add -A, commit). Do not push, do not submit.
