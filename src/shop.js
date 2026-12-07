// Black Market Titles and the Streak Shield. Pure: no React, no Firebase.
// firestore.rules lists the same ids and prices (itemPrice), so a new title or a price change has to be made there too.

// A title shows under your name on your profile and next to your posts in Comms. Only the id is saved,
// so nobody can type their own wording into one.
export const TITLES = [
  { id: 'title_rookie', name: 'Sprite Rookie', price: 500, color: 'text-slate-300' },
  { id: 'title_hunter', name: 'Sprite Hunter', price: 750, color: 'text-cyan-300' },
  { id: 'title_trader', name: 'Trade Boss', price: 1000, color: 'text-emerald-300' },
  { id: 'title_chaser', name: 'Storm Chaser', price: 1000, color: 'text-violet-300' },
  { id: 'title_whisperer', name: 'Sprite Whisperer', price: 1500, color: 'text-pink-300' },
  { id: 'title_keeper', name: 'Vault Keeper', price: 2000, color: 'text-orange-300' },
  { id: 'title_legend', name: 'Living Legend', price: 3500, color: 'text-yellow-300' },
  { id: 'title_master', name: 'Dex Master', price: 5000, color: 'text-red-300' },
];

export const titleById = (id) => TITLES.find((t) => t.id === id) || null;

// A Streak Shield covers one missed day of the Daily Radar. It is used up by the next sweep that needs it.
export const STREAK_SHIELD = { price: 750, max: 2 };

const DAY = 24 * 60 * 60 * 1000;

// The streak after sweeping now. A sweep within 48 hours of the last one keeps the streak going. After that,
// each further day missed needs one shield; without enough of them the streak starts over and none are spent.
export function nextStreak({ lastSweep, now, streak = 0, shields = 0 }) {
  if (!lastSweep) return { streak: 1, shieldsUsed: 0 };
  const missed = Math.max(0, Math.floor((now - lastSweep) / DAY) - 1);
  if (missed === 0) return { streak: streak + 1, shieldsUsed: 0 };
  if (missed <= shields) return { streak: streak + 1, shieldsUsed: missed };
  return { streak: 1, shieldsUsed: 0 };
}
