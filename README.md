<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# vt-livive-net

**Vacuum Town** is a dependency-free browser arcade game: steer a hungry hole
through a procedurally generated town, swallow props to grow, and eat the city
in two-minute rounds.

[![CI](https://github.com/jpeckenpaugh/vt-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/vt-livive-net/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-vt.livive.net-477d5e)](https://vt.livive.net/)

**▶ [Play in the browser](https://vt.livive.net/)** — swallow the small stuff,
grow bigger, and eat the whole town in two minutes.

<p align="center">
  <a href="https://vt.livive.net/">
    <img src="docs/assets/demos/latest/demo.gif" alt="Vacuum Town demo: growing hole swallowing a colorful town, traffic, and pedestrians" width="100%">
  </a>
</p>
<p align="center"><sub>Gameplay demo · <a href="https://vt.livive.net/">Play live</a> · <a href="https://www.livive.net/p/vt-livive-net/">Livive project page</a></sub></p>

## What it is

- **Pure Canvas 2D.** HTML, CSS, and vanilla JavaScript with no framework, build
  step, or downloaded art — every building, prop, and sound is generated at runtime.
- **Three maps, four mouths.** City, Beach, and Downtown biomes plus Classic
  Vortex, Cosmic Purple, Shark Bite, and Green Monster cosmetics.
- **Two-minute rounds.** Swallow progressively larger objects to grow from a
  small hole into a city-eating vortex; personal bests are saved locally.
- **Persistent coin shop.** Earn coins per object, size milestone, and finished
  round, then unlock maps, mouths, Golden Wake, and Amber Aura in `localStorage`.
- **Alive, responsive world.** Shuffled districts, animated traffic, fleeing
  pedestrians and drivers, synthesized audio, and mouse, keyboard, and touch controls.

## Quick start

```sh
python3 -m http.server 5173
```

Open `http://localhost:5173`. Or serve the production nginx image with Docker:

```sh
docker compose -f docker/compose.yaml up --build
```

Run the economy and persistence tests:

```sh
node --test tests/economy.test.cjs
```

## Documentation

| Doc | Contents |
| --- | --- |
| [Gameplay & architecture](docs/gameplay.md) | controls, maps, mouths, coins, shop rules, and file responsibilities |
| [Default configuration](config/default.toml) | round length, welcome and reward coins, host and port defaults |

## Project layout

```
index.html    game shell, HUD, setup menu, and shop dialog
style.css     responsive layout, menus, and visual styling
game.js       world generation, rendering, controls, growth, and rounds
economy.js    wallet, shop catalog, purchases, and unlock persistence
config/       default round and economy settings
docs/         gameplay guide, Livive banner, and demo GIF
docker/       nginx Dockerfile and Compose service
tests/        Node test suite for the economy and save handling
.github/      CI workflow that runs the test suite
```

## License

No license file is currently included in this repository; all rights are
reserved by the author unless a license is added.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/vt-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/vt-livive-net)
