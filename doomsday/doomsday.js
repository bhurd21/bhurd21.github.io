// Pure Doomsday-rule math. No DOM here so node can test it.
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const mod7 = (n) => ((n % 7) + 7) % 7;
export const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

const MONTH_LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const daysInMonth = (m, y) => (m === 2 && isLeap(y) ? 29 : MONTH_LENGTHS[m - 1]);

// Century anchor: 1600s Tue, 1700s Sun, 1800s Fri, 1900s Wed, 2000s Tue ... (400-year cycle)
export const centuryAnchor = (y) => [2, 0, 5, 3][Math.floor(y / 100) % 4];

// The "12s" method on the last two digits.
export function yearShift(yy) {
  const a = Math.floor(yy / 12);
  const b = yy % 12;
  const c = Math.floor(b / 4);
  return { a, b, c, shift: mod7(a + b + c) };
}

// The "odd + 11" method: same answer, fewer moving parts.
export function oddEleven(yy) {
  const steps = [yy];
  let t = yy;
  if (t % 2) { t += 11; steps.push(t); }
  t /= 2; steps.push(t);
  if (t % 2) { t += 11; steps.push(t); }
  const r = t % 7;
  return { steps, t, r, shift: mod7(-r) };
}

// The date (day-of-month) that is a doomsday in month m (1-12).
export function monthDoomsday(m, y) {
  const leap = isLeap(y);
  return [leap ? 4 : 3, leap ? 29 : 28, 14, 4, 9, 6, 11, 8, 5, 10, 7, 12][m - 1];
}

export function solve(y, m, d) {
  const anchor = centuryAnchor(y);
  const yy = y % 100;
  const ys = yearShift(yy);
  const doomsday = mod7(anchor + ys.shift);
  const mdd = monthDoomsday(m, y);
  const diff = d - mdd;
  const weekday = mod7(doomsday + diff);
  return { y, m, d, yy, anchor, ys, odd: oddEleven(yy), doomsday, mdd, diff, weekday, leap: isLeap(y) };
}

// Reference implementation, only for tests / sanity checks.
export const reference = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
