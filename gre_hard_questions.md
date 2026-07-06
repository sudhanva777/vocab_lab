# GRE Quantitative Reasoning — Hard (Score ~163–167)

> **30 Questions** | 8 Single Choice · 6 Multiple Answer · 6 Numeric Entry · 5 Quantitative Comparison · 1 DI Set (5 questions)
> Each question combines at least two to three concepts and requires 4–5 step reasoning with multiple hidden relationships.

---

**Question 1** | Type: Quantitative Comparison | Hard

Of the students in a school, some play football and some play tennis. The probability that a randomly chosen student who plays football also plays tennis is 0.4. The probability that a randomly chosen student who plays tennis also plays football is 0.5.

Quantity A: The ratio of the number of students who play football to the number of students who play tennis

Quantity B: 1.2

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (B): Student sets up the ratio as 0.4 / 0.5 = 0.8, which is less than 1.2.
- (C): Student confuses conditional probability and assumes the ratio is 0.5 / 0.4 = 1.25 but rounds down to 1.2.
- (D): Student believes they need the total number of students to compare.

**Solution:**
1. Let $F$ be the number of football players, $T$ be the number of tennis players, and $B$ be the number of students who play both.
2. The conditional probability that a football player plays tennis is:
   $$P(\text{Tennis} | \text{Football}) = \frac{B}{F} = 0.4 \implies B = 0.4F$$
3. The conditional probability that a tennis player plays football is:
   $$P(\text{Football} | \text{Tennis}) = \frac{B}{T} = 0.5 \implies B = 0.5T$$
4. Set the two expressions for $B$ equal to each other:
   $$0.4F = 0.5T$$
5. Find the ratio of $F$ to $T$:
   $$\frac{F}{T} = \frac{0.5}{0.4} = 1.25$$
6. Quantity A is 1.25, and Quantity B is 1.2. Since 1.25 > 1.2, Quantity A is greater.

**Concepts Tested:** Probability (conditional), Ratios, Sets
**Reasoning Pattern:** Setting up algebraic identity relations from conditional probabilities of intersecting sets.

---

**Question 2** | Type: Single Choice | Hard

In a survey of 120 employees about three benefits—Health (H), Dental (D), and Vision (V)—it was found that every employee has at least one benefit. 80 have H, 70 have D, and 60 have V. If exactly 30 employees have exactly two benefits, what is the number of employees who have all three benefits?

(A) 15
(B) 20
(C) 25
(D) 30
(E) 35

**Answer:** (D) 30
**Distractor Analysis:**
- (A) 15: Student subtracts 30 from the total intersection without weighting.
- (B) 20: Student divides 60 by 3 or makes an arithmetic error.
- (C) 25: Common formula misapplication error.

**Solution:**
1. Let $x_1$ be the number of employees who have exactly 1 benefit, $x_2$ be the number of employees who have exactly 2 benefits, and $x_3$ be the number of employees who have exactly 3 benefits.
2. The total number of employees is:
   $$x_1 + x_2 + x_3 = 120 \text{ (Equation 1)}$$
3. The sum of the individual benefits counts is:
   $$H + D + V = x_1 + 2x_2 + 3x_3$$
   $$80 + 70 + 60 = 210 \implies x_1 + 2x_2 + 3x_3 = 210 \text{ (Equation 2)}$$
4. We are given $x_2 = 30$. Substitute $x_2 = 30$ into both equations:
   - Equation 1: $x_1 + 30 + x_3 = 120 \implies x_1 + x_3 = 90 \implies x_1 = 90 - x_3$
   - Equation 2: $x_1 + 2(30) + 3x_3 = 210 \implies x_1 + 3x_3 = 150$
5. Substitute $x_1$ from Equation 1 into Equation 2:
   $$90 - x_3 + 3x_3 = 150$$
   $$2x_3 = 60 \implies x_3 = 30$$
   Thus, exactly 30 employees have all three benefits.

**Concepts Tested:** Sets (three-set Venn diagrams), Algebraic constraints
**Reasoning Pattern:** Partitioning Venn diagrams into mutually exclusive regions based on membership counts.

---

**Question 3** | Type: Numeric Entry | Hard

A panel of 6 speakers consists of 3 men and 3 women. They are to speak one after the other in a random order. What is the probability that no two speakers of the same gender speak consecutively? Enter your answer as a fraction (like 1/10).

[Numeric Entry]
___

**Answer:** 1/10
**Distractor Analysis:**
- 1/20: Student forgets that the sequence can start with a woman.
- 1/5: Student miscalculates the total number of permutations.
- 3/10: Student uses incorrect combinations instead of permutations.

**Solution:**
1. Total number of permutations of 6 speakers is $6! = 720$.
2. For no two speakers of the same gender to speak consecutively, the genders must alternate.
3. Case 1: The sequence starts with a man (M W M W M W).
   - Permutations of the 3 men in their slots = $3! = 6$.
   - Permutations of the 3 women in their slots = $3! = 6$.
   - Total arrangements for Case 1 = $6 \times 6 = 36$.
4. Case 2: The sequence starts with a woman (W M W M W M).
   - Total arrangements for Case 2 = $6 \times 6 = 36$.
5. Total favorable arrangements = $36 + 36 = 72$.
6. Probability = $\frac{72}{720} = \frac{1}{10}$.

**Concepts Tested:** Probability, Permutations with restrictions, Conditional orderings
**Reasoning Pattern:** Identifying the valid patterns of alternating sequence blocks and permuting within them.

---

**Question 4** | Type: Multiple Answer | Hard

An urn contains 6 red chips and 4 blue chips. A chip is drawn at random, its color is noted, and it is returned to the urn along with 2 additional chips of the same color. Then, a second chip is drawn at random. Which of the following statements must be true?

[Select ALL that apply]

(A) The probability that the first chip drawn was red is 3/5.
(B) The probability that the second chip drawn is red is 3/5.
(C) The probability that both chips drawn are red is 2/5.
(D) The probability that the two chips drawn have different colors is 1/3.

**Answer:** (A), (B), and (C)
**Distractor Analysis:**
- (D) selected: Student calculates the probability of different colors incorrectly as $\frac{1}{3}$ instead of $\frac{2}{5}$.
- (B) missed: Student fails to calculate the total probability of the second draw, missing the constant probability property (Polya's Urn).

**Solution:**
- **(A)**: First draw: 6 red, 4 blue. $P(R_1) = \frac{6}{10} = \frac{3}{5}$. True.
- **(C)**: Both red ($R_1 \cap R_2$):
  - If $R_1$ is drawn (prob $\frac{3}{5}$), we add 2 red chips. Urn now has 8 red, 4 blue (total 12).
  - $P(R_2 | R_1) = \frac{8}{12} = \frac{2}{3}$.
  - $P(R_1 \cap R_2) = \frac{3}{5} \times \frac{2}{3} = \frac{2}{5}$. True.
- **(B)**: Second chip is red ($R_2$):
  - Case 1: First was red ($R_1 \cap R_2$) $\implies$ prob = $\frac{2}{5}$.
  - Case 2: First was blue ($B_1 \cap R_2$):
    - If $B_1$ is drawn (prob $\frac{2}{5}$), we add 2 blue chips. Urn now has 6 red, 6 blue (total 12).
    - $P(R_2 | B_1) = \frac{6}{12} = \frac{1}{2}$.
    - $P(B_1 \cap R_2) = \frac{2}{5} \times \frac{1}{2} = \frac{1}{5}$.
  - $P(R_2) = P(R_1 \cap R_2) + P(B_1 \cap R_2) = \frac{2}{5} + \frac{1}{5} = \frac{3}{5}$. True.
- **(D)**: Probability of different colors = $P(R_1 \cap B_2) + P(B_1 \cap R_2)$:
  - $P(R_1 \cap B_2) = \frac{3}{5} \times \frac{4}{12} = \frac{1}{5}$.
  - $P(B_1 \cap R_2) = \frac{1}{5}$.
  - Sum = $\frac{2}{5} \neq \frac{1}{3}$. False.

**Concepts Tested:** Probability (conditional, total probability), Combinatorics
**Reasoning Pattern:** Analyzing multi-stage dependency models (Polya's Urn) where outcomes of stage 1 change the contents of stage 2.

---

**Question 5** | Type: Quantitative Comparison | Hard

In a class of 50 students, some are chemistry majors and the rest are physics majors. The average grade of the chemistry majors is 82, and the average grade of the physics majors is 74. Let $c$ be the number of chemistry majors. The average grade of the entire class is $A$.

Quantity A: The value of $A$ if $c > 25$

Quantity B: 78

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (C): Student assumes that because $c$ is not fixed, we must use the midpoint $(82+74)/2 = 78$.
- (D): Student assumes the class size must be known for both groups, neglecting the inequality constraint.

**Solution:**
1. If the number of chemistry majors were exactly 25, then the number of physics majors would also be 25.
2. In this case of equal group sizes, the average $A$ would be the simple average:
   $$A = \frac{82 + 74}{2} = 78$$
3. Since $c > 25$, there are more chemistry majors than physics majors in the class.
4. Because the groups are unequal and the chemistry group has a higher average (82) than the physics group (74), the weighted average $A$ must be pulled closer to 82.
5. Therefore, $A > 78$ when $c > 25$.
6. Quantity A is greater.

**Concepts Tested:** Weighted Average, Sets, Inequalities
**Reasoning Pattern:** Using structural qualitative reasoning about center-of-mass (averages) under asymmetric group allocations.

---

**Question 6** | Type: Numeric Entry | Hard

A positive integer $N$ leaves a remainder of 3 when divided by 5, a remainder of 4 when divided by 6, and a remainder of 5 when divided by 7. What is the smallest positive integer $N$ that satisfies these conditions?

[Numeric Entry]
___

**Answer:** 208
**Distractor Analysis:**
- 210: Student calculates the LCM of 5, 6, and 7 and enters it directly.
- 212: Student adds the remainder offset instead of subtracting.

**Solution:**
1. Write the conditions as congruences:
   - $N \equiv 3 \pmod 5 \implies N + 2 \equiv 5 \equiv 0 \pmod 5$
   - $N \equiv 4 \pmod 6 \implies N + 2 \equiv 6 \equiv 0 \pmod 6$
   - $N \equiv 5 \pmod 7 \implies N + 2 \equiv 7 \equiv 0 \pmod 7$
2. Notice that in all three cases, adding 2 to $N$ makes the resulting number a multiple of the divisor.
3. Therefore, $N + 2$ must be a multiple of the least common multiple of 5, 6, and 7.
4. Since 5, 6, and 7 are pairwise coprime, their LCM is:
   $$\text{LCM}(5, 6, 7) = 5 \times 6 \times 7 = 210$$
5. Set up the equation for the smallest positive integer:
   $$N + 2 = 210 \implies N = 208$$

**Concepts Tested:** Number Theory (remainders, least common multiples, modular systems)
**Reasoning Pattern:** Identifying a constant difference between divisors and remainders to transform a system of modular congruences.

---

**Question 7** | Type: Single Choice | Hard

A farmer has 120 meters of fencing to build a rectangular enclosure that is divided into three identical smaller rectangular pens by two parallel internal fences. What is the maximum possible total area, in square meters, of the enclosure?

(A) 450
(B) 600
(C) 800
(D) 900
(E) 1200

**Answer:** (A) 450
**Distractor Analysis:**
- (D) 900: Student ignores the internal fences and calculates the standard maximum area for a perimeter of 120 ($30 \times 30 = 900$).
- (B) 600: Student divides 120 by 5 or uses an incorrect quadratic vertex.
- (C) 800: Student makes an arithmetic error in setup.

**Solution:**
1. Let the outer rectangle have length $y$ and width $x$, where the two internal fences are parallel to the width $x$.
2. The total amount of fencing used is:
   $$4x + 2y = 120 \implies 2x + y = 60 \implies y = 60 - 2x$$
3. The total area of the enclosure is:
   $$\text{Area} = x y = x(60 - 2x) = 60x - 2x^2$$
4. This is a quadratic function opening downwards. The maximum occurs at the vertex:
   $$x = -\frac{b}{2a} = -\frac{60}{2(-2)} = 15$$
5. When $x = 15$, $y = 60 - 2(15) = 30$.
6. Maximum Area = $15 \times 30 = 450$ square meters.

**Concepts Tested:** Geometry, Optimization (quadratic vertex)
**Reasoning Pattern:** Formulating a geometric constraint equation and optimizing the resulting quadratic area model.

---

**Question 8** | Type: Multiple Answer | Hard

In the $xy$-plane, region $S$ is defined by the inequalities $y \geq x^2 - 4$ and $y \leq 2 - x$. Which of the following points lie within or on the boundary of region $S$?

[Select ALL that apply]

(A) (-2, 1)
(B) (0, 3)
(C) (1, -2)
(D) (2, 0)
(E) (3, -1)

**Answer:** (A), (C), and (D)
**Distractor Analysis:**
- (B) selected: Student checks only the line inequality ($3 \leq 2 - 0$ is False, but student misses it) or parabola.
- (E) selected: Student fails to realize that $3^2 - 4 = 5$, and $-1 \geq 5$ is False.

**Solution:**
Test each point against both inequalities:
- **(A) (-2, 1)**:
  - $1 \geq (-2)^2 - 4 = 0$ (True)
  - $1 \leq 2 - (-2) = 4$ (True) $\implies$ In region.
- **(B) (0, 3)**:
  - $3 \leq 2 - 0 = 2$ (False) $\implies$ Outside.
- **(C) (1, -2)**:
  - $-2 \geq 1^2 - 4 = -3$ (True)
  - $-2 \leq 2 - 1 = 1$ (True) $\implies$ In region.
- **(D) (2, 0)**:
  - $0 \geq 2^2 - 4 = 0$ (True)
  - $0 \leq 2 - 2 = 0$ (True) $\implies$ On the boundary (In region).
- **(E) (3, -1)**:
  - $-1 \geq 3^2 - 4 = 5$ (False) $\implies$ Outside.

**Concepts Tested:** Coordinate Geometry, Inequalities (systems)
**Reasoning Pattern:** Verifying solutions to systems of multi-variable inequalities through boundary analysis.

---

**Question 9** | Type: Quantitative Comparison | Hard

In a set of 5 distinct positive integers, the median is 10 and the mean is 12.

Quantity A: The maximum possible value of the largest integer in the set

Quantity B: 24

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (C): Student assumes the maximum must be exactly 24 based on a symmetrical assumption.
- (B): Student miscalculates the minimum possible values of the lower terms.

**Solution:**
1. Let the 5 distinct positive integers be $a < b < c < d < e$.
2. The median is $c = 10$.
3. The mean is 12, so the sum of all elements is:
   $$a + b + 10 + d + e = 5 \times 12 = 60 \implies a + b + d + e = 50$$
4. To maximize $e$, we must minimize $a$, $b$, and $d$.
5. Since they are distinct positive integers:
   - The smallest possible positive integer is $a = 1$.
   - The next smallest is $b = 2$ (since $b > a$).
   - The smallest possible value for $d$ (since $d > c = 10$) is $d = 11$.
6. Substitute these minimum values into the sum equation:
   $$1 + 2 + 11 + e = 50 \implies 14 + e = 50 \implies e = 36$$
7. Thus, the maximum possible value of the largest integer is 36.
8. Compare Quantity A (36) and Quantity B (24): Quantity A is greater.

**Concepts Tested:** Statistics (median, mean), Number properties (distinct positive integers)
**Reasoning Pattern:** Applying extremal (optimization) logic to a system of numbers under inequality constraints.

---

**Question 10** | Type: Single Choice | Hard

The sequence $s_n$ is defined by $s_1 = 1$, and $s_n = s_{n-1} + (-1)^n \cdot n$ for all integers $n \geq 2$. What is the value of $s_{100}$?

(A) -50
(B) -49
(C) 50
(D) 51
(E) 100

**Answer:** (D) 51
**Distractor Analysis:**
- (A) -50: Student makes a sign error in the summation logic.
- (C) 50: Student simplifies the terms to $n/2$.
- (B) -49: Boundary counting error.

**Solution:**
1. Write out the first few terms to discover the pattern:
   - $s_1 = 1$
   - $s_2 = s_1 + 2 = 1 + 2 = 3$
   - $s_3 = s_2 - 3 = 3 - 3 = 0$
   - $s_4 = s_3 + 4 = 0 + 4 = 4$
   - $s_5 = s_4 - 5 = 4 - 5 = -1$
   - $s_6 = s_5 + 6 = -1 + 6 = 5$
   - $s_7 = s_6 - 7 = 5 - 7 = -2$
   - $s_8 = s_7 + 8 = -2 + 8 = 6$
2. Look at the terms with even indices:
   - $s_2 = 3$
   - $s_4 = 4$
   - $s_6 = 5$
   - $s_8 = 6$
3. In general, for even $n = 2k$, the term is $s_{2k} = k + 2$.
4. We want to find $s_{100}$. Since $100 = 2(50)$, we have $k = 50$.
5. Thus:
   $$s_{100} = 50 + 2 = 51$$

**Concepts Tested:** Sequences, Inductive reasoning, Number properties
**Reasoning Pattern:** Constructing general term formulas for alternating sub-sequences from periodic patterns.

---

**Question 11** | Type: Numeric Entry | Hard

Two workers, John and Mary, working together can complete a project in 6 days. If John works at twice his usual rate and Mary works at half her usual rate, they can complete the project in 4 days. How many days would it take John, working alone at his usual rate, to complete the project?

[Numeric Entry]
___

**Answer:** 9
**Distractor Analysis:**
- 18: Student computes the days for Mary instead of John.
- 12: Student assumes John's rate is half the combined rate and doubles the days.

**Solution:**
1. Let $J$ be John's daily rate and $M$ be Mary's daily rate.
2. From the first condition:
   $$J + M = \frac{1}{6} \text{ (Equation 1)}$$
3. From the second condition:
   $$2J + \frac{1}{2}M = \frac{1}{4} \text{ (Equation 2)}$$
4. Multiply Equation 1 by $\frac{1}{2}$:
   $$\frac{1}{2}J + \frac{1}{2}M = \frac{1}{12}$$
5. Subtract this from Equation 2:
   $$\left(2J + \frac{1}{2}M\right) - \left(\frac{1}{2}J + \frac{1}{2}M\right) = \frac{1}{4} - \frac{1}{12}$$
   $$\frac{3}{2}J = \frac{3}{12} - \frac{1}{12} = \frac{2}{12} = \frac{1}{6}$$
   $$J = \frac{1}{6} \times \frac{2}{3} = \frac{1}{9}$$
6. Since John's rate is $\frac{1}{9}$ of the project per day, it takes him 9 days working alone to complete the project.

**Concepts Tested:** Work/Rate, Systems of equations
**Reasoning Pattern:** Formulating and solving linear systems where the variables represent fractional work rates.

---

**Question 12** | Type: Quantitative Comparison | Hard

$x$ and $y$ are non-zero real numbers such that $|x - y| > |x + y|$.

Quantity A: $xy$

Quantity B: 0

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (B)
**Distractor Analysis:**
- (A): Student thinks that because the difference is greater, $xy$ must be positive.
- (D): Student assumes that without numbers, the relationship cannot be determined.

**Solution:**
1. Since both sides of the inequality $|x - y| > |x + y|$ are non-negative, square both sides:
   $$(x - y)^2 > (x + y)^2$$
2. Expand both sides:
   $$x^2 - 2xy + y^2 > x^2 + 2xy + y^2$$
3. Subtract $x^2 + y^2$ from both sides:
   $$-2xy > 2xy$$
4. Add $2xy$ to both sides:
   $$0 > 4xy \implies xy < 0$$
5. Since $xy$ is strictly negative, Quantity A is less than 0 (Quantity B).
6. Quantity B is greater.

**Concepts Tested:** Inequalities, Absolute Value, Number Properties (signs of products)
**Reasoning Pattern:** Using squaring of absolute values to eliminate boundary intervals and reveal simple algebraic inequalities.

---

**Question 13** | Type: Single Choice | Hard

If $2^a = 3$, $3^b = 8$, and $8^c = 16$, what is the value of the product $a b c$?

(A) 2
(B) 3
(C) 4
(D) 8
(E) 12

**Answer:** (C) 4
**Distractor Analysis:**
- (D) 8: Student multiplies the exponents by base logic errors.
- (E) 12: Student adds exponents instead of multiplying.

**Solution:**
1. We are given the system:
   - $2^a = 3$
   - $3^b = 8$
   - $8^c = 16$
2. Substitute the first equation into the second equation:
   $$(2^a)^b = 8 \implies 2^{ab} = 8$$
3. Substitute this result into the third equation:
   $$(2^{ab})^c = 16 \implies 2^{abc} = 16$$
4. Since $16 = 2^4$:
   $$2^{abc} = 2^4 \implies a b c = 4$$

**Concepts Tested:** Exponents (properties of powers), Algebra
**Reasoning Pattern:** Performing recursive substitutions in a system of exponential equations to isolate a composite variable product.

---

**Question 14** | Type: Numeric Entry | Hard

In a group of students, the ratio of the number of juniors to the number of seniors is 3:5, and the ratio of the number of seniors to the number of graduates is 4:3. If there are 15 more graduates than juniors, what is the total number of juniors, seniors, and graduates in the group?

[Numeric Entry]
___

**Answer:** 235
**Distractor Analysis:**
- 47: Student calculates the sum of the ratio units ($12+20+15 = 47$) and forgets to multiply by the scale factor $k = 5$.
- 141: Student uses the wrong scale factor or multiplies by 3.

**Solution:**
1. Express the ratios with a common term for seniors:
   - Juniors : Seniors = 3 : 5 = 12 : 20
   - Seniors : Graduates = 4 : 3 = 20 : 15
2. The combined ratio is Juniors : Seniors : Graduates = 12 : 20 : 15.
3. Let the number of juniors be $12k$, seniors be $20k$, and graduates be $15k$.
4. The difference between graduates and juniors is:
   $$15k - 12k = 15 \implies 3k = 15 \implies k = 5$$
5. Find the total number of students:
   $$\text{Total} = 12k + 20k + 15k = 47k = 47(5) = 235$$

**Concepts Tested:** Ratios, Word Problems
**Reasoning Pattern:** Constructing a joint ratio from two separate ratios and solving for the scaling constant.

---

**Question 15** | Type: Quantitative Comparison | Hard

Quantity A: The number of distinct ways to arrange 4 identical red keys and 2 identical blue keys on a circular key ring (two arrangements are the same if one can be rotated or flipped to match the other)

Quantity B: The number of distinct ways to arrange 3 identical red keys and 3 identical blue keys on the same key ring

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (B): Student believes that the symmetric split (3 and 3) must yield more permutations.
- (A): Student thinks that 4 and 2 allows more distinct patterns.

**Solution:**
1. Quantity A (4 Red, 2 Blue keys on a key ring):
   - Since the keys are on a ring, rotation and reflection (flipping) are allowed.
   - The patterns are determined by the positions of the 2 blue keys relative to each other.
   - There are only 3 distinct spacings:
     - 0 red keys between them (adjacent: BB-RRRR)
     - 1 red key between them (B-R-B-RRR)
     - 2 red keys between them (B-RR-B-RR)
   - All other spacings are equivalent due to circular symmetry and reflections. Thus, Quantity A = 3.
2. Quantity B (3 Red, 3 Blue keys on a key ring):
   - Spacing of the 3 blue keys:
     - All adjacent: BBB-RRR
     - Two adjacent, one separated: BB-R-B-RR
     - Fully alternating: B-R-B-R-B-R
   - Any other arrangement rotates or reflects into one of these. Thus, Quantity B = 3.
3. Both quantities are equal to 3.

**Concepts Tested:** Combinatorics (circular arrangements with identical elements and reflections)
**Reasoning Pattern:** Systematically listing configurations of identical objects in a circular structure modulo rotation and reflection symmetry.

---

**Question 16** | Type: Multiple Answer | Hard

A market research study of 100 participants showed that 80% like product X and 60% like product Y. If a participant is selected at random, which of the following could be the conditional probability that the participant likes product X given that they like product Y?

[Select ALL that apply]

(A) 0.50
(B) 0.60
(C) 0.75
(D) 0.85
(E) 0.95

**Answer:** (C), (D), and (E)
**Distractor Analysis:**
- (B) selected: Student fails to realize that the overlap cannot be smaller than 40, so the minimum conditional probability is $40/60 = 2/3 \approx 0.67$.
- (A) selected: Student ignores the union constraint.

**Solution:**
1. Let the number of participants liking X be 80, and liking Y be 60.
2. Let $k$ be the number of participants who like both X and Y.
3. The conditional probability is $P(X|Y) = \frac{k}{60}$.
4. Find the range of $k$:
   - Maximum $k = 60$ (since $k$ cannot exceed the size of set Y).
   - The union $X \cup Y = 80 + 60 - k = 140 - k$. Since the union cannot exceed the total size of the group (100):
     $$140 - k \leq 100 \implies k \geq 40$$
5. Thus, the range of $k$ is $[40, 60]$.
6. The range of the probability is:
   $$\frac{40}{60} \leq P(X|Y) \leq \frac{60}{60} \implies \frac{2}{3} \leq P(X|Y) \leq 1$$
7. Since $\frac{2}{3} \approx 0.67$, the possible probabilities are 0.75, 0.85, and 0.95.

**Concepts Tested:** Sets (overlap limits), Probability (conditional)
**Reasoning Pattern:** Translating set union constraints into bounds for conditional probability fractions.

---

**Question 17** | Type: Single Choice | Hard

In a survey of 100 students, 45 play soccer, 35 play basketball, and 30 play tennis. 12 play both soccer and basketball, 10 play both soccer and tennis, and 8 play both basketball and tennis. If 5 students play all three sports, how many students play none of these three sports?

(A) 15
(B) 25
(C) 35
(D) 45
(E) 55

**Answer:** (A) 15
**Distractor Analysis:**
- (B) 25: Student fails to add the triple intersection back when applying the formula.
- (C) 35: Student subtracts intersections without correcting for the double overlaps.

**Solution:**
1. Use the three-set inclusion-exclusion formula to find the union of the three sports:
   $$\text{Union} = S + B + T - (S \cap B + S \cap T + B \cap T) + S \cap B \cap T$$
2. Substitute the given values:
   $$\text{Union} = 45 + 35 + 30 - (12 + 10 + 8) + 5$$
   $$\text{Union} = 110 - 30 + 5 = 85$$
3. The number of students who play none of the three sports is:
   $$\text{None} = 100 - 85 = 15$$

**Concepts Tested:** Sets (inclusion-exclusion for 3 sets)
**Reasoning Pattern:** Applying the inclusion-exclusion principle to find the complement of three intersecting sets.

---

**Question 18** | Type: Numeric Entry | Hard

A bag contains 6 black balls and 4 white balls. If 4 balls are drawn at random without replacement, what is the probability that at least 2 of the drawn balls are white? Enter your answer as a fraction (like 23/42).

[Numeric Entry]
___

**Answer:** 23/42
**Distractor Analysis:**
- 1/2: Student assumes a simple 50-50 split.
- 19/42: Student fails to include the case where all 4 balls are white.

**Solution:**
1. Total ways to select 4 balls from 10 is:
   $$C(10, 4) = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = 210$$
2. Favorable cases (at least 2 white balls):
   - Case 1: Exactly 2 white, 2 black:
     $$C(4, 2) \times C(6, 2) = 6 \times 15 = 90 \text{ ways}$$
   - Case 2: Exactly 3 white, 1 black:
     $$C(4, 3) \times C(6, 1) = 4 \times 6 = 24 \text{ ways}$$
   - Case 3: Exactly 4 white, 0 black:
     $$C(4, 4) \times C(6, 0) = 1 \times 1 = 1 \text{ way}$$
3. Total favorable ways = $90 + 24 + 1 = 115$.
4. Probability = $\frac{115}{210} = \frac{23}{42}$.

**Concepts Tested:** Probability (without replacement), Combinations
**Reasoning Pattern:** Splitting a compound event into mutually exclusive cases and summing their counting distributions.

---

**Question 19** | Type: Single Choice | Hard

$a$, $b$, and $c$ are positive integers such that $a^b = 64$ and $b^c = 81$. What is the value of $a + b + c$?

(A) 8
(B) 10
(C) 11
(D) 13
(E) 15

**Answer:** (C) 11
**Distractor Analysis:**
- (B) 10: Student finds $a=2, b=6$ but forgets $c$ cannot be an integer.
- (E) 15: Student uses $a=8, b=2$ and gets confused with the exponents.

**Solution:**
1. Identify all possible pairs of positive integers $(a, b)$ such that $a^b = 64$:
   - $64^1 \implies a = 64, b = 1$
   - $8^2 \implies a = 8, b = 2$
   - $4^3 \implies a = 4, b = 3$
   - $2^6 \implies a = 2, b = 6$
2. For each possible value of $b$, test if there is a positive integer $c$ such that $b^c = 81$:
   - If $b = 1$: $1^c = 1 \neq 81$ (No solution)
   - If $b = 2$: $2^c = 81$ (No integer solution)
   - If $b = 3$: $3^c = 81 \implies c = 4$ (Valid solution!)
   - If $b = 6$: $6^c = 81$ (No integer solution)
3. Thus, the only valid positive integer values are $a = 4, b = 3$, and $c = 4$.
4. Sum = $4 + 3 + 4 = 11$.

**Concepts Tested:** Exponents, Number properties (integer constraints)
**Reasoning Pattern:** Using constraint matching to prune possible states in a multi-variable system of exponential equations.

---

**Question 20** | Type: Single Choice | Hard

A circle is inscribed in a square with vertices at $(0,0)$, $(6,0)$, $(6,6)$, and $(0,6)$. A line passes through the origin $(0,0)$ and divides the area of the region inside the square but outside the circle into two equal parts. What is the slope of this line?

(A) 1/2
(B) 2/3
(C) 1
(D) 3/2
(E) 2

**Answer:** (C) 1
**Distractor Analysis:**
- (A) 1/2: Student tries to cut the square in half vertically.
- (B) 2/3: Student makes an estimation error.

**Solution:**
1. The square has vertices at $(0,0)$, $(6,0)$, $(6,6)$, and $(0,6)$. Its center of symmetry is $(3,3)$.
2. The circle inscribed in the square is also centered at $(3,3)$.
3. Because both the square and the circle are symmetric about the center point $(3,3)$, any line passing through $(3,3)$ divides the area of the square into two equal parts and the area of the circle into two equal parts.
4. Consequently, such a line also divides the area of the region between them into two equal parts.
5. The line must pass through $(0,0)$ and $(3,3)$.
6. Slope $m = \frac{3 - 0}{3 - 0} = 1$.

**Concepts Tested:** Coordinate Geometry, Geometry (circles/squares), Symmetry
**Reasoning Pattern:** Applying geometric point symmetry to bypass complex area integrals.

---

**Question 21** | Type: Single Choice | Hard

A point $(x, y)$ is chosen at random inside the triangle with vertices $(0,0)$, $(4,0)$, and $(0,4)$ in the $xy$-plane. What is the probability that the distance of $(x,y)$ from the origin is at most 2?

(A) $\frac{\pi}{16}$
(B) $\frac{\pi}{8}$
(C) $\frac{\pi}{4}$
(D) $\frac{1}{2}$
(E) $\frac{\pi}{2}$

**Answer:** (B) $\frac{\pi}{8}$
**Distractor Analysis:**
- (C) $\frac{\pi}{4}$: Student fails to divide the circle area by 4 (quarter circle).
- (A) $\frac{\pi}{16}$: Student divides by the wrong area.

**Solution:**
1. The total region is a right triangle with base 4 and height 4.
   $$\text{Area of triangle} = \frac{1}{2} \times 4 \times 4 = 8$$
2. The condition "distance from the origin is at most 2" is represented by $x^2 + y^2 \leq 4$.
3. Within the first quadrant (where the triangle lies), this inequality describes a quarter of a circle centered at the origin with a radius of $r = 2$.
4. Check if the entire quarter circle lies within the triangle:
   - The boundary of the quarter circle is $x^2 + y^2 = 4$.
   - The hypotenuse of the triangle is $x + y = 4$.
   - Since $x^2 + y^2 \leq 4$ is closer to the origin than $x + y = 4$, the entire quarter circle lies inside the triangle.
5. Area of the quarter circle = $\frac{1}{4} \pi (2)^2 = \pi$.
6. Probability = $\frac{\text{Area of favorable region}}{\text{Total area of triangle}} = \frac{\pi}{8}$.

**Concepts Tested:** Coordinate Geometry, Geometric Probability
**Reasoning Pattern:** Finding the area ratio of a sector of a circle within a bounding polygonal region.

---

**Question 22** | Type: Multiple Answer | Hard

If $p$ is a prime number greater than 3, which of the following must be divisors of $p^2 - 1$?

[Select ALL that apply]

(A) 3
(B) 4
(C) 8
(D) 12
(E) 24

**Answer:** (A), (B), (C), (D), and (E)
**Distractor Analysis:**
- (E) missed: Student fails to realize that $p^2-1$ is always divisible by 24 for primes $p > 3$.
- (C) missed: Student thinks it is only divisible by 4.

**Solution:**
1. Factor $p^2 - 1 = (p - 1)(p + 1)$.
2. Since $p$ is prime and $p > 3$:
   - $p$ is odd $\implies p - 1$ and $p + 1$ are consecutive even integers.
   - One of these consecutive even integers must be a multiple of 4, and the other must be a multiple of 2.
   - Thus, their product $(p-1)(p+1)$ is divisible by $4 \times 2 = 8$.
   - Since $p$ is not divisible by 3 (as $p$ is prime and $>3$), either $p-1$ or $p+1$ must be divisible by 3.
3. Therefore, $p^2 - 1$ is divisible by both 8 and 3. Since $\gcd(8,3) = 1$, it is divisible by $8 \times 3 = 24$.
4. Any divisor of 24 is also a divisor of $p^2 - 1$.
5. Divisors of 24 are 1, 2, 3, 4, 6, 8, 12, 24. All choices (A) through (E) are divisors.

**Concepts Tested:** Number Theory (primes, divisibility, modular properties)
**Reasoning Pattern:** Using prime number properties to establish factors of consecutive integers.

---

**Question 23** | Type: Multiple Answer | Hard

A dataset consists of 5 numbers. The median is 15, and the range is 20. If the smallest number is increased by 5 and the largest number is decreased by 5 to form a new dataset, which of the following statistics could be different for the new dataset?

[Select ALL that apply]

(A) The mean
(B) The median
(C) The range
(D) The standard deviation

**Answer:** (B), (C), and (D)
**Distractor Analysis:**
- (A) selected: Student thinks changing any numbers changes the mean.
- (B) missed: Student assumes the median remains 15 since it is the middle value.

**Solution:**
1. Let the original sorted dataset be $x_1 \leq x_2 \leq x_3 \leq x_4 \leq x_5$ with $x_3 = 15$ and $x_5 - x_1 = 20$.
2. The new dataset values are $y_1 = x_1 + 5, y_5 = x_5 - 5$ and $y_i = x_i$ for $i = 2, 3, 4$.
3. Check each statistic:
   - **Mean**: The sum is $(x_1 + 5) + x_2 + x_3 + x_4 + (x_5 - 5) = \sum x_i$. The mean MUST be the same.
   - **Median**: If the original set is $\{11, 12, 15, 20, 31\}$, the median is 15.
     - New set: $\{16, 12, 15, 20, 26\}$.
     - Sorted new set: $\{12, 15, 16, 20, 26\}$. The median is 16. So the median CAN be different.
   - **Range**: For the same set, new range is $26 - 12 = 14 \neq 20$. The range CAN be different.
   - **Standard Deviation**: Since the outer elements are moved closer to the center, dispersion decreases. Standard deviation CAN be different.

**Concepts Tested:** Statistics (mean, median, range, dispersion)
**Reasoning Pattern:** Using counterexample sets to test stability of statistical metrics under localized transformations.

---

**Question 24** | Type: Multiple Answer | Hard

In a group of 100 students, 65 play sports and 45 play music. If $S$ is the number of students who do both, which of the following are possible values of $S$?

[Select ALL that apply]

(A) 5
(B) 15
(C) 25
(D) 35
(E) 45

**Answer:** (B), (C), (D), and (E)
**Distractor Analysis:**
- (A) selected: Student ignores that the union cannot exceed 100.
- (E) missed: Student thinks the overlap must be strictly smaller than either set.

**Solution:**
1. Let $S$ be the size of the intersection.
2. The union of the two groups is $65 + 45 - S = 110 - S$.
3. Since the union cannot exceed the total student population (100):
   $$110 - S \leq 100 \implies S \geq 10$$
4. Since $S$ cannot exceed the size of the smaller group:
   $$S \leq 45$$
5. Thus, the range of possible values for $S$ is $[10, 45]$.
6. The values 15, 25, 35, and 45 are possible.

**Concepts Tested:** Sets (Venn diagram boundaries)
**Reasoning Pattern:** Setting up boundary inequalities for sets to find a range of feasible overlaps.

---

**Question 25** | Type: Numeric Entry | Hard

A committee of 4 is to be selected from 5 men and 5 women. If the committee must contain more women than men, how many different committees can be formed?

[Numeric Entry]
___

**Answer:** 55
**Distractor Analysis:**
- 50: Student forgets the case of all women.
- 105: Arithmetic error in calculating combinations.

**Solution:**
1. A committee of 4 with "more women than men" must have either:
   - Case 1: 3 women and 1 man.
     $$\text{Ways} = C(5, 3) \times C(5, 1) = 10 \times 5 = 50$$
   - Case 2: 4 women and 0 men.
     $$\text{Ways} = C(5, 4) \times C(5, 0) = 5 \times 1 = 5$$
2. Total ways = $50 + 5 = 55$.

**Concepts Tested:** Combinatorics (combinations, cases)
**Reasoning Pattern:** Categorizing combinatorial selections into mutually exclusive cases based on ratio conditions.

---

## Data Interpretation Set (Questions 26–30)

### Data Description

#### Pie Chart: Budget Allocation of Company Z in 2025 (Total Budget = $12 Million)

- Research & Development (R&D): 25%
- Marketing: 20%
- Operations: 30%
- Administration: 10%
- Sales: 10%
- Human Resources (HR): 5%

#### Line Graph: Year-over-Year Percentage Change in Total Budget of Company Z from 2021 to 2025

- 2022: +25% change from 2021
- 2023: -20% change from 2022
- 2024: +25% change from 2023
- 2025: +20% change from 2024

---

**Question 26** | Type: Single Choice | Hard | DI

What was the budget, in millions of dollars, for Operations in 2025?

(A) 2.0
(B) 2.4
(C) 3.0
(D) 3.6
(E) 4.0

**Answer:** (D) 3.6
**Distractor Analysis:**
- (C) 3.0: Student uses $10 Million as the base instead of $12 Million.
- (E) 4.0: Arithmetic error.

**Solution:**
1. In 2025, the total budget is $12 Million.
2. Operations is 30% of the total budget.
3. Budget for Operations = $0.30 \times 12 = 3.6$ Million.

**Concepts Tested:** Data Interpretation, Percentages
**Reasoning Pattern:** Extracting values from a pie chart using a given base value.

---

**Question 27** | Type: Numeric Entry | Hard | DI

What was the total budget of Company Z, in millions of dollars, in 2023?

[Numeric Entry]
___

**Answer:** 8
**Distractor Analysis:**
- 10: Student confuses the budget of 2023 with 2024.
- 9.6: Student calculates percentage changes sequentially starting from 12 and subtracting percentages instead of dividing.

**Solution:**
1. We know the budget in 2025 is $12 Million.
2. The change in 2025 was +20% from 2024:
   $$\text{Budget}_{2025} = 1.20 \times \text{Budget}_{2024} \implies 12 = 1.20 \times \text{Budget}_{2024} \implies \text{Budget}_{2024} = 10 \text{ Million}$$
3. The change in 2024 was +25% from 2023:
   $$\text{Budget}_{2024} = 1.25 \times \text{Budget}_{2023} \implies 10 = 1.25 \times \text{Budget}_{2023} \implies \text{Budget}_{2023} = 8 \text{ Million}$$

**Concepts Tested:** Data Interpretation, Percentages (reverse percentage calculations)
**Reasoning Pattern:** Sequential backtracking of percentage growth rates.

---

**Question 28** | Type: Single Choice | Hard | DI

In 2025, how much more, in millions of dollars, did Company Z spend on R&D than on Sales?

(A) 0.6
(B) 1.2
(C) 1.8
(D) 2.4
(E) 3.0

**Answer:** (C) 1.8
**Distractor Analysis:**
- (B) 1.2: Student calculates Sales budget only.
- (D) 2.4: Arithmetic error.

**Solution:**
1. In 2025, R&D budget percentage = 25%.
2. Sales budget percentage = 10%.
3. Difference in percentage = $25\% - 10\% = 15\%$.
4. Difference in dollars = $15\%$ of $12$ Million = $0.15 \times 12 = 1.8$ Million.

**Concepts Tested:** Data Interpretation, Percentages
**Reasoning Pattern:** Subtracting percentages before multiplying by the base value to simplify calculations.

---

**Question 29** | Type: Multiple Answer | Hard | DI

Which of the following statements can be inferred from the data?

[Select ALL that apply]

(A) The total budget in 2024 was equal to the total budget in 2022.
(B) The total budget in 2023 was equal to the total budget in 2021.
(C) The budget for R&D in 2025 was greater than the total budget of Company Z in 2021.

**Answer:** (A) and (B)
**Distractor Analysis:**
- (C) selected: Student confuses R&D budget in 2025 ($3 Million) with the total budget in 2021 ($8 Million).

**Solution:**
1. Backtrack the budget values for all years:
   - 2025: $12 Million
   - 2024: $10 Million (since $12 / 1.20 = 10$)
   - 2023: $8 Million (since $10 / 1.25 = 8$)
   - 2022: $10 Million (since $8 / 0.80 = 10$)
   - 2021: $8 Million (since $10 / 1.25 = 8$)
2. Evaluate each statement:
   - **(A)**: Total budget in 2024 ($10M) = total budget in 2022 ($10M). True.
   - **(B)**: Total budget in 2023 ($8M) = total budget in 2021 ($8M). True.
   - **(C)**: R&D in 2025 = $25\%$ of $12M = $3M. Total budget in 2021 = $8M. $3M > $8M is False.

**Concepts Tested:** Data Interpretation, Percentages, Inference
**Reasoning Pattern:** Reconstructing a multi-year historical time series from growth rates to evaluate statements.

---

**Question 30** | Type: Quantitative Comparison | Hard | DI

Quantity A: The percentage increase in the total budget from 2021 to 2025

Quantity B: 50%

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student incorrectly sums up the percentage changes (+25% - 20% + 25% + 20% = 50%) and thinks Quantity A is greater due to compounding.
- (B): Student incorrectly calculates the base or final value.

**Solution:**
1. Total budget in 2021 = $8 Million.
2. Total budget in 2025 = $12 Million.
3. Percentage increase from 2021 to 2025 is:
   $$\frac{\text{Budget}_{2025} - \text{Budget}_{2021}}{\text{Budget}_{2021}} = \frac{12 - 8}{8} = \frac{4}{8} = 50\%$$
4. Quantity A is 50%, which equals Quantity B.

**Concepts Tested:** Data Interpretation, Percentages (percentage change)
**Reasoning Pattern:** Comparing end-to-end multi-period growth with a benchmark percentage.

---

*End of 30 Questions*
