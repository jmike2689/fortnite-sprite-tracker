import { useEffect, useState } from 'react';
import { PawPrint, Trophy } from 'lucide-react';
import { loadPetBadges } from './petData';
import { boardPlayers, rankPets, visibleRows } from './leaderboard';
import { formatDuration, isPetEnabledFor } from './petLogic';

const MEDAL = ['text-yellow-300', 'text-slate-300', 'text-orange-400'];

// Whose pet in a player's Squad has lived longest. Shown on that player's profile (to anyone who visits) and on your
// own Squad tab. Uses only the public badge: Sprite and best life, never a pet's vitals or nickname.
export default function PetLeaderboard({ viewerUid, ownerUid, ownerName, friends, blocked, spritesDatabase, emptyText }) {
  const enabled = isPetEnabledFor(viewerUid);
  const players = enabled && ownerUid ? boardPlayers({ ownerUid, ownerName, friends, blocked }) : [];
  const key = players.map((p) => p.uid).join(',');
  // Badges are read once per list of players; ages are counted from the moment they arrived.
  const [loaded, setLoaded] = useState({ key: null, badges: {}, at: 0 });

  useEffect(() => {
    if (!key) return undefined;
    let cancelled = false;
    loadPetBadges(key.split(',')).then((badges) => {
      if (!cancelled) setLoaded({ key, badges, at: Date.now() });
    });
    return () => { cancelled = true; };
  }, [key]);

  if (!key || loaded.key !== key) return null;
  const rows = visibleRows(rankPets(players, loaded.badges, loaded.at), ownerUid);
  // On a profile, a board of one only repeats the pet card above it.
  if (rows.length < 2 && !emptyText) return null;

  return (
    <div className="bg-black/30 border border-pink-400/40 shadow-[0_0_14px_rgba(244,114,182,0.25)] rounded-2xl p-4" data-html2canvas-ignore="true">
      <h3 className="text-sm font-semibold text-pink-300 flex items-center gap-2 mb-3"><Trophy className="w-4 h-4 text-amber-400" /> Squad Pet Leaderboard</h3>
      {rows.length === 0 ? <p className="text-xs text-slate-400">{emptyText}</p> : (
        <ol className="flex flex-col gap-1.5">
          {rows.map((row) => {
            const sprite = spritesDatabase.find((s) => s.id === row.petSpriteId);
            const image = sprite?.images?.[row.petVariant] || sprite?.images?.base;
            return (
              <li key={row.uid} className={`flex items-center gap-3 rounded-xl px-2.5 py-2 border ${row.uid === ownerUid ? 'bg-pink-500/10 border-pink-400/40' : 'bg-black/30 border-transparent'}`}>
                <span className={`w-6 text-center text-sm font-bold tabular-nums ${MEDAL[row.rank - 1] || 'text-slate-500'}`}>{row.rank}</span>
                <span className="w-9 h-9 rounded-lg bg-black/40 flex items-center justify-center p-1 shrink-0">
                  {image ? <img src={image} alt="" draggable={false} className="w-full h-full object-contain" /> : <PawPrint className="w-4 h-4 text-slate-500" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white truncate">@{row.spriteId}{row.uid === viewerUid && <span className="text-xs font-medium text-slate-400"> (you)</span>}</span>
                  <span className="block text-xs text-slate-400 truncate">{sprite?.name || 'Sprite'}</span>
                </span>
                <span className="text-right shrink-0">
                  <span className="block text-sm font-semibold text-amber-300 tabular-nums">{formatDuration(row.bestMs)}</span>
                  {row.stillGoing && <span className="block text-[10px] font-semibold text-emerald-300">Still going</span>}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
