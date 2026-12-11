// Which season a Sprite belongs to, and whether it is vaulted. Pure: no React, no Firebase.
//
// A Sprite has one home season (sprite.season). One that comes back in a later season also carries
// `alsoIn: [{ season, from }]`. `from` (epoch ms, optional) is when the return starts: before it the Sprite is
// listed in that season with a "Returns" note, but it is not counted there and is not yet out of the vault.
// The return is a permanent record. When a new season starts, change `activeSeasons` in public/data/sprites.json.

// Seasons that are out of the vault, so their Sprites can go on the Trade Board and be Extraction Targets.
// Set from public/data/sprites.json (see gameData.js), which is why it is replaced rather than edited.
export let ACTIVE_SEASONS = ['C8S1'];
export const setActiveSeasons = (list) => { ACTIVE_SEASONS = Array.isArray(list) ? list : []; };

const returns = (sprite) => sprite.alsoIn || [];

// Shown when you filter by this season.
export const isListedIn = (sprite, season) =>
  sprite.season === season || returns(sprite).some((r) => r.season === season);

// Counts toward this season (home season, or a return that has started).
export const isInSeason = (sprite, season, now = Date.now()) =>
  sprite.season === season || returns(sprite).some((r) => r.season === season && (!r.from || now >= r.from));

// True while a Sprite is listed in this season but its return has not started yet. The season's own list shows it
// locked (it can't be ticked there); in its home season and under All Seasons it is untouched.
export const isComingIn = (sprite, season, now = Date.now()) =>
  returns(sprite).some((r) => r.season === season && r.from && now < r.from);

export const isVaulted = (sprite, now = Date.now()) =>
  !ACTIVE_SEASONS.some((season) => isInSeason(sprite, season, now));

// The tag a Sprite gets next to its rarity: 'Vaulted', 'Returns Dec 12', or nothing.
export function seasonNote(sprite, now = Date.now()) {
  if (!isVaulted(sprite, now)) return '';
  const coming = returns(sprite).find((r) => r.from && now < r.from && ACTIVE_SEASONS.includes(r.season));
  return coming
    ? `Returns ${new Date(coming.from).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
    : 'Vaulted';
}
