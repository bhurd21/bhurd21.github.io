// Lesson content. Each lesson: title, blurb, html, and an optional drill to practice.
export const LESSONS = [
{
 title: 'The big picture', blurb: 'Why Doomsday, and the 4 steps', drill: null,
 html: `
<p>Doomsday (John Conway) is a method for finding the weekday of any date in your head. You memorize one date per month, and everything else is small arithmetic mod 7. Practiced people do a date in 2 to 5 seconds.</p>
<p>The idea: in any year, a set of easy dates (4/4, 6/6, 8/8, the last day of February, and a few more) all land on the same weekday. That weekday is the year's <b>doomsday</b>. Count from the nearest of those dates to the one you want, then add the year's doomsday.</p>
<ol>
<li><b>Month doomsday date</b>: a date in your month that falls on the year's doomsday weekday.</li>
<li><b>Count</b> from that date to your date, mod 7. This is the date offset.</li>
<li><b>Century anchor</b>: a weekday for the century.</li>
<li><b>Year shift</b>: from the last 2 digits.</li>
</ol>
<div class="eq">weekday = (date − month doomsday date) + year doomsday
year doomsday = century anchor + year shift</div>
<p>Steps 1 and 3 are short tables you memorize. Step 2 is counting. Step 4 is a quick calculation.</p>
<p>Doing the offset first means that for years you already know (like the current one), steps 3 and 4 go away: offset + the year's doomsday is the answer.</p>`
},
{
 title: 'Weekdays mod 7', blurb: 'The only math you need', drill: null,
 html: `
<table><tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>
<tr><td class="n">0</td><td class="n">1</td><td class="n">2</td><td class="n">3</td><td class="n">4</td><td class="n">5</td><td class="n">6</td></tr></table>
<p>"Mod 7" means wrap around after 6. Fri + 3 = 5 + 3 = 8 → 1 = Mon. Mon − 2 = −1 → 6 = Sat.</p>
<p>Counting backward works the same way. Mar 14 is a doomsday, and Mar 10 is 4 days earlier: doomsday − 4, which is the same as doomsday + 3.</p>
<p><b>Throw away sevens as early as possible.</b> Keep every intermediate number small.</p>
<p>A normal year is 365 days = 52 weeks + 1 day, so a given date moves forward one weekday each year. A leap year is 366 = 52 weeks + 2, so it moves two. The year shift step comes from this.</p>`
},
{
 title: 'Month doomsdays', blurb: 'Memorize 12 dates', drill: null,
 html: `
<p>In any year, these dates all fall on the <b>same weekday</b>, called the year's doomsday.</p>
<table>
<tr><th>Month</th><th>Date</th><th>Hook</th></tr>
<tr><td>Apr, Jun, Aug, Oct, Dec</td><td class="n">4, 6, 8, 10, 12</td><td>Doubles: 4/4, 6/6, 8/8, 10/10, 12/12</td></tr>
<tr><td>May, Sep</td><td class="n">9, 5</td><td>5/9 and 9/5 (9-to-5)</td></tr>
<tr><td>Jul, Nov</td><td class="n">11, 7</td><td>7/11 and 11/7 (7-Eleven)</td></tr>
<tr><td>Mar</td><td class="n">14</td><td>Pi day. Also "Mar 0" = last day of Feb</td></tr>
<tr><td>Feb</td><td class="n">28 (leap: 29)</td><td>Last day of the month</td></tr>
<tr><td>Jan</td><td class="n">3 (leap: 4)</td><td>3 normally, 4 in a leap year</td></tr>
</table>
<h2>Jan to Mar</h2>
<p>The leap day is the last day of February, so it can't affect March onward. Only Jan and Feb shift in a leap year.</p>
<ul>
<li><b>Last day of Feb is always a doomsday</b> (28 or 29). It is 14 days before Mar 14, which is why it's also called "Mar 0".</li>
<li><b>Jan 3</b> is 56 days (8 weeks) before Feb 28. In a leap year Feb has one more day, so start one later: <b>Jan 4</b> to Feb 29 is also 56 days.</li>
</ul>
<h2>Why these dates match</h2>
<div class="eq">Apr 4 → Jun 6   = 63 days = 9 weeks
Jun 6 → Aug 8   = 63 days
Aug 8 → Oct 10  = 63 days
Oct 10 → Dec 12 = 63 days
May 9 → Sep 5   = 119 days = 17 weeks
Jul 11 → Nov 7  = 119 days
Mar 14 → Apr 4  = 21 days</div>`
},
{
 title: 'Century anchors', blurb: 'Tue · Sun · Fri · Wed', drill: null,
 html: `
<table>
<tr><th>1600s</th><th>1700s</th><th>1800s</th><th>1900s</th><th>2000s</th><th>2100s</th><th>2200s</th><th>2300s</th></tr>
<tr><td class="n">Tue</td><td class="n">Sun</td><td class="n">Fri</td><td class="n">Wed</td><td class="n">Tue</td><td class="n">Sun</td><td class="n">Fri</td><td class="n">Wed</td></tr>
<tr><td class="n">2</td><td class="n">0</td><td class="n">5</td><td class="n">3</td><td class="n">2</td><td class="n">0</td><td class="n">5</td><td class="n">3</td></tr>
</table>
<p>The anchor is the doomsday of the century's 00 year. 1900's doomsday was Wednesday, so 4/4/1900, 6/6/1900 and the rest were all Wednesdays.</p>
<p>The cycle is <b>Tue → Sun → Fri → Wed</b>, repeating every 400 years. Take the first two digits mod 4: 0 → Tue, 1 → Sun, 2 → Fri, 3 → Wed.</p>
<p><b>Why 400:</b> 400 Gregorian years = 146,097 days = exactly 20,871 weeks, so the calendar repeats. Each ordinary century is 5 weekdays past the previous one, which gives Tue → Sun → Fri → Wed; the century that includes a 400-year leap (2300s → 2400s) gets one more day, which brings it back to Tue.</p>
<div class="tip">Learn 1900s (Wed) and 2000s (Tue) first. Going back from 2000: Tue, Wed, Fri, Sun.</div>`
},
{
 title: 'The year shift', blurb: 'Odd + 11', drill: null,
 html: `
<p>The shift is how many weekdays the doomsday has moved since the century's 00 year. 1900's doomsday is Wednesday; by 1987 it has moved 3 days, to Saturday.</p>
<p>Take the last two digits of the year, <code>yy</code>.</p>
<ol>
<li>If it's <b>odd</b>, add 11. If even, skip.</li>
<li><b>Halve</b> it.</li>
<li>If the result is <b>odd</b>, add 11. If even, skip.</li>
<li>Mod 7. The shift is <b>7 − that</b> (0 stays 0).</li>
</ol>
<h2>Examples</h2>
<div class="eq">'87   odd → +11 = 98 → ÷2 = 49 → odd → +11 = 60 → mod 7 = 4 → 7−4 = 3
'30   even → ÷2 = 15 → odd → +11 = 26 → mod 7 = 5 → 7−5 = 2
'28   even → ÷2 = 14 → even, skip → mod 7 = 0 → 0
'00   → 0 → 0</div>
<h2>Even years</h2>
<ul>
<li><b>Multiple of 4</b> ('28, '48): the half is even, so there are no add-11s. Just halve, mod 7, flip. '48 → 24 → 3 → 4.</li>
<li><b>2 more than a multiple of 4</b> ('30, '14): the half is odd, so the second +11 fires.</li>
</ul>
<h2>Then the year's doomsday</h2>
<div class="eq">doomsday = century anchor + shift   (mod 7)
1830:  Fri (5) + 2 = 7 → 0 → Sunday</div>
<h2>Years to know by heart</h2>
<div class="eq">2025 → Fri 5
2026 → Sat 6
2027 → Sun 0 (or 7)</div>
<p>With these memorized, any date near now is just the date offset plus the year's number.</p>
<h2>Why it works</h2>
<p>Each year moves the doomsday forward 1 weekday, plus 1 extra per leap year passed, so the shift is yy + ⌊yy/4⌋ mod 7. The odd+11 steps are a rearrangement of that sum. Halving works mod 7 once the number is even, and +11 (= 7 + 4) makes an odd number even while adding the correction for the leftover years. Both give the same answer for all 100 values of yy.</p>`
},
{
 title: 'Put it together', blurb: 'Worked examples + calculator', drill: 'full', calc: true,
 html: `
<h2>April 6, 1830</h2>
<div class="card worked" data-date="1830-4-6"></div>
<h2>December 25, 1987</h2>
<div class="card worked" data-date="1987-12-25"></div>
<h2>January 20, 2024 (leap year)</h2>
<div class="card worked" data-date="2024-1-20"></div>
<h2>July 4, 2026</h2>
<div class="card worked" data-date="2026-7-4"></div>
<h2>Try any date</h2>
<div class="card" id="calc"></div>`
}
];
