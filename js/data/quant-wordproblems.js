/* ==========================================================================
   quant-wordproblems.js — Module: Advanced Mixed Word Problems (168–170).
   Elite items that fuse ≥ 2–3 concepts and reward structure recognition
   over arithmetic — ETS Quantitative Reasoning style.
   ========================================================================== */

"use strict";

QUANT.wordproblems = {
  id:"wordproblems",
  title:"Advanced Mixed Word Problems",
  icon:"target",
  blurb:"The hardest tier: 168–170 questions that combine sets, ratios, percentages, probability, statistics and counting. Decide which tool applies, expose the hidden relationship, compute as little as possible.",

  lessons:[
    { id:"strategy", title:"Reasoning Over Arithmetic", minutes:5, html:`
      <p>Elite GRE Quant rarely rewards the fastest calculator; it rewards the person who sees the <b>structure</b> first. Before computing, ask three questions:</p>
      <ul class="lesson-list">
        <li><b>What is really being asked?</b> Translate "exactly one", "more women than men", "net change" into set or counting language before touching numbers.</li>
        <li><b>Is the complement easier?</b> "At least one" almost always means 1 − P(none). "Not adjacent" means all − adjacent.</li>
        <li><b>Can I bound instead of solve?</b> In Quantitative Comparison you often only need the <i>sign</i> of a difference, not its value.</li>
      </ul>
      <div class="callout"><b>Distractors are diagnoses.</b> On these problems each wrong option is a specific error — forgot the overlap, reversed a ratio, used the wrong denominator, treated draws as independent, averaged unequal groups. If your answer matches one of those, re-read the setup.</div>` }
  ],

  questions:[
    SC("Mixed · Sets + Probability · Hard",
      `In a class of 200, exactly 120 study French and exactly 90 study Spanish; 40 study both. One student is chosen at random. What is the probability the student studies <b>exactly one</b> of the two languages?`,
      [{t:"13/20"},
       {t:"17/20",why:"17/20 is P(at least one) = 170/200; it still counts the 40 who study both."},
       {t:"11/20",why:"Uses 120−90 or a miscount of only-French/only-Spanish; the two exclusive groups are 80 and 50."},
       {t:"1/5",why:"40/200 is P(both), the opposite of what is asked."}],
      0,
      { main:`Only-French = 120 − 40 = 80; only-Spanish = 90 − 40 = 50; exactly one = 130. P = 130/200 = <b>13/20</b>.`,
        faster:`Exactly one = union − both = 170 − 40 = 130, then ÷ 200.`,
        trap:`Reporting the union (170) as "exactly one" — the union includes the 40 who study both.` }),

    NE("Mixed · Ratio + Weighted Average · Medium",
      `In a class the ratio of boys to girls is 3 : 2. The boys average 72 on a test and the girls average 82. What is the average score of the <b>whole class</b>? Enter a number.`,
      76,
      { main:`Weight by group size, not by 2: class average = (3·72 + 2·82)/(3+2) = (216 + 164)/5 = 380/5 = <b>76</b>.`,
        trick:`Weighted average leans toward the larger group — with more boys, the mean sits below the midpoint 77.`,
        trap:`Taking the plain average (72+82)/2 = 77, which ignores that boys outnumber girls.` }),

    NE("Mixed · Mixtures / Weighted Average · Hard",
      `40 liters of a 25% acid solution are mixed with some volume of a 50% acid solution to produce a 30% acid solution. How many liters of the 50% solution are added? Enter a number.`,
      10,
      { main:`Acid balance: 0.25(40) + 0.50x = 0.30(40 + x) → 10 + 0.5x = 12 + 0.3x → 0.2x = 2 → x = <b>10</b>.`,
        faster:`Alligation: distances 30−25 = 5 and 50−30 = 20 give ratio 20 : 5 = 4 : 1 (weak : strong), so strong = 40/4 = 10.`,
        trap:`Averaging concentrations (25 and 50 → 37.5%) ignores that the volumes differ.` }),

    SC("Mixed · Combinations + Probability · Hard",
      `A 3-person committee is chosen at random from 4 men and 3 women. What is the probability the committee has <b>more women than men</b>?`,
      [{t:"13/35"},
       {t:"12/35",why:"Counts only the 'exactly 2 women' case and forgets the all-women committee."},
       {t:"1/35",why:"Only the all-women committee; 'more women than men' also includes 2 women and 1 man."},
       {t:"22/35",why:"This is the complement (men ≥ women), i.e. 1 minus the answer."}],
      0,
      { main:`"More women than men" on a 3-seat committee means 2 or 3 women. 2W1M: 3C2·4C1 = 3·4 = 12; 3W: 3C3 = 1. Favorable = 13 of 7C3 = 35. P = <b>13/35</b>.`,
        trick:`Translate "more women than men" into the women-count cases (2 or 3) before counting.`,
        trap:`Stopping at "exactly 2 women" (12) and forgetting the all-women committee.` }),

    NE("Mixed · Three-Set + Percent · Elite",
      `Of 500 households, 60% subscribe to magazine A, 50% to B and 40% to C. Overlaps: 30% subscribe to A and B, 20% to B and C, 25% to A and C, and 15% to all three. How many households subscribe to <b>none</b> of the three? Enter a number.`,
      50,
      { main:`Union % = 60+50+40 − 30−20−25 + 15 = 150 − 75 + 15 = 90%. None = 10% of 500 = <b>50</b> households.`,
        faster:`Keep everything in percent until the last step, then take 10% of 500 once.`,
        trap:`Dropping the +15% triple correction gives 75% and the wrong "none" — the all-three group must be added back.` }),

    QC("Mixed · Successive Percent Change · Elite",
      `A stock's price first rises 20% and then falls 25% from its new value.` +
      qcStem(`The final price of the stock`, `The original price of the stock`),
      1,
      { main:`Final = P × 1.20 × 0.75 = 0.90P, a net 10% loss. Quantity B (P) is greater.`,
        trick:`Chain the multipliers: 1.20 × 0.75 = 0.90 < 1, so there is a net decline regardless of P.`,
        trap:`Adding +20% and −25% to conclude "−5%" — percentages apply to different bases, so they don't simply add.` }),

    NE("Mixed · Averages / Overlap · Hard",
      `The average of 15 numbers is 60. The average of the first 7 is 55, and the average of the last 7 is 62. What is the <b>8th</b> number? Enter a number.`,
      81,
      { main:`Total = 15·60 = 900. First 7 sum = 385, last 7 sum = 434, and these two groups don't overlap. 8th = 900 − 385 − 434 = <b>81</b>.`,
        trick:`Convert every average to a sum immediately; the middle term is whatever the grand total has left over.`,
        trap:`Assuming the 8th number equals the overall average (60) — the two halves pull it well above.` }),

    SC("Mixed · Probability Complement · Hard",
      `A fair coin is tossed 4 times. What is the probability of getting <b>at least one head</b>?`,
      [{t:"15/16"},
       {t:"1/2",why:"The chance of a head on a single toss, not across four tosses."},
       {t:"1/16",why:"That is P(no heads) = (1/2)⁴ — the complement of the answer."},
       {t:"4/16",why:"Counts only 'exactly one head'; 'at least one' spans one through four heads."}],
      0,
      { main:`P(at least one head) = 1 − P(no heads) = 1 − (1/2)⁴ = 1 − 1/16 = <b>15/16</b>.`,
        faster:`"At least one" → 1 minus the single easy case (all tails).`,
        trap:`Summing exactly-one-through-four by hand invites error; the complement is one step.` }),

    MC("Mixed · Ratio + Sets · Elite",
      `In a group of 140 people, the numbers who like <b>only tea</b>, <b>only coffee</b>, and <b>both</b> are in the ratio 5 : 4 : 3, and 20 people like neither drink. <i>Select all statements that must be true.</i>`,
      [{t:"30 people like both drinks"},
       {t:"90 people like tea in total", why:"Tea drinkers = only-tea (50) + both (30) = 80, not 90."},
       {t:"Exactly one drink is liked by 90 people"},
       {t:"120 people like at least one of the drinks"}],
      [0,2,3],
      { main:`Let the parts be 5k, 4k, 3k. Then 5k+4k+3k+20 = 140 → 12k = 120 → k = 10. So only-tea = 50, only-coffee = 40, both = 30. Both = 30 ✓. Exactly one = 50+40 = 90 ✓. At least one = 120 ✓. Total tea = 50+30 = 80, so "90 like tea" is false.`,
        trick:`Solve for the single unit k from the "neither" equation, then read every group off the ratio.`,
        trap:`Counting "tea" as only-tea (50) or as the ratio part (5k); total tea includes the "both" group.` }),

    SC("Mixed · Statistics / Structure · Elite",
      `A set of 5 <b>distinct positive integers</b> has an average of 10. What is the greatest possible value of the <b>median</b>?`,
      [{t:"14"},
       {t:"16",why:"Median 16 forces at least 1+2+16+17+18 = 54 > 50; it exceeds the fixed total."},
       {t:"10",why:"10 is the mean; the median can exceed it by pushing the two smallest values down."},
       {t:"12",why:"Achievable but not maximal — the two smallest can be as low as 1 and 2, freeing the median higher."}],
      0,
      { main:`The five integers sum to 50. To maximize the median (3rd value), minimize the two below it (1, 2) and keep the two above it as small as allowed (median+1, median+2): 1+2+m+(m+1)+(m+2) = 3m+6 ≤ 50 → m ≤ 14.67, so m = <b>14</b> (e.g. 1, 2, 14, 15, 18).`,
        trick:`Fix the total, then squeeze every other term to its extreme to free the target term.`,
        trap:`Assuming the median can't exceed the mean — with a fixed sum, an asymmetric spread pushes the median above 10.` })
  ]
};
