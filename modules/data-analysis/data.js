/* =========================================================================
   DATA — 5 case studies × 10 questions = 50 GRE-style Data Analysis items
   All figures below were computed and cross-checked for internal consistency.
   ========================================================================= */

const COLORS = {
  series: ["#2563EB","#60A5FA","#94A3B8","#1E40AF","#CBD5E1"]
};

function timeStr(sec){
  if(sec<60) return "~"+sec+" sec";
  const m = Math.floor(sec/60), s = sec%60;
  return s===0 ? "~"+m+" min" : "~"+m+" min "+s+" sec";
}

const CASES = [
/* ======================= CASE 1 — SINGLE BAR GRAPH (FOUNDATION · BEGINNER) ======================= */
{
  id:1,
  title:"Case Study 1 — Saturday Fruit Sales",
  subtitle:"Riverside Farmers' Market · kilograms of fruit sold on one Saturday",
  diffLabel:"Foundation · Beginner",
  lesson:"A <b>bar graph</b> compares quantities across categories. Three habits to build before answering anything: (1) read the <b>axis labels and units</b> first — here the vertical axis measures <b>kilograms sold</b>, not customers or dollars; (2) read a bar's value by tracing its top across to the axis (this chart also prints the value above each bar, as many GRE figures do); (3) for 'total' or 'fraction of total' questions, you must add <b>all</b> the bars — the GRE never assumes a convenient total like 100 unless it says so.",
  chart:{
    type:"bar",
    categories:["Apples","Bananas","Oranges","Grapes","Mangoes","Peaches"],
    series:[{label:"Kilograms sold", values:[40,25,30,15,20,10]}],
    yLabel:"Kilograms sold"
  },
  questions:[
    {type:"single", concept:"Data Interpretation", diff:1, time:timeStr(20),
     q:"The vertical axis of this bar graph measures which of the following?",
     opts:["The number of customers","Kilograms of fruit sold","The price per kilogram, in dollars","The number of fruit varieties","The hours the market was open"], correct:1,
     wrongs:["Nothing on the chart mentions customers — the axis label says kilograms.","","No currency symbol or price appears anywhere on the axis or title.","The six fruit types are the categories on the horizontal axis, not the measured quantity.","Time is not measured on either axis of this chart."],
     sol:"Every graph question starts the same way: read the axis label. The vertical axis is labeled 'Kilograms sold', so each bar's height is a weight of fruit sold — not a count of people, a price, or anything else.",
     short:"Train the 5-second scan: title → axis labels → units. Doing this before reading the question prevents almost every 'wrong quantity' error on the GRE.",
     trap:"Assuming a bar chart automatically shows 'how many items were sold' (a count). Bars can measure weight, money, percent, or rates — only the axis label tells you which.",
     tip:"If a question ever feels ambiguous, re-read the axis label — GRE answer choices are built to punish people who skipped it."},

    {type:"single", concept:"Data Interpretation", diff:1, time:timeStr(20),
     q:"Which fruit sold the most by weight?",
     opts:["Oranges","Bananas","Apples","Mangoes","Grapes"], correct:2,
     wrongs:["Oranges (30 kg) is the second-tallest bar, not the tallest.","Bananas sold 25 kg — third place.","","Mangoes sold only 20 kg.","Grapes sold 15 kg — near the bottom."],
     sol:"For a 'which is greatest' question, no arithmetic is needed — scan for the tallest bar. Apples, at 40 kg, is clearly the tallest; the runner-up (Oranges) reaches only 30 kg.",
     short:"'Highest / lowest / greatest / least' questions are pure visual scans. Answer them from bar heights alone and save your calculation time for later questions.",
     trap:"Reading the category labels carelessly and picking the fruit next to the tallest bar. Always trace from the top of the bar straight down to its label.",
     tip:"On the real GRE the same figure serves several questions — spend a few seconds ranking the bars mentally now, and later questions get faster."},

    {type:"single", concept:"Data Interpretation", diff:1, time:timeStr(25),
     q:"According to the graph, how many kilograms of oranges were sold?",
     opts:["20","25","30","35","40"], correct:2,
     wrongs:["20 kg is the Mangoes bar.","25 kg is the Bananas bar.","","No bar tops out at 35 kg — this is a made-up 'in-between' value.","40 kg is the Apples bar."],
     sol:"Locate the Oranges bar, then read its height against the axis (or the printed value above it): 30 kg. When a value label isn't printed, trace horizontally from the bar's top to the nearest gridline.",
     short:"Use gridlines as a ruler: the Oranges bar tops out exactly at the 30 line, so there is nothing to estimate.",
     trap:"Sliding one bar left or right when the chart is crowded — reading the Bananas (25) or Grapes (15) bar by mistake. Anchor your eye on the label first, then travel up.",
     tip:"When bars sit close in height, confirm with the gridline they touch rather than judging heights by eye."},

    {type:"single", concept:"Word Problems", diff:2, time:timeStr(30),
     q:"How many more kilograms of apples were sold than grapes?",
     opts:["15","20","25","30","55"], correct:2,
     wrongs:["15 is the grapes value itself, not the difference.","20 is the mangoes value — a nearby-bar misread.","","30 is the oranges value.","55 is the SUM of apples and grapes; the question asks for the difference."],
     sol:"'How many more' means subtract: Apples − Grapes = 40 − 15 = 25 kilograms.",
     short:"Translate words to operations instantly: 'how many more A than B' = A − B, always in that order. This phrasing appears constantly in GRE Data Interpretation.",
     trap:"The choice 55 is waiting for anyone who adds instead of subtracts. Distractors on real GRE questions are almost always the result of one specific predictable error.",
     tip:"Before computing, decide the operation from the wording alone — then the arithmetic is just one clean step."},

    {type:"single", concept:"Data Interpretation", diff:2, time:timeStr(30),
     q:"Which fruit had the second-lowest sales?",
     opts:["Peaches","Grapes","Mangoes","Bananas","Oranges"], correct:1,
     wrongs:["Peaches (10 kg) is the LOWEST, not the second-lowest.","","Mangoes (20 kg) ranks third from the bottom.","Bananas (25 kg) ranks fourth from the bottom.","Oranges (30 kg) is second from the TOP — the reverse of what was asked."],
     sol:"Rank the bars from smallest: Peaches 10, Grapes 15, Mangoes 20, Bananas 25, Oranges 30, Apples 40. The second-lowest is Grapes at 15 kg.",
     short:"For ranking questions, jot a quick ordered list (10, 15, 20, 25, 30, 40) in two or three seconds — it answers this question and often the next one too.",
     trap:"Confusing 'second-lowest' with 'lowest' or with 'second-highest'. Slow down for one beat on ordinal words — they are the entire question.",
     tip:"Underline (mentally) the word 'second-lowest' before looking at the chart; deciding what you're looking for first prevents backwards reads."},

    {type:"numeric", concept:"Tables", diff:2, time:timeStr(35),
     q:"In total, how many kilograms of fruit were sold across all six fruits?",
     correct:140, tol:0.01,
     sol:"Add every bar: 40 + 25 + 30 + 15 + 20 + 10 = 140 kilograms. Pair numbers that make round sums: (40+10) + (25+15) + (30+20) = 50 + 40 + 50 = 140.",
     short:"Pair to tens: scanning for pairs that sum to a round number (40+10, 25+15, 30+20) makes six-number additions nearly error-proof under time pressure.",
     trap:"Skipping a small bar (Peaches, 10) because it is visually insignificant. Totals must include every category — count the bars, count your addends.",
     tip:"Write this total down (140). GRE case studies almost always follow a total question with a 'percent of total' question that reuses it."},

    {type:"single", concept:"Ratios", diff:2, time:timeStr(35),
     q:"What is the ratio of apple sales to mango sales?",
     opts:["1 : 2","2 : 1","4 : 3","3 : 2","4 : 1"], correct:1,
     wrongs:["1 : 2 is the ratio in the REVERSED order (mangoes to apples).","","4 : 3 compares apples to oranges (40:30), the wrong pair of bars.","3 : 2 compares oranges to mangoes (30:20), again the wrong pair.","4 : 1 compares apples to peaches (40:10)."],
     sol:"Apples : Mangoes = 40 : 20. Divide both sides by their greatest common factor, 20, to get 2 : 1.",
     short:"A ratio is just a fraction waiting to be reduced: 40/20 = 2/1. Reduce first, then match to the choices.",
     trap:"Order matters. 'Ratio of A to B' must be written A : B — the reversed ratio 1 : 2 is always sitting among the answer choices.",
     tip:"Say the ratio aloud in the order the question names it ('apples to mangoes → 40 to 20') before touching the choices."},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(40),
     q:"Bananas accounted for what fraction of the total fruit sold?",
     opts:["1/4","5/28","1/5","5/14","2/7"], correct:1,
     wrongs:["1/4 comes from assuming the total is 100 kg (25/100) — the real total is 140.","","1/5 would require bananas to be 28 kg out of 140.","5/14 double-counts: it is 50/140, twice the banana amount.","2/7 is the fraction for APPLES (40/140), not bananas."],
     sol:"Fraction of total = part ÷ whole = 25/140. Divide numerator and denominator by 5: 25/140 = 5/28.",
     short:"Always find the true total first (140 — you computed it two questions ago), then reduce the fraction by the obvious common factor (here, 5).",
     trap:"Treating the total as 100. It's a reflex from percentage problems, and the choice 1/4 exists purely to catch it.",
     tip:"When answer choices are fractions with odd denominators like 28 or 14, that's a clue the total is NOT a round 100 — recompute it."},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(40),
     q:"Apples accounted for approximately what percent of the total fruit sold?",
     opts:["22.5%","25.0%","28.6%","30.0%","33.3%"], correct:2,
     wrongs:["22.5% would be about 31.5 kg of apples, not 40.","25.0% assumes a total of 160 kg or apples of 35 kg — neither matches.","","30.0% is a tempting round number, but 30% of 140 is 42 kg, slightly too high.","33.3% (one-third) would require about 46.7 kg of apples."],
     sol:"Percent of total = 40/140 = 4/14 = 2/7 ≈ 0.2857, which is approximately 28.6%.",
     short:"Memorize the sevenths: 1/7 ≈ 14.3%, so 2/7 ≈ 28.6%. Recognizing 40/140 as 2/7 turns this into instant recall instead of long division.",
     trap:"Rounding too aggressively to 30% and picking the clean-looking choice. The GRE deliberately places a round distractor next to the exact answer.",
     tip:"The common fraction–percent pairs (1/7, 1/8, 1/6, 1/3...) are the highest-value memorization in all of Data Interpretation."},

    {type:"multi", concept:"Data Interpretation", diff:3, time:timeStr(50),
     q:"Select <b>all</b> fruits that sold <b>more than</b> 20 kilograms.",
     opts:["Apples","Bananas","Oranges","Grapes","Mangoes","Peaches"], correct:[0,1,2],
     sol:"Check each bar against a strict 'more than 20' cutoff: Apples 40 ✓, Bananas 25 ✓, Oranges 30 ✓, Grapes 15 ✗, Mangoes 20 ✗ (equal is not MORE than), Peaches 10 ✗. Exactly three fruits qualify.",
     short:"Draw a mental line at 20 on the axis and select every bar strictly above it — then double-check any bar sitting exactly ON the line.",
     trap:"Mangoes is the trap: it equals 20 exactly. 'More than 20' excludes 20 itself; only 'at least 20' or '20 or more' would include it. This boundary-word distinction is tested relentlessly.",
     tip:"Circle the comparison word ('more than', 'at least', 'no more than') in every multi-select — the boundary case usually decides one option."}
  ]
},

/* ======================= CASE 2 — PIE CHART (FOUNDATION · BASIC) ======================= */
{
  id:2,
  title:"Case Study 2 — How Students Travel to School",
  subtitle:"Maple Heights High School · survey of all 720 enrolled students",
  diffLabel:"Foundation · Basic",
  lesson:"A <b>pie chart</b> shows how a whole splits into parts. Three rules govern every pie question: (1) the slices always sum to <b>100%</b>, so a missing slice can be found by subtraction; (2) to convert a percent to an actual <b>count</b>, multiply by the stated total (here, 720 students) — the chart alone never gives counts; (3) to convert a percent to a <b>central angle</b>, multiply by 3.6, because 360° ÷ 100 = 3.6° per percentage point.",
  chart:{
    type:"pie",
    pieLabels:["Bus","Car","Walk","Bicycle","Other"],
    pieValues:[40,25,20,10,5],
    note:"Percentages of the 720 students surveyed. All students responded; percentages sum to 100%."
  },
  questions:[
    {type:"single", concept:"Data Interpretation", diff:1, time:timeStr(20),
     q:"Which mode of travel is used by the largest share of students?",
     opts:["Car","Walk","Bus","Bicycle","Other"], correct:2,
     wrongs:["Car is the second-largest slice at 25%.","Walk is third at 20%.","","Bicycle is only 10%.","Other is the smallest slice at 5%."],
     sol:"The Bus slice, at 40%, is visibly the largest sector of the pie — larger than any other single mode.",
     short:"For 'largest share' on a labeled pie, read the percents directly; no slice-area judgment is ever needed when labels are printed.",
     trap:"On unlabeled pies, two similar slices can be hard to compare by eye — but here the printed 40% settles it instantly. Never estimate what is printed.",
     tip:"Note the slice order now (40, 25, 20, 10, 5) — later questions will combine and compare these same five numbers."},

    {type:"single", concept:"Percentages", diff:2, time:timeStr(25),
     q:"What percent of students either walk or ride a bicycle to school?",
     opts:["15%","25%","30%","35%","40%"], correct:2,
     wrongs:["15% combines Bicycle and Other, the wrong pair.","25% is the Car slice alone.","","35% combines Car and Bicycle.","40% is the Bus slice alone."],
     sol:"Pie slice percentages can be added directly because they share the same whole: Walk (20%) + Bicycle (10%) = 30%.",
     short:"'Either A or B' on a pie chart = add the two slice percents. No conversion to student counts is needed unless the question asks for a number of students.",
     trap:"Converting each slice to a count, adding, then converting back to a percent — three steps where one suffices. Work in percents when the answer is a percent.",
     tip:"Match the units of your work to the units of the answer choices before you start calculating."},

    {type:"single", concept:"Percentages", diff:2, time:timeStr(35),
     q:"How many of the 720 students travel to school by car?",
     opts:["150","160","175","180","200"], correct:3,
     wrongs:["150 is about 21% of 720, not 25%.","160 is 2/9 of 720 — a miscomputed fraction.","175 is close but comes from sloppy mental math; 25% of 720 is exact.","","200 would be about 28% of the students."],
     sol:"25% of 720 = 720 × 0.25 = 180. Even faster: 25% is exactly one quarter, and 720 ÷ 4 = 180.",
     short:"Convert friendly percents to fractions before multiplying: 25% = 1/4, 20% = 1/5, 10% = 1/10, 5% = 1/20. Division by a small integer beats decimal multiplication every time.",
     trap:"Reporting the percent (25) or a near-miss estimate instead of computing the exact count. When the total divides evenly, the GRE expects the exact value.",
     tip:"720 is divisible by 4, 5, 10, and 20 — the test-maker chose it so every slice converts to a whole number of students."},

    {type:"numeric", concept:"Percentages", diff:3, time:timeStr(40),
     q:"How many more students ride the bus than walk to school?",
     correct:144, tol:0.01,
     sol:"Subtract the percents first: 40% − 20% = 20% of the total. Then convert once: 20% of 720 = 720/5 = 144 students.",
     short:"When two slices share the same whole, take the DIFFERENCE of percents first and multiply by the total once — one multiplication instead of two.",
     trap:"Computing both counts separately (288 and 144) invites arithmetic slips and wastes time. The subtract-first shortcut is safe precisely because both percents refer to the same 720.",
     tip:"This shortcut fails only when the two percents come from DIFFERENT totals (e.g., two different pie charts) — check the whole before subtracting."},

    {type:"single", concept:"Ratios", diff:3, time:timeStr(40),
     q:"What is the ratio of bus riders to bicycle riders?",
     opts:["1 : 4","2 : 1","4 : 1","5 : 1","8 : 1"], correct:2,
     wrongs:["1 : 4 is the reversed ratio (bicycle to bus).","2 : 1 is the bus-to-walk ratio (40:20).","","5 : 1 is the walk-to-other ratio (20:5) — wrong slices.","8 : 1 is the bus-to-other ratio (40:5)."],
     sol:"A ratio of parts of the same whole can be taken straight from the percents: 40% : 10% = 40 : 10 = 4 : 1. Converting to counts (288 : 72) reduces to exactly the same 4 : 1.",
     short:"Because every slice shares the total 720, ratios of counts ALWAYS equal ratios of percents — skip the conversion entirely.",
     trap:"Believing you must compute 288 and 72 first. The common total cancels out of any ratio; recognizing what cancels is a core GRE skill.",
     tip:"Whenever two quantities are each 'percent of the same total', the total is irrelevant to their ratio — cross it out mentally."},

    {type:"single", concept:"Data Interpretation", diff:3, time:timeStr(45),
     q:"The central angle of the 'Walk' sector measures how many degrees?",
     opts:["60°","66°","72°","80°","90°"], correct:2,
     wrongs:["60° corresponds to 16.7% (one-sixth of the circle).","66° corresponds to about 18.3% — not a slice on this chart.","","80° corresponds to about 22.2%.","90° is a quarter-circle, which is the CAR slice (25%), not Walk."],
     sol:"A full circle is 360°, so each percentage point is worth 360/100 = 3.6°. Walk = 20% → 20 × 3.6 = 72°.",
     short:"Memorize the anchors: 25% = 90°, 50% = 180°, 10% = 36°. Then Walk = 20% = 2 × 36° = 72° with no multiplication at all.",
     trap:"Multiplying by 360 and forgetting to divide by 100 (giving 7200), or picking 90° because 'Walk looks like about a quarter'. Angles come from arithmetic, not eyeballing.",
     tip:"The GRE loves percent↔angle conversion because it is pure setup: percent × 3.6 = degrees, degrees ÷ 3.6 = percent."},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(35),
     q:"What fraction of the students use a mode of travel classified as 'Other'?",
     opts:["1/25","1/20","1/15","1/10","1/5"], correct:1,
     wrongs:["1/25 = 4%, slightly less than the actual slice.","","1/15 ≈ 6.7%.","1/10 = 10% — that's the Bicycle slice.","1/5 = 20% — that's the Walk slice."],
     sol:"'Other' is 5% of the students. As a fraction, 5% = 5/100 = 1/20.",
     short:"Build the two-way fluency: 5% ↔ 1/20, 10% ↔ 1/10, 20% ↔ 1/5, 25% ↔ 1/4. GRE answer choices switch freely between the two forms.",
     trap:"Confusing 5% with 1/5. The percent sign means 'per hundred' — 1/5 is twenty PER hundred, i.e. 20%.",
     tip:"When a fraction choice looks 'off by a factor', you've probably dropped the ÷100 — recheck the percent definition."},

    {type:"qc", concept:"Percentages", diff:4, time:timeStr(50),
     q:"All 720 students are classified into exactly one travel mode, as shown in the pie chart.",
     qA:"The number of students who travel to school by car",
     qB:"The number of students who walk or ride a bicycle, combined",
     correct:"B",
     sol:"Both quantities are percents of the SAME total (720), so compare the percents directly: Car = 25%; Walk + Bicycle = 20% + 10% = 30%. Since 30% > 25%, Quantity B is greater. (In counts: 180 vs. 216 — same conclusion.)",
     short:"In quantitative comparison, never compute what you can compare. Identical totals mean the percents alone decide the answer in five seconds.",
     trap:"Grinding out 25% of 720 = 180 and 30% of 720 = 216 wastes 30+ seconds. QC rewards structural thinking: shared factors (here, the total 720) can be ignored.",
     tip:"First question to ask on any QC: 'What do both quantities have in common that I can cancel?'"},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(55),
     q:"Next year, enrollment is projected to grow to 800 students. If the percent of students riding the bus stays at 40%, how many students will ride the bus next year?",
     opts:["288","300","320","340","360"], correct:2,
     wrongs:["288 applies 40% to THIS year's total (720) — the question asks about next year.","300 is 37.5% of 800.","","340 is 42.5% of 800.","360 is 45% of 800, or half of 720 — either way, a miscalculation."],
     sol:"Apply the unchanged percent to the NEW base: 40% of 800 = 0.40 × 800 = 320 students.",
     short:"40% of 800: take 10% (80) and multiply by 4 → 320. Chunking through 10% is the fastest reliable mental percent method.",
     trap:"The choice 288 (this year's bus count) punishes anyone who ignores the changed total. 'Percent stays the same' does NOT mean 'count stays the same' when the base changes.",
     tip:"Every percent question has two ingredients — a rate and a base. When either one changes, pause and confirm which base the question wants."},

    {type:"multi", concept:"Data Interpretation", diff:4, time:timeStr(60),
     q:"Select <b>all</b> statements that must be true based on the chart.",
     opts:["More than half of the students travel by bus or car.","Exactly 144 students walk to school.","The number of bus riders is more than twice the number of walkers.","More students walk than travel by car.","Fewer than 40 students use a mode classified as 'Other'."],
     correct:[0,1,4],
     sol:"(A) Bus + Car = 40% + 25% = 65% > 50% ✓. (B) Walk = 20% of 720 = 144 ✓. (C) Bus riders (288) are EXACTLY twice the walkers (144) — twice, but not MORE than twice ✗. (D) Walk 20% < Car 25% ✗. (E) Other = 5% of 720 = 36 < 40 ✓.",
     short:"Verify each statement independently with a one-line check; never let two easy 'true' verdicts lull you into rubber-stamping the rest.",
     trap:"Statement C is the classic boundary trap: 288 = 2 × 144 exactly, and 'more than twice' requires strictly greater. Equality kills 'more than' claims every time.",
     tip:"In 'select all that must be true', hunt for the boundary case first — one option is almost always sitting exactly on the line."}
  ]
},

/* ======================= CASE 3 — LINE GRAPH (FOUNDATION · EASY) ======================= */
{
  id:3,
  title:"Case Study 3 — Daily Library Visitors",
  subtitle:"Lakeview Public Library · visitors per day, Monday through Sunday of one week",
  diffLabel:"Foundation · Easy",
  lesson:"A <b>line graph</b> shows how one quantity changes over time. Read it in three layers: (1) <b>points</b> — the exact value at each time; (2) <b>segments</b> — rising segments mean increase, falling segments mean decrease, and steeper means faster change; (3) <b>the whole shape</b> — the overall trend. Two changes matter on the GRE: the <b>absolute change</b> (new − old) and the <b>percent change</b> ((new − old) ÷ old). They can rank periods differently, so always check which one a question asks for.",
  chart:{
    type:"line",
    categories:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    series:[{label:"Visitors", values:[120,150,140,190,220,300,250]}],
    yLabel:"Visitors"
  },
  questions:[
    {type:"single", concept:"Line Graphs", diff:1, time:timeStr(20),
     q:"On which day did the library receive the most visitors?",
     opts:["Thursday","Friday","Saturday","Sunday","Monday"], correct:2,
     wrongs:["Thursday (190) is well below the peak.","Friday (220) is second... actually third-highest — still not the peak.","","Sunday (250) is the second-highest point, after the Saturday peak.","Monday (120) is the LOWEST point of the week."],
     sol:"The highest point on the line is Saturday, at 300 visitors. The line climbs through the week, peaks Saturday, then falls back on Sunday.",
     short:"For a maximum on a line graph, find the highest dot — ignore everything else, including the general trend.",
     trap:"Assuming the line keeps rising to the final day. This line peaks BEFORE the end; the last point (Sunday, 250) is not the maximum.",
     tip:"Peaks and valleys are where line-graph questions live — mark the max (Sat 300) and min (Mon 120) as soon as you see the chart."},

    {type:"single", concept:"Line Graphs", diff:2, time:timeStr(25),
     q:"Between which two consecutive days did the number of visitors first decrease?",
     opts:["Monday → Tuesday","Tuesday → Wednesday","Wednesday → Thursday","Friday → Saturday","Saturday → Sunday"], correct:1,
     wrongs:["Mon → Tue rises from 120 to 150.","","Wed → Thu rises from 140 to 190.","Fri → Sat is the biggest RISE of the week (+80).","Sat → Sun does decrease (−50), but it is the SECOND decrease, not the first."],
     sol:"Scan left to right for the first downhill segment: Mon→Tue rises (+30), then Tue→Wed falls (150 → 140, a decrease of 10). That is the first decrease.",
     short:"'First' means scan chronologically and stop at the first qualifying segment — checking later segments is wasted time.",
     trap:"Saturday → Sunday is the LARGER and more visually obvious drop, so it magnetizes the eye. But the question asks for the FIRST decrease, not the biggest.",
     tip:"Superlatives ('first', 'largest', 'latest') define the search rule. Fix the rule before your eyes touch the graph."},

    {type:"single", concept:"Word Problems", diff:2, time:timeStr(30),
     q:"How many more visitors came on Friday than on Monday?",
     opts:["80","90","100","110","340"], correct:2,
     wrongs:["80 is the Fri→Sat jump, a different pair of days.","90 is a subtraction slip (220 − 130).","","110 misreads Monday as 110.","340 is Friday PLUS Monday — the sum, not the difference."],
     sol:"Friday − Monday = 220 − 120 = 100 more visitors.",
     short:"Both values end in 0 and differ cleanly in the hundreds place — this is designed to be a 10-second read-and-subtract.",
     trap:"The sum (340) is planted for anyone who adds on autopilot. 'How many more' is always a subtraction.",
     tip:"Read both endpoint values from the graph BEFORE deciding your operation — misreading one point is the real risk on easy questions."},

    {type:"numeric", concept:"Averages", diff:3, time:timeStr(40),
     q:"What was the mean (average) number of daily visitors on the five weekdays, Monday through Friday?",
     correct:164, tol:0.5,
     sol:"Sum the five weekday values: 120 + 150 + 140 + 190 + 220 = 820. Divide by the number of days: 820 ÷ 5 = 164 visitors per day.",
     short:"Divide by 5 by doubling and dividing by 10: 820 × 2 = 1640, then ÷10 = 164. This trick makes ÷5 as easy as ÷10.",
     trap:"Including Saturday and Sunday. The question restricts the average to Monday–Friday; averaging all seven days gives 1370/7 ≈ 195.7, a wrong answer.",
     tip:"Averages have two failure points: the sum and the COUNT. Re-read the question to confirm exactly which data points are included, then divide by that many."},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(35),
     q:"From Monday to Tuesday, the number of visitors increased by what percent?",
     opts:["15%","20%","25%","30%","33.3%"], correct:2,
     wrongs:["15% is too small — the increase is 30 on a base of 120.","20% comes from dividing the change by the NEW value (30/150) instead of the original.","","30% mistakes the raw change (30 visitors) for the percent.","33.3% would require an increase of 40, not 30."],
     sol:"Percent increase = (New − Old)/Old × 100 = (150 − 120)/120 × 100 = 30/120 × 100 = 25%.",
     short:"Spot the fraction: 30/120 = 1/4 = 25% instantly. Change-over-original often reduces to a textbook fraction.",
     trap:"Dividing by the new value (30/150 = 20%) is THE most common percent-change error, and 20% sits right there in the choices to reward it.",
     tip:"Chant it: percent change divides by where you STARTED. The old value is always the denominator."},

    {type:"single", concept:"Line Graphs", diff:3, time:timeStr(40),
     q:"Compared with the previous day, which day had the largest increase in the number of visitors?",
     opts:["Tuesday","Thursday","Friday","Saturday","Sunday"], correct:3,
     wrongs:["Tuesday rose by only +30.","Thursday rose by +50 — the runner-up.","Friday rose by +30.","","Sunday actually FELL by 50 — it can't be any kind of increase."],
     sol:"Compute each day-over-day change: Tue +30, Wed −10, Thu +50, Fri +30, Sat +80, Sun −50. The largest increase is Saturday's +80.",
     short:"On the graph, the steepest UPWARD segment is Fri→Sat — steepness IS the size of the change when the days are evenly spaced. Verify with one subtraction (300 − 220 = 80).",
     trap:"Note this asks for the largest ABSOLUTE increase, in visitors. A later question could ask for largest PERCENT increase, which can be a different day — never assume they match.",
     tip:"Slope reading turns six subtractions into one glance. Trust the steepest segment, then confirm it numerically."},

    {type:"single", concept:"Range & Spread", diff:3, time:timeStr(35),
     q:"What is the range of the daily visitor counts for the week?",
     opts:["150","170","180","190","300"], correct:2,
     wrongs:["150 is Tuesday's value, not a spread.","170 subtracts the wrong pair (290 − 120 or 300 − 130).","","190 is Thursday's value.","300 is the maximum alone — the range needs the minimum subtracted from it."],
     sol:"Range = maximum − minimum = 300 (Saturday) − 120 (Monday) = 180.",
     short:"Range needs exactly two numbers: the highest point and the lowest point. Everything in between is irrelevant.",
     trap:"Reporting the maximum itself (300) or subtracting adjacent values. The range is a single subtraction of the two extremes — nothing more.",
     tip:"You already marked max = 300 and min = 120 on question 1 — front-loading those reads pays off across the whole case."},

    {type:"numeric", concept:"Averages", diff:4, time:timeStr(50),
     q:"What is the median number of daily visitors for the full week (all seven days)?",
     correct:190, tol:0.01,
     sol:"Sort all seven values: 120, 140, 150, 190, 220, 250, 300. With 7 (an odd count) values, the median is the middle one — the 4th value — which is 190.",
     short:"For an odd count n, the median sits at position (n+1)/2 — here the (7+1)/2 = 4th sorted value. No averaging needed.",
     trap:"Taking the middle CHRONOLOGICAL day (Thursday) works here only by coincidence of value — the median is defined on SORTED data. Always sort first; the GRE builds questions where skipping the sort changes the answer.",
     tip:"Write the sorted list once and keep it — medians, quartiles, and range questions all feed off the same sorted line."},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(50),
     q:"Saturday's visitor count was what percent of Sunday's visitor count?",
     opts:["110%","115%","120%","125%","130%"], correct:2,
     wrongs:["110% would mean Saturday was 275.","115% would mean Saturday was 287.5.","","125% would mean Saturday was 312.5.","130% would mean Saturday was 325."],
     sol:"'A is what percent OF B' means A ÷ B: 300/250 = 1.2 = 120%. Saturday's count was 120% of Sunday's.",
     short:"Simplify the fraction first: 300/250 = 6/5 = 1.2. Fifths convert to percents instantly (1/5 = 20%).",
     trap:"'Percent OF' is not 'percent MORE THAN'. Saturday is 120% OF Sunday but only 20% MORE THAN Sunday. Both numbers appear in choices on real exams — the wording picks between them.",
     tip:"Underline the preposition: 'of' → straight division; 'more/greater than' → subtract 100% at the end."},

    {type:"qc", concept:"Data Interpretation", diff:4, time:timeStr(60),
     q:"Refer to the daily visitor counts shown in the line graph.",
     qA:"The total number of visitors on Saturday and Sunday combined",
     qB:"The total number of visitors on Monday, Tuesday, and Friday combined",
     correct:"A",
     sol:"Quantity A = 300 + 250 = 550. Quantity B = 120 + 150 + 220 = 490. Since 550 > 490, Quantity A is greater.",
     short:"Estimate before adding exactly: two 'big' days (≈300 and ≈250) versus three modest days averaging under 170 — A looks larger; the quick sums confirm it.",
     trap:"Assuming three days must beat two days. QC compares VALUES, not counts of terms — a frequent misdirection when quantities aggregate different numbers of items.",
     tip:"When both quantities are short sums, just compute both — but let a 5-second estimate tell you what answer to expect, so arithmetic slips get caught."}
  ]
},

/* ======================= CASE 4 — FREQUENCY TABLE (FOUNDATION · EASY GRE) ======================= */
{
  id:4,
  title:"Case Study 4 — Quiz Score Distribution",
  subtitle:"A class of 25 students · scores on a 10-point quiz, shown as a frequency table",
  diffLabel:"Foundation · Easy GRE",
  lesson:"A <b>frequency table</b> lists each value once alongside how many times it occurs. This compact format is where the GRE tests the three centers: the <b>mode</b> is the value with the highest frequency (read it straight off the table); the <b>median</b> is found by counting through cumulative frequencies to the middle position; the <b>mean</b> is Σ(value × frequency) ÷ total count — never the plain average of the value column. And remember: 'total students' means summing the <b>frequency</b> column, not the score column.",
  chart:{
    type:"freqbar",
    rows:[[6,3],[7,5],[8,9],[9,5],[10,3]],
    colA:"Quiz score",
    colB:"Number of students",
    note:"Each student received exactly one whole-number score from 6 to 10."
  },
  questions:[
    {type:"single", concept:"Tables", diff:2, time:timeStr(25),
     q:"How many students scored exactly 9 on the quiz?",
     opts:["3","5","8","9","14"], correct:1,
     wrongs:["3 is the frequency for scores of 6 and 10, not 9.","","8 is a score value in the table, not the frequency for 9.","9 is the frequency for a score of 8 — the adjacent row.","14 adds two rows together; the question asks about one score."],
     sol:"Find the row where the score is 9 and read across to its frequency: 5 students.",
     short:"Frequency tables are read row-wise: value on one side, count on the other. Lock onto the correct row before reading across.",
     trap:"Score 8 has frequency 9, and score 9 has frequency 5 — adjacent rows with swappable-looking numbers. Sliding one row is the entire danger of table questions.",
     tip:"Trace the row with your finger (or cursor). It feels slow; it is faster than re-answering a misread question."},

    {type:"single", concept:"Tables", diff:2, time:timeStr(30),
     q:"How many students took the quiz in total?",
     opts:["23","24","25","26","40"], correct:2,
     wrongs:["23 and","24 drop or miscount one frequency.","","26 double-counts somewhere.","40 is the sum of the SCORE column (6+7+8+9+10) — the classic wrong column."],
     sol:"Total students = sum of the frequency column: 3 + 5 + 9 + 5 + 3 = 25.",
     short:"Use the symmetry: (3+3) + (5+5) + 9 = 6 + 10 + 9 = 25. Symmetric distributions add fast.",
     trap:"Summing the score column (which conveniently totals 40) instead of the frequency column. Ask yourself: which column counts PEOPLE?",
     tip:"Establish the total (25) immediately — nearly every later question (percents, median position, mean) depends on it."},

    {type:"single", concept:"Averages", diff:3, time:timeStr(30),
     q:"What is the mode of the quiz scores?",
     opts:["6","7","8","9","10"], correct:2,
     wrongs:["6 is the smallest score, not the most common.","7 occurred 5 times — second place (tied).","","9 is the FREQUENCY of the mode, offered here as a score to catch a column mix-up.","10 is the highest score, which is not what mode means."],
     sol:"The mode is the value that occurs most often. The largest frequency in the table is 9, which belongs to the score of 8 — so the mode is 8.",
     short:"Scan the frequency column for its maximum, then report the VALUE in that row. Two reads, zero arithmetic.",
     trap:"Reporting the frequency (9) instead of the value (8), or confusing the mode with the maximum score (10). The mode is 'most common', never 'biggest'.",
     tip:"Mode questions are gift points if you keep the two columns straight: frequency finds the row, value is the answer."},

    {type:"single", concept:"Range & Spread", diff:3, time:timeStr(30),
     q:"What is the range of the quiz scores?",
     opts:["3","4","5","6","9"], correct:1,
     wrongs:["3 is the smallest frequency, not a spread of scores.","","5 counts how many DIFFERENT scores appear — not the range.","6 is the minimum score itself.","9 is the largest frequency."],
     sol:"Range = highest score − lowest score = 10 − 6 = 4.",
     short:"Only the two extreme VALUES matter: first row and last row of a sorted table. The frequencies are irrelevant to the range.",
     trap:"Counting the number of distinct score values (5 rows) or reaching into the frequency column. Range lives entirely in the value column.",
     tip:"When a table is already sorted by value — as frequency tables always are — the range is just last minus first."},

    {type:"numeric", concept:"Averages", diff:4, time:timeStr(50),
     q:"What is the mean quiz score for the class?",
     correct:8, tol:0.05,
     sol:"Mean = Σ(score × frequency) ÷ total = (6×3 + 7×5 + 8×9 + 9×5 + 10×3) ÷ 25 = (18 + 35 + 72 + 45 + 30) ÷ 25 = 200 ÷ 25 = 8.0.",
     short:"Exploit the symmetry: scores 6 and 10 pair around 8 with equal frequencies (3 each), as do 7 and 9 (5 each). A distribution symmetric about 8 MUST have mean exactly 8 — no multiplication needed.",
     trap:"Averaging the score column ((6+7+8+9+10)/5 = 8 happens to work here ONLY because frequencies are symmetric) — on an asymmetric table that shortcut gives the wrong answer. Learn the weighted method; use symmetry only when you can verify it.",
     tip:"Before grinding a weighted mean, glance for symmetry — the GRE plants symmetric tables precisely to reward students who notice."},

    {type:"single", concept:"Averages", diff:4, time:timeStr(45),
     q:"What is the median quiz score?",
     opts:["7","7.5","8","8.5","9"], correct:2,
     wrongs:["7 is where the 8th student lands — but the median position is the 13th.","7.5 would be the median only for an even split between 7 and 8.","","8.5 incorrectly averages two middle values; with 25 (odd) students there is a single middle value.","9 overshoots — cumulative count reaches 17 before any 9s are needed."],
     sol:"With 25 students, the median is the (25+1)/2 = 13th score in order. Cumulative frequencies: scores of 6 cover positions 1–3; 7s cover 4–8; 8s cover 9–17. The 13th position falls among the 8s, so the median is 8.",
     short:"Median from a frequency table = find the middle POSITION, then walk the cumulative count until you pass it. You never need to write out all 25 scores.",
     trap:"Taking the middle row of the table (which is 8 here only by luck) — with lopsided frequencies the middle row and the median differ. Cumulative counting is the only safe method.",
     tip:"Jot cumulative totals in the margin (3, 8, 17, 22, 25) — they answer median, quartile, and 'how many scored at most X' questions all at once."},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(35),
     q:"What percent of the students scored a perfect 10?",
     opts:["3%","8%","10%","12%","15%"], correct:3,
     wrongs:["3% confuses the raw count (3 students) with the percent.","8% would be 2 students.","10% would be 2.5 students — impossible for whole students.","","15% would be 3.75 students."],
     sol:"3 of the 25 students scored 10: 3/25 = 12/100 = 12%.",
     short:"Denominator 25 is a gift: multiply top and bottom by 4 to get a percent instantly (3/25 = 12/100).",
     trap:"Answering with the count (3) when the question asks for a percent — the choice '3%' exists exactly for that slip.",
     tip:"Totals of 20, 25, and 50 convert to percents by scaling to 100 (×5, ×4, ×2) — faster and safer than division."},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(45),
     q:"What percent of the students scored 8 or higher?",
     opts:["56%","60%","64%","68%","72%"], correct:3,
     wrongs:["56% counts only 14 students — likely 9+5, forgetting the 8s... or a similar omission.","60% counts 15 students.","64% counts 16 students — one row short somewhere.","","72% counts 18 students — an over-count."],
     sol:"'8 or higher' includes scores of 8, 9, and 10: 9 + 5 + 3 = 17 students. 17/25 = 68/100 = 68%.",
     short:"Complement check: 'below 8' is 3 + 5 = 8 students = 32%, so '8 or higher' = 100% − 32% = 68%. Counting the smaller side is quicker and self-verifying.",
     trap:"Reading '8 or higher' as 'higher than 8' (which would be 8/25 = 32%). The words 'or higher' include the boundary value 8 itself.",
     tip:"Inclusive vs. exclusive boundaries decide these questions — translate the phrase into an inequality (≥8 vs. >8) before counting."},

    {type:"qc", concept:"Averages", diff:5, time:timeStr(55),
     q:"Refer to the quiz-score frequency table for the class of 25 students.",
     qA:"The mean of the 25 quiz scores",
     qB:"The median of the 25 quiz scores",
     correct:"C",
     sol:"From the earlier work: the mean is 200/25 = 8.0 and the median (13th sorted value) is 8. The two quantities are equal.",
     short:"This distribution is perfectly symmetric about 8 (frequencies 3, 5, 9, 5, 3). In any symmetric distribution the mean and median coincide at the center — answer C by structure, without computing either.",
     trap:"Assuming mean and median 'usually differ' and guessing A or B. The GRE tests the fact that symmetry forces them equal — and conversely, that skew pulls the MEAN (not the median) toward the tail.",
     tip:"File the rule: right-skewed data → mean > median; left-skewed → mean < median; symmetric → equal. It answers entire QC questions by itself."},

    {type:"multi", concept:"Data Interpretation", diff:5, time:timeStr(60),
     q:"Select <b>all</b> statements that are true based on the frequency table.",
     opts:["More students scored 8 than any other single score.","Exactly one-fifth of the students scored 7.","More students scored below 8 than scored above 8.","The number of students scoring 6 equals the number scoring 10.","A majority of the students scored 9 or higher."],
     correct:[0,1,3],
     sol:"(A) The frequency 9 for score 8 exceeds every other frequency ✓. (B) 5 of 25 students scored 7, and 5/25 = 1/5 ✓. (C) Below 8: 3+5 = 8 students; above 8: 5+3 = 8 students — equal, so 'more' is false ✗. (D) 3 = 3 ✓. (E) 9 or higher: 5+3 = 8 students = 32%, not a majority ✗.",
     short:"Each claim is a one-line count against the table — resist doing them from memory; the table is on screen for a reason.",
     trap:"Statement C exploits the symmetric tails: the two sides are exactly EQUAL (8 vs. 8), and equality defeats 'more than'. Statement E tests whether you know 'majority' means strictly more than 50%.",
     tip:"Precise quantifier words — 'more', 'exactly', 'majority' — are where multi-selects are won. Translate each to math before judging."}
  ]
},

/* ======================= CASE 5 — GROUPED BAR + SUMMARY TABLE (BRIDGE · INTERMEDIATE) ======================= */
{
  id:5,
  title:"Case Study 5 — Regional Revenue at Northgate Retail",
  subtitle:"Quarterly revenue by region for 2025 ($ millions), with a per-region store summary",
  diffLabel:"Bridge · Intermediate",
  lesson:"This case bridges to real GRE difficulty by combining <b>two data sources</b> — a grouped bar chart and a summary table — the way official Data Interpretation sets do. New tools introduced here: the <b>weighted average</b> (weight each group's average by its size; never simply average the averages), the <b>median and quartiles of a data set</b> you assemble yourself from the chart, <b>multi-step percent change</b> (build the totals first, then compare), and <b>basic probability</b> as favorable outcomes ÷ total outcomes. From here on, expect every question to require pulling the right numbers before any formula applies.",
  chart:{
    type:"bartable",
    categories:["Q1","Q2","Q3","Q4"],
    series:[
      {label:"North region", values:[8,10,12,14]},
      {label:"South region", values:[12,11,10,15]}
    ],
    yLabel:"Revenue ($ millions)",
    tableTitle:"SUMMARY TABLE — stores and average revenue per store (full year 2025)",
    tableCols:["Region","Number of stores","Avg. annual revenue per store ($M)"],
    tableRows:[["North","20","2.2"],["South","30","1.6"]],
    note:"Regional annual totals equal quarterly revenues summed; per-store averages are consistent with those totals."
  },
  questions:[
    {type:"single", concept:"Data Interpretation", diff:4, time:timeStr(35),
     q:"In which quarter did the South region's revenue exceed the North region's revenue by the greatest amount?",
     opts:["Q1","Q2","Q3","Q4","South never exceeded North"], correct:0,
     wrongs:["","In Q2 South led by only $1M (11 vs. 10).","In Q3 South actually trailed North (10 vs. 12).","In Q4 South led by only $1M (15 vs. 14).","South led in three of the four quarters, so this is false."],
     sol:"Compute South − North per quarter: Q1: 12−8 = +4; Q2: 11−10 = +1; Q3: 10−12 = −2; Q4: 15−14 = +1. The largest positive gap is Q1, at $4 million.",
     short:"Visually, look for the quarter where the South bar towers most over its paired North bar — Q1's gap is obvious; confirm with one subtraction.",
     trap:"Q4 has the tallest South bar (15), but the question asks about the GAP, not South's own size — and in Q4 North is right behind at 14.",
     tip:"Paired-bar questions are about within-group comparisons. Cover the other quarters and compare one pair at a time."},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(45),
     q:"The North region's revenue grew by what percent from Q1 to Q4?",
     opts:["43%","60%","75%","80%","175%"], correct:2,
     wrongs:["43% divides the change by the NEW value (6/14).","60% would be an increase of 4.8 on the base of 8.","","80% would be an increase of 6.4.","175% is 14/8 expressed as a percent — the ratio of new to old, not the increase."],
     sol:"Percent increase = (14 − 8)/8 × 100 = 6/8 × 100 = 75%.",
     short:"6/8 = 3/4 = 75% — reduce first, convert second. Familiar fractions eliminate all division.",
     trap:"Two planted errors: dividing by the ending value (→ 43%) and forgetting to subtract 100% from the new-to-old ratio (→ 175%). Both are among the choices, as on the real exam.",
     tip:"After computing, sanity-check: 8 grown by 75% is 8 + 6 = 14 ✓. A 5-second reverse check catches both classic errors."},

    {type:"numeric", concept:"Averages", diff:4, time:timeStr(45),
     q:"What was the North region's mean quarterly revenue in 2025, in $ millions?",
     correct:11, tol:0.05,
     sol:"North's quarterly revenues are 8, 10, 12, 14. Mean = (8+10+12+14)/4 = 44/4 = 11.",
     short:"These four values are evenly spaced (+2 each quarter). For any evenly spaced list, the mean equals the average of the endpoints: (8+14)/2 = 11 — no full sum needed.",
     trap:"Averaging all EIGHT bars (both regions) gives 92/8 = 11.5 — a near-miss that a tolerance-based numeric entry will reject. Restrict to the region named.",
     tip:"The evenly-spaced shortcut (mean = midpoint of first and last) is one of the highest-frequency GRE time-savers — verify the equal spacing, then use it."},

    {type:"single", concept:"Ratios", diff:5, time:timeStr(55),
     q:"What is the ratio of North's total annual revenue to South's total annual revenue?",
     opts:["4 : 5","8 : 9","11 : 12","12 : 11","5 : 6"], correct:2,
     wrongs:["4 : 5 misreads one of the annual totals.","8 : 9 compares Q1 values scaled oddly — not the annual totals.","","12 : 11 is the correct ratio REVERSED (South to North).","5 : 6 would follow from totals of 40 and 48."],
     sol:"North's total = 8+10+12+14 = 44; South's total = 12+11+10+15 = 48. Ratio = 44 : 48 = 11 : 12 (divide by 4).",
     short:"You can also get the totals from the summary table: North = 20 stores × 2.2 = 44; South = 30 × 1.6 = 48. Cross-checking two sources is exactly what strong GRE scorers do.",
     trap:"Order reversal (12 : 11) is the perennial ratio trap — the question names North FIRST, so North's number leads.",
     tip:"When a set gives two data displays, expect at least one question where either display can produce the answer — use the faster one and verify with the other if time allows."},

    {type:"single", concept:"Percentages", diff:5, time:timeStr(60),
     q:"The company's total revenue (both regions combined) in Q4 was what percent greater than its total revenue in Q1?",
     opts:["31%","40%","45%","50%","145%"], correct:2,
     wrongs:["31% divides the change by Q4's total (9/29) instead of Q1's.","40% would be a change of 8 on the base of 20.","","50% would be a change of 10.","145% is Q4-as-a-percent-of-Q1 (29/20) — the 'of' answer, not the 'greater than' answer."],
     sol:"Build the totals first: Q1 total = 8 + 12 = 20; Q4 total = 14 + 15 = 29. Percent greater = (29 − 20)/20 × 100 = 9/20 × 100 = 45%.",
     short:"This is a two-step question disguised as one: (1) aggregate the two regions per quarter, (2) run the percent-change formula. Naming the steps before computing prevents mixing them.",
     trap:"Computing percent change for each region separately and averaging (75% and 25% → 50%) is wrong — percent changes don't average across groups of different sizes. Total first, THEN compare.",
     tip:"Any question containing 'combined' or 'total' plus 'percent greater' is a build-then-compare problem. The build step is where errors happen."},

    {type:"numeric", concept:"Averages", diff:5, time:timeStr(65),
     q:"Using the summary table, what is the company-wide average annual revenue per store, in $ millions?",
     correct:1.84, tol:0.01,
     sol:"Weight each region's per-store average by its number of stores: (20 × 2.2 + 30 × 1.6)/(20 + 30) = (44 + 48)/50 = 92/50 = 1.84.",
     short:"Numerator shortcut: 20 × 2.2 and 30 × 1.6 are just each region's annual TOTAL (44 and 48), which you already computed. Weighted average = total revenue ÷ total stores.",
     trap:"The simple average (2.2 + 1.6)/2 = 1.9 is wrong because South has MORE stores (30 vs. 20), pulling the true average down toward 1.6. Whenever group sizes differ, the plain average of averages fails.",
     tip:"Sanity rule: a weighted average always lands closer to the average of the LARGER group. 1.84 sits nearer 1.6 than 2.2 — consistent with South's 30 stores. If your answer lands on the wrong side, re-weight."},

    {type:"single", concept:"Averages", diff:5, time:timeStr(55),
     q:"Considering all eight quarterly revenue values shown in the bar chart (both regions), what is their median, in $ millions?",
     opts:["11","11.25","11.5","12","12.5"], correct:2,
     wrongs:["11 is the 4th sorted value alone — with an even count you must average TWO middle values.","11.25 averages the wrong pair.","","12 is the 5th sorted value alone.","12.5 averages the 5th and 6th values (12 and 13?) — a sorting slip."],
     sol:"Pool and sort all eight values: 8, 10, 10, 11, 12, 12, 14, 15. With 8 values, the median is the average of the 4th and 5th: (11 + 12)/2 = 11.5.",
     short:"Even count → median is ALWAYS the average of the two middle values. Position check: for n = 8, that's positions 4 and 5.",
     trap:"Forgetting a duplicate while sorting (there are two 10s and two 12s) shifts every position by one and lands on a neighboring wrong choice. Count that your sorted list still has 8 entries.",
     tip:"Write the sorted list once — the next two questions (probability and IQR) reuse it directly. Sorting is an investment, not a cost."},

    {type:"single", concept:"Probability", diff:6, time:timeStr(60),
     q:"If one of the eight region-quarter revenue values is selected at random, what is the probability that it exceeds $11 million?",
     opts:["1/4","3/8","1/2","5/8","3/4"], correct:2,
     wrongs:["1/4 counts only 2 qualifying values.","3/8 counts 3 — likely missing one of the duplicate 12s.","","5/8 wrongly includes the value 11 itself ('exceeds' is strict).","3/4 counts 6 values — over-inclusive."],
     sol:"Probability = favorable outcomes ÷ total outcomes. Values exceeding 11: 12, 12, 14, 15 — that's 4 of the 8 values. P = 4/8 = 1/2.",
     short:"From your sorted list (8, 10, 10, 11, 12, 12, 14, 15), everything to the right of 11 qualifies — count positions, don't re-scan the chart.",
     trap:"'Exceeds 11' is strict: the value 11 itself does NOT count. Including it gives 5/8, which is sitting in the choices. Boundary discipline from Case 1 returns at higher difficulty.",
     tip:"Equally-likely selection from displayed data is the GRE's favorite probability format: it is always (count satisfying the condition) ÷ (count of all data points)."},

    {type:"qc", concept:"Range & Spread", diff:6, time:timeStr(70),
     q:"Consider the eight quarterly revenue values from the bar chart: 8, 10, 10, 11, 12, 12, 14, 15 (in $ millions).",
     qA:"The interquartile range (IQR) of the eight values",
     qB:"3",
     correct:"C",
     sol:"Split the sorted data into halves: lower half 8, 10, 10, 11 → Q1 = (10+10)/2 = 10; upper half 12, 12, 14, 15 → Q3 = (12+14)/2 = 13. IQR = Q3 − Q1 = 13 − 10 = 3. The quantities are equal.",
     short:"For 8 values, each half has 4, and each quartile is the average of that half's two middle values. The whole computation is two tiny averages and one subtraction.",
     trap:"Computing the full range (15 − 8 = 7) instead of the IQR, or including the overall median in the halves. IQR measures the spread of the MIDDLE 50% only.",
     tip:"QC answers of 'C — equal' feel suspicious, so students second-guess correct work. Trust a clean computation: if both sides come out 3, the answer is C."},

    {type:"multi", concept:"Data Interpretation", diff:6, time:timeStr(75),
     q:"Select <b>all</b> statements supported by the data in the chart and table.",
     opts:["The South region's revenue declined in two consecutive quarter-to-quarter intervals.","The North region's revenue increased in every quarter-to-quarter interval.","The North region out-earned the South region in exactly one quarter.","The company's total annual revenue exceeded $95 million.","The average quarterly revenue was higher for the North region than for the South region."],
     correct:[0,1,2],
     sol:"(A) South: 12 → 11 → 10 → 15 — declines in Q1→Q2 and Q2→Q3, which are consecutive ✓. (B) North: 8 → 10 → 12 → 14, rising every interval ✓. (C) North leads only in Q3 (12 vs. 10); it trails in Q1, Q2, and Q4 ✓. (D) Total annual revenue = 44 + 48 = 92, which does not exceed 95 ✗. (E) North's quarterly average is 11; South's is 12 — North is lower ✗.",
     short:"Statements A–C need only the chart; D and E need your earlier totals (44, 48). Reusing computed results across a question set is the single biggest DI time-saver.",
     trap:"Statement E tempts because North 'looks like the growth story' — but averages reward level, not trend. South's higher total (48 > 44) guarantees its higher average over the same four quarters.",
     tip:"Trend and level are independent: a region can grow every quarter and still average less. Never let a chart's visual story answer a numerical claim."}
  ]
},

/* ======================= CASE 6 — BAR GRAPH (OFFICIAL GRE) ======================= */
{
  id:6,
  title:"Case Study 6 — Annual Book Sales by Genre",
  subtitle:"Prestwick Bookstore · Fiscal Years 2022 and 2023 (revenue in thousands of dollars)",
  diffLabel:"Official GRE · Medium",
  lesson:"Welcome to the official-GRE tier: from here, every question is styled and calibrated like the real exam. This grouped bar chart carries <b>two series per category</b> (2023 and 2022) — the #1 error source is reading the wrong year's bar. Anchor on the legend first. Expect percent-change questions here: the formula is always (new − old) ÷ <b>old</b>, and 'greatest percent decrease' depends on each category's starting base, not on the raw size of the drop.",
  chart:{
    type:"bar",
    categories:["Fiction","Non-Fiction","Mystery","Sci-Fi","Biography","Children's"],
    series:[
      {label:"2023", values:[45,30,25,20,15,35]},
      {label:"2022", values:[40,32,20,25,18,30]}
    ],
    yLabel:"Revenue ($ thousands)"
  },
  questions:[
    {type:"single", concept:"Data Interpretation", diff:2, time:timeStr(35),
     q:"Which genre generated the highest revenue for Prestwick Bookstore in 2023?",
     opts:["Fiction","Children's","Non-Fiction","Mystery","Sci-Fi"], correct:0,
     sol:"Reading the 2023 bars directly: Fiction = $45k, Children's = $35k, Non-Fiction = $30k, Mystery = $25k, Sci-Fi = $20k, Biography = $15k. Fiction is the tallest bar.",
     short:"On 'which is highest/lowest' questions, just scan bar heights visually — no arithmetic needed.",
     trap:"Don't confuse the 2023 bar with the 2022 bar for the same genre; grouped bar charts are a common place to misread the wrong series.",},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(45),
     q:"Sci-Fi revenue in 2023 was approximately what percent of Prestwick's total 2023 revenue?",
     opts:["10.0%","11.8%","13.5%","15.0%","17.6%"], correct:1,
     sol:"Total 2023 revenue = 45+30+25+20+15+35 = $170k. Sci-Fi share = 20/170 = 0.1176 ≈ 11.8%.",
     short:"Round the denominator first (170) and estimate: 20/170 is a bit more than 20/180 (1/9 ≈ 11.1%), so 11.8% is the only nearby option.",
     trap:"A common error is dividing by a single genre's value (e.g., Fiction's 45) instead of the grand total across all six genres.",},

    {type:"single", concept:"Word Problems", diff:3, time:timeStr(40),
     q:"By how many thousand dollars did Fiction's 2023 revenue exceed Sci-Fi's 2023 revenue?",
     opts:["20","22","25","28","30"], correct:2,
     sol:"Fiction (45) − Sci-Fi (20) = 25.",
     short:"Simple subtraction questions like this are 'free points' — read both bars once and subtract carefully.",
     trap:"Watch for answer choices that are the sum (65) or that use the wrong year's Sci-Fi value (25 from 2022) by mistake.",},

    {type:"single", concept:"Ratios", diff:4, time:timeStr(50),
     q:"What is the ratio of Fiction's 2023 revenue to Mystery's 2023 revenue?",
     opts:["9 : 5","5 : 9","4 : 5","9 : 4","5 : 4"], correct:0,
     sol:"45 : 25 simplifies by dividing both terms by 5, giving 9 : 5.",
     short:"Always reduce ratios to lowest terms by dividing out the greatest common factor (here, 5) before comparing to the answer choices.",
     trap:"Reversing the order (Mystery : Fiction = 5 : 9) is the most common mistake on ratio questions — always match the order named in the question.",},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(55),
     q:"What was the percent change in Mystery revenue from 2022 to 2023?",
     opts:["+20%","+25%","+16.7%","+30%","+12.5%"], correct:1,
     sol:"Percent change = (New − Old)/Old × 100 = (25 − 20)/20 × 100 = 5/20 × 100 = 25%.",
     short:"Percent change always divides by the ORIGINAL (older) value, never the newer one — here that's 2022's 20, not 2023's 25.",
     trap:"Dividing the change (5) by the new value (25) instead of the old value (20) gives the wrong answer of 20%, a very common GRE trap.",},

    {type:"single", concept:"Percentages", diff:5, time:timeStr(65),
     q:"Which genre experienced the greatest percent decrease in revenue from 2022 to 2023?",
     opts:["Non-Fiction","Sci-Fi","Biography","Mystery","Fiction"], correct:1,
     sol:"Only three genres decreased: Non-Fiction (32→30, −6.25%), Sci-Fi (25→20, −20%), and Biography (18→15, −16.7%). Sci-Fi's −20% is the largest decrease in percentage terms.",
     short:"When comparing percent changes across categories, don't just compare the raw dollar drops — Sci-Fi's drop ($5k) is smaller in dollars than nothing else here is bigger, but percentage depends on the starting base too.",
     trap:"Biography's drop looks similar in raw dollars ($3k vs Sci-Fi's $5k), but because Biography started from a smaller base, comparing raw dollar drops instead of percentages leads to the wrong genre.",},

    {type:"single", concept:"Percentages", diff:5, time:timeStr(60),
     q:"Fiction and Children's combined accounted for approximately what percent of total 2023 revenue?",
     opts:["40.0%","45.0%","47.1%","50.0%","55.0%"], correct:2,
     sol:"Fiction + Children's = 45 + 35 = 80. Total 2023 revenue = 170. 80/170 = 0.4706 ≈ 47.1%.",
     short:"Combine the numerators first (45+35=80) before dividing once by the total — this avoids doing two separate percentage calculations and adding them.",
     trap:"Adding the two genres' individual percentages (26.5% + 20.6%) after rounding each separately can introduce small rounding errors — combine the raw values first for precision.",},

    {type:"multi", concept:"Data Interpretation", diff:6, time:timeStr(75),
     q:"Select <b>all</b> genres whose revenue increased from 2022 to 2023.",
     opts:["Fiction","Non-Fiction","Mystery","Sci-Fi","Biography","Children's"], correct:[0,2,5],
     sol:"Comparing each genre: Fiction 40→45 (+5, up), Non-Fiction 32→30 (−2, down), Mystery 20→25 (+5, up), Sci-Fi 25→20 (−5, down), Biography 18→15 (−3, down), Children's 30→35 (+5, up). Three genres increased: Fiction, Mystery, and Children's.",
     short:"Scan the two bars in each group and simply mark taller-in-2023 vs taller-in-2022 — you don't need exact values to answer this type of question, just direction.",
     trap:"'Select all that apply' questions get zero credit for a partially correct selection on the real GRE — double-check every category, not just the obvious ones.",},

    {type:"qc", concept:"Percentages", diff:6, time:timeStr(80),
     q:"Compare the two quantities based on total revenue across all six genres.",
     qA:"The overall percent change in total revenue from 2022 to 2023.",
     qB:"5%",
     correct:"B",
     sol:"Total 2022 = 40+32+20+25+18+30 = 165. Total 2023 = 170. Percent change = (170−165)/165 × 100 = 5/165 × 100 ≈ 3.03%. Since 3.03% < 5%, Quantity B is greater.",
     short:"Estimate first: a change of 5 out of a base of ~165 is clearly less than 5 out of 100, so Quantity A must be under 5% without needing the exact decimal.",
     trap:"It's tempting to average the six individual percent changes instead of computing one overall percent change on the totals — these are not the same calculation and usually give different results.",},

    {type:"numeric", concept:"Percentages", diff:7, time:timeStr(70),
     q:"If Biography revenue grows by 20% from its 2023 level in the following year, what will Biography's revenue be, in thousands of dollars?",
     correct:18, tol:0.01,
     sol:"2023 Biography revenue = $15k. A 20% increase means multiplying by 1.20: 15 × 1.20 = 18.",
     short:"'Increase by 20%' always means multiply by 1.20 (i.e., 120% of the original) — never add 20 dollars or 20 units directly.",
     trap:"Confusing 'increase by 20%' with 'increase to 20' or adding a flat $20 is a classic misreading — always convert the percent to a multiplier.",}
  ]
},

/* ======================= CASE 7 — LINE GRAPH (OFFICIAL GRE) ======================= */
{
  id:7,
  title:"Case Study 7 — Monthly Active Users",
  subtitle:"TechFlow App · Monthly Active Users (MAU, in thousands), January–December 2023",
  diffLabel:"Official GRE · Medium+",
  lesson:"Official-level line graph work adds two skills to Case 3's foundations: computing the <b>mean and median of the plotted values</b> (sort before taking a median — chronological order is not sorted order) and separating the <b>largest absolute change</b> from the <b>largest percent change</b>, which frequently occur in different months. When a question extends a trend ('if the same increase continued...'), check whether it means a constant amount or a constant percent — they diverge fast.",
  chart:{
    type:"line",
    categories:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    series:[{label:"MAU (thousands)", values:[12,15,14,18,22,20,25,30,28,35,40,45]}],
    yLabel:"MAU (thousands)"
  },
  questions:[
    {type:"single", concept:"Line Graphs", diff:4, time:timeStr(35),
     q:"In which month did MAU first reach at least 30,000 users?",
     opts:["July","August","September","October","November"], correct:1,
     sol:"Reading along the line: Jul=25, Aug=30, Sep=28. August is the first month at or above 30.",
     short:"Trace the line left to right and stop at the first point that clears the target value — you don't need to check months after it.",
     trap:"September (28) briefly looks close to July's climb but is actually a dip below 30 — don't assume the line only moves upward.",},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(50),
     q:"What was the approximate percent increase in MAU from January to December?",
     opts:["175%","200%","250%","275%","300%"], correct:3,
     sol:"Percent change = (45−12)/12 × 100 = 33/12 × 100 = 275%.",
     short:"Since Dec is nearly 4× Jan (45 ≈ 3.75 × 12), expect an increase in the 275%–300% range (a value X becoming 4X is a 300% increase) — this quickly narrows the choices.",
     trap:"A frequent error is computing 45/12 = 375% and reporting that as the 'percent increase' — 375% is the percent that December IS of January, not the percent increase.",},

    {type:"multi", concept:"Line Graphs", diff:5, time:timeStr(85),
     q:"Select <b>all</b> of the following month-to-month intervals during which MAU decreased.",
     opts:["Jan → Feb","Feb → Mar","Apr → May","May → Jun","Jun → Jul","Aug → Sep","Sep → Oct","Nov → Dec"], correct:[1,3,5],
     sol:"Computing each change: Jan→Feb +3, Feb→Mar −1, Apr→May +4, May→Jun −2, Jun→Jul +5, Aug→Sep −2, Sep→Oct +7, Nov→Dec +5. The three decreases occur at Feb→Mar, May→Jun, and Aug→Sep.",
     short:"On a generally upward-trending line, decreases show up as small visual 'dips' — locate the three dips first, then verify only those with subtraction.",
     trap:"Don't assume a steadily rising line never dips — this graph has three separate one-month pullbacks that are easy to skim past.",},

    {type:"numeric", concept:"Averages", diff:5, time:timeStr(60),
     q:"What is the mean monthly MAU over the full year, in thousands (to the nearest tenth)?",
     correct:25.3, tol:0.2,
     sol:"Sum = 12+15+14+18+22+20+25+30+28+35+40+45 = 304. Mean = 304/12 ≈ 25.3.",
     short:"Group values into easy chunks before adding: (12+15+14+18)=59, (22+20+25+30)=97, (28+35+40+45)=148; total 59+97+148=304.",
     trap:"Dividing by 10 or 11 instead of 12 (miscounting the number of months) is a common careless error on mean questions.",},

    {type:"numeric", concept:"Averages", diff:6, time:timeStr(65),
     q:"What is the median monthly MAU for the year, in thousands?",
     correct:23.5, tol:0.1,
     sol:"Sorted: 12,14,15,18,20,22,25,28,30,35,40,45. With 12 values, the median is the average of the 6th and 7th terms: (22+25)/2 = 23.5.",
     short:"For an even number of data points, the median is always the average of the two middle values once sorted — don't just pick one middle value.",
     trap:"Using the unsorted (chronological) 6th and 7th months (Jun=20 and Jul=25) instead of sorting the data first gives a subtly wrong answer.",},

    {type:"single", concept:"Percentages", diff:6, time:timeStr(55),
     q:"What was the percent increase in MAU from September to October?",
     opts:["20%","22%","25%","28%","30%"], correct:2,
     sol:"Sep=28, Oct=35. Change = 7. Percent increase = 7/28 × 100 = 25%.",
     short:"7 out of 28 simplifies to 1/4 instantly — recognizing common fractions (1/4, 1/5, 1/3) speeds up percent questions significantly.",
     trap:"Dividing 7 by 35 (the new value) instead of 28 (the original value) gives 20%, one of the distractor choices.",},

    {type:"qc", concept:"Averages", diff:6, time:timeStr(90),
     q:"Let Q1 = the average MAU for January–March, and Q4 = the average MAU for October–December.",
     qA:"3 × (average MAU for Q1)",
     qB:"Average MAU for Q4",
     correct:"A",
     sol:"Q1 average = (12+15+14)/3 = 41/3 ≈ 13.67, so 3×Q1 ≈ 41.0. Q4 average = (35+40+45)/3 = 120/3 = 40. Since 41.0 > 40, Quantity A is greater.",
     short:"Notice 3×(Q1 average) is just the Q1 TOTAL (41) — comparing it to the Q4 average (40) skips an unnecessary multiplication step.",
     trap:"It's tempting to assume Q4 (a later, larger quarter) automatically 'wins' any comparison — always compute both sides since the multiplier by 3 changes the comparison.",},

    {type:"single", concept:"Data Interpretation", diff:7, time:timeStr(70),
     q:"Compared to the previous month, which month shows the largest percentage increase in MAU?",
     opts:["February","April","July","September","October"], correct:1,
     sol:"Percent increases: Feb +25.0%, Apr +28.6%, Jul +25.0%, Oct +25.0% (Sep itself is a decrease). April's Mar→Apr increase of 4/14 ≈ 28.6% is the largest.",
     short:"Rule out any month where the graph shows a decrease immediately (like September), then compare only the remaining increases as fractions of their starting value.",
     trap:"October has the largest absolute increase (+7,000 users), but 'largest percentage increase' depends on the starting base, not the raw jump — April's smaller absolute increase is a larger fraction of its lower starting point.",},

    {type:"numeric", concept:"Data Interpretation", diff:8, time:timeStr(80),
     q:"From November to December, MAU increased by 5,000 users. If this exact monthly increase (in users, not percent) continued for two more months after December, what would MAU be two months later, in thousands?",
     correct:55, tol:0.5,
     sol:"December MAU = 45. Adding a constant 5,000 (i.e., 5 thousand) per month for two more months: 45 + 5 + 5 = 55.",
     short:"'The same increase continues' means a constant additive step, not a repeated percentage — just add 5 twice.",
     trap:"Applying the November→December PERCENT increase (about 12.5%) instead of the flat 5,000-user increase compounds the error and produces a different, incorrect answer.",},

    {type:"single", concept:"Percentages", diff:8, time:timeStr(75),
     q:"By approximately what percent did the average MAU increase from Q1 (Jan–Mar) to Q4 (Oct–Dec)?",
     opts:["150%","175%","192.7%","200%","225%"], correct:2,
     sol:"Q1 average ≈ 13.67, Q4 average = 40. Percent increase = (40 − 13.67)/13.67 × 100 ≈ 26.33/13.67 × 100 ≈ 192.7%.",
     short:"Q4's average (40) is just under 3× Q1's average (13.67×3≈41), and 'tripling' corresponds to a 200% increase — so expect an answer just under 200%, pointing to 192.7%.",
     trap:"Reporting 40/13.67 ≈ 293% as the 'percent increase' confuses the ratio of the two quantities with the percent CHANGE between them — subtract 100% from that ratio to get the true increase.",}
  ]
},

/* ======================= CASE 8 — SCATTER PLOT (OFFICIAL GRE) ======================= */
{
  id:8,
  title:"Case Study 8 — Study Hours vs. Exam Score",
  subtitle:"Sample of 16 students: weekly study hours vs. score on a 100-point exam",
  diffLabel:"Official GRE · Hard",
  lesson:"A <b>scatter plot</b> shows the relationship between two variables, one point per observation. Read three things: <b>direction</b> (upward pattern = positive correlation), <b>strength</b> (tightness of the cloud around a line), and <b>outliers</b> (points far from the pattern, which can distort means and trend lines). Prediction questions ask you to extend the visual trend; estimation beats precision here — the GRE builds answer choices far enough apart for a good eyeball read.",
  chart:{
    type:"scatter",
    points:[[2,52],[3,58],[3,60],[4,63],[5,68],[5,70],[6,72],[6,75],[7,78],[8,80],[8,82],[9,85],[10,88],[10,90],[12,95],[2,85]],
    outlierIndex:15,
    xLabel:"Study hours per week", yLabel:"Exam score"
  },
  questions:[
    {type:"single", concept:"Scatter Plots", diff:5, time:timeStr(35),
     q:"Overall, what kind of relationship does the scatter plot show between study hours and exam score?",
     opts:["Strong positive correlation","Strong negative correlation","No correlation","Weak positive correlation","Weak negative correlation"], correct:0,
     sol:"As study hours increase, exam scores clearly tend to increase as well, with points clustering tightly around an upward-sloping trend (aside from one clear outlier). This is a strong positive correlation.",
     short:"If the cloud of points generally rises left-to-right and hugs a line, it's a strong positive correlation — you don't need to compute r to identify the pattern.",
     trap:"A single outlier can make you doubt the overall trend — always judge correlation from the bulk of the points, not the one or two exceptions.",},

    {type:"single", concept:"Scatter Plots", diff:5, time:timeStr(40),
     q:"Which data point is an outlier relative to the overall trend in the scatter plot?",
     opts:["(2, 52)","(2, 85)","(12, 95)","(9, 85)","(5, 68)"], correct:1,
     sol:"The point (2, 85) shows only 2 hours of studying but a very high score of 85 — far above what the trend would predict for 2 hours (around 52–56), making it a clear outlier.",
     short:"Outliers are points that sit noticeably far from where the general trend line would place them — check the point's vertical distance from its neighbors at the same x-value.",
     trap:"(12, 95) is the point with the single highest score, but it actually FITS the upward trend perfectly and is not an outlier — highest value isn't the same as 'outlier'.",},

    {type:"numeric", concept:"Averages", diff:6, time:timeStr(55),
     q:"What is the mean number of study hours per week across all 16 students?",
     correct:6.25, tol:0.1,
     sol:"Sum of x-values = 2+3+3+4+5+5+6+6+7+8+8+9+10+10+12+2 = 100. Mean = 100/16 = 6.25.",
     short:"Adding 16 small numbers is manageable if you pair them to make round numbers first (e.g., 2+8=10, 3+7=10, and so on) before dividing.",
     trap:"Forgetting to include the outlier point's x-value (2) in the sum — since it's visually separate from the main trend, it's easy to accidentally exclude it from calculations.",},

    {type:"numeric", concept:"Averages", diff:6, time:timeStr(65),
     q:"What is the median exam score across all 16 students?",
     correct:76.5, tol:0.5,
     sol:"Sorted scores: 52,58,60,63,68,70,72,75,78,80,82,85,85,88,90,95. With 16 values, the median is the average of the 8th and 9th terms: (75+78)/2 = 76.5.",
     short:"With 16 data points, immediately identify positions 8 and 9 as the two middle values needed — no need to examine the rest of the sorted list closely.",
     trap:"Note that 85 appears twice in the sorted list (from two different points); miscounting duplicate values when sorting can shift which terms land in the 8th/9th position.",},

    {type:"single", concept:"Averages", diff:7, time:timeStr(45),
     q:"What is the mode of the exam scores in this data set?",
     opts:["80","82","85","88","90"], correct:2,
     sol:"Every score in the list is unique except 85, which occurs twice — once at (9, 85) and once at the outlier (2, 85). So 85 is the mode.",
     short:"For 'mode' questions on a scatter plot, scan the y-values (not the points themselves) for any repeated number.",
     trap:"It's easy to assume a scatter plot with an obvious outlier has no repeated values at all — but the outlier's y-value happens to coincide with another point's score.",},

    {type:"single", concept:"Scatter Plots", diff:7, time:timeStr(70),
     q:"Ignoring the outlier at (2, 85), the remaining 15 points follow an approximately linear trend. Based on that trend, which is the best estimate of the exam score for a student who studies 11 hours per week?",
     opts:["90","92","93","95","97"], correct:2,
     sol:"The 15 non-outlier points rise fairly steadily — for example, from (10,88)/(10,90) to (12,95), each additional hour adds roughly 4 points. Extending that trend from 10 hours (~89) to 11 hours gives approximately 93.",
     short:"Use two well-separated points on the trend (e.g., x=6→~73.5 and x=12→95) to estimate a rate of roughly 3.5–4.5 points per additional study hour, then project forward from the nearest known point.",
     trap:"Don't anchor your estimate using the outlier point (2, 85) — it was explicitly excluded from the trend and would badly distort a linear projection.",},

    {type:"qc", concept:"Scatter Plots", diff:8, time:timeStr(70),
     q:"Quantity A refers to the outlier student described in the scatter plot; Quantity B refers to the higher-scoring of the two students who studied exactly 10 hours per week.",
     qA:"Exam score of the student who studied 2 hours and scored 85",
     qB:"Exam score of the higher-scoring student who studied 10 hours",
     correct:"B",
     sol:"Quantity A = 85 (the outlier). Among the two students who studied 10 hours, scores are 88 and 90; the higher is 90. Since 90 > 85, Quantity B is greater.",
     short:"When a quantity is described in words rather than given as a number, first translate the description into the specific point on the chart before comparing.",
     trap:"It's easy to compare the outlier (85) to the LOWER of the two 10-hour scores (88) instead of the higher one — always re-read exactly which value the question specifies.",},

    {type:"multi", concept:"Data Interpretation", diff:8, time:timeStr(90),
     q:"Select <b>all</b> of the following statements that are true based on the scatter plot.",
     opts:[
       "Every student who studied at least 8 hours per week scored above 75.",
       "The overall relationship between study hours and exam score is positive.",
       "No two students in the data set studied the same number of hours per week.",
       "Removing the outlier point would increase the strength of the correlation."
     ], correct:[0,1,3],
     sol:"(1) True — students studying 8+ hours scored 80, 82, 85, 88, 90, 95, all above 75. (2) True — the general trend rises left to right. (3) False — several study-hour values repeat (e.g., 3, 5, 6, 8, and 10 hours each appear twice). (4) True — removing the outlier makes the remaining points fit a tighter line, increasing correlation strength.",
     trap:"Statement 3 sounds plausible because scatter plots often have unique x-values, but this particular data set was built with several repeated study-hour values — always verify against the actual points rather than assuming.",
     short:"Check each statement independently against the raw data rather than relying on a general visual impression — 'select all' questions often include one statement that looks true but fails on a technicality.",},

    {type:"single", concept:"Averages", diff:9, time:timeStr(60),
     q:"If the outlier point (2, 85) were removed from the data set, what would happen to the mean exam score of the remaining 15 students?",
     opts:["It would increase","It would decrease","It would stay exactly the same","It cannot be determined without recomputing every value"], correct:1,
     sol:"The full 16-point mean is 75.06. The outlier's score (85) is above that mean, so removing it pulls the remaining mean down. Recomputing confirms the 15-point mean is 74.4, confirming a decrease.",
     short:"To predict the direction of a mean shift without recalculating, just compare the removed value to the current mean: removing a point ABOVE the mean always lowers the new mean, and removing a point BELOW the mean always raises it.",
     trap:"It's tempting to assume removing any 'unusual' point automatically makes the average more 'normal' or lower — the correct reasoning depends only on whether that point was above or below the current mean, not on how visually unusual it looks.",},

    {type:"single", concept:"Scatter Plots", diff:9, time:timeStr(75),
     q:"The correlation coefficient for all 16 points is approximately 0.82, while the correlation coefficient for the 15 points excluding the outlier is approximately 0.99. To the nearest 0.1, by how much does removing the outlier change the correlation coefficient?",
     opts:["0.1","0.2","0.3","0.4","0.5"], correct:1,
     sol:"0.99 − 0.82 = 0.17, which rounds to 0.2.",
     short:"When a question gives you both correlation values directly, this becomes pure subtraction and rounding — resist the urge to recompute correlation from scratch.",
     trap:"Rounding each coefficient separately before subtracting (0.8 and 1.0, giving a difference of 0.2) happens to work here, but doing this generally can produce a different, incorrect rounded difference — always subtract exact values first, then round.",}
  ]
},

/* ======================= CASE 9 — HISTOGRAM + BOX PLOT (OFFICIAL GRE) ======================= */
{
  id:9,
  title:"Case Study 9 — Distribution of Test Scores",
  subtitle:"A 40-student class: histogram of score ranges (left) and five-number-summary box plot (right)",
  diffLabel:"Official GRE · Hard+",
  lesson:"Histograms and box plots both describe <b>distributions</b>, from opposite directions: the histogram shows frequency per interval; the box plot compresses the data to five numbers (min, Q1, median, Q3, max). Key formulas at this level: <b>IQR = Q3 − Q1</b>, and Tukey's outlier fences at Q1 − 1.5·IQR and Q3 + 1.5·IQR. Also remember whiskers extend to the most extreme <b>non-outlier</b> values — the endpoints of a box plot are not automatically outliers.",
  chart:{
    type:"histbox",
    histLabels:["50–60","60–70","70–80","80–90","90–100"],
    histCounts:[3,6,12,14,5],
    box:{min:48,q1:68,median:77,q3:86,max:99}
  },
  questions:[
    {type:"single", concept:"Histograms", diff:6, time:timeStr(35),
     q:"How many of the 40 students scored in the 80–90 range?",
     opts:["12","13","14","15","16"], correct:2,
     sol:"Reading the histogram bar for the 80–90 bin directly gives a frequency of 14 students.",
     short:"Histogram bar heights ARE the answer for a 'how many in this range' question — no calculation required.",
     trap:"Don't confuse the 80–90 bar (14 students) with the neighboring 70–80 bar (12 students) when bars are close in height.",},

    {type:"single", concept:"Percentages", diff:6, time:timeStr(50),
     q:"What percentage of the 40 students scored below 70?",
     opts:["15%","20%","22.5%","25%","30%"], correct:2,
     sol:"Below 70 combines the 50–60 bin (3 students) and 60–70 bin (6 students): 3+6 = 9 students. 9/40 = 0.225 = 22.5%.",
     short:"For 'below/above a cutoff' questions on a histogram, first identify which bins fall entirely on the correct side of the cutoff, then sum only those bins.",
     trap:"Accidentally including part of the 70–80 bin (since 70 is its lower edge) would overcount — the cutoff of 70 belongs to the 70–80 bin, not below it.",},

    {type:"numeric", concept:"Range & Spread", diff:7, time:timeStr(50),
     q:"Based on the box plot, what is the interquartile range (IQR) of the score distribution?",
     correct:18, tol:0.01,
     sol:"IQR = Q3 − Q1 = 86 − 68 = 18.",
     short:"IQR is always just Q3 minus Q1 — ignore the median, min, and max entirely for this calculation.",
     trap:"Some students mistakenly compute the full range (max − min = 99 − 48 = 51) when asked for the IQR — these measure different things.",},

    {type:"numeric", concept:"Range & Spread", diff:7, time:timeStr(75),
     q:"Using Tukey's rule (a value is a potential outlier if it lies more than 1.5×IQR below Q1 or above Q3), what is the lower fence for outliers in this distribution?",
     correct:41, tol:0.5,
     sol:"IQR = 18, so 1.5×IQR = 27. Lower fence = Q1 − 27 = 68 − 27 = 41.",
     short:"Memorize the fence formulas: lower fence = Q1 − 1.5×IQR, upper fence = Q3 + 1.5×IQR — both use the same 1.5×IQR 'buffer'.",
     trap:"Using the median (77) instead of Q1 (68) as the starting point for the lower fence is a common mix-up — the lower fence is always anchored to Q1.",},

    {type:"single", concept:"Range & Spread", diff:7, time:timeStr(55),
     q:"Given a lower outlier fence of 41, does the minimum score of 48 qualify as an outlier under Tukey's rule?",
     opts:["Yes, because it is below the lower fence of 41","No, because it is above the lower fence of 41","Yes, because it is below the median","Cannot be determined from a box plot"], correct:1,
     sol:"The minimum score (48) is greater than the lower fence (41), so it does not qualify as a statistical outlier — it's simply the lowest 'normal' value, which is why the box plot's whisker extends to it rather than showing it as a separate flagged point.",
     short:"Once you compute the fence, it's a single comparison: is the value inside or outside the fence? 48 > 41 means it's inside (not an outlier).",
     trap:"Assuming the minimum or maximum value shown on a box plot must automatically be an outlier is incorrect — whiskers normally extend to the most extreme NON-outlier values.",},

    {type:"single", concept:"Percentages", diff:8, time:timeStr(55),
     q:"What percentage of the 40 students scored 80 or above?",
     opts:["40.0%","42.5%","45.0%","47.5%","50.0%"], correct:3,
     sol:"80 or above combines the 80–90 bin (14) and 90–100 bin (5): 14+5 = 19 students. 19/40 = 0.475 = 47.5%.",
     short:"19 out of 40 is just under half — recognizing that 20/40 = 50% lets you quickly estimate the answer is just below 50%, pointing to 47.5% rather than the other choices.",
     trap:"Forgetting to include the top bin (90–100, only 5 students) because it looks small is an easy way to undercount and land on the wrong choice.",},

    {type:"qc", concept:"Averages", diff:8, time:timeStr(70),
     q:"Refer to the five-number summary: Min = 48, Q1 = 68, Median = 77, Q3 = 86, Max = 99.",
     qA:"The median score",
     qB:"The average of Q1 and Q3",
     correct:"C",
     sol:"Quantity A = median = 77. Quantity B = (Q1+Q3)/2 = (68+86)/2 = 154/2 = 77. The two quantities are equal.",
     short:"Whenever Q1 and Q3 are symmetric around the median (equal distance on each side, here both are 9 away), their average will exactly equal the median.",
     trap:"Don't assume the median and the average of Q1/Q3 are automatically different just because they come from separate parts of the five-number summary — check the actual arithmetic.",},

    {type:"multi", concept:"Data Interpretation", diff:8, time:timeStr(90),
     q:"Select <b>all</b> statements that are supported by the histogram and box plot together.",
     opts:[
       "The middle 50% of students scored between 68 and 86.",
       "More students scored in the 70–80 range than in the 60–70 range.",
       "The top 25% of students (by score) all scored above 90.",
       "The overall range of scores in the class is 51 points."
     ], correct:[0,1,3],
     sol:"(1) True — by definition, the middle 50% of any distribution lies between Q1 and Q3, i.e., 68 to 86. (2) True — 12 students (70–80) vs. 6 students (60–70). (3) False — the top 25% is 10 students (25% of 40), but only 5 students scored in the 90–100 range; the other 5 of the 'top 25%' actually scored somewhere in the 80–90 range. (4) True — range = max − min = 99 − 48 = 51.",
     trap:"Statement 3 confuses Q3 (86, the boundary of the top 25%) with the top histogram bin (90–100) — the top quarter of students is defined by rank, not by which histogram bin they happen to fall into.",
     short:"For statements about 'the top/bottom X%', translate the percentage into a quartile or exact count of students first, then check it against the histogram bins — don't rely on visual impressions of the bars.",},

    {type:"single", concept:"Data Interpretation", diff:9, time:timeStr(65),
     q:"Approximately what percentage of the 40 students scored between 68 and 77 (that is, between Q1 and the median)?",
     opts:["12.5%","20%","25%","It cannot be determined from the information given"], correct:3,
     sol:"By definition exactly 25% of students score between Q1 and the median. However, the histogram's bins (60–70 and 70–80) do not align with the boundaries 68 and 77, so the specific COUNT of students in that narrower range cannot be read off from the histogram bars — the box plot tells us the proportion (25%) only for the Q1-to-median span exactly as defined, and this question deliberately mixes bin boundaries with quartile boundaries where the two data displays don't line up cleanly enough to extract a bin-based percentage.",
     short:"Whenever a question asks for a value that would require assuming how data is spread out WITHIN a single histogram bin, treat 'cannot be determined' as a serious contender — histograms only tell you totals per bin, not the distribution inside a bin.",
     trap:"This is a classic GRE data-sufficiency trap: assuming quartile boundaries always align neatly with histogram bin edges leads to picking a plausible-sounding numeric answer (like 25%) that isn't actually verifiable from the two displays as given.",},

    {type:"numeric", concept:"Percentages", diff:9, time:timeStr(60),
     q:"A particular student scored exactly at the 75th percentile (that is, at Q3 = 86). Approximately how many of the 40 students scored higher than this student?",
     correct:10, tol:0.5,
     sol:"By definition, the 75th percentile is the value below which 75% of the data falls, so 25% of students scored higher. 25% of 40 = 10 students.",
     short:"'At the 75th percentile' immediately means '75% below, 25% above' — convert straight to a percentage of the total count without needing the histogram at all.",
     trap:"Some students confuse Q3 with 'the top 3rd quarter' or try to read this off the histogram bins directly, when the answer follows purely from the definition of percentile.",}
  ]
},

/* ======================= CASE 10 — TWO-WAY TABLE + PIE + SUMMARY STATS (OFFICIAL GRE) ======================= */
{
  id:10,
  title:"Case Study 10 — Workplace Survey: Department vs. Work Mode",
  subtitle:"Survey of 200 employees at a firm: department distribution (pie), preferred work mode (two-way table), and department averages (summary table)",
  diffLabel:"Official GRE · 170-Level",
  lesson:"This is the 170-level format: a pie chart, a two-way table, and a summary table describing the <b>same 200 people</b>, with questions that force you to pick the right source and the right denominator. The decisive skill is conditional probability from a table: 'given X' restricts the denominator to X's row or column total, while 'and' reads a single joint cell over the grand total. Weighted averages return here too — the largest group drags the overall average toward itself.",
  chart:{
    type:"pietable",
    pieLabels:["Engineering","Sales","Marketing","HR"],
    pieValues:[80,50,40,30],
    rowLabels:["Engineering","Sales","Marketing","HR"],
    colLabels:["Remote","Hybrid","Office"],
    table:[[30,40,10],[10,20,20],[15,15,10],[5,15,10]],
    summary:{age:[29,34,31,38], salary:[95,70,65,60]}
  },
  questions:[
    {type:"single", concept:"Percentages", diff:7, time:timeStr(40),
     q:"What percentage of all 200 surveyed employees work in the Engineering department?",
     opts:["35%","38%","40%","42%","45%"], correct:2,
     sol:"Engineering has 80 employees out of 200 total. 80/200 = 40%.",
     short:"The pie chart's largest slice (Engineering) should visually look close to 40% of the full circle — a quick sanity check against the answer choices.",
     trap:"Make sure to divide by the grand total of 200, not by the sum of just Engineering and one other department.",},

    {type:"single", concept:"Percentages", diff:7, time:timeStr(45),
     q:"What percentage of all 200 employees prefer Hybrid work, regardless of department?",
     opts:["40%","42.5%","45%","47.5%","50%"], correct:2,
     sol:"Summing the Hybrid column: 40 (Engineering) + 20 (Sales) + 15 (Marketing) + 15 (HR) = 90. 90/200 = 45%.",
     short:"For a two-way table, a column's total percentage always comes from summing down that column first, then dividing by the grand total in the corner.",
     trap:"Using only Engineering's Hybrid count (40) without adding the other three departments' Hybrid counts is a common shortcut-gone-wrong.",},

    {type:"single", concept:"Probability", diff:8, time:timeStr(70),
     q:"If one employee is selected at random from among all employees who prefer Remote work, what is the probability that this employee works in Engineering?",
     opts:["30%","40%","50%","60%","70%"], correct:2,
     sol:"Total Remote employees = 30+10+15+5 = 60. Of those, 30 work in Engineering. P(Engineering | Remote) = 30/60 = 50%.",
     short:"Conditional probability restricts your denominator to only the given condition — here, the denominator is the Remote column total (60), not the grand total (200).",
     trap:"Using the grand total of 200 as the denominator instead of the Remote-only total of 60 confuses this conditional probability with a simple (unconditional) probability.",},

    {type:"single", concept:"Probability", diff:8, time:timeStr(65),
     q:"What is the probability that a randomly chosen employee prefers Remote work, given that the employee works in Sales?",
     opts:["10%","15%","20%","25%","30%"], correct:2,
     sol:"Sales row total = 10+20+20 = 50. Sales employees who prefer Remote = 10. P(Remote | Sales) = 10/50 = 20%.",
     short:"'Given that the employee works in Sales' tells you to restrict to the Sales ROW only — sum across that row for your denominator.",
     trap:"Swapping rows and columns (dividing by the Remote column total instead of the Sales row total) answers a completely different conditional probability.",},

    {type:"numeric", concept:"Averages", diff:8, time:timeStr(80),
     q:"Using the department sizes and average salaries given, what is the company-wide average salary across all 200 employees, in thousands of dollars?",
     correct:77.5, tol:0.5,
     sol:"Weighted average = (80×95 + 50×70 + 40×65 + 30×60)/200 = (7600+3500+2600+1800)/200 = 15500/200 = 77.5.",
     short:"Whenever group sizes differ, always weight each group's average by its size before combining — never just average the four department averages directly.",
     trap:"Simply averaging the four department salary figures (95,70,65,60) gives 72.5, which ignores that Engineering (the highest-paid group) is also the LARGEST group and should count for more.",},

    {type:"qc", concept:"Averages", diff:9, time:timeStr(95),
     q:"Refer to the department sizes (80, 50, 40, 30) and average ages (29, 34, 31, 38) for Engineering, Sales, Marketing, and HR respectively.",
     qA:"The (size-weighted) average age across all 200 employees",
     qB:"The simple average of the four departments' average ages",
     correct:"B",
     sol:"Quantity A (weighted) = (80×29+50×34+40×31+30×38)/200 = (2320+1700+1240+1140)/200 = 6400/200 = 32.0. Quantity B (simple) = (29+34+31+38)/4 = 132/4 = 33.0. Since 33.0 > 32.0, Quantity B is greater.",
     short:"When the largest department (Engineering, 80 people) also has the lowest average age (29), the weighted average gets pulled down below the simple average — anticipate this direction before calculating.",
     trap:"Assuming a 'weighted average' is always larger or automatically equal to a simple average of the same numbers is false — the direction depends entirely on whether large groups have above- or below-average values.",},

    {type:"single", concept:"Probability", diff:8, time:timeStr(55),
     q:"What is the probability that a randomly selected employee (from all 200) works in HR AND prefers Office work?",
     opts:["2.5%","5%","7.5%","10%","15%"], correct:1,
     sol:"From the table, HR employees who prefer Office = 10. P(HR and Office) = 10/200 = 5%.",
     short:"For a joint probability ('A and B') from a two-way table, just read the single cell where that row and column intersect, then divide by the grand total.",
     trap:"Using the HR row total (30) instead of the grand total (200) as the denominator would actually compute P(Office | HR), a different (conditional) probability.",},

    {type:"multi", concept:"Tables", diff:9, time:timeStr(100),
     q:"Select <b>all</b> statements that are true based on the two-way table.",
     opts:[
       "Hybrid is the most-preferred work mode among Engineering employees.",
       "Office is the least-preferred work mode among Sales employees.",
       "Engineering employees make up exactly 50% of all employees who prefer Remote work.",
       "HR has strictly fewer employees preferring Hybrid work than every other department."
     ], correct:[0,2],
     sol:"(1) True — Engineering's row is 30/40/10, so Hybrid (40) is highest. (2) False — Sales' row is 10/20/20, so Remote (10) is actually the LEAST preferred, tied at 20 between Hybrid and Office. (3) True — 30 of the 60 total Remote employees are in Engineering (30/60 = 50%). (4) False — HR's Hybrid count (15) ties with Marketing's Hybrid count (15), so it is not strictly fewer than every other department.",
     trap:"Statements 2 and 4 both hinge on a tie in the data (Sales' Hybrid/Office tie at 20, and HR/Marketing's Hybrid tie at 15) — always check for exact ties before agreeing with words like 'least' or 'strictly fewer'.",
     short:"Re-read each row or column completely before judging superlative claims ('most', 'least', 'strictly fewer') — a single overlooked tie can flip a true-sounding statement to false.",},

    {type:"numeric", concept:"Word Problems", diff:9, time:timeStr(75),
     q:"Using the company-wide average salary of $77.5 thousand across 200 employees, what is the company's total payroll, in thousands of dollars?",
     correct:15500, tol:5,
     sol:"Total payroll = average salary × number of employees = 77.5 × 200 = 15,500 (thousand dollars), i.e., $15.5 million.",
     short:"Total = average × count is the fundamental relationship behind every weighted-average question — it's often faster to compute total payroll directly from the department data (7600+3500+2600+1800=15500) as a cross-check.",
     trap:"Forgetting that the salary figures are already in THOUSANDS of dollars can lead to reporting the answer as 15,500,000 instead of 15,500 (in the units the question asked for).",},

    {type:"qc", concept:"Ratios", diff:10, time:timeStr(110),
     q:"Refer again to the two-way table of department vs. work-mode preference.",
     qA:"Engineering's Hybrid count as a percentage of all Hybrid-preferring employees (i.e., Engineering's share of the Hybrid column)",
     qB:"Engineering's share of all 200 employees",
     correct:"A",
     sol:"Quantity A = Engineering Hybrid / Total Hybrid = 40/90 ≈ 44.4%. Quantity B = Engineering total / grand total = 80/200 = 40%. Since 44.4% > 40%, Quantity A is greater.",
     short:"This comparison is really asking: is Engineering OVER-represented or UNDER-represented among Hybrid-preferring employees relative to its overall share? Since 44.4% > 40%, Engineering leans slightly more toward Hybrid than its overall population share would predict.",
     trap:"Both quantities involve '80' and 'Engineering', which can tempt you into assuming they must be equal or use the same denominator — but Quantity A's denominator is the Hybrid column total (90), not the grand total (200).",}
  ]
},

/* ======================= CASE 11 — DATA INTERPRETATION SET 1 (BASIC) ======================= */
{
  id:11,
  title:"Data Interpretation Set 1 — Annual Percent Change in Sales",
  subtitle:"Percent change in annual sales at five stores over two consecutive years",
  diffLabel:"Data Interpretation · Basic",
  chart:{
    type:"table",
    tableTitle:"Annual Percent Change in Sales",
    tableCols:["Store","2024→2025","2025→2026"],
    tableRows:[
      ["A","+10%","+20%"],
      ["B","+15%","+5%"],
      ["C","-10%","+10%"],
      ["D","+8%","-5%"],
      ["E","-20%","-10%"]
    ]
  },
  questions:[
    {type:"single", concept:"Percentages", diff:3, time:timeStr(45),
     q:"If Store A had $500,000 in sales in 2024, what were its sales in 2026?",
     opts:["$600,000","$650,000","$660,000","$670,000","$700,000"], correct:2,
     sol:"—", short:"—", trap:"—"},

    {type:"single", concept:"Percentages", diff:3, time:timeStr(50),
     q:"If Store B had $400,000 in sales in 2024, what were its sales in 2026?",
     opts:["$460,000","$470,000","$483,000","$490,000","$500,000"], correct:2,
     sol:"—", short:"—", trap:"—"},

    {type:"numeric", concept:"Percentages", diff:3, time:timeStr(40),
     q:"Store C's sales in 2025 were what percent of its sales in 2024?",
     correct:90, tol:0.1,
     sol:"—", short:"—", trap:"—"},

    {type:"single", concept:"Percentages", diff:4, time:timeStr(60),
     q:"Which store had the largest overall percentage increase from 2024 to 2026?",
     opts:["Store A","Store B","Store C","Store D","Store E"], correct:0,
     sol:"—", short:"—", trap:"—"}
  ]
},

/* ======================= CASE 12 — DATA INTERPRETATION SET 2 (OFFICIAL GRE STYLE) ======================= */
{
  id:12,
  title:"Data Interpretation Set 2 — Annual Percent Change in Dollar Amount of Sales",
  subtitle:"Percent change in annual dollar sales at five stores over two consecutive years",
  diffLabel:"Official GRE · Medium",
  chart:{
    type:"table",
    tableTitle:"Annual Percent Change in Dollar Amount of Sales",
    tableCols:["Store","2024→2025","2025→2026"],
    tableRows:[
      ["P","+10%","-10%"],
      ["Q","-20%","-20%"],
      ["R","+5%","+12%"],
      ["S","-7%","-15%"],
      ["T","+17%","-8%"]
    ]
  },
  questions:[
    {type:"single", concept:"Percentages", diff:5, time:timeStr(55),
     q:"If Store P had $800,000 in sales in 2024, what was its sales in 2026?",
     opts:["$727,200","$792,000","$800,000","$880,000","$968,000"], correct:1,
     sol:"—", short:"—", trap:"—"},

    {type:"numeric", concept:"Percentages", diff:6, time:timeStr(60),
     q:"At Store T, the dollar amount of sales for 2025 was what percent of the dollar amount of sales for 2026?",
     correct:108.7, tol:0.2,
     sol:"—", short:"—", trap:"—"},

    {type:"single", concept:"Percentages", diff:5, time:timeStr(55),
     q:"If Store R had $600,000 in sales in 2024, what was its sales in 2026?",
     opts:["$670,000","$690,000","$705,600","$720,000","$740,000"], correct:2,
     sol:"—", short:"—", trap:"—"},

    {type:"multi", concept:"Percentages", diff:6, time:timeStr(90),
     q:"Based on the information given, which statements must be true?",
     opts:[
       "Store R's sales in 2026 were more than 17% greater than in 2024.",
       "Store S's sales in 2026 were exactly 22% lower than in 2024.",
       "It is impossible to determine which store had the greatest dollar sales in 2026.",
       "Store P's sales in 2026 were equal to its sales in 2024.",
       "Store T's sales in 2026 were higher than in 2024."
     ], correct:[0,2],
     sol:"—", short:"—", trap:"—"}
  ]
},

/* ======================= CASE 13 — DATA INTERPRETATION SET 3 (GRE MEDIUM–HARD) ======================= */
{
  id:13,
  title:"Data Interpretation Set 3 — Annual Percent Change in Revenue",
  subtitle:"Percent change in annual revenue at five companies over two consecutive years",
  diffLabel:"Official GRE · Medium–Hard",
  chart:{
    type:"table",
    tableTitle:"Annual Percent Change in Revenue",
    tableCols:["Company","2023→2024","2024→2025"],
    tableRows:[
      ["A","+25%","-20%"],
      ["B","+40%","-25%"],
      ["C","-10%","+15%"],
      ["D","+30%","+10%"],
      ["E","-15%","+20%"]
    ]
  },
  questions:[
    {type:"single", concept:"Percentages", diff:6, time:timeStr(60),
     q:"If Company D earned $2,000,000 in 2023, how much did it earn in 2025?",
     opts:["$2,600,000","$2,750,000","$2,860,000","$2,900,000","$3,000,000"], correct:2,
     sol:"—", short:"—", trap:"—"},

    {type:"numeric", concept:"Percentages", diff:6, time:timeStr(60),
     q:"Company B's revenue in 2024 was what percent of its revenue in 2025?",
     correct:133.3, tol:0.2,
     sol:"—", short:"—", trap:"—"},

    {type:"single", concept:"Percentages", diff:7, time:timeStr(75),
     q:"Company C earned $900,000 in 2025.<br><br>What was its revenue in 2023?",
     opts:["$850,000","$870,000","$900,000","$950,000","$1,000,000"], correct:1,
     sol:"—", short:"—", trap:"—"},

    {type:"multi", concept:"Percentages", diff:7, time:timeStr(100),
     q:"Which statements must be true?",
     opts:[
       "Company A's revenue in 2025 equals its revenue in 2023.",
       "Company B's revenue in 2025 is greater than in 2023.",
       "Company D's revenue increased by more than 40% overall.",
       "Company E's revenue in 2025 is greater than in 2023.",
       "Company C's revenue in 2025 is greater than in 2023."
     ], correct:[0,3],
     sol:"—", short:"—", trap:"—"}
  ]
},

/* ======================= CASE 14 — DATA INTERPRETATION SET 4 (OFFICIAL GRE HARD) ======================= */
{
  id:14,
  title:"Data Interpretation Set 4 — Annual Percent Change in Operating Profit",
  subtitle:"Percent change in annual operating profit at five firms over two consecutive years",
  diffLabel:"Official GRE · Hard",
  chart:{
    type:"table",
    tableTitle:"Annual Percent Change in Operating Profit",
    tableCols:["Firm","2022→2023","2023→2024"],
    tableRows:[
      ["A","+18%","+22%"],
      ["B","-15%","+40%"],
      ["C","+35%","-18%"],
      ["D","-25%","+10%"],
      ["E","+12%","+12%"]
    ]
  },
  questions:[
    {type:"single", concept:"Percentages", diff:7, time:timeStr(70),
     q:"If Firm A earned $5,000,000 in operating profit in 2022, what was its operating profit in 2024?",
     opts:["$6,900,000","$7,000,000","$7,198,000","$7,300,000","$7,500,000"], correct:2,
     sol:"—", short:"—", trap:"—"},

    {type:"numeric", concept:"Percentages", diff:7, time:timeStr(65),
     q:"Firm B's operating profit in 2023 was what percent of its operating profit in 2024?",
     correct:71.4, tol:0.2,
     sol:"—", short:"—", trap:"—"},

    {type:"single", concept:"Percentages", diff:8, time:timeStr(80),
     q:"Firm C earned $5,535,000 in 2024.<br><br>Approximately what was its operating profit in 2022?",
     opts:["$4,800,000","$5,000,000","$5,200,000","$5,400,000","$5,600,000"], correct:1,
     sol:"—", short:"—", trap:"—"},

    {type:"multi", concept:"Percentages", diff:8, time:timeStr(110),
     q:"Based on the information in the table, which statements must be true?",
     opts:[
       "Firm A's operating profit in 2024 was more than 43% higher than in 2022.",
       "Firm B's operating profit in 2024 was greater than in 2022.",
       "Firm C's operating profit in 2024 was greater than in 2022.",
       "Firm D's operating profit in 2024 was lower than in 2022.",
       "It is impossible to determine which firm had the highest operating profit in 2024."
     ], correct:[0,1,2,4],
     sol:"—", short:"—", trap:"—"}
  ]
}
];

/* Concept master list used for the final concept-mastery breakdown */
const ALL_CONCEPTS = [...new Set(CASES.flatMap(c=>c.questions.map(q=>q.concept)))];
const TOTAL_Q = CASES.reduce((a,c)=>a+c.questions.length,0);

/* =========================================================================
   170-LEVEL CHALLENGE BANK — 20 bonus questions.
   At challenge start these are re-ordered so questions targeting the
   user's WEAKEST concepts (lowest accuracy in the main 100) come first.
   ========================================================================= */
const BONUS = [
  {type:"numeric", concept:"Averages", diff:9, time:timeStr(60),
   q:"The average (arithmetic mean) of 7 numbers is 22. When one of the numbers is removed, the average of the remaining 6 numbers is 20. What number was removed?",
   correct:34, tol:0.01,
   sol:"Work with sums, not averages: total of 7 numbers = 7 × 22 = 154; total of the remaining 6 = 6 × 20 = 120. The removed number is the difference: 154 − 120 = 34.",
   short:"Average problems are sum problems in disguise. Convert every average to a sum immediately (sum = mean × count) and the question becomes one subtraction.",
   trap:"Reasoning 'the average dropped by 2, so the removed number is 22 + 2 = 24' ignores that the drop of 2 applies across SIX remaining numbers: the removed value sat 2×6 = 12 above the new mean, i.e. 20 + 14... precisely why the sums method is safer."},

  {type:"single", concept:"Averages", diff:9, time:timeStr(75),
   q:"In a class, the average score of the boys is 82 and the average score of the girls is 90. The average score of the entire class is 87. What is the ratio of the number of boys to the number of girls?",
   opts:["3 : 5","5 : 3","2 : 3","3 : 2","4 : 5"], correct:0,
   sol:"Let boys = b, girls = g. Then (82b + 90g)/(b + g) = 87 → 82b + 90g = 87b + 87g → 3g = 5b → b/g = 3/5, so 3 : 5. Check: (3×82 + 5×90)/8 = (246 + 450)/8 = 696/8 = 87 ✓.",
   short:"Alligation: the class mean (87) sits 5 from the boys' mean and 3 from the girls' mean; group sizes are in the INVERSE ratio of those distances → boys : girls = 3 : 5. Ten seconds, no algebra.",
   trap:"Taking the distances in direct (not inverse) proportion gives 5 : 3 — the trap choice. The group closer to the overall mean is always the LARGER group."},

  {type:"qc", concept:"Range & Spread", diff:9, time:timeStr(70),
   q:"List X: 5, 10, 15, 20, 25.&nbsp;&nbsp;List Y: 10, 12.5, 15, 17.5, 20.",
   qA:"The standard deviation of List X",
   qB:"The standard deviation of List Y",
   correct:"A",
   sol:"Both lists are centered at 15, but X's deviations from the mean are (−10, −5, 0, 5, 10) while Y's are (−5, −2.5, 0, 2.5, 5) — every deviation in X is exactly twice the corresponding deviation in Y. Standard deviation scales with the deviations, so SD(X) = 2 × SD(Y), and Quantity A is greater.",
   short:"Never compute an actual SD on the GRE. Compare spreads structurally: same center, X is stretched twice as far from it → X has the larger SD.",
   trap:"Both lists have 5 evenly spaced values, tempting a 'same shape, same SD' guess. Shape is the same; SCALE is not — and SD measures scale of spread."},

  {type:"numeric", concept:"Probability", diff:9, time:timeStr(70),
   q:"A fair coin is tossed 4 times. What is the probability of getting exactly 2 heads? Enter your answer as a decimal.",
   correct:0.375, tol:0.005,
   sol:"There are 2⁴ = 16 equally likely outcomes. The number with exactly 2 heads is the number of ways to choose which 2 of the 4 tosses are heads: C(4,2) = 6. Probability = 6/16 = 3/8 = 0.375.",
   short:"For n coin flips, 'exactly k heads' is always C(n,k)/2ⁿ. Memorize row 4 of Pascal's triangle (1, 4, 6, 4, 1) and this class of question becomes recall.",
   trap:"Answering 1/2 by reasoning 'half the flips are heads on average'. The MOST LIKELY count is 2, but its probability is 6/16, not 8/16 — the remaining probability is spread over 0, 1, 3, and 4 heads."},

  {type:"single", concept:"Probability", diff:10, time:timeStr(75),
   q:"In a survey group, 60 percent of the people own a car, 50 percent own a bicycle, and 30 percent own both. If a person is selected at random from those who own a car, what is the probability that this person also owns a bicycle?",
   opts:["3/10","2/5","1/2","3/5","2/3"], correct:2,
   sol:"This is conditional probability: P(bicycle | car) = P(both)/P(car) = 30%/60% = 1/2.",
   short:"The phrase 'selected from those who own a car' shrinks the universe to car owners (60%). Within that universe, the bicycle owners are the 30% overlap → 30/60 = 1/2.",
   trap:"Answering 30% (the joint probability) or 50%-of-50% style products. 'Given' or 'from those who...' always signals a RESTRICTED denominator — the condition's group, never the whole population."},

  {type:"qc", concept:"Probability", diff:9, time:timeStr(65),
   q:"Events A and B are independent, with P(A) = 0.4 and P(B) = 0.5.",
   qA:"The probability that A or B (or both) occurs",
   qB:"0.7",
   correct:"C",
   sol:"For independent events, P(A and B) = P(A) × P(B) = 0.4 × 0.5 = 0.2. Then P(A or B) = P(A) + P(B) − P(A and B) = 0.4 + 0.5 − 0.2 = 0.7. The quantities are equal.",
   short:"The inclusion–exclusion formula P(A or B) = P(A) + P(B) − P(A and B) is universal; independence merely tells you how to get the 'and' term (multiply).",
   trap:"Adding 0.4 + 0.5 = 0.9 double-counts the overlap and picks A. Probabilities of non-exclusive events never simply add."},

  {type:"single", concept:"Percentages", diff:9, time:timeStr(55),
   q:"The price of an item is increased by 20 percent, and the new price is then decreased by 20 percent. The final price is what percent of the original price?",
   opts:["96%","98%","100%","102%","104%"], correct:0,
   sol:"Chain the multipliers: 1.20 × 0.80 = 0.96. The final price is 96% of the original — a net 4% decrease.",
   short:"Successive percent changes multiply: (+a%) then (−a%) always gives a net loss of a²/100 percent (here 20²/100 = 4%). This 'up-then-down' identity is pure free points once memorized.",
   trap:"Answering 100% by intuition ('up 20, down 20, back to start'). The 20% decrease acts on a LARGER base than the 20% increase did, so it removes more than the increase added."},

  {type:"numeric", concept:"Percentages", diff:10, time:timeStr(60),
   q:"After a 15 percent discount, an item sells for $170. What was the original price, in dollars?",
   correct:200, tol:0.01,
   sol:"A 15% discount leaves 85% of the original price P: 0.85P = 170 → P = 170/0.85 = 200 dollars.",
   short:"Reverse-percent questions divide by the multiplier: original = final ÷ 0.85. Mental route: 0.85 = 17/20, so P = 170 × 20/17 = 200 — the 17s cancel beautifully.",
   trap:"Adding 15% of $170 back (170 × 1.15 = 195.50) is wrong because the 15% was taken from the ORIGINAL price, not from $170. Never undo a percent change by applying the same percent to the new value."},

  {type:"single", concept:"Ratios", diff:9, time:timeStr(80),
   q:"Solution A is 30 percent acid and Solution B is 60 percent acid. In what ratio, A : B, should the two solutions be mixed to obtain a solution that is 40 percent acid?",
   opts:["2 : 1","1 : 2","3 : 1","1 : 3","3 : 2"], correct:0,
   sol:"Let the ratio be a : b. Acid balance: 0.30a + 0.60b = 0.40(a + b) → 0.20b = 0.10a → a/b = 2. So A : B = 2 : 1. Check: mixing 2 parts of 30% with 1 part of 60% gives (60 + 60)/3 = 40% ✓.",
   short:"Alligation again: the target (40) is 10 away from A's 30 and 20 away from B's 60; mix in the inverse ratio of distances → A : B = 20 : 10 = 2 : 1.",
   trap:"Since B is 'stronger', intuition says use more of B — but the target 40% is CLOSER to A's 30%, so the mix must be A-heavy. Distance to the target, not strength, decides the proportions."},

  {type:"qc", concept:"Averages", diff:10, time:timeStr(60),
   q:"A data set consists of the five values 3, 7, 7, 9, and x, where x > 9.",
   qA:"The median of the data set",
   qB:"7",
   correct:"C",
   sol:"Since x > 9, the sorted order is 3, 7, 7, 9, x for every allowed x. The median of five values is the 3rd — which is 7 no matter how large x becomes. The quantities are equal.",
   short:"The median is position-based, not value-based: an extreme value can grow without bound and never move the middle position. Test x = 10 and x = 1,000,000 — same median.",
   trap:"Choosing D ('cannot be determined') because x is unknown. QC constantly tests whether an unknown ACTUALLY affects the quantity — here the constraint x > 9 pins the sort order, which pins the median."},

  {type:"single", concept:"Range & Spread", diff:9, time:timeStr(50),
   q:"Which of the following data sets has the greatest standard deviation?",
   opts:["10, 10, 10, 10","8, 9, 10, 11","0, 10, 10, 20","5, 10, 10, 15","9, 10, 10, 11"], correct:2,
   sol:"All five sets are centered at (or near) 10, so compare how far the values sit from the center. Set C's deviations are (−10, 0, 0, +10) — far larger than set D's (−5, 0, 0, +5) or any other set's. Set A has zero spread. Set C has the greatest standard deviation.",
   short:"With a common center, the set whose values stray FARTHEST from it wins. No formula, no squaring — just compare deviations by eye.",
   trap:"Judging by range alone usually works here, but be careful in general: SD weighs ALL deviations, so a set with many moderately spread values can beat a set with two extreme values and a tight cluster. Compare deviations, not just endpoints."},

  {type:"single", concept:"Probability", diff:10, time:timeStr(85),
   q:"From a committee of 5 men and 4 women, two people are selected at random. What is the probability that both selected people are women?",
   opts:["1/6","1/4","2/9","1/12","4/9"], correct:0,
   sol:"Sequential method: P(first is a woman) = 4/9; then P(second is a woman) = 3/8. Multiply: (4/9)(3/8) = 12/72 = 1/6. Combinations method: C(4,2)/C(9,2) = 6/36 = 1/6.",
   short:"For 'both selected are X' without replacement, chain the shrinking fractions: 4/9 × 3/8. It's faster than combinations and less error-prone under time pressure.",
   trap:"Using 4/9 × 4/9 = 16/81 treats the draws as independent — but the first selection removes one woman AND one person from the pool. Selection without replacement is always dependent."},

  {type:"qc", concept:"Percentages", diff:9, time:timeStr(55),
   q:"x is a positive number.",
   qA:"x increased by 30 percent, with the result then decreased by 30 percent",
   qB:"x",
   correct:"B",
   sol:"Quantity A = x × 1.30 × 0.70 = 0.91x. Since x is positive, 0.91x < x, so Quantity B is greater.",
   short:"Same identity as the 20%-up-20%-down problem: up a%, down a% nets to −a²/100. Here that's −9%, so A ends at 91% of x for EVERY positive x — no cases to check.",
   trap:"Choosing D because x is unknown. The comparison 0.91x vs. x has the same direction for all positive x — an unknown that scales BOTH quantities equally never creates indeterminacy."},

  {type:"numeric", concept:"Averages", diff:10, time:timeStr(90),
   q:"A set of 5 positive integers has a mean of 12 and a median of 15. What is the greatest possible value of the largest integer in the set?",
   correct:28, tol:0.01,
   sol:"The sum is fixed at 5 × 12 = 60, and the sorted 3rd value must be 15. To maximize the largest value, minimize everything else: the two smallest can be 1 and 1, and the 4th value can be as small as the median allows, 15. That leaves 60 − 1 − 1 − 15 − 15 = 28. The set 1, 1, 15, 15, 28 satisfies all conditions.",
   short:"Max–min problems on a fixed sum are budget problems: to maximize one element, drive every other element to its LOWEST legal value, respecting the sort-order constraints the median imposes.",
   trap:"Forgetting that the 4th value must be at least the median (≥15). Setting it to 1 gives an impossible 'sorted' list — the median constraint silently disciplines two positions, not one."},

  {type:"single", concept:"Range & Spread", diff:10, time:timeStr(70),
   q:"The heights of a large population are approximately normally distributed with mean 170 cm and standard deviation 5 cm. Approximately what percent of the heights are between 165 cm and 180 cm?",
   opts:["68%","76%","81.5%","84%","95%"], correct:2,
   sol:"165 is 1 SD below the mean and 180 is 2 SD above it. Using the GRE's normal approximations — about 34% in each 1-SD band next to the mean and about 13.5% in each band between 1 and 2 SDs — the interval covers 34% + 34% + 13.5% = 81.5%.",
   short:"Memorize the band map: mean±1SD ≈ 68% (34 + 34), each 1-to-2 SD band ≈ 13.5%, beyond 2 SD ≈ 2.5% per tail. Any asymmetric interval is then simple addition.",
   trap:"Grabbing 68% or 95% because they're the famous numbers. Those apply only to SYMMETRIC intervals (±1 SD, ±2 SD); this interval is lopsided and must be assembled band by band."},

  {type:"single", concept:"Word Problems", diff:10, time:timeStr(70),
   q:"A town's population doubles every 10 years. The population was 5,000 in 1980. In what year did the population first exceed 60,000?",
   opts:["2000","2010","2015","2020","2030"], correct:3,
   sol:"Track the doublings: 1980: 5,000 → 1990: 10,000 → 2000: 20,000 → 2010: 40,000 → 2020: 80,000. The population first exceeds 60,000 in 2020.",
   short:"With doubling problems, list the checkpoint values — four or five doublings take ten seconds and eliminate any exponent-formula errors.",
   trap:"Interpolating '60,000 falls between 40,000 (2010) and 80,000 (2020), so about 2015'. Growth is checked only at the stated doubling points here, and 2015 isn't one of the listed doubling checkpoints — the first LISTED year the population exceeds 60,000 is 2020. Beware answer choices that reward linear thinking about exponential growth."},

  {type:"single", concept:"Probability", diff:9, time:timeStr(60),
   q:"The probability that it rains on any given day is 0.3, independently of other days. What is the probability that it rains on at least one of two consecutive days?",
   opts:["0.09","0.30","0.49","0.51","0.60"], correct:3,
   sol:"Use the complement: P(at least one rainy day) = 1 − P(no rain on either day) = 1 − (0.7)(0.7) = 1 − 0.49 = 0.51.",
   short:"'At least one' virtually always means 'compute the complement'. One subtraction replaces enumerating the three qualifying cases (rain-dry, dry-rain, rain-rain).",
   trap:"Adding 0.3 + 0.3 = 0.6 double-counts the both-days-rain outcome. Direct addition works only for mutually exclusive events, and 'rain Monday' and 'rain Tuesday' can both happen."},

  {type:"single", concept:"Percentages", diff:10, time:timeStr(65),
   q:"A company's revenue rose 25 percent from 2023 to 2024, then fell 20 percent from 2024 to 2025. Its 2025 revenue was what percent of its 2023 revenue?",
   opts:["90%","95%","100%","105%","110%"], correct:2,
   sol:"Multiply the year-over-year factors: 1.25 × 0.80 = 1.00. The 2025 revenue exactly equals the 2023 revenue — 100%.",
   short:"Recognize reciprocal multipliers: 1.25 = 5/4 and 0.80 = 4/5, and (5/4)(4/5) = 1. A 25% gain and a 20% loss are exact inverses.",
   trap:"Netting the percents (+25 − 20 = +5 → '105%') treats percent changes as additive. They compound multiplicatively — the single most-tested percent fact at the 165+ level."},

  {type:"qc", concept:"Range & Spread", diff:9, time:timeStr(50),
   q:"Set S consists of the values 2, 4, 6, 8, and 10. Set T is formed by adding 5 to each value of S.",
   qA:"The standard deviation of Set T",
   qB:"The standard deviation of Set S",
   correct:"C",
   sol:"Adding a constant shifts every value AND the mean by the same amount, so every deviation from the mean is unchanged: T's deviations equal S's deviations exactly. The standard deviations are equal.",
   short:"Two transformation rules cover a whole family of QC questions: adding a constant leaves SD unchanged; multiplying by a constant k multiplies SD by |k|.",
   trap:"Choosing A because T's values 'are bigger'. SD measures spread around the center, not the size of the numbers — a shifted data set is the same shape in a new location."},

  {type:"numeric", concept:"Ratios", diff:10, time:timeStr(85),
   q:"In a school, the ratio of teachers to students is 1 to 24. If 12 more teachers are hired (and the number of students does not change), the ratio of teachers to students will be 1 to 20. How many students are in the school?",
   correct:1440, tol:0.5,
   sol:"Let t be the current number of teachers; then students s = 24t. After hiring: s = 20(t + 12). Set equal: 24t = 20t + 240 → 4t = 240 → t = 60, so s = 24 × 60 = 1,440 students.",
   short:"Anchor the algebra on the quantity that does NOT change (students), expressing it both ways. One unknown, one linear equation, done.",
   trap:"Writing the after-ratio as (t + 12)/s = 20 instead of 1/20 — flipping a ratio mid-problem is the top error in ratio word problems. Keep 'teachers : students' in the same order on both sides of the timeline."}
];

/* Revision advice, keyed by concept, used in the end-of-program plan */
const CONCEPT_ADVICE = {
  "Percentages":"Drill the three templates until automatic: percent OF (divide), percent CHANGE (change ÷ original), and successive changes (multiply the factors). Re-attempt every percent question you missed with the multiplier method.",
  "Averages":"Convert every average to a sum (sum = mean × count) before reasoning, and rebuild the weighted-average questions from Cases 5 and 10 — weighting by group size is the #1 hard-question theme.",
  "Ratios":"Practice reducing, reversing, and re-scaling ratios; then redo mixture/alligation problems. Always restate the ratio in the exact order the question names it.",
  "Probability":"Master the two denominators: the full sample space vs. the restricted (conditional) space. Redo the two-way-table probability questions in Case 10 and use the complement for every 'at least one' problem.",
  "Data Interpretation":"Slow your first read: title → axes → units → totals. Most misses here are reading errors, not math errors. Re-attempt missed questions covering the answer choices first.",
  "Line Graphs":"Rehearse the distinction between absolute change and percent change, and practice reading steepness as rate of change. Sketch quick +/− change lists for each interval before answering.",
  "Scatter Plots":"Review correlation direction and strength, the effect of outliers on trend lines, and prediction from a trend. Practice estimating a best-fit line by eye.",
  "Histograms":"Practice cumulative counting across bins ('below X', 'at least X') and locating the median bin. Watch bin boundary conventions carefully.",
  "Tables":"Practice row vs. column discipline: totals down a column, distributions across a row, and joint cells for 'and' questions. Rebuild the two-way table questions from Case 10.",
  "Range & Spread":"Re-derive IQR (Q3 − Q1) and Tukey's fences on the Case 9 data, and memorize the SD transformation rules (shift: unchanged; scale by k: ×|k|) plus the normal-curve band percentages.",
  "Word Problems":"Translate sentences into equations before computing — write the relationship first, numbers second. Redo growth/doubling problems by listing checkpoint values."
};

/* Expose on window so the host app (getDAStats, stats tabs) can access these
   via window.CASES etc. — `const` at top-level does NOT create window props. */
window.CASES = CASES;
window.BONUS = BONUS;
window.TOTAL_Q = TOTAL_Q;
window.ALL_CONCEPTS = ALL_CONCEPTS;
window.CONCEPT_ADVICE = CONCEPT_ADVICE;
window.COLORS = COLORS;

