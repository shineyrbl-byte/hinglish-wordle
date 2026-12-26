// Guess the five-letter Hinglish word in six tries.
import { WORDS } from './words.js';
export { WORDS };
export const TRIES = 6, KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
// 2 right place, 1 in the word, 0 not there. Each letter of the answer is used only once.
export function mark(guess, word) { const o = Array(5).fill(0), left = {}; for (let i = 0; i < 5; i++) if (guess[i] === word[i]) o[i] = 2; else left[word[i]] = (left[word[i]] ?? 0) + 1; for (let i = 0; i < 5; i++) if (!o[i] && left[guess[i]] > 0) { o[i] = 1; left[guess[i]]--; } return o; }
export const day = (d = new Date()) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 11, 26)) / 864e5);
// A fixed shuffle, so that everybody gets the same word on the same day.
export const today = (n) => { const N = WORDS.length; let x = 91; const l = WORDS.map((_, i) => i); for (let i = N - 1; i > 0; i--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; const j = (x >>> 8) % (i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l[((n % N) + N) % N]; };
export const newGame = (i) => ({ i, word: WORDS[i][0], hint: WORDS[i][1], tries: [], end: null });
// Hinglish has no official spelling, so any five letters count, as long as there is a vowel and they are not all the same.
export const fair = (w) => /^[a-z]{5}$/.test(w) && /[aeiou]/.test(w) && new Set(w).size > 1;
export function guess(g, w) { if (g.end || !fair(w) || g.tries.includes(w)) return null; g.tries.push(w); if (w === g.word) g.end = 'won'; else if (g.tries.length === TRIES) g.end = 'lost'; return mark(w, g.word); }
export function letters(g) { const o = {}; for (const t of g.tries) mark(t, g.word).forEach((m, i) => { o[t[i]] = Math.max(o[t[i]] ?? 0, m); }); return o; }
export const picture = (g, title) => `${title} ${g.end === 'won' ? g.tries.length : 'X'}/${TRIES}\n${g.tries.map((t) => mark(t, g.word).map((m) => ['⬜', '🟨', '🟩'][m]).join('')).join('\n')}`;
export const PRAISE = ['Impossible. Did you look?', 'Kya baat hai!', 'Wah! Very good.', 'Good, good.', 'It worked in the end.', 'Phew. That was close.'];
