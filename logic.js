export const MAX_TRIES = 3;
const PAD = 0.02; // slack for small fingers

export function isHit(x, y, [bx, by, bw, bh]) {
  return x >= bx - PAD && x <= bx + bw + PAD && y >= by - PAD && y <= by + bh + PAD;
}

export function judgeTap(tries, x, y, box) {
  if (isHit(x, y, box)) return { tries, result: 'won' };
  return { tries: tries - 1, result: tries <= 1 ? 'lost' : null };
}

export const nextIndex = (i, count) => (i + 1) % count;

// Pictures take turns; each visit asks for the next object in that picture.
export function targetFor(round, scenes) {
  const { targets } = scenes[round % scenes.length];
  return targets[Math.floor(round / scenes.length) % targets.length];
}
