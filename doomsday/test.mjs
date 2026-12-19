import { solve, reference, daysInMonth, yearShift, oddEleven } from './doomsday.js';
let n = 0;
for (let y = 1600; y <= 2399; y++) for (let m = 1; m <= 12; m++) for (let d = 1; d <= daysInMonth(m, y); d++) {
  n++;
  if (solve(y, m, d).weekday !== reference(y, m, d)) { console.log('FAIL', y, m, d); process.exit(1); }
}
for (let yy = 0; yy < 100; yy++) if (yearShift(yy).shift !== oddEleven(yy).shift) { console.log('ODD11 FAIL', yy); process.exit(1); }
console.log('ok', n, 'dates; odd+11 matches 12s for all 100 years');
