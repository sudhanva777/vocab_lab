/* ==========================================================================
   quant-permcomb.js — Module: GRE Permutations & Combinations.
   Four lessons + a counting bank of increasing difficulty.
   ========================================================================== */

"use strict";

QUANT.permcomb = {
  id:"permcomb",
  title:"GRE Permutations & Combinations",
  icon:"shuffle",
  blurb:"The counting toolkit: fundamental counting principle, factorials, permutations (with/without repetition, circular, identical objects), combinations with restrictions, committees and probability applications.",

  lessons:[
    { id:"fcp", title:"Counting Principle & Factorials", minutes:6, html:`
      <p>The <b>Fundamental Counting Principle</b> is the engine behind everything here: if one choice has <i>m</i> options and an independent next choice has <i>n</i> options, together they have <b>m × n</b> outcomes. Multiply the stages.</p>
      <div class="formula">outcomes = (stage 1) × (stage 2) × … × (stage k)</div>
      <p>A <b>factorial</b> counts the arrangements of distinct objects: n! = n × (n−1) × … × 2 × 1, and 0! = 1.</p>
      <table class="data-table"><thead><tr><th>n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
      <tbody><tr><td><b>n!</b></td><td>1</td><td>1</td><td>2</td><td>6</td><td>24</td><td>120</td><td>720</td></tr></tbody></table>
      <div class="callout"><b>Decide the question first:</b> does <b>order matter</b>? "Arrange / rank / seat / a code" → order matters (permutation). "Choose / select / a group / a committee" → order does not (combination).</div>` },

    { id:"perm", title:"Permutations", minutes:8, html:`
      <p>A <b>permutation</b> arranges objects when order matters. Choosing and ordering r of n distinct objects:</p>
      <div class="formula">ⁿPᵣ = n! / (n − r)! = n × (n−1) × … × (n − r + 1)</div>
      <ul class="lesson-list">
        <li><b>With repetition allowed</b> (e.g. digits in a PIN): each of the r slots has n choices → <b>nʳ</b>.</li>
        <li><b>Identical objects</b>: divide by the factorial of each repeated group. Arrangements of the letters of <i>LEVEL</i> = 5! / (2! · 2!) = <b>30</b> (two L's, two E's).</li>
        <li><b>Circular</b> arrangements: fix one seat to kill rotations → <b>(n − 1)!</b> ways around a round table.</li>
      </ul>
      <div class="callout"><b>Block trick.</b> If certain items must stay together, tie them into one "super-item," arrange the blocks, then multiply by the internal arrangements of the block. Items that must stay <i>apart</i>: count the complement (together) and subtract from the total.</div>` },

    { id:"comb", title:"Combinations, Restrictions & Committees", minutes:8, html:`
      <p>A <b>combination</b> selects a group when order does <b>not</b> matter:</p>
      <div class="formula">ⁿCᵣ = n! / (r! · (n − r)!) &nbsp;&nbsp;→&nbsp;&nbsp; ⁿCᵣ = ⁿCₙ₋ᵣ</div>
      <p>The symmetry ⁿCᵣ = ⁿCₙ₋ᵣ (choosing r to include = choosing n−r to leave out) saves real time: 10C7 = 10C3 = 120.</p>
      <ul class="lesson-list">
        <li><b>Restrictions ("exactly k of a type")</b>: multiply the independent choices — pick the required members from each pool separately, then multiply.</li>
        <li><b>"At least" / "at most"</b>: use the <b>complement</b> — total selections minus the forbidden ones is usually far faster than summing cases.</li>
        <li><b>A specific person must be included</b>: seat them first, then choose the rest from those remaining.</li>
      </ul>
      <div class="callout"><b>At-least via complement.</b> "Committee of 3 from 5 men and 4 women with at least one woman" = (all committees) − (all-male committees) = 9C3 − 5C3 = 84 − 10 = <b>74</b>.</div>` },

    { id:"prob", title:"Probability Applications & Mixed Counting", minutes:7, html:`
      <p>Most GRE probability is counting in a ratio: favorable outcomes over total outcomes, with <b>combinations</b> when order is irrelevant.</p>
      <div class="formula">P(event) = favorable outcomes / total outcomes</div>
      <p>Drawing without replacement is a combination ratio. Example — a bag of 5 red and 3 blue, draw 2:</p>
      <div class="formula alt">P(both red) = 5C2 / 8C2 = 10 / 28 = 5/14</div>
      <div class="callout"><b>Grid-path shortcut.</b> Shortest lattice paths that use R rights and U ups number (R+U)! / (R! · U!) — a permutation of identical steps. It turns many "how many routes" problems into a single combination.</div>` }
  ],

  questions:[
    NE("Perm/Comb · Counting principle · Easy",
      `A café offers 4 kinds of bread and 3 kinds of filling. How many different single-bread, single-filling sandwiches are possible? Enter a number.`,
      12,
      { main:`By the counting principle, 4 × 3 = <b>12</b> sandwiches.`,
        trap:`Adding (4 + 3 = 7) instead of multiplying — independent stages multiply.` }),

    NE("Perm/Comb · Factorial · Easy",
      `In how many different orders can 5 distinct books be arranged in a row on a shelf? Enter a number.`,
      120,
      { main:`Arrangements of 5 distinct items = 5! = 5×4×3×2×1 = <b>120</b>.`,
        trick:`"Arrange in a row" = n! for n distinct objects.` }),

    SC("Perm/Comb · Permutation ⁿPᵣ · Medium",
      `Gold, silver and bronze medals are awarded to 3 of 8 runners (no ties). In how many ways can the medals be assigned?`,
      [{t:"336"},{t:"56",why:"56 is 8C3 — that <i>ignores order</i>, but the three medals are distinct, so order matters."},
       {t:"512",why:"8³ allows a runner to win more than one medal (repetition); each medal goes to a different person."},
       {t:"24",why:"That is 8 × 3; the correct product is 8 × 7 × 6."}],
      0,
      { main:`Order matters (medals differ), so ⁸P₃ = 8 × 7 × 6 = <b>336</b>.`,
        trick:`Rank/award/order → permutation. Multiply n down for r factors: 8·7·6.`,
        trap:`Using 8C3 (56): combinations discard order, but a gold ≠ silver ≠ bronze.` }),

    SC("Perm/Comb · Combination ⁿCᵣ · Medium",
      `A team of 3 is to be chosen from 8 employees. In how many ways can the team be formed?`,
      [{t:"56"},{t:"336",why:"336 is ⁸P₃, which counts orderings; a team is unordered."},
       {t:"24",why:"8 × 3 is neither the permutation nor the combination count."},
       {t:"512",why:"8³ allows repetition and order — wrong on both counts for a team."}],
      0,
      { main:`Order does not matter, so ⁸C₃ = 8! / (3!·5!) = (8×7×6)/(3×2×1) = 336/6 = <b>56</b>.`,
        trick:`"Team / group / committee" → combination. Compute the permutation then divide by r! (336 ÷ 6).`,
        trap:`Forgetting to divide by 3! — that is exactly the difference between ⁸P₃ and ⁸C₃.` }),

    NE("Perm/Comb · Identical objects · Medium",
      `How many distinct arrangements can be made using all the letters of the word <b>LEVEL</b>? Enter a number.`,
      30,
      { main:`LEVEL has 5 letters with L twice and E twice: 5! / (2!·2!) = 120 / 4 = <b>30</b>.`,
        trick:`Divide n! by the factorial of each repeated letter's count.`,
        trap:`Using 5! = 120 as if all letters were distinct — the repeated L's and E's create identical duplicates.` }),

    NE("Perm/Comb · With repetition · Medium",
      `How many 3-digit codes can be formed using digits 0–9 if digits <b>may repeat</b> and leading zeros are allowed? Enter a number.`,
      1000,
      { main:`Each of the 3 positions independently has 10 choices: 10 × 10 × 10 = 10³ = <b>1000</b>.`,
        trick:`Repetition allowed with n symbols in r slots → nʳ.`,
        trap:`Using ¹⁰P₃ = 720, which forbids repetition — the problem explicitly allows it.` }),

    SC("Perm/Comb · Circular · Hard",
      `In how many ways can 6 people be seated around a <b>round</b> table, where seatings that differ only by rotation are considered the same?`,
      [{t:"120"},{t:"720",why:"6! = 720 counts a straight-line arrangement; a round table makes rotations identical."},
       {t:"60",why:"That would be 6!/12, over-dividing; only the 6 rotations are identified, so divide by 6."},
       {t:"24",why:"24 = 4!; the correct circular count for 6 people is (6−1)! = 5!."}],
      0,
      { main:`Fix one person to remove rotational duplicates; arrange the other 5: (6−1)! = 5! = <b>120</b>.`,
        trick:`Circular arrangements of n distinct people = (n−1)!.`,
        trap:`Using n! (720) — that treats the round table like a row.` }),

    NE("Perm/Comb · Restriction · Hard",
      `A committee of 4 is chosen from 6 men and 4 women. How many committees contain <b>exactly 2 women</b>? Enter a number.`,
      90,
      { main:`Choose 2 women from 4 and 2 men from 6, independently: 4C2 × 6C2 = 6 × 15 = <b>90</b>.`,
        trick:`"Exactly k of a type" → multiply the separate pools: pick the women, pick the men, multiply.`,
        trap:`Using 10C4 = 210 (any 4 people) ignores the "exactly 2 women" restriction.` }),

    SC("Perm/Comb · At least (complement) · Hard",
      `A committee of 3 is selected from 5 men and 4 women. In how many committees is there <b>at least one woman</b>?`,
      [{t:"74"},{t:"84",why:"84 = 9C3 counts every committee, including the all-male ones that must be removed."},
       {t:"64",why:"Subtracting the wrong complement; all-male committees number 5C3 = 10, so 84 − 10 = 74."},
       {t:"40",why:"This misses several cases; the clean route is total minus all-male."}],
      0,
      { main:`Total committees = 9C3 = 84. All-male committees = 5C3 = 10. At least one woman = 84 − 10 = <b>74</b>.`,
        faster:`Complement beats casework: "at least one woman" = all − "no women".`,
        trap:`Summing "exactly 1 + exactly 2 + exactly 3 women" works but is slower and error-prone; use the complement.` }),

    QC("Perm/Comb · Symmetry · Medium",
      `` + qcStem(`¹⁰C₃`, `¹⁰C₇`),
      2,
      { main:`By the symmetry ⁿCᵣ = ⁿCₙ₋ᵣ, ¹⁰C₃ = ¹⁰C₇ = 120. The quantities are equal.`,
        trick:`Choosing 3 to include is the same as choosing 7 to exclude — the counts must match.`,
        trap:`Computing both by hand invites arithmetic slips; recognize the symmetry and answer instantly.` }),

    NE("Perm/Comb · Block (together) · Hard",
      `In how many ways can 5 people stand in a line if 2 specific people must stand <b>next to each other</b>? Enter a number.`,
      48,
      { main:`Tie the pair into one block: arrange 4 units in 4! = 24 ways, then the pair internally in 2! = 2 ways: 24 × 2 = <b>48</b>.`,
        trick:`"Must be together" → glue them into one item, arrange, then multiply by the internal 2!.`,
        trap:`Forgetting the internal 2! (giving 24) — the two glued people can still swap.` }),

    NE("Perm/Comb · Apart (complement) · Hard",
      `In how many ways can 5 people stand in a line if 2 specific people must <b>not</b> stand next to each other? Enter a number.`,
      72,
      { main:`Total lines = 5! = 120. Lines with the pair together = 48 (previous result). Apart = 120 − 48 = <b>72</b>.`,
        faster:`"Not together" = all arrangements − "together". Don't count the apart cases directly.`,
        trap:`Trying to place the pair apart position-by-position is slow; subtract the together-count instead.` }),

    SC("Perm/Comb · Probability · 170-Level",
      `A bag holds 5 red and 3 blue marbles. Two are drawn at random without replacement. What is the probability that <b>both are red</b>?`,
      [{t:"5/14"},{t:"25/64",why:"(5/8)² treats the draws as <i>with</i> replacement; the second draw has only 7 marbles left."},
       {t:"5/8",why:"That is the probability the first marble is red, not that both are."},
       {t:"10/28 unreduced → 5/13",why:"10/28 reduces to 5/14, not 5/13 — a reduction slip."}],
      0,
      { main:`P(both red) = 5C2 / 8C2 = 10 / 28 = <b>5/14</b>. Equivalently (5/8)(4/7) = 20/56 = 5/14.`,
        trick:`Without replacement → combination ratio 5C2/8C2, or multiply falling probabilities 5/8 · 4/7.`,
        trap:`Squaring 5/8 assumes replacement; here the pool shrinks after the first draw.` }),

    SC("Perm/Comb · Grid paths · 170-Level",
      `Moving only right or up along grid lines, how many shortest paths go from the bottom-left to the top-right corner of a grid that is <b>3 units wide and 2 units tall</b>?`,
      [{t:"10"},{t:"6",why:"6 = 3! counts orderings of the rights only; the ups must be interleaved too."},
       {t:"12",why:"3 × 4 is not the path count; use the identical-step permutation."},
       {t:"5",why:"5 is the number of steps (3 rights + 2 ups), not the number of distinct orderings."}],
      0,
      { main:`Every path is a sequence of 3 R's and 2 U's. The count is 5! / (3!·2!) = 120 / 12 = <b>10</b> (equivalently 5C2).`,
        trick:`Lattice paths = (R+U)! / (R!·U!) — arrange the identical step-letters.`,
        trap:`Forgetting the path is a permutation of identical moves; it is a single combination, 5C2 = 10.` }),

    NE("Perm/Comb · Specific member · Hard",
      `A committee of 4 is chosen from 7 people, one of whom is Maria. In how many committees does <b>Maria appear</b>? Enter a number.`,
      20,
      { main:`Place Maria on the committee first, then choose the remaining 3 from the other 6: 6C3 = <b>20</b>.`,
        faster:`Or: total 7C4 = 35 minus committees without Maria 6C4 = 15 → 35 − 15 = 20. ✓`,
        trap:`Choosing all 4 freely (35) counts committees that exclude Maria; fix her in first.` }),

    QC("Perm/Comb · Order matters vs not · 170-Level",
      `From a group of 10 people:` +
      qcStem(`the number of ways to choose a <b>president and a vice-president</b> (distinct roles)`,
             `the number of ways to choose a <b>2-person committee</b>`),
      0,
      { main:`Roles are ordered: 10 × 9 = 90. A committee is unordered: 10C2 = 45. Quantity A (90) is greater — exactly double, since each committee corresponds to 2 role-orderings.`,
        trick:`Ordered count = unordered × r!. Here 45 × 2! = 90, so A must be larger.`,
        trap:`Treating both as the same selection; the distinct roles double the count.` })
  ]
};
