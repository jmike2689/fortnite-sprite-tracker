// The Sprite list, variants, seasons and "What's New", read from public/data/sprites.json.
//
// Every app carries a copy of that file (the fallback), and fetches the live copy from the website when it opens, so a
// new season can go out by updating the website instead of a new store release. No React, no Firebase.
//
// How it stays safe: the live file is only used if it passes checks; a copy that arrives is saved on the phone, so the
// next launch (even offline) starts from it; and a file whose `revision` is lower than the one in use is ignored.
import bundled from '../public/data/sprites.json';
import { Capacitor } from '@capacitor/core';
import { setActiveSeasons } from './seasons';

// Every picture bundled into the app, by file name. A Sprite whose picture is in here loads instantly and offline;
// any other (a Sprite added after the app was built) loads from the website's /sprites folder.
const BUNDLED_IMAGES = Object.fromEntries(
  Object.entries(import.meta.glob('./assets/*.{webp,png}', { eager: true, import: 'default' }))
    .map(([path, url]) => [path.split('/').pop(), url]),
);

// The apps are not served from the website, so they need its full address. The website itself uses its own.
const SITE = Capacitor.isNativePlatform() ? 'https://www.spritedex.app' : '';
const CACHE_KEY = 'spritedex-data-v1';
const REFRESH_EVERY_MS = 5 * 60 * 1000;

// Variant colours. Tailwind only makes the classes it can see written out in full, so a variant picks one of these
// by name in sprites.json. To add a colour, add a line here (this is a code change, so it needs a store release).
const PALETTE = {
  blue: ['text-blue-400', 'bg-blue-400', 'border-blue-500/70'],
  amber: ['text-amber-400', 'bg-amber-400', 'border-amber-500/70'],
  pink: ['text-pink-500', 'bg-pink-500', 'border-pink-500/70'],
  purple: ['text-purple-400', 'bg-purple-400', 'border-purple-500/70'],
  sky: ['text-sky-400', 'bg-sky-400', 'border-sky-500/70'],
  violet: ['text-violet-500', 'bg-violet-500', 'border-violet-500/70'],
  emerald: ['text-emerald-400', 'bg-emerald-400', 'border-emerald-500/70'],
  'yellow-light': ['text-yellow-300', 'bg-yellow-300', 'border-yellow-500/70'],
  green: ['text-green-500', 'bg-green-500', 'border-green-500/70'],
  'purple-light': ['text-purple-300', 'bg-purple-300', 'border-purple-500/70'],
  red: ['text-red-500', 'bg-red-500', 'border-red-500/70'],
  orange: ['text-orange-500', 'bg-orange-500', 'border-orange-500/70'],
  rose: ['text-rose-500', 'bg-rose-600', 'border-rose-500/70'],
  yellow: ['text-yellow-400', 'bg-yellow-400', 'border-yellow-500/70'],
  white: ['text-white', 'bg-white', 'border-white/70'],
  teal: ['text-teal-400', 'bg-teal-400', 'border-teal-500/70'],
  cyan: ['text-cyan-400', 'bg-cyan-400', 'border-cyan-500/70'],
  lime: ['text-lime-400', 'bg-lime-400', 'border-lime-500/70'],
  fuchsia: ['text-fuchsia-400', 'bg-fuchsia-400', 'border-fuchsia-500/70'],
  indigo: ['text-indigo-400', 'bg-indigo-400', 'border-indigo-500/70'],
  slate: ['text-slate-300', 'bg-slate-300', 'border-slate-400/70'],
};

// What the rest of the app reads. These are replaced (not edited) when new data arrives, so they are `let` exports:
// anything that imports them sees the new value, and the app re-renders through subscribe().
export let SPRITES_DATABASE = [];
export let VARIANT_INFO = {};
export let variantsList = [];
export let SEASONS = [];
export let SEASON_LABELS = {};
export let PATCH_NOTES = [];
export let totalPossibleStatic = 0;
let LOCKED_VARIANTS = {};
let revision = -1;
let version = 0;
const listeners = new Set();

export const isVariantLocked = (spriteId, variant) => LOCKED_VARIANTS[spriteId]?.includes(variant) || false;
// The short name under a variant's circle.
export const variantShort = (key) => VARIANT_INFO[key]?.short || VARIANT_INFO[key]?.name || key;

// Called with a function that runs after new data is applied. Returns the way to stop.
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
// Changes every time new data is applied, for use in dependency lists.
export const dataVersion = () => version;

const isText = (v) => typeof v === 'string' && v.trim() !== '';

// "2026-12-12" is midnight in the player's own time zone. A full date and time (with a Z or an offset) is taken as written.
function parseDate(value) {
  if (typeof value !== 'string') return null;
  const day = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const ms = day ? new Date(+day[1], +day[2] - 1, +day[3]).getTime() : Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

const imageUrl = (file) => (/^https?:\/\//.test(file) ? file : BUNDLED_IMAGES[file] || `${SITE}/sprites/${encodeURIComponent(file)}`);

// Checks a parsed file and turns it into what the app uses. Throws a message if the file cannot be trusted.
function build(raw) {
  if (!raw || raw.schema !== 1) throw new Error('unknown schema');
  if (!Number.isInteger(raw.revision)) throw new Error('no revision');
  if (!Array.isArray(raw.variants) || !Array.isArray(raw.seasons) || !Array.isArray(raw.sprites)) throw new Error('missing lists');

  const variantInfo = {};
  const order = [];
  for (const v of raw.variants) {
    if (!isText(v?.key) || !isText(v?.name) || variantInfo[v.key]) throw new Error('bad variant ' + v?.key);
    const [color, bgColor, borderColor] = PALETTE[v.color] || PALETTE.slate;
    variantInfo[v.key] = { name: v.name, short: isText(v.short) ? v.short : v.name, ability: isText(v.ability) ? v.ability : null, color, bgColor, borderColor };
    order.push(v.key);
  }
  if (order.length === 0) throw new Error('no variants');

  const seasons = raw.seasons.filter((s) => isText(s?.id) && isText(s?.label)).map((s) => ({ id: s.id, label: s.label, card: isText(s.card) ? s.card : s.label.toUpperCase() }));
  if (seasons.length === 0) throw new Error('no seasons');
  const seasonIds = new Set(seasons.map((s) => s.id));

  const seen = new Set();
  const sprites = [];
  for (const s of raw.sprites) {
    const variants = Array.isArray(s?.variants) ? s.variants.filter((k) => variantInfo[k]) : [];
    if (!isText(s?.id) || !isText(s?.name) || !isText(s?.rarity) || !seasonIds.has(s?.season) || variants.length === 0 || seen.has(s.id)) {
      console.warn('Skipped a Sprite that did not check out:', s?.id);
      continue;
    }
    seen.add(s.id);
    const images = {};
    for (const [key, file] of Object.entries(s.images || {})) if (isText(file)) images[key] = imageUrl(file);
    const alsoIn = (Array.isArray(s.alsoIn) ? s.alsoIn : [])
      .filter((r) => seasonIds.has(r?.season))
      .map((r) => ({ season: r.season, ...(r.from ? { from: parseDate(r.from) } : {}) }));
    sprites.push({ id: s.id, name: s.name, rarity: s.rarity, season: s.season, ...(alsoIn.length ? { alsoIn } : {}), images, variants, baseAbility: typeof s.baseAbility === 'string' ? s.baseAbility : '' });
  }
  // A cut-off or emptied file must never replace a good list.
  if (sprites.length < Math.max(1, Math.floor(SPRITES_DATABASE.length * 0.5))) throw new Error('too few Sprites');

  const notes = (Array.isArray(raw.patchNotes) ? raw.patchNotes : []).filter((n) => isText(n?.version) && Array.isArray(n?.changes));
  return {
    revision: raw.revision,
    sprites, variantInfo, order, seasons,
    activeSeasons: (Array.isArray(raw.activeSeasons) ? raw.activeSeasons : []).filter((id) => seasonIds.has(id)),
    locked: raw.lockedVariants && typeof raw.lockedVariants === 'object' ? raw.lockedVariants : {},
    notes: notes.length ? notes : PATCH_NOTES,
  };
}

function apply(built) {
  SPRITES_DATABASE = built.sprites;
  VARIANT_INFO = built.variantInfo;
  variantsList = built.order;
  SEASONS = built.seasons;
  SEASON_LABELS = Object.fromEntries(built.seasons.map((s) => [s.id, s.label]));
  PATCH_NOTES = built.notes;
  LOCKED_VARIANTS = built.locked;
  setActiveSeasons(built.activeSeasons);
  totalPossibleStatic = built.sprites.reduce((sum, s) => sum + s.variants.filter((v) => !isVariantLocked(s.id, v)).length, 0);
  revision = built.revision;
  version += 1;
  listeners.forEach((fn) => fn());
}

// Tries to use this data. Returns true if it was applied.
function tryApply(raw) {
  try {
    const built = build(raw);
    if (built.revision <= revision) return false;
    apply(built);
    return true;
  } catch (error) {
    console.warn('Sprite data not used:', error.message);
    return false;
  }
}

// Start from the copy in the app, then from the newest copy this phone has saved.
tryApply(bundled);
try {
  const saved = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
  if (saved) tryApply(saved);
} catch { /* nothing saved, or unreadable: the bundled copy is used */ }

let lastCheck = 0;
let checking = false;

// Asks the website for the latest list. Quiet when offline or when anything looks wrong. Does nothing if it
// already asked within the last few minutes, unless `force` is set.
export async function refreshData(force = false) {
  if (checking || (!force && Date.now() - lastCheck < REFRESH_EVERY_MS)) return false;
  checking = true;
  lastCheck = Date.now();
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 8000);
  try {
    const response = await fetch(`${SITE}/data/sprites.json?t=${Date.now()}`, { cache: 'no-store', signal: stop.signal });
    if (!response.ok) return false;
    const raw = await response.json();
    if (!tryApply(raw)) return false;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(raw)); } catch { /* storage full: still used for this session */ }
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
    checking = false;
  }
}
