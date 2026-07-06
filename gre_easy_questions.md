# GRE Quantitative Reasoning — Easy (Score ~150–155)

> **20 Questions** | 6 Single Choice · 4 Multiple Answer · 4 Numeric Entry · 6 Quantitative Comparison
> Each question combines at least two concepts and requires 2–3 step reasoning.

---

**Question 1** | Type: Single Choice | Easy

In a group of 200 employees, 65% use the company shuttle bus and 45% use the company cafeteria. If 20% of the employees use neither the shuttle bus nor the cafeteria, how many employees use both the shuttle bus and the cafeteria?

(A) 20
(B) 40
(C) 60
(D) 80
(E) 90

**Answer:** (C) 60
**Distractor Analysis:**
- (A) 20: Student forgets to subtract the "neither" group from the total and solves 130 + 90 − 200 = 20, using the full 200 as the union.
- (B) 40: Student confuses the count of employees who use neither (20% of 200 = 40) with the count who use both.
- (D) 80: Student subtracts only one set from the union size (160 − 90 = 70... near 80), likely an arithmetic or conceptual mix-up with the complement.
- (E) 90: Student simply reports the cafeteria count (45% of 200) without performing any set calculation.
**Solution:**
1. "Neither" = 20% of 200 = 40 employees.
2. Employees who use at least one service = 200 − 40 = 160.
3. Shuttle bus users = 65% of 200 = 130. Cafeteria users = 45% of 200 = 90.
4. By the inclusion-exclusion principle: Both = 130 + 90 − 160 = **60**.
The key insight is recognizing that the "neither" group must first be removed to find the size of the union before applying inclusion-exclusion.
**Concepts Tested:** Sets (inclusion-exclusion), Percentages
**Reasoning Pattern:** Converting percentages to counts and using the complement ("neither") to establish the union size before finding the overlap

---

**Question 2** | Type: Quantitative Comparison | Easy

Of 150 students surveyed, 60% study French and 50% study Spanish. Every student studies at least one of these two languages.

Quantity A: The percentage of students who study both French and Spanish

Quantity B: 10%

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student might calculate 60% − 50% = 10% and then add something extra, thinking "overlap must be more."
- (B): Student might compute the overlap as a fraction of one group (e.g., 15/90 ≈ 16.7%) and compare incorrectly, or simply guess "10% seems high."
- (D): Student believes the overlap cannot be determined because only percentages are given, missing that "every student studies at least one" fully constrains the problem.
**Solution:**
1. French = 60% of 150 = 90 students. Spanish = 50% of 150 = 75 students.
2. Since every student studies at least one language, the union = 150.
3. Both = 90 + 75 − 150 = 15 students.
4. Percentage = 15/150 = **10%**, which equals Quantity B.
The phrase "every student studies at least one" is the critical constraint — it eliminates the "neither" category and makes the overlap uniquely determinable.
**Concepts Tested:** Sets (inclusion-exclusion with a constraint), Percentages
**Reasoning Pattern:** Recognizing that "at least one" forces the union to equal the total, making the overlap a fixed value rather than a range

---

**Question 3** | Type: Single Choice | Easy

In a sports club of 120 members, the ratio of members who play tennis to those who play basketball is 3:2. If 15 members play both sports and 25 members play neither sport, how many members play only tennis?

(A) 29
(B) 44
(C) 51
(D) 66
(E) 95

**Answer:** (C) 51
**Distractor Analysis:**
- (A) 29: Student finds only-basketball (44 − 15 = 29) instead of only-tennis.
- (B) 44: Student reports the total basketball count without subtracting the overlap.
- (D) 66: Student reports the total tennis count, forgetting to subtract the 15 who also play basketball.
- (E) 95: Student gives the total who play at least one sport (120 − 25), not the "only tennis" count.
**Solution:**
1. Members who play at least one sport = 120 − 25 = 95.
2. Let tennis = T, basketball = B. By inclusion-exclusion: T + B − 15 = 95, so T + B = 110.
3. The ratio T:B = 3:2, so T = 3k and B = 2k. Then 5k = 110, giving k = 22.
4. T = 66, B = 44.
5. Only tennis = T − both = 66 − 15 = **51**.
The reasoning chain requires first removing the "neither" group, then using the ratio to split the remaining total, and finally subtracting the overlap.
**Concepts Tested:** Sets (Venn diagram reasoning), Ratios
**Reasoning Pattern:** Multi-step decomposition — using complement, ratio allocation, and overlap subtraction in sequence

---

**Question 4** | Type: Numeric Entry | Easy

In a survey of 90 consumers, the ratio of those who prefer Brand A to those who prefer Brand B is 5:4. Every consumer prefers at least one of the two brands, and 18 consumers prefer both brands. What is the number of consumers who prefer only Brand B?

___

**Answer:** 30
**Distractor Analysis:**
- 48: Student reports the total Brand B count, forgetting to subtract the 18 who also prefer Brand A.
- 42: Student computes only-A (60 − 18) instead of only-B.
- 12: Student subtracts the overlap from the smaller ratio number: 30 − 18 = 12, incorrectly using the ratio directly as counts.
- 72: Student subtracts 18 from 90, giving the number who prefer only one brand (total), not specifically only-B.
**Solution:**
1. Since every consumer prefers at least one brand: A + B − 18 = 90, so A + B = 108.
2. A:B = 5:4, so A = 5k and B = 4k. Then 9k = 108, giving k = 12.
3. B = 4(12) = 48.
4. Only Brand B = 48 − 18 = **30**.
**Concepts Tested:** Sets (inclusion-exclusion), Ratios
**Reasoning Pattern:** Using the "at least one" constraint to find the combined total, then distributing via ratio before isolating the exclusive region

---

**Question 5** | Type: Multiple Answer | Easy

The ratio of red marbles to blue marbles in a jar is 3:5. The jar also contains some green marbles. Which of the following could be the fraction of all marbles in the jar that are red?

[Select ALL that apply]

(A) 1/4
(B) 1/3
(C) 3/8
(D) 2/5
(E) 1/2

**Answer:** (A) and (B)
**Distractor Analysis:**
- (C) 3/8: This would be the red fraction if there were zero green marbles (3/(3+5) = 3/8). Since green marbles exist, the total is more than 8k, making the red fraction strictly less than 3/8.
- (D) 2/5 = 0.4 > 3/8 = 0.375: Impossible — adding green marbles can only decrease the red fraction below 3/8, never increase it.
- (E) 1/2 > 3/8: Same reasoning as (D); the fraction cannot exceed 3/8.
**Solution:**
1. Let red = 3k, blue = 5k, green = g where g > 0 (since the jar "also contains some green marbles").
2. Fraction of red = 3k/(8k + g).
3. Since g > 0, this fraction is strictly less than 3k/8k = 3/8 = 0.375, and strictly greater than 0.
4. Check each option:
   - (A) 1/4 = 0.25 < 0.375 ✓ → Solve: 3k/(8k+g) = 1/4 → g = 4k > 0 ✓
   - (B) 1/3 ≈ 0.333 < 0.375 ✓ → Solve: 3k/(8k+g) = 1/3 → g = k > 0 ✓
   - (C) 3/8 = 0.375: requires g = 0, but green marbles exist ✗
   - (D) 2/5 = 0.4 > 0.375 ✗
   - (E) 1/2 = 0.5 > 0.375 ✗
**Concepts Tested:** Ratios, Fractions
**Reasoning Pattern:** Establishing an upper bound on a fraction when an additional category is present, then verifying feasibility of each candidate

---

**Question 6** | Type: Quantitative Comparison | Easy

A mixture contains water and juice in the ratio 2:3. An additional amount of water, equal to 1/5 of the total original mixture, is added.

Quantity A: The fraction of juice in the new mixture

Quantity B: 1/2

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student might reason that "juice was the majority originally (3/5), so it's still the majority," not realizing the added water equalizes things.
- (B): Student might think adding water must push juice below half, over-correcting.
- (D): Student might believe the answer depends on the actual quantities, not realizing that ratios fully determine the fractional result.
**Solution:**
1. Let the original mixture = 5k (water = 2k, juice = 3k).
2. Water added = (1/5)(5k) = k.
3. New mixture: water = 3k, juice = 3k, total = 6k.
4. Fraction of juice = 3k/6k = **1/2**.
The key insight is that 1/5 of the total mixture equals exactly one ratio-unit (k), which is precisely the amount needed to equalize water and juice.
**Concepts Tested:** Ratios, Fractions (mixture problems)
**Reasoning Pattern:** Translating a fractional addition into ratio-units and recognizing that the specific fraction chosen creates an exact balance

---

**Question 7** | Type: Single Choice | Easy

The average score of 30 students in a class is 72. When the scores of the top 20% of the students are excluded, the average score of the remaining students drops to 68. What is the average score of the excluded students?

(A) 76
(B) 80
(C) 84
(D) 88
(E) 92

**Answer:** (D) 88
**Distractor Analysis:**
- (A) 76: Student assumes the excluded group's average is just slightly above 72 (perhaps adding 72 + 4 symmetrically).
- (B) 80: Student computes 72 + (72 − 68) × 2 = 80, a faulty "balancing" method.
- (C) 84: Student uses the wrong count for the excluded group (e.g., uses 6 for the removed but miscalculates the total difference as 504 instead of 528).
- (E) 92: Student miscounts the remaining group as 25 instead of 24 (using 20% of students incorrectly), leading to 2160 − 25(68) = 460, then 460/5 = 92.
**Solution:**
1. Total score of 30 students = 30 × 72 = 2,160.
2. Top 20% = 0.20 × 30 = 6 students are excluded.
3. Remaining 24 students have an average of 68, so their total = 24 × 68 = 1,632.
4. Total of excluded students = 2,160 − 1,632 = 528.
5. Average of excluded students = 528 ÷ 6 = **88**.
**Concepts Tested:** Percentages (to find group size), Averages (weighted group decomposition)
**Reasoning Pattern:** Decomposing a total into subgroup totals using percentage-based group sizing, then back-solving for the unknown subgroup average

---

**Question 8** | Type: Numeric Entry | Easy

In a company, the average salary of 50 employees is $40,000. Every employee receives a 20% raise. Then 10 new employees are hired, each at a salary of $36,000. What is the average salary, in dollars, of all 60 employees after these changes?

$___

**Answer:** $46,000
**Distractor Analysis:**
- $40,000: Student ignores the 20% raise entirely and just averages old salaries with new hires.
- $44,000: Student applies the 20% raise to the average but then incorrectly averages $48,000 and $36,000 as a simple mean of two numbers: (48,000 + 36,000)/2 = 42,000, or uses wrong weighting.
- $48,000: Student calculates the post-raise average correctly but forgets to incorporate the new hires.
- $38,400: Student applies the 20% raise only to the new hires' salary, or muddles the order of operations.
**Solution:**
1. After the 20% raise, each original employee's salary is multiplied by 1.2. New average = $40,000 × 1.2 = $48,000.
2. Total salary of 50 original employees = 50 × $48,000 = $2,400,000.
3. Total salary of 10 new employees = 10 × $36,000 = $360,000.
4. Grand total = $2,400,000 + $360,000 = $2,760,000.
5. Average = $2,760,000 ÷ 60 = **$46,000**.
The order matters: the raise applies before the new hires are added, so students must resist averaging the two group averages without weighting.
**Concepts Tested:** Percentages (percentage increase), Averages (weighted average of two groups)
**Reasoning Pattern:** Sequential operations — applying a percentage change first, then combining groups with proper weighting

---

**Question 9** | Type: Multiple Answer | Easy

A bag contains 4 red balls and 6 blue balls. Two balls are drawn at random without replacement. Which of the following probabilities are strictly greater than 1/3?

[Select ALL that apply]

(A) The probability that both balls are blue
(B) The probability that both balls are the same color
(C) The probability that at least one ball is red
(D) The probability that exactly one ball is red
(E) The probability that both balls are red

**Answer:** (B), (C), and (D)
**Distractor Analysis:**
- (A) selected: P(both blue) = C(6,2)/C(10,2) = 15/45 = 1/3. This equals 1/3 but is not strictly greater; students who don't read "strictly" will include this.
- (E) selected: P(both red) = C(4,2)/C(10,2) = 6/45 = 2/15 ≈ 0.133, which is less than 1/3. Students may confuse this with "at least one red."
**Solution:**
Total ways to choose 2 from 10 = C(10,2) = 45.
- (A) Both blue = C(6,2) = 15. P = 15/45 = 1/3. Not strictly greater. ✗
- (B) Same color = C(4,2) + C(6,2) = 6 + 15 = 21. P = 21/45 = 7/15 ≈ 0.467. ✓
- (C) At least one red = 1 − P(both blue) = 1 − 1/3 = 2/3. ✓
- (D) Exactly one red = C(4,1)×C(6,1) = 24. P = 24/45 = 8/15 ≈ 0.533. ✓
- (E) Both red = C(4,2) = 6. P = 6/45 = 2/15 ≈ 0.133. ✗
**Concepts Tested:** Basic Probability (without replacement), Counting (combinations)
**Reasoning Pattern:** Evaluating multiple probability events against a threshold, requiring careful attention to strict inequality and complement-based reasoning

---

**Question 10** | Type: Quantitative Comparison | Easy

A committee of 3 people is to be selected at random from a group of 4 men and 3 women.

Quantity A: The number of possible committees that include at least 2 women

Quantity B: The number of possible committees that consist entirely of men

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (B): Student might underestimate the "at least 2 women" count by only computing the "exactly 2 women" case and getting 12, then comparing to C(4,3) = 4. Even this gives A > B, but a student who further miscounts might arrive at B.
- (C): Student might incorrectly reason that symmetry or small numbers cause equality.
- (D): Student might believe that "at random" introduces variability that prevents comparison, confusing the count of committees with the probability of selection.
**Solution:**
1. Quantity B: All men = C(4,3) = 4.
2. Quantity A (at least 2 women):
   - Exactly 2 women, 1 man: C(3,2) × C(4,1) = 3 × 4 = 12.
   - Exactly 3 women, 0 men: C(3,3) × C(4,0) = 1 × 1 = 1.
   - Total = 12 + 1 = **13**.
3. 13 > 4, so Quantity A is greater.
**Concepts Tested:** Counting (combinations with restrictions), Basic Probability setup
**Reasoning Pattern:** Breaking "at least" into exhaustive sub-cases and comparing a compound count against a simple one

---

**Question 11** | Type: Quantitative Comparison | Easy

*x* is an integer such that x² < 30.

Quantity A: The number of possible values of *x*

Quantity B: 11

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student might include x = 6 (since 6² = 36 is "close to 30"), getting 13 values.
- (B): Student counts only positive integers (1, 2, 3, 4, 5) giving 5, or positive integers plus zero (0, 1, 2, 3, 4, 5) giving 6, both less than 11.
- (D): Student might be confused about whether negative values are included and assumes the answer is indeterminate.
**Solution:**
1. x² < 30 means −√30 < x < √30.
2. √30 ≈ 5.48.
3. Integer values: −5, −4, −3, −2, −1, 0, 1, 2, 3, 4, 5 → **11 values**.
4. Quantity A = 11 = Quantity B.
The critical insight is remembering that x can be negative — squaring makes both positive and negative integers satisfy the inequality.
**Concepts Tested:** Number Properties (squares, integers), Inequalities
**Reasoning Pattern:** Considering the full range of integers (including negatives and zero) when solving a squared inequality

---

**Question 12** | Type: Numeric Entry | Easy

How many positive integers *n* satisfy both n² ≤ 50 and n³ ≥ 8?

___

**Answer:** 6
**Distractor Analysis:**
- 5: Student uses strict inequality for n² < 50 and n³ > 8 and excludes the boundary value n = 7 or n = 2.
- 7: Student includes n = 1 by incorrectly computing 1³ = 1 ≥ 8 or includes n = 8 by misreading n² ≤ 50.
- 4: Student solves n² ≤ 50 as n ≤ 5 (truncating √50 ≈ 7.07 to 5) and then subtracts the lower bound values.
- 8: Student interprets n² ≤ 50 as n ≤ 50 and counts too many.
**Solution:**
1. n² ≤ 50: Since √50 ≈ 7.07, the positive integers satisfying this are n ∈ {1, 2, 3, 4, 5, 6, 7}.
2. n³ ≥ 8: Since ∛8 = 2, the positive integers satisfying this are n ≥ 2.
3. Intersection: n ∈ {2, 3, 4, 5, 6, 7} → **6** values.
**Concepts Tested:** Number Properties (squares, cubes), Inequalities (intersection of ranges)
**Reasoning Pattern:** Finding the intersection of two inequality ranges, paying attention to boundary values and whether they are included

---

**Question 13** | Type: Single Choice | Easy

The ratio of the length to the width of a rectangle is 5:3. If the perimeter of the rectangle is 64, what is the area of the rectangle?

(A) 192
(B) 225
(C) 240
(D) 256
(E) 960

**Answer:** (C) 240
**Distractor Analysis:**
- (A) 192: Student computes the semi-perimeter as 32 and then tries 32 × 6 = 192, or uses incorrect dimensions like 16 × 12 from faulty ratio application.
- (B) 225: Student computes the side of a "square" with the same perimeter (64/4 = 16) and then multiplies 15 × 15 = 225 from a miscalculation.
- (D) 256: Student treats the rectangle as a square with side 64/4 = 16 and computes 16² = 256, ignoring the ratio entirely.
- (E) 960: Student forgets the factor of 2 in the perimeter formula. Using L + W = 64 instead of 2(L + W) = 64 gives 8k = 64, k = 8, then L = 40, W = 24, area = 960.
**Solution:**
1. Let length = 5k and width = 3k.
2. Perimeter = 2(5k + 3k) = 16k = 64, so k = 4.
3. Length = 20, width = 12.
4. Area = 20 × 12 = **240**.
The most common error is forgetting the "2×" in the perimeter formula, which doubles k and quadruples the area.
**Concepts Tested:** Geometry (perimeter and area of rectangles), Ratios
**Reasoning Pattern:** Using a ratio to parameterize dimensions, applying a constraint (perimeter) to solve for the parameter, then computing a derived quantity (area)

---

**Question 14** | Type: Quantitative Comparison | Easy

Triangle PQR has sides in the ratio 3:4:5.

Quantity A: The measure, in degrees, of the largest angle of triangle PQR

Quantity B: 90°

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student might think "the actual largest angle could be bigger than 90° in some configurations" without recognizing the Pythagorean relationship.
- (B): Student might think "the sides aren't given as actual lengths, so maybe the triangle is smaller and angles differ" — confusing side lengths with angles.
- (D): Student might argue that without actual side lengths, the angle cannot be determined. However, angles depend only on the ratio of sides, not their magnitudes.
**Solution:**
1. The sides are in the ratio 3:4:5. Check: 3² + 4² = 9 + 16 = 25 = 5².
2. Since the sides satisfy the Pythagorean theorem, triangle PQR is a right triangle.
3. The right angle is opposite the longest side (the side of length 5k), so the largest angle is exactly **90°**.
4. The key insight is that similar triangles (same ratio of sides) have identical angles, so the actual side lengths don't matter — only the ratio determines the angles.
**Concepts Tested:** Geometry (Pythagorean theorem, triangle properties), Ratios
**Reasoning Pattern:** Recognizing a Pythagorean triple from a ratio and understanding that angle measures are determined entirely by side ratios

---

**Question 15** | Type: Multiple Answer | Easy

The set S = {2, 5, 7, 9, 12}. A sixth number, *x*, is added to create a new set T. Which of the following statements must be true?

[Select ALL that apply]

(A) If x = 7, the mean and median of T are equal.
(B) If x > 12, the new mean of T is greater than 7.
(C) If x = 8, the new median of T is 7.5.
(D) If x < 2, the new median of T is 6.
(E) If x = 10, the mean of T equals the median of T.

**Answer:** (A), (B), (C), and (D)
**Distractor Analysis:**
- (E) selected: Students might not compute carefully. For x = 10: T = {2, 5, 7, 9, 10, 12}, mean = 45/6 = 7.5, median = (7 + 9)/2 = 8. Since 7.5 ≠ 8, this is false.
- Missing (D): Students might forget that when x < 2, the sorted set becomes {x, 2, 5, 7, 9, 12}, and the median is the average of the 3rd and 4th values = (5 + 7)/2 = 6. Some students might think the median stays at 7.
- Missing (B): Students might test only x = 13 and then worry about "must be true for all x > 12," not realizing that as x increases, the mean only gets larger.
**Solution:**
Original set S = {2, 5, 7, 9, 12}: sum = 35, mean = 7, median = 7.

- **(A)** x = 7: T = {2, 5, 7, 7, 9, 12}. Mean = 42/6 = 7. Median = (7+7)/2 = 7. Equal. ✓
- **(B)** x > 12: Mean = (35+x)/6. Since x > 12, mean > 47/6 ≈ 7.83 > 7. ✓
- **(C)** x = 8: T = {2, 5, 7, 8, 9, 12}. Median = (7+8)/2 = 7.5. ✓
- **(D)** x < 2: T = {x, 2, 5, 7, 9, 12}. Median = (5+7)/2 = 6. ✓
- **(E)** x = 10: T = {2, 5, 7, 9, 10, 12}. Mean = 45/6 = 7.5. Median = (7+9)/2 = 8. Not equal. ✗
**Concepts Tested:** Statistics (mean and median), Sets (effect of adding an element)
**Reasoning Pattern:** Tracking how both the mean and the median shift when an element is inserted into a sorted set, considering the element's position relative to existing values

---

**Question 16** | Type: Numeric Entry | Easy

The mean of a set of 8 numbers is 15. When two numbers are removed from the set, the mean of the remaining 6 numbers is 12. What is the mean of the two removed numbers?

___

**Answer:** 24
**Distractor Analysis:**
- 18: Student assumes the removed numbers' total is the difference of the two means times some incorrect factor, e.g., (15 − 12) × 6 = 18, forgetting to divide by 2 or using the wrong group.
- 48: Student computes the total of the removed numbers (120 − 72 = 48) but forgets to divide by 2 to get the mean.
- 3: Student computes 15 − 12 = 3, thinking the "difference in means" is the answer.
- 27: Student incorrectly uses (15 × 8 − 12 × 8)/2 = (120 − 96)/2 = 12, or makes an arithmetic error like (120 − 66)/2 = 27.
**Solution:**
1. Total of 8 numbers = 8 × 15 = 120.
2. Total of remaining 6 numbers = 6 × 12 = 72.
3. Total of the 2 removed numbers = 120 − 72 = 48.
4. Mean of the 2 removed numbers = 48 ÷ 2 = **24**.
**Concepts Tested:** Statistics (mean as total ÷ count), Sets (partitioning a set into subgroups)
**Reasoning Pattern:** Reconstructing subgroup totals from group means, then computing the complementary subgroup's mean

---

**Question 17** | Type: Single Choice | Easy

The following table shows the results of a survey on transportation preferences among 200 residents.

| | Prefers Car | Prefers Bus | Total |
|---|---|---|---|
| **Urban** | 40 | 60 | 100 |
| **Suburban** | 80 | 20 | 100 |
| **Total** | 120 | 80 | 200 |

What percent of all bus riders are urban residents?

(A) 30%
(B) 50%
(C) 60%
(D) 75%
(E) 80%

**Answer:** (D) 75%
**Distractor Analysis:**
- (A) 30%: Student computes 60/200 = 30%, using the total number of residents as the denominator instead of the total number of bus riders.
- (B) 50%: Student assumes an even split between urban and suburban bus riders.
- (C) 60%: Student computes 60/100 = 60%, using the total number of urban residents as the denominator (row total instead of column total).
- (E) 80%: Student confuses the suburban car preference (80/100) or uses the wrong cell from the table.
**Solution:**
1. Total bus riders = 80 (from the "Prefers Bus" column total).
2. Urban bus riders = 60.
3. Percentage = 60/80 = **75%**.
The critical step is identifying the correct denominator: the question asks "of all bus riders," so the denominator is the column total (80), not the row total (100) or grand total (200).
**Concepts Tested:** Tables (reading two-way tables), Percentages (choosing the correct base)
**Reasoning Pattern:** Identifying the correct reference group (denominator) in a conditional percentage question from a two-way table

---

**Question 18** | Type: Multiple Answer | Easy

The table below shows pass/fail results for three grade levels.

| Grade | Passed | Failed | Total |
|-------|--------|--------|-------|
| 9th   | 45     | 15     | 60    |
| 10th  | 40     | 10     | 50    |
| 11th  | 36     | 4      | 40    |
| **Total** | **121** | **29** | **150** |

Which of the following statements are supported by the data in the table?

[Select ALL that apply]

(A) The 11th grade has the highest pass rate among the three grades.
(B) More than 80% of all students across the three grades passed.
(C) The 9th grade accounts for more than half of all failures.
(D) The pass rate of 10th graders is higher than the overall pass rate.
(E) The 9th grade has the most students who passed.

**Answer:** (A), (B), (C), and (E)
**Distractor Analysis:**
- (D) selected: Student may compute 10th grade pass rate as 40/50 = 80% and the overall pass rate as 121/150 ≈ 80.67%. Since 80% < 80.67%, this is actually false. The trap is that 80% "seems high" and students may round or estimate poorly.
- Missing (B): Student might compute 121/150 and get confused whether 0.8067 is "more than 80%." It is, but just barely — this tests careful arithmetic.
- Missing (C): Student might compute 15/29 ≈ 51.7% but be unsure whether this exceeds 50%. It does, requiring the student to trust their calculation.
**Solution:**
- **(A)** Pass rates: 9th = 45/60 = 75%, 10th = 40/50 = 80%, 11th = 36/40 = 90%. Highest is 11th. ✓
- **(B)** Overall pass rate = 121/150 ≈ 80.67% > 80%. ✓
- **(C)** 9th grade failures = 15 out of 29 total failures. 15/29 ≈ 51.7% > 50%. ✓
- **(D)** 10th grade pass rate = 80%. Overall = 80.67%. 80% < 80.67%. ✗
- **(E)** 9th grade passed = 45, which is more than 10th (40) and 11th (36). ✓
**Concepts Tested:** Tables (multi-row data analysis), Percentages (rate vs. count comparisons)
**Reasoning Pattern:** Distinguishing between rates and counts when comparing across categories, and carefully evaluating close percentage comparisons

---

**Question 19** | Type: Single Choice | Easy

A 4-digit code is formed using the digits 1, 2, 3, 4, and 5, without repetition. What is the probability that the code begins with an odd digit and ends with an even digit?

(A) 1/5
(B) 3/10
(C) 2/5
(D) 3/5
(E) 1/2

**Answer:** (B) 3/10
**Distractor Analysis:**
- (A) 1/5: Student computes P(first odd) = 3/5 and P(last even) = 2/5 independently and multiplies: 3/5 × 2/5 = 6/25 ≈ 0.24, which they approximate as 1/5. Alternatively, they just compute 2/10 = 1/5 through a different error.
- (C) 2/5: Student computes P(first odd) × P(last even) = 3/5 × 2/5 = 6/25 and confuses with 2/5, or forgets the conditional nature and multiplies wrong fractions.
- (D) 3/5: Student only computes P(first digit is odd) = 3/5 and ignores the "ends with even" condition.
- (E) 1/2: Student reasons "odd or even, roughly 50-50" without calculating.
**Solution:**
1. Total 4-digit codes from {1,2,3,4,5} without repetition = 5 × 4 × 3 × 2 = 120.
2. Favorable outcomes:
   - First digit is odd: 3 choices (1, 3, or 5).
   - Last digit is even: 2 choices (2 or 4).
   - Middle two positions: fill from remaining 3 digits → 3 × 2 = 6 ways.
   - Total favorable = 3 × 2 × 6 = 36.
3. Probability = 36/120 = **3/10**.
Alternatively: P(first odd) = 3/5. Given first is odd, 4 digits remain with 2 even among them, so P(last even | first odd) = 2/4 = 1/2. Product = 3/5 × 1/2 = **3/10**.
**Concepts Tested:** Counting (permutations with restrictions), Basic Probability
**Reasoning Pattern:** Applying sequential conditional counting — once the first position is fixed, the pool for the last position changes, requiring stage-by-stage analysis

---

**Question 20** | Type: Quantitative Comparison | Easy

A team of 2 people is selected at random from a group of 5 people: Alice, Bob, Carol, Dave, and Eve.

Quantity A: The probability that Alice is on the team

Quantity B: 2/5

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student might reason that "Alice has more than one chance to be picked" (she could be in position 1 or position 2), double-counting and getting a probability higher than 2/5.
- (B): Student might compute P(Alice is the first pick) = 1/5 and stop, thinking 1/5 < 2/5.
- (D): Student might believe the probability depends on the selection method or order, without realizing that random selection of a team is well-defined.
**Solution:**
**Method 1 (Counting):**
1. Total teams of 2 from 5 = C(5,2) = 10.
2. Teams that include Alice = C(4,1) = 4 (Alice paired with any of the other 4).
3. P(Alice on team) = 4/10 = **2/5**.

**Method 2 (Symmetry):**
Each of the 5 people is equally likely to be on a team of 2, and 2 of the 5 people are selected. By symmetry, P(any specific person is on the team) = 2/5.

Quantity A = 2/5 = Quantity B.
**Concepts Tested:** Counting (combinations), Basic Probability (symmetry arguments)
**Reasoning Pattern:** Using either direct counting or a symmetry/linearity argument to find the probability of a specific individual being in a random selection

---

*End of 20 Questions*

## Summary of Question Distribution

| # | Topic Combination | Question Type |
|---|---|---|
| 1 | Sets + Percentages | Single Choice |
| 2 | Sets + Percentages | Quantitative Comparison |
| 3 | Sets + Ratios | Single Choice |
| 4 | Sets + Ratios | Numeric Entry |
| 5 | Ratios + Fractions | Multiple Answer |
| 6 | Ratios + Fractions | Quantitative Comparison |
| 7 | Percentages + Averages | Single Choice |
| 8 | Percentages + Averages | Numeric Entry |
| 9 | Basic Probability + Counting | Multiple Answer |
| 10 | Basic Probability + Counting | Quantitative Comparison |
| 11 | Number Properties + Inequalities | Quantitative Comparison |
| 12 | Number Properties + Inequalities | Numeric Entry |
| 13 | Geometry + Ratios | Single Choice |
| 14 | Geometry + Ratios | Quantitative Comparison |
| 15 | Statistics (Mean/Median) + Sets | Multiple Answer |
| 16 | Statistics (Mean/Median) + Sets | Numeric Entry |
| 17 | Tables + Percentages | Single Choice |
| 18 | Tables + Percentages | Multiple Answer |
| 19 | Basic Counting + Probability | Single Choice |
| 20 | Basic Counting + Probability | Quantitative Comparison |
