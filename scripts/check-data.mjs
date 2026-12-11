// Checks public/data/sprites.json before you push it: npm run check-data
// Catches the mistakes that would hide a Sprite or a season from players (typos, missing pictures, forgotten revision).
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const FILE = process.env.DATA_FILE || 'public/data/sprites.json';
const problems = [];
const warnings = [];
const bad = (msg) => problems.push(msg);

let data;
try {
  data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
} catch (error) {
  console.error(`${FILE} is not valid JSON: ${error.message}`);
  process.exit(1);
}

const PALETTE = fs.readFileSync('src/gameData.js', 'utf8').match(/const PALETTE = \{([\s\S]*?)\n\};/)[1];
const paletteNames = [...PALETTE.matchAll(/^\s*'?([\w-]+)'?:/gm)].map((m) => m[1]);

if (data.schema !== 1) bad('"schema" must be 1');
if (!Number.isInteger(data.revision)) bad('"revision" must be a whole number');

const variants = new Map();
for (const v of data.variants || []) {
  if (!v.key || !v.name) bad(`a variant is missing its key or name: ${JSON.stringify(v)}`);
  if (variants.has(v.key)) bad(`variant "${v.key}" is listed twice`);
  if (!paletteNames.includes(v.color)) bad(`variant "${v.key}" uses colour "${v.color}", which is not one of: ${paletteNames.join(', ')}`);
  variants.set(v.key, v);
}

const seasons = new Set((data.seasons || []).map((s) => s.id));
for (const id of data.activeSeasons || []) if (!seasons.has(id)) bad(`activeSeasons has "${id}", which is not in "seasons"`);

const ids = new Set();
// Exact spelling matters: the website is case-sensitive even though Windows is not.
const files = new Set([...fs.readdirSync('src/assets'), ...fs.readdirSync('public/sprites')]);
const have = (file) => files.has(file);
for (const s of data.sprites || []) {
  const who = `Sprite "${s.id || '?'}"`;
  if (!s.id || !s.name || !s.rarity) bad(`${who} needs an id, name and rarity`);
  if (ids.has(s.id)) bad(`${who} appears twice`);
  ids.add(s.id);
  if (!seasons.has(s.season)) bad(`${who} has season "${s.season}", which is not in "seasons"`);
  for (const r of s.alsoIn || []) {
    if (!seasons.has(r.season)) bad(`${who} has alsoIn season "${r.season}", which is not in "seasons"`);
    if (r.from && !/^\d{4}-\d{2}-\d{2}$/.test(r.from) && Number.isNaN(Date.parse(r.from))) bad(`${who} has a "from" date that can't be read: ${r.from}`);
  }
  if (!Array.isArray(s.variants) || s.variants.length === 0) bad(`${who} has no variants`);
  for (const v of s.variants || []) {
    if (!variants.has(v)) bad(`${who} has variant "${v}", which is not in "variants"`);
    const file = s.images?.[v];
    if (!file) bad(`${who} has no picture for "${v}"`);
    else if (!/^https?:\/\//.test(file) && !have(file)) bad(`${who}: picture "${file}" is not in src/assets or public/sprites (check capital letters and spaces)`);
  }
  if (!s.baseAbility) warnings.push(`${who} has no baseAbility text`);
}

for (const n of data.patchNotes || []) if (!n.version || !Array.isArray(n.changes)) bad(`a patch note needs a version and a list of changes: ${JSON.stringify(n).slice(0, 80)}`);

// Did the data change without the revision going up? Apps ignore a file whose revision is not higher.
try {
  const before = JSON.parse(execSync(`git show HEAD:${FILE}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString());
  const changed = JSON.stringify({ ...before, revision: 0 }) !== JSON.stringify({ ...data, revision: 0 });
  if (changed && data.revision <= before.revision) bad(`the data changed but "revision" is still ${data.revision}. Raise it above ${before.revision}, or apps will ignore the update`);
} catch { /* not in git yet */ }

for (const w of warnings) console.log('  note: ' + w);
if (problems.length) {
  console.error(`\n${problems.length} problem${problems.length === 1 ? '' : 's'} in ${FILE}:`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`${FILE} looks good: ${data.sprites.length} Sprites, ${data.variants.length} variants, ${data.seasons.length} seasons, revision ${data.revision}.`);
