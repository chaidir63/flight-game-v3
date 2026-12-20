# Bingo Dawn: Kalahari Serum Run

An offline, keyboard-and-mouse flight game about carrying temperature-sensitive serum between remote Kalahari strips. Fly twelve sorties across a changing season, choose when to divert or push past the storm wall, and preserve fuel and airframe for the next leg.

## Play

Open `game/index.html` in a modern browser or run `node serve.ts` and visit `http://localhost:8080`.

- **W / S:** throttle up / down
- **A / D:** bank left / right
- **↑ / ↓:** pitch up / down
- **F:** flaps; **G:** landing gear
- **Space:** choose the risky push through the weather (click **DIVERT** or **PUSH** to make the strip decision)
- **C:** open / close the season board
- **R / T / Y:** spend a refit on the engine, wings, or tank seal
- **Enter:** log a landing and prepare the next sortie

Keep an eye on the seven lit gauges. A smooth chase camera looks farther ahead as airspeed rises, follows bank with lag, and only shakes during storm flight or touchdown. Aileron and elevator authority scale with airspeed, with buffet as the wing approaches stall. The landing grade weighs sink rate, speed, centerline offset, and gear state. Storms add gusts and rain, and hard use increases heat and airframe damage.

## Season specification

12 sorties · 4 aircraft · 18 refits · 7 analog gauges · ALT / SPD / HDG digital readout · divert-or-push fuel decisions · storm fronts · crosswind · stall and emergency states · graded landings.

The deterministic screenshot scenes are `?shot=cover`, `?shot=storm`, `?shot=touchdown`, and `?shot=career` (each accepts a `seed` parameter). Source is split by job under `game/src/`; the game makes no network requests.
