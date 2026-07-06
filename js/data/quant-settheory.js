/* ==========================================================================
   quant-settheory.js — Module 1: GRE Advanced Set Theory.
   Lessons (with diagrams + the interactive Venn tool) + question bank.
   ========================================================================== */

"use strict";

QUANT.settheory = {
  id:"settheory",
  title:"GRE Advanced Set Theory",
  icon:"circle-dashed",
  blurb:"Union, intersection, complement, two- and three-set Venn diagrams and the Inclusion–Exclusion Principle — with region counting and the exactly-one / at-least / none toolkit.",

  /* ---------------------------------------------------------------- lessons */
  lessons:[
    { id:"basics", title:"Basic Sets & Notation", minutes:6, venn:2, html:`
      <p>A <b>set</b> is just a collection of distinct objects (its <i>elements</i>). GRE set questions are almost always <b>counting</b> questions in disguise — the words below are the vocabulary you translate into arithmetic.</p>
      <table class="data-table"><thead><tr><th>Term</th><th>Symbol</th><th>Plain meaning</th></tr></thead><tbody>
        <tr><td>Union</td><td>A ∪ B</td><td>in A <b>or</b> B (or both) — "at least one"</td></tr>
        <tr><td>Intersection</td><td>A ∩ B</td><td>in A <b>and</b> B — "both"</td></tr>
        <tr><td>Difference</td><td>A − B</td><td>in A but <b>not</b> B — "A only"</td></tr>
        <tr><td>Complement</td><td>A′ or Aᶜ</td><td>everything <b>not</b> in A</td></tr>
      </tbody></table>
      <div class="callout"><b>Translate first.</b> "or" → union, "and" → intersection, "only / but not" → difference, "neither" → complement of the union. Nail the translation and the numbers follow.</div>
      <p>Use the interactive diagram below: click a region to see exactly which elements it names.</p>` },

    { id:"ie2", title:"Two-Set Inclusion–Exclusion", minutes:7, venn:2, html:`
      <p>If you simply add |A| + |B|, every element that is in <b>both</b> sets gets counted twice. Subtract the overlap once to fix it:</p>
      <div class="formula">|A ∪ B| = |A| + |B| − |A ∩ B|</div>
      <p>Rearranged, this single identity answers most two-set questions:</p>
      <ul class="lesson-list">
        <li><b>Both</b> = |A| + |B| − |A ∪ B|</li>
        <li><b>Only A</b> = |A| − |A ∩ B|; &nbsp;<b>Only B</b> = |B| − |A ∩ B|</li>
        <li><b>Exactly one</b> = |A ∪ B| − |A ∩ B| = Only A + Only B</li>
        <li><b>Neither</b> = Total − |A ∪ B|</li>
      </ul>
      <div class="formula alt">Total = Only A + Only B + Both + Neither</div>
      <div class="callout"><b>Worked example.</b> 30 students: 18 chess, 12 carrom, 5 both. At least one = 18 + 12 − 5 = <b>25</b>. Neither = 30 − 25 = <b>5</b>. Exactly one = 25 − 5 = <b>20</b>.</div>` },

    { id:"ie3", title:"Three-Set Venn & Inclusion–Exclusion", minutes:9, venn:3, html:`
      <p>With three sets the same double-counting happens on the pairwise overlaps, and the triple overlap gets over-corrected — so it must be <b>added back</b>:</p>
      <div class="formula">|A ∪ B ∪ C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|</div>
      <p>The three-circle picture has <b>7 regions</b> inside plus "neither" outside. Click them in the tool below. The counting toolkit:</p>
      <table class="data-table"><thead><tr><th>Group</th><th>Formula</th></tr></thead><tbody>
        <tr><td>Exactly one</td><td>Σ|singles| − 2·Σ|pairs| + 3·|all three|</td></tr>
        <tr><td>Exactly two</td><td>Σ|pairs| − 3·|all three|</td></tr>
        <tr><td>At least two</td><td>Σ|pairs| − 2·|all three|</td></tr>
        <tr><td>All three</td><td>|A∩B∩C|</td></tr>
        <tr><td>At least one</td><td>|A ∪ B ∪ C|</td></tr>
      </tbody></table>
      <div class="callout"><b>Why the coefficients?</b> An "all three" element sits inside all 3 pairwise overlaps, so to strip it out of "exactly two" you remove it 3 times. Draw it once and the bookkeeping is obvious.</div>` },

    { id:"toolkit", title:"Exactly-One / At-Least / None & the Complement Method", minutes:7, html:`
      <p>GRE loves the phrases <b>exactly</b>, <b>at least</b>, <b>at most</b>, and <b>none</b>. The fastest route is often the <b>complement method</b>: instead of counting what you want, count the opposite and subtract from the total.</p>
      <ul class="lesson-list">
        <li><b>At least one</b> = Total − None &nbsp;(counting "none" is usually one step)</li>
        <li><b>At most one</b> = Total − (at least two)</li>
        <li><b>None (neither)</b> = Total − |A ∪ B ∪ …|</li>
      </ul>
      <div class="formula">P(at least one) = 1 − P(none)</div>
      <div class="callout"><b>Min / max overlap (a classic 170-level trap).</b> For two groups covering a whole population of 100%:<br>
      • <b>Minimum</b> both = |A| + |B| − 100%  (if positive; else 0)<br>
      • <b>Maximum</b> both = the smaller of |A|, |B|.</div>` },

    { id:"fourset", title:"Four-Set Concepts (Conceptual Introduction)", minutes:5, html:`
      <p>Four overlapping circles cannot be drawn so that all 16 regions appear — that is why the GRE almost never asks for a four-set <i>diagram</i>. Instead it tests the <b>pattern</b> of inclusion–exclusion, which continues predictably:</p>
      <div class="formula">|A∪B∪C∪D| = Σ singles − Σ pairs + Σ triples − |A∩B∩C∩D|</div>
      <p>The signs alternate: add odd-sized intersections, subtract even-sized ones. For four sets there are 4 singles, 6 pairs, 4 triples, 1 quadruple.</p>
      <div class="callout"><b>Test takeaway.</b> If a problem <i>feels</i> like it needs four circles, look for a table or a complement shortcut instead — the GRE is testing organization, not draftsmanship.</div>` }
  ],

  /* -------------------------------------------------------------- questions */
  questions:[
    SC("Set Theory · Union · Easy",
      `In a class of 30 students, 18 play chess and 12 play carrom. If 5 play both games, how many play <b>at least one</b> of the two?`,
      [{t:"25"},{t:"30",why:"This adds 18 + 12 and forgets that the 5 who play both were counted in <i>each</i> total."},
       {t:"20",why:"This is <i>exactly one</i> game, not at least one — it wrongly removes the overlap twice."},
       {t:"35",why:"18 + 12 + 5 double-adds the overlap; the intersection is subtracted, never added, for a union."}],
      0,
      { main:`"At least one" is the union. |A ∪ B| = |A| + |B| − |A ∩ B| = 18 + 12 − 5 = <b>25</b>.`,
        trick:`"At least one" = union. Just add the two and subtract the "both".`,
        trap:`Adding 18 + 12 = 30 double-counts the 5 who do both — the overlap is subtracted exactly once.` }),

    NE("Set Theory · None · Easy",
      `In the same class of 30 students (18 chess, 12 carrom, 5 both), how many play <b>neither</b> game? Enter a number.`,
      5,
      { main:`Neither = Total − (at least one) = 30 − 25 = <b>5</b>.`,
        faster:`Once you know the union is 25, "neither" is just 30 − 25 in one step.`,
        trap:`Forgetting that a "neither" group can exist — always check Total = only-A + only-B + both + neither.` }),

    SC("Set Theory · Exactly one · Medium",
      `Of 30 students, 18 play chess, 12 play carrom, and 5 play both. How many play <b>exactly one</b> game?`,
      [{t:"20"},{t:"25",why:"25 is the union (at least one), which still includes the 5 who play both."},
       {t:"13",why:"13 is chess-only; the question also wants carrom-only."},
       {t:"15",why:"There is no grouping that gives 15 here — recheck only-A + only-B."}],
      0,
      { main:`Exactly one = (chess only) + (carrom only) = (18−5) + (12−5) = 13 + 7 = <b>20</b>. Equivalently union − both = 25 − 5 = 20.`,
        trick:`Exactly one = union − both. Subtract the intersection <i>once more</i> from the union.`,
        trap:`"Exactly one" ≠ "at least one". The union counts the "both" people; exactly-one excludes them.` }),

    QC("Set Theory · Both · Medium",
      `Among 60 people, 40 like tea and 35 like coffee. Every person likes at least one of the two beverages.` +
      qcStem(`The number of people who like <b>both</b> tea and coffee`, `15`),
      2,
      { main:`Because everyone likes at least one, none = 0, so |A ∪ B| = 60. Both = |A| + |B| − |A ∪ B| = 40 + 35 − 60 = <b>15</b>. Quantity A = 15 = Quantity B, so the quantities are equal.`,
        trap:`Choosing "cannot be determined" — the clause "every person likes at least one" fixes none = 0, which pins the overlap exactly.` }),

    SC("Set Theory · Three-set I–E · Hard",
      `In a survey of 100 people: 50 use A, 40 use B, 30 use C; 20 use A and B, 15 use B and C, 10 use A and C, and 5 use all three. How many use <b>none</b> of A, B, C?`,
      [{t:"20"},{t:"0",why:"The three circles do not fill the whole survey — compute the union first."},
       {t:"30",why:"This drops the +5 triple-overlap correction, undercounting the union and overcounting 'none'."},
       {t:"25",why:"A sign slip in the pairwise terms; recompute 50+40+30−20−15−10+5."}],
      0,
      { main:`|A∪B∪C| = 50+40+30 − 20−15−10 + 5 = 120 − 45 + 5 = <b>80</b>. None = 100 − 80 = <b>20</b>.`,
        faster:`Add the singles (120), subtract the pairs (45), add back the triple (5) → 80; then 100 − 80.`,
        trap:`Sign errors: pairwise overlaps are <i>subtracted</i>, the triple overlap is <i>added back</i>.` }),

    NE("Set Theory · Exactly two · Hard",
      `Using the same survey (pairwise overlaps 20, 15, 10; all three = 5), how many people are in <b>exactly two</b> of the three sets? Enter a number.`,
      30,
      { main:`Exactly two = Σ|pairs| − 3·|all three| = (20+15+10) − 3(5) = 45 − 15 = <b>30</b>.`,
        trick:`Each "all three" person sits in all 3 pairwise overlaps, so subtract them <b>3 times</b> to leave only the exactly-two people.`,
        trap:`Subtracting the triple only once (giving 40) — it must be removed from each of the three pair counts.` }),

    NE("Set Theory · Exactly one · 170-Level",
      `For the same survey (singles 50, 40, 30; pairs 20, 15, 10; all three 5), how many people are in <b>exactly one</b> set? Enter a number.`,
      45,
      { main:`Exactly one = Σ|singles| − 2·Σ|pairs| + 3·|all three| = 120 − 2(45) + 3(5) = 120 − 90 + 15 = <b>45</b>.`,
        faster:`Check with the union: exactly-one + exactly-two + all-three = 45 + 30 + 5 = 80 = |A∪B∪C|. ✓`,
        trap:`Using the wrong coefficients — singles keep coefficient 1, pairs get −2, the triple gets +3.` }),

    SC("Set Theory · Data Interpretation · Medium",
      `<div class="di-caption">Result of a 200-student exam</div>
       <table class="data-table"><thead><tr><th></th><th>Passed</th><th>Failed</th><th>Total</th></tr></thead>
       <tbody><tr><td><b>Male</b></td><td>70</td><td>30</td><td>100</td></tr>
       <tr><td><b>Female</b></td><td>80</td><td>20</td><td>100</td></tr>
       <tr><td><b>Total</b></td><td>150</td><td>50</td><td>200</td></tr></tbody></table>
       Of the students who <b>passed</b>, what fraction are female?`,
      [{t:"8/15"},{t:"2/5",why:"80/200 is the fraction of <i>all</i> students who are passing females — the question conditions on passers only."},
       {t:"4/5",why:"80/100 is the pass rate <i>among females</i>, not the female share of passers."},
       {t:"3/4",why:"150/200 is the overall pass rate, unrelated to the female share."}],
      0,
      { main:`Condition on the 150 passers. Female passers = 80, so the fraction is 80/150 = <b>8/15</b>.`,
        trap:`Two-way tables invite the wrong denominator — "of those who passed" means divide by 150, not 200 or 100.` }),

    SC("Set Theory · Min overlap · 170-Level",
      `In a town, 70% of residents own a car and 40% own a bicycle. What is the <b>minimum</b> possible percentage who own <b>both</b>?`,
      [{t:"10%"},{t:"0%",why:"Impossible: 70% + 40% = 110% > 100%, so the two groups must overlap by at least 10%."},
       {t:"28%",why:"0.70 × 0.40 assumes independence, which is not given and is not how min-overlap works."},
       {t:"40%",why:"40% is the <i>maximum</i> overlap (all bike owners could also own cars), not the minimum."}],
      0,
      { main:`Overlap is minimized when the union is as large as possible (100%). Min both = 70% + 40% − 100% = <b>10%</b>.`,
        trick:`Min overlap = (sum of the two percentages) − 100%, when that is positive; otherwise 0.`,
        trap:`Assuming the minimum is 0 — it can only be 0 when the two percentages sum to at most 100%.` }),

    SC("Set Theory · Max overlap · Hard",
      `In the same town (70% own a car, 40% own a bicycle), what is the <b>maximum</b> possible percentage who own <b>both</b>?`,
      [{t:"40%"},{t:"70%",why:"Only 40% own bikes, so at most 40% can own both — the overlap can't exceed the smaller group."},
       {t:"110%",why:"A percentage of a population cannot exceed 100%; overlap is bounded by each set."},
       {t:"10%",why:"10% is the minimum overlap, not the maximum."}],
      0,
      { main:`The overlap can be at most the size of the smaller set. Since only 40% own bikes, max both = <b>40%</b> (every bike owner also owns a car).`,
        trick:`Max overlap = the smaller of the two sets. Min overlap = sum − whole (if positive).` }),

    MC("Set Theory · Identities · Medium",
      `For finite sets A and B, which of the following expressions are <b>always equal to |A ∪ B|</b>? <i>Select all that apply.</i>`,
      [{t:"|A| + |B| − |A ∩ B|"},
       {t:"(A only) + (B only) + |A ∩ B|"},
       {t:"|A| + |B|", why:"This double-counts every element of A ∩ B; it equals the union only when the sets are disjoint."},
       {t:"|A| + (B only)"}],
      [0,1,3],
      { main:`(1) is the inclusion–exclusion identity. (2) partitions the union into its three disjoint pieces. (4) |A| + (B only) = |A| + (|B|−|A∩B|) = |A|+|B|−|A∩B|, the union. Only (3) fails because it double-counts the overlap.`,
        trick:`Any expression that counts the overlap exactly once equals the union; |A|+|B| counts it twice.` }),

    QC("Set Theory · Exactly one vs union · Medium",
      `Sets A and B satisfy |A| = 25, |B| = 30, and |A ∩ B| = 10.` +
      qcStem(`The number of elements in <b>exactly one</b> of A, B`, `The number of elements in A ∪ B`),
      1,
      { main:`|A ∪ B| = 25 + 30 − 10 = 45. Exactly one = 45 − 10 = 35. So Quantity A = 35 < 45 = Quantity B; Quantity B is greater.`,
        trap:`Treating "exactly one" and "the union" as the same — the union additionally contains the 10 in both.` }),

    NE("Set Theory · Complement method · Hard",
      `In a group of 50 people, 32 passed Mathematics and 35 passed English. If <b>everyone</b> passed at least one of the two subjects, how many passed <b>both</b>? Enter a number.`,
      17,
      { main:`Everyone passed ≥ 1 subject, so none = 0 and the union = 50. Both = 32 + 35 − 50 = <b>17</b>.`,
        faster:`Both = (sum of the two) − total, whenever "no one is left out" makes the union equal the total.`,
        trap:`Overlooking the "everyone passed at least one" clause, which is exactly what fixes the union at 50.` }),

    NE("Set Theory · At least two · 170-Level",
      `In the earlier survey (pairwise overlaps 20, 15, 10; all three = 5), how many people belong to <b>at least two</b> of the three sets? Enter a number.`,
      35,
      { main:`At least two = exactly-two + all-three = 30 + 5 = <b>35</b>. Or directly: Σ|pairs| − 2·|all three| = 45 − 10 = 35.`,
        trick:`"At least two" strips the triple out only <b>twice</b> (leaving one copy inside all-three), so the coefficient is −2, not −3.`,
        trap:`Confusing "at least two" (coefficient −2 on the triple) with "exactly two" (coefficient −3).` }),

    QC("Set Theory · Core identity · Hard",
      `A and B are any two finite sets.` +
      qcStem(`|A ∪ B| + |A ∩ B|`, `|A| + |B|`),
      2,
      { main:`From |A ∪ B| = |A| + |B| − |A ∩ B|, adding |A ∩ B| to both sides gives |A ∪ B| + |A ∩ B| = |A| + |B|. The two quantities are always equal, whatever the sets — answer: equal.`,
        trick:`Memorize |A∪B| + |A∩B| = |A| + |B|. It converts many "cannot be determined" traps into a clean equality.`,
        trap:`Choosing "cannot be determined" because A and B are unspecified — the identity holds for <i>all</i> finite sets.` }),

    NE("Set Theory · Percentages + sets · 170-Level",
      `Of 1,200 conference attendees, 45% attended the AI session and 30% attended the Data session; 15% attended <b>both</b>. How many attended <b>neither</b> session? Enter a number.`,
      480,
      { main:`Union % = 45 + 30 − 15 = 60%. Neither = 100% − 60% = 40%. So 0.40 × 1,200 = <b>480</b> attendees.`,
        faster:`Work in percentages to the very end, then multiply by 1,200 once — avoids three separate head-counts.`,
        trap:`Multiplying each percentage by 1,200 first invites rounding and arithmetic slips; combine the percentages first.` })
  ]
};
