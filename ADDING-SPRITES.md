# Adding Sprites, variants and seasons (no store release needed)

Everything about the Sprite list lives in **`public/data/sprites.json`**. The website serves it at
`https://www.spritedex.app/data/sprites.json`, and every app (4.1.0 and newer) downloads it when it opens or comes back to the front.
Each app also carries a copy of the file, so it still works offline or if the website is down.

This works for **content**: Sprites, variants, seasons, which seasons are active, returning dates, and "What's New".
New screens, features, shop items, auras and variant *colors* beyond the palette are code, and still need a store release.

## The routine

1. **Pictures:** put the new Sprite pictures in `public/sprites/`. Spelling, spaces and capital letters in the file name must match the
   data file exactly (the website is case-sensitive, Windows is not).
2. **Data:** edit `public/data/sprites.json` (see below).
3. **Raise `"revision"` by 1.** Apps ignore a file whose revision is not higher than the one they already have.
4. **Check it:** `npm run check-data` (it finds typos, missing pictures, unknown variants or seasons, and a forgotten revision).
5. **Push to `spritedex-testing`**, look at the Vercel preview, then merge to `main`. Players get it the next time they open the app.

## What a Sprite looks like

One line in `"sprites"`:

```json
{"id":"nox","name":"Nox","rarity":"Legendary","season":"C8S1","variants":["base","infinite","outoftime"],"images":{"base":"Nox Base.webp","infinite":"Nox Infinite.webp","outoftime":"Nox Out of Time.webp"},"baseAbility":"..."}
```

- `id` never changes once players have collected the Sprite (their collection is saved under it).
- Every name in `variants` needs an entry in `"images"` and in the top-level `"variants"` list.

**A Sprite that returns in a later season:** keep its home `season` and add where it came back. `from` is optional (a date in each
player's own time zone): before it, the Sprite is listed in that season but locked and not counted.

```json
"alsoIn": [{"season":"C8S1"}]
"alsoIn": [{"season":"C8S1","from":"2026-12-12"}]
```

The returns stay in the file for good. When a new season starts, only `"activeSeasons"` changes.

## A new season

1. Add it to `"seasons"` (oldest first): `{"id":"C8S2","label":"Ch 8: S2","card":"CHAPTER 8 : SEASON 2"}`
2. Change `"activeSeasons"` to the seasons that are out of the vault, for example `["C8S2"]`.
   Sprites in any other season show as Vaulted and leave the Trade Board.
3. Add the new Sprites with `"season":"C8S2"`.

## A new variant

Add it to `"variants"`: `{"key":"frosty","name":"Frosty","short":"Frost","color":"cyan","ability":"What it does."}`

- `color` must be one of the names in `PALETTE` in `src/gameData.js`.
- `short` is the small label under the circle.
- The order of `"variants"` is the order of the circles on a card.

## What's New

Add a note at the **top** of `"patchNotes"`. When the newest note's `version` is different from the one a player last saw, the
popup shows the next time they open the app (or right away if it's already open).

## Safety net

An app only uses a downloaded file if it passes its own checks (right format, a higher revision, a sensible number of Sprites).
A broken, cut-off or older file is ignored and the app keeps what it had. A single Sprite entry that doesn't check out is skipped.

## Things that need a store release

- A variant color that isn't in `PALETTE`.
- New or changed screens, buttons and features.
- New auras, titles, pet items or prices (these are also in `firestore.rules`, which you publish by hand).
