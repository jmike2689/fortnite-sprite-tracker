// Ranking for the Squad Pet Leaderboard. Pure: no React, no Firebase.
import { describeBadge } from './petBadge';

export const LEADERBOARD_SIZE = 5;

// The people on a player's board: themselves and their friends, once each, without anyone the viewer has blocked.
// Friend entries are { uid, spriteId }; very old ones are bare strings with no name, which are left out.
export function boardPlayers({ ownerUid, ownerName, friends = [], blocked = [] }) {
  const hidden = new Set(blocked.map((b) => b?.uid || b));
  const seen = new Set();
  return [{ uid: ownerUid, spriteId: ownerName }, ...friends]
    .filter((p) => p && p.uid && p.spriteId && !hidden.has(p.uid) && !seen.has(p.uid) && seen.add(p.uid))
    .slice(0, 100);
}

// Longest life first. `badges` maps uid -> normalized badge; players who never raised a pet are left out.
// The Sprite shown is the one that holds that player's record.
export function rankPets(players, badges, nowMs) {
  return players
    .map((player) => {
      const badge = badges[player.uid];
      const info = describeBadge(badge, nowMs);
      if (!info || info.bestMs <= 0) return null;
      return {
        ...player,
        bestMs: info.bestMs,
        stillGoing: info.bestIsCurrent,
        petSpriteId: info.bestIsCurrent ? badge.spriteId : (badge.bestSpriteId ?? badge.spriteId),
        petVariant: info.bestIsCurrent ? badge.variant : (badge.bestVariant ?? badge.variant),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.bestMs - a.bestMs || a.spriteId.localeCompare(b.spriteId))
    .map((row, i) => ({ ...row, rank: i + 1 }));
}

// The top few, plus the board owner's own row when they are further down.
export function visibleRows(ranked, ownerUid, size = LEADERBOARD_SIZE) {
  const top = ranked.slice(0, size);
  const owner = ranked.find((r) => r.uid === ownerUid);
  return owner && owner.rank > size ? [...top, owner] : top;
}
