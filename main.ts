// Saltwind Vale — make.fun open-world entry.
// Copies the static game and screenshots to the output directory and
// writes dossier.json with the vendored make.fun library.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Saltwind Vale dossier written:', join(out, 'dossier.json'));

// Entry metadata, mirrored in the README and the in-game title screen.
export const GAME = {
  title: 'Saltwind Vale',
  summary:
    'An open-world courier adventure: cross a living, hand-drawn valley ' +
    'on foot or by horse cart, delivering parcels between three villages, ' +
    'a turning windmill, a striped lighthouse, a castle and a lake dock ' +
    '— with a parchment map, a minimap and a golden quest beacon to ' +
    'guide every leg of the round.',
  howToPlay:
    'Open game/index.html in a desktop browser. WASD or arrow keys move, ' +
    'Shift sprints, E talks, delivers and drives the horse cart, M opens ' +
    'the parchment map, and clicking sets a route marker.',
  features: [
    'A 4200x3000 scrolling vale: sea coast, river and bridge, lake, ' +
      'pine forest, meadows, highland and three villages',
    'Six linked delivery quests with a beacon, distance readout and coins',
    'A drivable horse cart with dust, plus sprinting on foot',
    'Living world: wandering named villagers, sheep and deer, boats, ' +
      'birds, drifting clouds, smoking chimneys, turning windmill sails',
    'Minimap, full parchment map, route marker, toasts and speech bubbles',
    'Everything drawn in code in one self-contained HTML file, no assets',
  ],
  controls:
    'WASD/arrows move · Shift sprint/gallop · E interact/drive · ' +
    'M map · P pause · click set route · Enter start',
};
console.log(GAME.title + ' — ' + GAME.summary);
console.log('How to play: ' + GAME.howToPlay);
