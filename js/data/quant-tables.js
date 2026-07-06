/* ==========================================================================
   quant-tables.js — Module: GRE Tables & Data Interpretation.
   One lesson + a data-interpretation bank built on shared tables.
   ========================================================================== */

"use strict";

/* Shared tables — defined once, reused across questions (no markup duplication). */
const T_DEPT = `
<table class="data-table"><caption>Employees by department and commute mode</caption>
<thead><tr><th></th><th>Car</th><th>Transit</th><th>Total</th></tr></thead>
<tbody>
<tr><td><b>Sales</b></td><td>60</td><td>40</td><td>100</td></tr>
<tr><td><b>Engineering</b></td><td>50</td><td>70</td><td>120</td></tr>
<tr><td><b>Operations</b></td><td>30</td><td>50</td><td>80</td></tr>
<tr><td><b>Total</b></td><td>140</td><td>160</td><td>300</td></tr>
</tbody></table>`;

const T_FREQ = `
<table class="data-table"><caption>Quiz scores of 40 students</caption>
<thead><tr><th>Score range</th><th>Frequency</th></tr></thead>
<tbody>
<tr><td>0–4</td><td>4</td></tr>
<tr><td>5–9</td><td>10</td></tr>
<tr><td>10–14</td><td>14</td></tr>
<tr><td>15–19</td><td>?</td></tr>
<tr><td>20–24</td><td>4</td></tr>
<tr><td><b>Total</b></td><td><b>40</b></td></tr>
</tbody></table>`;

QUANT.tables = {
  id:"tables",
  title:"GRE Tables & Data Interpretation",
  icon:"table-2",
  blurb:"Read frequency, contingency, cross and two-way tables with confidence — totals, missing values, percentages and ratios, in the style of official ETS Data Interpretation sets.",

  lessons:[
    { id:"reading", title:"Reading GRE Tables", minutes:8, html:`
      <p>Data Interpretation questions are not hard arithmetic — they are hard <b>reading</b>. Almost every mistake is a wrong denominator or a confused row-vs-column. Slow down for three seconds and label the table before touching the options.</p>
      <h4>Anatomy of a two-way (contingency) table</h4>
      <p>A <b>two-way table</b> cross-classifies each item by two variables. The margins (the "Total" row and column) are your best friends — they let you recover any missing cell and check your work.</p>
      ${T_DEPT}
      <ul class="lesson-list">
        <li><b>Cell</b> — one combination, e.g. Engineering + Car = 50.</li>
        <li><b>Row total</b> — everyone in that row (Engineering = 120).</li>
        <li><b>Column total</b> — everyone in that column (Car = 140).</li>
        <li><b>Grand total</b> — the bottom-right corner (300).</li>
      </ul>
      <div class="callout"><b>The denominator decides everything.</b> "What fraction of engineers drive?" → divide by the <i>row</i> total (120). "What fraction of drivers are engineers?" → divide by the <i>column</i> total (140). Same cell (50), different question, different answer.</div>
      <h4>Missing values</h4>
      <p>If a cell or frequency is blank, the totals give it away instantly:</p>
      ${T_FREQ}
      <div class="formula">missing = Total − (sum of the known parts) = 40 − (4+10+14+4) = 8</div>
      <h4>Percentages &amp; ratios</h4>
      <ul class="lesson-list">
        <li><b>Percent of total</b> = cell ÷ grand total × 100.</li>
        <li><b>Ratio</b> A : B keeps the two counts side by side, then divide out the common factor (30 : 40 = 3 : 4).</li>
        <li>A <b>row percentage</b> and a <b>column percentage</b> for the same cell are usually different — always re-read which one is asked.</li>
      </ul>` }
  ],

  questions:[
    NE("Tables · Read a cell · Easy",
      `${T_DEPT}<p>How many employees in total commute by <b>transit</b>? Enter a number.</p>`,
      160,
      { main:`Read the "Transit" column total directly: <b>160</b> (= 40 + 70 + 50).`,
        trap:`Reading across a row instead of down the column — the question asks for the column total.` }),

    SC("Tables · Row fraction · Medium",
      `${T_DEPT}<p>What fraction of the <b>Engineering</b> department commutes by car?</p>`,
      [{t:"5/12"},{t:"50/140",why:"140 is the total number of car users, not the Engineering headcount."},
       {t:"1/6",why:"50/300 divides by the grand total; the question conditions on Engineering only."},
       {t:"5/7",why:"This inverts the ratio; car users are 50 of the 120 engineers, not 120 of 140."}],
      0,
      { main:`Condition on the Engineering row (120 people). Car users there = 50, so the fraction is 50/120 = <b>5/12</b>.`,
        trick:`"Of the engineers" → divide by the Engineering row total (120), not the car column (140) or the grand total (300).`,
        trap:`Row-vs-column confusion — the single most common Data Interpretation error.` }),

    NE("Tables · Percent of total · Medium",
      `${T_DEPT}<p>What percent of all employees work in <b>Sales</b>? Round to the nearest whole percent.</p>`,
      33,
      { main:`Sales = 100 of 300, so 100/300 = 33.3% ≈ <b>33%</b>.`,
        trap:`Dividing by a column total instead of the grand total (300).` , tol:0.6 }),

    SC("Tables · Ratio · Hard",
      `${T_DEPT}<p>What is the ratio of <b>car users in Operations</b> to <b>transit users in Sales</b>?</p>`,
      [{t:"3 : 4"},{t:"4 : 3",why:"This reverses the order given (Operations-car first, then Sales-transit)."},
       {t:"3 : 5",why:"5 would be Operations transit (50); the question asks for Sales transit (40)."},
       {t:"30 : 50",why:"Not fully reduced, and 50 is the wrong cell (Sales transit is 40)."}],
      0,
      { main:`Operations car = 30, Sales transit = 40. Ratio = 30 : 40 = <b>3 : 4</b>.`,
        trap:`Grabbing the wrong cell — track both the department (row) and the mode (column) for each quantity.` }),

    SC("Tables · Column percentage · Hard",
      `${T_DEPT}<p>Among employees who commute by <b>car</b>, approximately what percent work in <b>Engineering</b>?</p>`,
      [{t:"≈ 36%"},{t:"≈ 42%",why:"50/120 is the share of engineers who drive, not the share of drivers who are engineers."},
       {t:"≈ 17%",why:"50/300 divides by the grand total; the question conditions on car users (140)."},
       {t:"≈ 31%",why:"This would use 140/… incorrectly; the numerator is the 50 engineers who drive."}],
      0,
      { main:`Condition on car users (column total 140). Engineering car users = 50, so 50/140 = 35.7% ≈ <b>36%</b>.`,
        trick:`"Among car users" fixes the denominator at the car column total, 140.`,
        trap:`Swapping to the row total (120) gives 42% — a classic row/column trap.` }),

    NE("Tables · Missing frequency · Medium",
      `${T_FREQ}<p>What is the missing frequency for the <b>15–19</b> score range? Enter a number.</p>`,
      8,
      { main:`Missing = 40 − (4 + 10 + 14 + 4) = 40 − 32 = <b>8</b>.`,
        faster:`Sum the known rows once (32) and subtract from the given total (40).`,
        trap:`Assuming the blank is zero or averaging the others — the grand total pins it exactly.` }),

    SC("Tables · Cumulative fraction · Medium",
      `${T_FREQ}<p>Given the missing 15–19 frequency is 8, what fraction of students scored <b>15 or higher</b>?</p>`,
      [{t:"3/10"},{t:"1/5",why:"This counts only the 20–24 group (4/40); it omits the 8 students in 15–19."},
       {t:"1/2",why:"Half would be 20 students; only 12 scored 15 or higher."},
       {t:"7/10",why:"7/10 is the fraction scoring <i>below</i> 15, the complement."}],
      0,
      { main:`Scores ≥ 15 come from 15–19 (8) and 20–24 (4): 12 of 40 = 12/40 = <b>3/10</b>.`,
        faster:`Complement check: below 15 is 4+10+14 = 28, so ≥15 is 40−28 = 12. ✓` }),

    SC("Tables · Modal & median class · Hard",
      `${T_FREQ}<p>With the 15–19 frequency equal to 8, which score range contains <b>both</b> the modal class and the median?</p>`,
      [{t:"10–14"},{t:"15–19",why:"15–19 has 8 students — neither the largest group nor where the middle value falls."},
       {t:"5–9",why:"Its cumulative count reaches only 14, short of the 20th student."},
       {t:"20–24",why:"This is the top range with just 4 students; the middle of the data is far below it."}],
      0,
      { main:`Modal class = largest frequency = 14 → <b>10–14</b>. For the median, the 20th and 21st students fall in the cumulative band 15–28, which is the <b>10–14</b> class. Both land in 10–14.`,
        trick:`Build a running (cumulative) total: 4, 14, 28, 36, 40. The median position (20th–21st of 40) sits wherever the cumulative count first passes 20.`,
        trap:`Reading the median as a score value rather than locating the median <i>class</i> via cumulative counts.` }),

    QC("Tables · Compare two rates · 170-Level",
      `${T_DEPT}` +
      qcStem(`The fraction of the <b>Sales</b> department that uses transit`,
             `The fraction of the <b>Operations</b> department that uses transit`),
      1,
      { main:`Sales transit = 40/100 = 0.40. Operations transit = 50/80 = 0.625. Quantity B (0.625) is greater.`,
        faster:`Compare with cross-multiplication: 40×80 = 3200 vs 50×100 = 5000; the larger product marks the larger fraction (Operations).`,
        trap:`Comparing raw cell counts (40 vs 50) instead of the within-department rates — the departments have different sizes.` }),

    NE("Tables · Overall percent · Hard",
      `${T_DEPT}<p>What percent of all 300 employees commute by <b>car</b>? Round to the nearest whole percent.</p>`,
      47,
      { main:`Car users = 140 of 300 → 140/300 = 46.7% ≈ <b>47%</b>.`,
        trap:`Averaging the three departments' car rates (60%, 42%, 38%) gives ≈47% here by luck, but averaging rates of unequal groups is generally wrong — always use totals.`, tol:0.6 }),

    SC("Tables · Two-way reasoning · Hard",
      `${T_DEPT}<p>If 10 Engineering employees switch from transit to car, the Engineering car-commuter percentage becomes closest to:</p>`,
      [{t:"50%"},{t:"42%",why:"42% is the original 50/120; the switch changes the numerator to 60."},
       {t:"58%",why:"This overshoots — 60/120 = 50%, not 58%."},
       {t:"60%",why:"60 is the new car count, but it is out of 120 engineers, giving 50%, not 60%."}],
      0,
      { main:`The Engineering total stays 120 (people only switch mode). New car count = 50 + 10 = 60, so 60/120 = <b>50%</b>.`,
        trick:`Switching modes moves counts <i>within</i> a row, so the row total (120) is unchanged — only the numerator moves.`,
        trap:`Changing the denominator; no one left Engineering, so 120 is fixed.` }),

    NE("Tables · Combined groups · 170-Level",
      `${T_DEPT}<p>What is the positive difference between the number of <b>transit</b> users and the number of <b>car</b> users, across all departments? Enter a number.</p>`,
      20,
      { main:`Transit total = 160, car total = 140. Difference = 160 − 140 = <b>20</b>.`,
        faster:`Read the two column totals and subtract — no need to sum the individual cells.` })
  ]
};
