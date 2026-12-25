# Element City

Explore a 3D city cut open like a doll's house, find all 118 elements at work in it, and fix 14 things that have stopped working.

**Play:** open `dist/index.html` in a browser. It is one file and needs no internet connection. Progress is saved in that browser.

**Controls:** drag to move, scroll or pinch to zoom, click anything with a dot. By keyboard: arrow keys to move, + and − to zoom, 0 for the whole city, Tab to step through things, Enter to open and Escape to close.

**Sound:** the speaker button at the top turns it on or off, and the game remembers your choice. Every sound is made in code, so there are no audio files. Each element has its own note, and heavier elements sound lower.

**Work on it:**

- `npm install` once, then `npm run dev` for a live version at http://localhost:5183
- `npm test` checks the facts, links, rules and where everything stands in the city
- `npm run build` makes a fresh `dist/index.html`

**Where things are**

| Folder | What is in it |
|---|---|
| `src/content` | Words and facts: elements, problems, places, sources |
| `src/game` | The rules and saving |
| `src/world` | The 3D city. Each building is a file in `src/world/sites` |
| `src/sound` | Sound effects and the background of each place |
| `src/ui` | The panels and the periodic table |

The design is in `docs/superpowers/specs`.
