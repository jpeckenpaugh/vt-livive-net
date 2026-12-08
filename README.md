[![Livive](docs/assets/livive-banner.png)](https://www.livive.net/)

# Vacuum Town

A dependency-free browser game built with HTML, CSS, and Canvas 2D. Swallow small objects to grow large enough to eat the city in a two-minute round.

[![Vacuum Town Demo](docs/assets/demos/latest/demo.gif)](https://vt.livive.net/)

## Quick Start

```bash
python3 -m http.server 5173
```

Open `http://localhost:5173`, or run with Docker:

```bash
docker compose -f docker/compose.yaml up --build
```

## Documentation

- [Gameplay, Maps, and Economy](docs/gameplay.md)
- [Default Configuration](config/default.toml)

## Tests

```bash
node --test tests/economy.test.cjs
```

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/vt-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/vt-livive-net)
