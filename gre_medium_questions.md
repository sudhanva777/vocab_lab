# GRE Quantitative Reasoning — Medium (Score ~155–162)

> **30 Questions** | 8 Single Choice · 6 Multiple Answer · 6 Numeric Entry · 5 Quantitative Comparison · 1 DI Set (5 questions)
> Each question combines at least two concepts and requires 3–4 step reasoning with hidden relationships.

---

**Question 1** | Type: Quantitative Comparison | Medium

In a group of 80 students, every student studies Chemistry, Physics, or both. The probability that a randomly chosen student studies Chemistry is 0.6, and the probability that a student studies Physics is 0.5.

Quantity A: The probability that a randomly chosen Physics student also studies Chemistry

Quantity B: 0.2

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student believes that because more students study Chemistry than Physics, the probability must be higher than 0.2.
- (B): Student calculates the overall joint probability of studying both (8/80 = 0.1) and compares it incorrectly to 0.2, choosing B.
- (D): Student assumes the number of students studying both cannot be determined, forgetting that the union must equal 80 since there is no "neither" category.

**Solution:**
1. Let $C$ be the set of students studying Chemistry and $P$ be the set of students studying Physics.
2. Given $P(C) = 0.6$, the number of Chemistry students is $0.6 \times 80 = 48$.
3. Given $P(P) = 0.5$, the number of Physics students is $0.5 \times 80 = 40$.
4. Since every student studies at least one of these two subjects, the union $C \cup P = 80$.
5. The number of students studying both is $48 + 40 - 80 = 8$.
6. The probability that a randomly chosen Physics student also studies Chemistry is a conditional probability:
   $$P(C|P) = \frac{\text{Students studying both}}{\text{Total Physics students}} = \frac{8}{40} = 0.2$$
7. Therefore, Quantity A equals 0.2, which is equal to Quantity B.

**Concepts Tested:** Sets (inclusion-exclusion), Probability (conditional probability)
**Reasoning Pattern:** Differentiating between conditional probability and joint probability in a set framework.

---

**Question 2** | Type: Single Choice | Medium

In a class of 40 students, the median score on a test was 80. If 25 students scored 80 or above, and 20 students scored 80 or below, how many students scored exactly 80?

(A) 5
(B) 10
(C) 15
(D) 20
(E) 25

**Answer:** (A) 5
**Distractor Analysis:**
- (B) 10: Student subtracts 25 from 40 to get 15 (students scoring strictly below 80), then subtracts 15 from 25.
- (C) 15: Student incorrectly identifies the number of students scoring strictly below 80 (40 - 25 = 15) as the number of students scoring exactly 80.
- (D) 20: Student just copies the number of students scoring 80 or below.
- (E) 25: Student copies the number of students scoring 80 or above.

**Solution:**
1. Let $A$ be the set of students who scored 80 or above ($|A| = 25$).
2. Let $B$ be the set of students who scored 80 or below ($|B| = 20$).
3. Since every score is either greater than or equal to 80, or less than or equal to 80, the union of $A$ and $B$ represents the entire class of 40 students ($|A \cup B| = 40$).
4. The intersection $A \cap B$ represents the students who scored exactly 80.
5. Using the inclusion-exclusion principle:
   $$|A \cap B| = |A| + |B| - |A \cup B| = 25 + 20 - 40 = 5$$
   Thus, exactly 5 students scored 80.

**Concepts Tested:** Sets, Statistics (median definition and distribution)
**Reasoning Pattern:** Mapping statistical ranges (above/below median) to set intersections.

---

**Question 3** | Type: Numeric Entry | Medium

A company has two divisions: Marketing and Sales. 60% of the employees are in Marketing, and the rest are in Sales. 40% of the Marketing employees have advanced degrees, and 70% of the Sales employees have advanced degrees. If there are no other divisions, what percent of all employees in the company do not have an advanced degree?

[Numeric Entry]
___

**Answer:** 48
**Distractor Analysis:**
- 52: Student calculates the percentage of employees who DO have an advanced degree (0.60 * 0.40 + 0.40 * 0.70 = 0.52 = 52%) and forgets to subtract from 100% to find those who do not.
- 45: Student takes the simple average of the percentages of those without degrees (60% and 30%): (60 + 30)/2 = 45%.
- 50: Student confuses the proportions or does a calculation error.

**Solution:**
1. Assume the company has 100 employees.
2. Marketing employees = 60; Sales employees = 40.
3. Marketing employees with advanced degrees = $60 \times 0.40 = 24$.
4. Sales employees with advanced degrees = $40 \times 0.70 = 28$.
5. Total employees with advanced degrees = $24 + 28 = 52$.
6. Total employees without advanced degrees = $100 - 52 = 48$.
7. Percent of all employees without advanced degrees = 48%.

**Concepts Tested:** Sets (partitioning), Weighted Average, Percentages
**Reasoning Pattern:** Using a hypothetical total (100) to simplify percentage-of-percentage calculations.

---

**Question 4** | Type: Multiple Answer | Medium

A box contains 5 distinct red books and 5 distinct blue books. If 3 books are chosen at random, which of the following statements are true?

[Select ALL that apply]

(A) The number of ways to choose at least 2 red books is 50.
(B) The probability of choosing exactly 2 red books is 5/12.
(C) The probability of choosing at least 2 red books is 1/2.
(D) The probability of choosing at least 1 blue book is 11/12.

**Answer:** (B), (C), and (D)
**Distractor Analysis:**
- (A) selected: Student forgets to include the case where 3 red books are selected ($C(5,3) = 10$) and only counts the exactly 2 red books case ($C(5,2) \times C(5,1) = 50$).
- (B) missed: Student miscalculates total outcomes or doesn't divide by 120.
- (C) missed: Student does not sum the probabilities of exactly 2 and exactly 3 red books.
- (D) missed: Student fails to realize they can use the complement (1 - probability of selecting all red books).

**Solution:**
1. Total ways to choose 3 books from 10 is:
   $$C(10, 3) = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$$
2. Let's analyze each statement:
   - **(A)**: "At least 2 red books" means either exactly 2 red and 1 blue, or exactly 3 red.
     - Exactly 2 red: $C(5, 2) \times C(5, 1) = 10 \times 5 = 50$ ways.
     - Exactly 3 red: $C(5, 3) = 10$ ways.
     - Total ways = $50 + 10 = 60$ ways. Statement (A) says 50, so it is False.
   - **(B)**: Probability of exactly 2 red books = $\frac{50}{120} = \frac{5}{12}$. True.
   - **(C)**: Probability of at least 2 red books = $\frac{60}{120} = \frac{1}{2}$. True.
   - **(D)**: "At least 1 blue book" is the complement of "no blue books" (which means all 3 are red).
     - Probability of all 3 red = $\frac{C(5,3)}{120} = \frac{10}{120} = \frac{1}{12}$.
     - Probability of at least 1 blue = $1 - \frac{1}{12} = \frac{11}{12}$. True.

**Concepts Tested:** Probability, Combinations (counting with constraints), Complement reasoning
**Reasoning Pattern:** Standardizing counting subsets and using complement logic to streamline probability calculations.

---

**Question 5** | Type: Quantitative Comparison | Medium

The table below shows the distribution of employees in a company across three offices:

| Office | Percentage of Total Employees | Ratio of Male to Female Employees |
|---|---|---|
| Office X | 40% | 3:2 |
| Office Y | 35% | 4:3 |
| Office Z | 25% | 1:1 |

Quantity A: The number of male employees in Office X

Quantity B: The number of male employees in Office Y and Office Z combined

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (B)
**Distractor Analysis:**
- (A): Student thinks Office X is the largest office (40% vs Y's 35% and Z's 25%), so it must have the most male employees.
- (C): Student performs incorrect arithmetic, rounding Y's male ratio or Z's ratio and thinking they sum to equal Office X.
- (D): Student argues that without knowing the total number of employees, the actual number of males cannot be determined, forgetting that QC allows comparing relative quantities.

**Solution:**
1. Let the total number of employees in the company be $T$.
2. Quantity A (Males in X):
   $$\text{Employees in X} = 0.40T$$
   $$\text{Male proportion in X} = \frac{3}{3+2} = 0.60$$
   $$\text{Males in X} = 0.60 \times 0.40T = 0.24T$$
3. Quantity B (Males in Y and Z combined):
   - Males in Y:
     $$\text{Employees in Y} = 0.35T$$
     $$\text{Male proportion in Y} = \frac{4}{4+3} = \frac{4}{7}$$
     $$\text{Males in Y} = \frac{4}{7} \times 0.35T = 0.20T$$
   - Males in Z:
     $$\text{Employees in Z} = 0.25T$$
     $$\text{Male proportion in Z} = \frac{1}{2} = 0.50$$
     $$\text{Males in Z} = 0.50 \times 0.25T = 0.125T$$
   - Combined Males in Y and Z = $0.20T + 0.125T = 0.325T$.
4. Comparing $0.24T$ and $0.325T$: Since $T$ is a positive integer, $0.325T > 0.24T$.
5. Thus, Quantity B is greater.

**Concepts Tested:** Ratios, Percentages, Tables, Quantitative Comparison
**Reasoning Pattern:** Comparing relative sizes of weighted components without calculating absolute values.

---

**Question 6** | Type: Single Choice | Medium

In the $xy$-plane, region $R$ consists of all points $(x, y)$ such that $x^2 + y^2 \leq 25$ and $y \geq |x|$. What is the area of region $R$?

(A) $\frac{25\pi}{8}$
(B) $\frac{25\pi}{4}$
(C) $\frac{25\pi}{2}$
(D) $\frac{25\pi}{3}$
(E) $25\pi$

**Answer:** (B) $\frac{25\pi}{4}$
**Distractor Analysis:**
- (A): Student uses a $45^\circ$ sector instead of a $90^\circ$ sector.
- (C): Student uses the upper half-plane ($y \geq 0$) area, which is half the circle.
- (D): Student guesses a third of the circle.
- (E): Student gives the area of the entire circle.

**Solution:**
1. The inequality $x^2 + y^2 \leq 25$ represents a solid disk centered at the origin with a radius of $r = 5$. The total area of this circle is $\pi r^2 = 25\pi$.
2. The inequality $y \geq |x|$ represents the region above the two lines $y = x$ and $y = -x$.
3. The line $y = x$ makes a $45^\circ$ angle with the positive $x$-axis, and the line $y = -x$ makes a $135^\circ$ angle (or $45^\circ$ with the negative $x$-axis).
4. The region $y \geq |x|$ lies in the upper half-plane between these two lines. The angle of this sector is $135^\circ - 45^\circ = 90^\circ$.
5. Since $90^\circ$ is exactly $\frac{1}{4}$ of a full $360^\circ$ circle, the area of region $R$ is:
   $$\text{Area} = \frac{1}{4} \times 25\pi = \frac{25\pi}{4}$$

**Concepts Tested:** Geometry (area of circles/sectors), Coordinate Geometry, Inequalities
**Reasoning Pattern:** Transforming a system of inequalities into a geometric shape (sector) and calculating its fractional area.

---

**Question 7** | Type: Numeric Entry | Medium

When the positive integer $n$ is divided by 9, the remainder is 5. What is the remainder when $3n^2 + 4n + 2$ is divided by 9?

[Numeric Entry]
___

**Answer:** 7
**Distractor Analysis:**
- 2: Student performs modular arithmetic but makes a calculation error, e.g., $3(25) + 4(5) + 2 \equiv 3(7) + 20 + 2 \equiv 21 + 22 \equiv 3 + 4 = 7$, wait, let's verify.
- 5: Student assumes the remainder remains 5.
- 0: Student thinks the terms cancel out under mod 9.

**Solution:**
1. Express $n$ as $n = 9k + 5$ for some integer $k$. In modular arithmetic, this means $n \equiv 5 \pmod 9$.
2. Substitute $5$ for $n$ in the expression $3n^2 + 4n + 2$:
   $$3n^2 + 4n + 2 \equiv 3(5)^2 + 4(5) + 2 \pmod 9$$
   $$= 3(25) + 20 + 2 = 75 + 20 + 2 = 97$$
3. Divide 97 by 9:
   $$97 = 9 \times 10 + 7$$
   The remainder is 7.

**Concepts Tested:** Number Theory (remainders, modular arithmetic), Algebra
**Reasoning Pattern:** Using the properties of congruence to substitute the remainder directly into a polynomial expression to find the new remainder.

---

**Question 8** | Type: Multiple Answer | Medium

A sequence of numbers $a_1, a_2, a_3, \dots$ is defined by $a_1 = 2$, and $a_{n+1} = (a_n)^2 - 1$ for all integers $n \geq 1$. Which of the following statements must be true?

[Select ALL that apply]

(A) $a_5$ is an odd integer.
(B) $a_{20}$ is divisible by 3.
(C) $a_n$ is positive for all $n \geq 1$.
(D) $a_n$ is even for all odd values of $n$.

**Answer:** (B), (C), and (D)
**Distractor Analysis:**
- (A) selected: Student calculates a few terms, gets confused about the pattern of odd/even, and incorrectly labels $a_5$ as odd.
- (B) missed: Student does not analyze the sequence modulo 3, failing to see the repeating pattern.
- (C) missed: Student thinks the subtraction of 1 could eventually lead to negative values.
- (D) missed: Student fails to verify the alternating parity of the sequence.

**Solution:**
1. Calculate the first few terms to find patterns:
   - $a_1 = 2$ (even, positive)
   - $a_2 = 2^2 - 1 = 3$ (odd, positive)
   - $a_3 = 3^2 - 1 = 8$ (even, positive)
   - $a_4 = 8^2 - 1 = 63$ (odd, positive)
   - $a_5 = 63^2 - 1 = 3968$ (even, positive)
2. Evaluate each statement:
   - **(A)**: $a_5 = 3968$, which is even. False.
   - **(B)**: Let's look at the sequence modulo 3:
     - $a_1 \equiv 2 \equiv -1 \pmod 3$
     - $a_2 = a_1^2 - 1 \equiv (-1)^2 - 1 \equiv 0 \pmod 3$
     - $a_3 = a_2^2 - 1 \equiv 0^2 - 1 \equiv -1 \pmod 3$
     - $a_4 = a_3^2 - 1 \equiv (-1)^2 - 1 \equiv 0 \pmod 3$
     - The pattern modulo 3 is $[-1, 0, -1, 0, \dots]$.
     - Even indices $a_{2k} \equiv 0 \pmod 3$.
     - Since $20$ is even, $a_{20}$ is divisible by 3. True.
   - **(C)**: Since $a_1 = 2$, and for any term $a_n \geq 2$, the next term $a_{n+1} = a_n^2 - 1 \geq 2^2 - 1 = 3$. The sequence is strictly increasing after the first term and remains positive. True.
   - **(D)**: The parity alternates: $a_1$ (even), $a_2$ (odd), $a_3$ (even), $a_4$ (odd). Thus, $a_n$ is even for all odd values of $n$. True.

**Concepts Tested:** Sequences, Number Properties (parity, modular divisibility)
**Reasoning Pattern:** Using inductive computation and modular arithmetic to analyze repeating properties of a recursively defined sequence.

---

**Question 9** | Type: Single Choice | Medium

Let $f(x) = x^2 - 4x + 3$. What is the maximum value of $k$ for which the inequality $f(x) \geq k$ holds true for all real numbers $x$?

(A) -2
(B) -1
(C) 1
(D) 3
(E) 4

**Answer:** (B) -1
**Distractor Analysis:**
- (A) -2: Student makes a sign error in finding the vertex of the quadratic equation.
- (C) 1: Student solves $x^2 - 4x + 3 = 0$ to get roots 1 and 3, and selects 1.
- (D) 3: Student uses the $y$-intercept $f(0) = 3$.
- (E) 4: Student selects the coefficient of $x$ (ignoring the negative sign).

**Solution:**
1. The quadratic function $f(x) = x^2 - 4x + 3$ opens upward since the coefficient of $x^2$ is positive.
2. Complete the square to find the vertex (minimum value):
   $$f(x) = (x^2 - 4x + 4) - 4 + 3$$
   $$f(x) = (x - 2)^2 - 1$$
3. Since $(x-2)^2 \geq 0$ for all real $x$, the minimum value of $f(x)$ is $-1$ (which occurs at $x = 2$).
4. Therefore, $f(x) \geq -1$ for all real $x$.
5. For $f(x) \geq k$ to be true for all real $x$, $k$ must be less than or equal to the minimum value of $f(x)$. Thus, $k \leq -1$.
6. The maximum possible value of $k$ is $-1$.

**Concepts Tested:** Functions (quadratic minimums), Inequalities
**Reasoning Pattern:** Identifying the vertex of a parabola to establish a global lower bound.

---

**Question 10** | Type: Numeric Entry | Medium

Working alone at their respective constant rates, Machine A takes 6 hours to complete a job, and Machine B takes 9 hours to complete the same job. Machine A starts working alone, and after 2 hours, Machine B joins. Enter the additional hours it will take for both machines working together to finish the job as a fraction (e.g., 12/5) or a decimal (e.g., 2.4).

[Numeric Entry]
___

**Answer:** 12/5 (or 2.4)
**Distractor Analysis:**
- 18/5 (or 3.6): Student calculates the total time for both machines together from start to finish, neglecting that A worked alone for 2 hours first.
- 4/5 (or 0.8): Student subtracts the 2 hours from the combined rate improperly.
- 7/5 (or 1.4): Arithmetic error in rate combination.

**Solution:**
1. Machine A's rate = $\frac{1}{6}$ of the job per hour.
2. Machine B's rate = $\frac{1}{9}$ of the job per hour.
3. In the first 2 hours, Machine A completes:
   $$2 \times \frac{1}{6} = \frac{1}{3} \text{ of the job}$$
4. The remaining portion of the job is:
   $$1 - \frac{1}{3} = \frac{2}{3}$$
5. The combined rate of Machine A and Machine B is:
   $$\frac{1}{6} + \frac{1}{9} = \frac{3}{18} + \frac{2}{18} = \frac{5}{18} \text{ of the job per hour}$$
6. Let $t$ be the additional hours. Then:
   $$t \times \frac{5}{18} = \frac{2}{3} \implies t = \frac{2}{3} \times \frac{18}{5} = \frac{12}{5} = 2.4 \text{ hours}$$

**Concepts Tested:** Work/Rate, Ratios
**Reasoning Pattern:** Breaking a project into sequential phases (solo work vs. combined work) and setting up fractional equations.

---

**Question 11** | Type: Quantitative Comparison | Medium

Solution X is 10% acid by volume, and Solution Y is 30% acid by volume. A chemist mixes some volume of Solution X with some volume of Solution Y to create a mixture that is 25% acid by volume.

Quantity A: The volume of Solution X used

Quantity B: The volume of Solution Y used

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (B)
**Distractor Analysis:**
- (A): Student thinks that since Y is stronger, less of it must be used.
- (C): Student assumes they must be mixed in equal volumes.
- (D): Student believes that without knowing the actual total volume, the relationship cannot be determined.

**Solution:**
**Method 1 (Conceptual - Weighted Average):**
1. The target concentration is 25%.
2. 25% is closer to 30% (Solution Y) than to 10% (Solution X).
3. Specifically, the distance from 10% to 25% is 15%, while the distance from 25% to 30% is 5%.
4. Because the mixture concentration is closer to Solution Y's concentration, the mixture must contain a greater proportion of Solution Y.
5. Therefore, the volume of Solution Y (Quantity B) must be greater than the volume of Solution X (Quantity A).

**Method 2 (Algebraic):**
1. Let $x$ and $y$ be the volumes of Solution X and Solution Y, respectively.
2. The total acid in the mixture is $0.10x + 0.30y$.
3. The total volume of the mixture is $x + y$.
4. Set up the equation:
   $$0.10x + 0.30y = 0.25(x + y)$$
   $$0.10x + 0.30y = 0.25x + 0.25y$$
   $$0.05y = 0.15x \implies y = 3x$$
5. Since $x > 0$ and $y = 3x$, we have $y > x$. Quantity B is greater.

**Concepts Tested:** Mixtures, Weighted Average, Quantitative Comparison
**Reasoning Pattern:** Using the distance principle of weighted averages to compare quantities without executing algebraic calculations.

---

**Question 12** | Type: Single Choice | Medium

A fair six-sided die is rolled 4 times. What is the probability that the number 6 is rolled at least once?

(A) $\frac{1}{6}$
(B) $\frac{2}{3}$
(C) $\frac{625}{1296}$
(D) $\frac{671}{1296}$
(E) $\frac{5}{6}$

**Answer:** (D) $\frac{671}{1296}$
**Distractor Analysis:**
- (A) $\frac{1}{6}$: Student gives the probability of rolling a 6 on a single roll.
- (B) $\frac{2}{3}$: Student incorrectly adds the probabilities of the 4 independent rolls: $\frac{1}{6} + \frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{4}{6} = \frac{2}{3}$.
- (C) $\frac{625}{1296}$: Student calculates the probability of rolling NO 6s ($(\frac{5}{6})^4$) and forgets to subtract it from 1.
- (E) $\frac{5}{6}$: Student gives the complement of one roll.

**Solution:**
1. The probability of rolling a 6 on any single roll is $\frac{1}{6}$.
2. The probability of NOT rolling a 6 on a single roll is $1 - \frac{1}{6} = \frac{5}{6}$.
3. For independent events, the probability of rolling no 6s in 4 rolls is:
   $$\left(\frac{5}{6}\right)^4 = \frac{625}{1296}$$
4. The event "rolling a 6 at least once" is the complement of "rolling no 6s".
5. Thus, the probability is:
   $$1 - \frac{625}{1296} = \frac{671}{1296}$$

**Concepts Tested:** Probability (independent events, at-least-once rule), Complement reasoning
**Reasoning Pattern:** Recognizing that "at least once" is easiest to calculate by subtracting the probability of the complement (zero occurrences) from 1.

---

**Question 13** | Type: Numeric Entry | Medium

Five people—A, B, C, D, and E—are to be seated in a row of five chairs. If A and B cannot sit next to each other, how many different seating arrangements are possible?

[Numeric Entry]
___

**Answer:** 72
**Distractor Analysis:**
- 48: Student calculates the number of ways A and B *must* sit together and enters that.
- 120: Student calculates the total permutations ($5! = 120$) without subtracting the restricted arrangements.
- 24: Student calculates $4!$ thinking A and B occupy a single seat but forgets to multiply by 2 or subtract from total.

**Solution:**
1. Calculate the total number of seating arrangements without any restrictions:
   $$\text{Total} = 5! = 120$$
2. Calculate the number of arrangements where A and B sit next to each other:
   - Treat A and B as a single unit (AB).
   - This leaves 4 units to arrange: (AB), C, D, E.
   - The number of ways to arrange these 4 units is $4! = 24$.
   - Within the unit (AB), A and B can swap places in $2! = 2$ ways.
   - Total arrangements with A and B together = $24 \times 2 = 48$.
3. Subtract the together arrangements from the total arrangements to find the number of ways A and B do NOT sit together:
   $$\text{Arrangements} = 120 - 48 = 72$$

**Concepts Tested:** Permutations, Counting with restrictions (complementary counting)
**Reasoning Pattern:** Subtracting invalid arrangements from the total possible arrangements.

---

**Question 14** | Type: Quantitative Comparison | Medium

Quantity A: The number of ways 5 people can be seated around a circular table

Quantity B: The number of ways 4 people can be seated in a straight row of 4 chairs

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (C)
**Distractor Analysis:**
- (A): Student thinks 5 people must have more arrangements than 4 people, or computes Quantity A as $5! = 120$.
- (B): Student computes Quantity A as $(5-1)! = 24$ but computes Quantity B as $(4-1)! = 6$, thinking circular rules apply to both.

**Solution:**
1. Quantity A: The number of ways to arrange $n$ distinct objects in a circle is $(n-1)!$.
   - For 5 people around a circular table:
     $$\text{Quantity A} = (5-1)! = 4! = 4 \times 3 \times 2 \times 1 = 24$$
2. Quantity B: The number of ways to arrange $n$ distinct objects in a linear row is $n!$.
   - For 4 people in a row:
     $$\text{Quantity B} = 4! = 24$$
3. Both quantities are equal to 24.

**Concepts Tested:** Permutations (circular vs. linear)
**Reasoning Pattern:** Recognizing the distinct formulas for circular and linear arrangements and comparing their values.

---

**Question 15** | Type: Single Choice | Medium

A research team of 3 scientists is to be formed from a pool of 5 biologists and 4 chemists. If the team must include at least 1 biologist and at least 1 chemist, how many different teams can be formed?

(A) 60
(B) 70
(C) 74
(D) 80
(E) 84

**Answer:** (B) 70
**Distractor Analysis:**
- (A) 60: Student over-constrains the problem by selecting 1 biologist, 1 chemist, and then 1 from the remaining pool, causing overcounting: $5 \times 4 \times 7 = 140$, then divided by 2 or incorrectly reduced.
- (C) 74: Student subtracts only one invalid case.
- (E) 84: Student calculates $C(9,3) = 84$, ignoring the constraint.

**Solution:**
1. Find the total number of ways to choose 3 scientists from the 9 available without constraints:
   $$C(9, 3) = \frac{9 \times 8 \times 7}{3 \times 2 \times 1} = 84$$
2. Identify the invalid teams (those that do not contain at least 1 biologist and 1 chemist):
   - Case 1: Team has 0 biologists (all 3 are chemists).
     $$C(4, 3) = 4 \text{ ways}$$
   - Case 2: Team has 0 chemists (all 3 are biologists).
     $$C(5, 3) = 10 \text{ ways}$$
3. Subtract the invalid teams from the total:
   $$\text{Valid teams} = 84 - 4 - 10 = 70$$

**Concepts Tested:** Combinations, Counting with constraints
**Reasoning Pattern:** Utilizing subtraction of complementary invalid subsets from the universal set.

---

**Question 16** | Type: Multiple Answer | Medium

In a survey of 100 consumers, 70 prefer product A, 50 prefer product B, and some prefer both. A consumer is selected at random from the survey. Which of the following could be the probability that the selected consumer prefers product A but not product B?

[Select ALL that apply]

(A) 0.15
(B) 0.25
(C) 0.35
(D) 0.45
(E) 0.55

**Answer:** (B), (C), and (D)
**Distractor Analysis:**
- (A) selected: Student assumes the overlap can be larger than the size of B (50), which is impossible.
- (E) selected: Student assumes the overlap can be smaller than 20, which would force the union to exceed the total population of 100.

**Solution:**
1. Let $x$ be the number of consumers who prefer both A and B.
2. The number who prefer A but not B is $70 - x$.
3. We need to find the range of possible values for $x$:
   - $x$ cannot exceed the size of the smaller set, so $x \leq 50$.
   - The union of the two sets is $70 + 50 - x = 120 - x$. Since the union cannot exceed the total number of consumers (100), we have $120 - x \leq 100 \implies x \geq 20$.
   - Therefore, $20 \leq x \leq 50$.
4. Substitute these bounds into the expression $70 - x$:
   - If $x = 50$, the number of A-only is $70 - 50 = 20$.
   - If $x = 20$, the number of A-only is $70 - 20 = 50$.
   - The range of consumers who prefer A but not B is $[20, 50]$.
5. The probability is $\frac{70-x}{100}$, which must lie in the range $[0.20, 0.50]$.
6. Check the options: 0.25, 0.35, and 0.45 are in the range. 0.15 and 0.55 are not.

**Concepts Tested:** Sets (Venn diagram bounds), Probability
**Reasoning Pattern:** Determining the minimum and maximum possible intersection size in a two-set Venn diagram to bound a probability.

---

**Question 17** | Type: Single Choice | Medium

A group of 10 students took two quizzes. On Quiz 1, the scores were $\{70, 75, 80, 85, 90\}$ with each score achieved by exactly two students. On Quiz 2, the scores were $\{65, 75, 85, 95, 100\}$ with each score achieved by exactly two students. Each student's final score is the average of their two quiz scores. What is the maximum possible median of the final scores?

(A) 80
(B) 82.5
(C) 85
(D) 87.5
(E) 90

**Answer:** (D) 87.5
**Distractor Analysis:**
- (C) 85: Student pairs the scores symmetrically (70 with 65, 75 with 75, etc.) and gets 85 as the median.
- (E) 90: Student thinks they can pair all the highest scores together to push the median up to 90, but forgets that the remaining low scores will pull the median down.

**Solution:**
1. Quiz 1 scores (10 total): 70, 70, 75, 75, 80, 80, 85, 85, 90, 90.
2. Quiz 2 scores (10 total): 65, 65, 75, 75, 85, 85, 95, 95, 100, 100.
3. The final score is the average of the paired scores. Since there are 10 students, the median is the average of the 5th and 6th sorted final scores.
4. To maximize the median, we want to maximize the 5th and 6th scores. This means we should "waste" the lowest scores by pairing them together.
5. Pair the lowest Quiz 1 scores with the lowest Quiz 2 scores:
   - Pair 70, 70 (Quiz 1) with 65, 65 (Quiz 2) $\implies$ final scores: 67.5, 67.5 (2 scores)
   - Pair 75, 75 (Quiz 1) with 75, 75 (Quiz 2) $\implies$ final scores: 75.0, 75.0 (2 scores)
   - We now have 4 scores below the median.
6. Now, pair the remaining scores to maximize the next values:
   - Pair 80, 80 (Quiz 1) with 95, 95 (Quiz 2) $\implies$ final scores: 87.5, 87.5
   - Pair 85, 85 (Quiz 1) with 100, 100 (Quiz 2) $\implies$ final scores: 92.5, 92.5
   - Pair 90, 90 (Quiz 1) with 85, 85 (Quiz 2) $\implies$ final scores: 87.5, 87.5
7. Let's list the sorted final scores:
   $$67.5, 67.5, 75.0, 75.0, 87.5, 87.5, 87.5, 87.5, 92.5, 92.5$$
8. The 5th and 6th scores are both 87.5. Thus, the median is 87.5.
9. To verify we cannot do better: To get a median of 90, we would need at least 6 scores of 90 or higher (which requires quiz sums $\geq 180$).
   - The only possible quiz pairs summing to $\geq 180$ are:
     - 90 (Quiz 1) with 95 or 100 (Quiz 2) $\implies$ at most 4 pairs
     - 85 (Quiz 1) with 95 or 100 (Quiz 2) $\implies$ at most 4 pairs
     - If we optimize, we can get at most 4 final scores $\geq 90$. So the 6th score cannot be 90. Thus, 87.5 is the absolute maximum.

**Concepts Tested:** Statistics (median of paired sets), Optimization, Sets
**Reasoning Pattern:** Pairing elements from two lists to maximize the median of their pairwise averages by grouping the lowest elements together.

---

**Question 18** | Type: Numeric Entry | Medium

A club has 120 members. Every member belongs to Group A, Group B, or both. The average age of all 120 members is 35. The average age of the members who belong to only Group A is 28, the average age of those who belong to only Group B is 42, and the average age of those who belong to both groups is 35. If the average age of all members in Group A is 30, how many members belong to Group A?

[Numeric Entry]
___

**Answer:** 70
**Distractor Analysis:**
- 50: Student calculates the number of members who belong *only* to Group A and enters that, instead of the total Group A members.
- 60: Student assumes symmetry and divides the 120 members equally.
- 20: Student enters the number of members in the intersection (both).

**Solution:**
1. Let $a$ be the number of members only in Group A.
2. Let $b$ be the number of members only in Group B.
3. Let $c$ be the number of members in both.
4. We are given:
   - $a + b + c = 120$ (Equation 1)
   - Total sum of ages = $28a + 42b + 35c$.
   - Since the average age of all 120 members is 35:
     $$\frac{28a + 42b + 35c}{120} = 35 \implies 28a + 42b + 35c = 4200 \text{ (Equation 2)}$$
   - Group A consists of those only in A ($a$) and those in both ($c$).
   - The average age of all members in Group A is 30:
     $$\frac{28a + 35c}{a + c} = 30 \implies 28a + 35c = 30a + 30c \implies 5c = 2a \implies a = 2.5c \text{ (Equation 3)}$$
5. Substitute $a = 2.5c$ into Equation 1:
   $$2.5c + b + c = 120 \implies b = 120 - 3.5c \text{ (Equation 4)}$$
6. Substitute $a$ and $b$ into Equation 2:
   $$28(2.5c) + 42(120 - 3.5c) + 35c = 4200$$
   $$70c + 5040 - 147c + 35c = 4200$$
   $$-42c = -840 \implies c = 20$$
7. Calculate $a$:
   $$a = 2.5(20) = 50$$
8. The total number of members in Group A is:
   $$\text{Group A} = a + c = 50 + 20 = 70$$

**Concepts Tested:** Sets (three-region Venn diagram), Weighted Average, System of Equations
**Reasoning Pattern:** Translating a word problem into a system of equations using Venn diagram partitions and average weights.

---

**Question 19** | Type: Quantitative Comparison | Medium

A bag contains 4 red chips and 4 blue chips. Three chips are drawn at random without replacement.

Quantity A: The probability that all three chips are of the same color

Quantity B: The probability that exactly two chips are of the same color

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (B)
**Distractor Analysis:**
- (A): Student thinks that drawing same-colored chips is more likely.
- (C): Student assumes symmetry makes them equal.
- (D): Student believes they cannot compare without knowing the order.

**Solution:**
**Method 1 (Logical Deduction):**
1. When drawing 3 chips from a bag containing only red and blue chips, the outcome must fall into one of two mutually exclusive categories:
   - Category 1: All three chips are of the same color (e.g., RRR or BBB).
   - Category 2: Exactly two chips are of the same color (e.g., RRB, RBR, BRR, BBR, BRB, or RBB).
2. Since these are the only possible categories, the sum of their probabilities must be 1.
3. Category 1 is highly restricted because it requires drawing 3 chips of the same color. Category 2 is much more flexible.
4. Therefore, the probability of Category 2 (Quantity B) must be greater than that of Category 1 (Quantity A).

**Method 2 (Calculation):**
1. Total ways to choose 3 chips from 8 is $C(8, 3) = 56$.
2. Quantity A (all same color):
   - 3 red: $C(4, 3) = 4$ ways.
   - 3 blue: $C(4, 3) = 4$ ways.
   - Total ways = $4 + 4 = 8$ ways.
   - Probability = $\frac{8}{56} = \frac{1}{7}$.
3. Quantity B (exactly two of same color):
   - This is the complement of Quantity A.
   - Probability = $1 - \frac{1}{7} = \frac{6}{7}$.
4. Since $\frac{6}{7} > \frac{1}{7}$, Quantity B is greater.

**Concepts Tested:** Probability, Combinations, Complement reasoning
**Reasoning Pattern:** Recognizing that all possible outcomes partition into two categories, allowing the use of complement probability to solve.

---

**Question 20** | Type: Single Choice | Medium

The table below shows the number of books in three genres at a library:

| Genre | Fiction | Non-Fiction | Biography |
|---|---|---|---|
| Number of Books | 1,200 | 800 | 500 |

If the library plans to increase the total number of books by 20% by adding only Fiction and Biography books, and the ratio of Fiction to Biography books added is 3:2, by what percent will the number of Biography books increase?

(A) 20%
(B) 40%
(C) 60%
(D) 80%
(E) 100%

**Answer:** (B) 40%
**Distractor Analysis:**
- (A) 20%: Student assumes the percentage increase of Biography books is the same as the total overall increase.
- (C) 60%: Student divides the number of Fiction books added by the number of Biography books.
- (D) 80%: Student confuses the ratio units and doubles the correct percentage.
- (E) 100%: Student computes the increase relative to the wrong base or makes an arithmetic error.

**Solution:**
1. Find the total number of books originally:
   $$\text{Total} = 1200 + 800 + 500 = 2500$$
2. Calculate the total number of books to be added (20% increase):
   $$\text{Added} = 0.20 \times 2500 = 500$$
3. These 500 books are divided between Fiction and Biography in a 3:2 ratio:
   - Let Fiction added = $3k$, Biography added = $2k$.
   - $3k + 2k = 500 \implies 5k = 500 \implies k = 100$.
   - Biography books added = $2(100) = 200$.
4. Calculate the percentage increase in Biography books relative to the original number of Biography books (500):
   $$\text{Percentage Increase} = \frac{200}{500} \times 100\% = 40\%$$

**Concepts Tested:** Ratios, Percentages, Tables
**Reasoning Pattern:** Multi-step problem tracking: computing total change, distributing it via ratios, and finding percentage change of a single category.

---

**Question 21** | Type: Multiple Answer | Medium

If $a$ and $b$ are positive integers such that $a^2 - b^2 = 48$, which of the following could be the value of $a$?

[Select ALL that apply]

(A) 7
(B) 8
(C) 13
(D) 25

**Answer:** (A), (B), and (C)
**Distractor Analysis:**
- (D) selected: Student sets $a = 25$ and calculates $25^2 - b^2 = 48 \implies 625 - b^2 = 48 \implies b^2 = 577$, which is not a perfect square, but student fails to check if $b$ is an integer.

**Solution:**
1. Factor the equation using difference of squares:
   $$(a - b)(a + b) = 48$$
2. Since $a$ and $b$ are positive integers, both $(a - b)$ and $(a + b)$ must be integers, and $(a + b) > (a - b) > 0$.
3. Also, $(a - b)$ and $(a + b)$ must have the same parity (both even) because their product is 48 (which is even).
4. Find the even factor pairs of 48:
   - Case 1: $a - b = 2$ and $a + b = 24$.
     - Adding these equations: $2a = 26 \implies a = 13$. (Option C)
   - Case 2: $a - b = 4$ and $a + b = 12$.
     - Adding these equations: $2a = 16 \implies a = 8$. (Option B)
   - Case 3: $a - b = 6$ and $a + b = 8$.
     - Adding these equations: $2a = 14 \implies a = 7$. (Option A)
5. No other even factor pairs exist.
6. Thus, $a$ can be 7, 8, or 13.

**Concepts Tested:** Number Theory (factors, parity), Algebra (difference of squares)
**Reasoning Pattern:** Factoring quadratic differences and using integer constraints (parity) to restrict options.

---

**Question 22** | Type: Quantitative Comparison | Medium

A right circular cylinder has a height of $h$ and a radius of $r$. A right circular cone has a height of $2h$ and a radius of $2r$.

Quantity A: The volume of the cylinder

Quantity B: The volume of the cone

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (B)
**Distractor Analysis:**
- (A): Student believes the cylinder is larger because a cone has a $\frac{1}{3}$ factor in its formula, forgetting how doubling the dimensions affects the volume.
- (C): Student thinks the factor of 2 in height and radius exactly cancels out the $\frac{1}{3}$ factor.

**Solution:**
1. Formula for the volume of a cylinder:
   $$V_{\text{cylinder}} = \pi r^2 h$$
2. Formula for the volume of a cone:
   $$V_{\text{cone}} = \frac{1}{3} \pi (\text{radius})^2 (\text{height})$$
3. Substitute the dimensions of the given cone:
   $$V_{\text{cone}} = \frac{1}{3} \pi (2r)^2 (2h) = \frac{1}{3} \pi (4r^2) (2h) = \frac{8}{3} \pi r^2 h$$
4. Compare the volumes:
   - Cylinder: $\pi r^2 h$ (or $1 \times \pi r^2 h$)
   - Cone: $\frac{8}{3} \pi r^2 h$ (or $2.67 \times \pi r^2 h$)
5. Since $\frac{8}{3} > 1$ and $r, h > 0$, the volume of the cone is greater.

**Concepts Tested:** Geometry (cylinder and cone volume), Ratios
**Reasoning Pattern:** Comparing geometric formulas under scaling transformations.

---

**Question 23** | Type: Single Choice | Medium

Pump A can fill a tank in 4 hours, and Pump B can fill the same tank in 6 hours. Both pumps are turned on at the same time, but after 1 hour, Pump A breaks down. How many hours does it take Pump B, working alone, to finish filling the tank?

(A) 1.5
(B) 2.5
(C) 3.5
(D) 4.5
(E) 5

**Answer:** (C) 3.5
**Distractor Analysis:**
- (A) 1.5: Student subtracts rates incorrectly.
- (B) 2.5: Student incorrectly computes the combined work done in the first hour.
- (D) 4.5: Student forgets to subtract the first hour that Pump B already worked.

**Solution:**
1. Pump A's rate = $\frac{1}{4}$ of the tank per hour.
2. Pump B's rate = $\frac{1}{6}$ of the tank per hour.
3. In the first hour, both pumps work together:
   $$\text{Work done} = \frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12} \text{ of the tank}$$
4. The remaining portion of the tank to be filled is:
   $$\text{Remaining} = 1 - \frac{5}{12} = \frac{7}{12}$$
5. Pump B works alone to fill the remaining $\frac{7}{12}$ at a rate of $\frac{1}{6}$ per hour:
   $$\text{Time} = \frac{\text{Remaining}}{\text{Rate of B}} = \frac{7/12}{1/6} = \frac{7}{12} \times 6 = \frac{7}{2} = 3.5 \text{ hours}$$

**Concepts Tested:** Work/Rate, Fractions
**Reasoning Pattern:** Analyzing sequential tasks with changing resource availability.

---

**Question 24** | Type: Numeric Entry | Medium

Four boys and four girls are to be seated in a row of eight chairs. If the seating must alternate by gender (i.e., boy-girl-boy-girl... or girl-boy-girl-boy...), how many different seating arrangements are possible?

[Numeric Entry]
___

**Answer:** 1152
**Distractor Analysis:**
- 576: Student calculates only one configuration (e.g., boy-first) and forgets that they can also start with a girl.
- 40320: Student calculates $8!$, ignoring the alternation restriction.
- 576: Student multiplies $4 \times 4 \times 3 \times 3 \dots$ but misses permutation factors.

**Solution:**
1. There are two possible alternating patterns:
   - Pattern 1: B G B G B G B G
   - Pattern 2: G B G B G B G B
2. For Pattern 1 (B G B G B G B G):
   - The 4 boys can be seated in their 4 positions in $4! = 24$ ways.
   - The 4 girls can be seated in their 4 positions in $4! = 24$ ways.
   - Total arrangements for Pattern 1 = $24 \times 24 = 576$.
3. For Pattern 2 (G B G B G B G B):
   - Similarly, total arrangements = $24 \times 24 = 576$.
4. Total possible arrangements = $576 + 576 = 1152$.

**Concepts Tested:** Permutations, Counting with restrictions
**Reasoning Pattern:** Partitioning permutations into symmetric sub-cases and applying the multiplication and addition principles of counting.

---

**Question 25** | Type: Quantitative Comparison | Medium

$x$ and $y$ are real numbers such that $|x - 3| < 2$ and $|y + 2| < 3$.

Quantity A: $xy$

Quantity B: -15

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (D)
**Distractor Analysis:**
- (A): Student multiplies center values ($3 \times -2 = -6$) and sees $-6 > -15$, assuming it's always greater.
- (B): Student tests only the lowest boundary values ($1 \times -5 = -5$ and $5 \times -5 = -25$) and incorrectly concludes Quantity B is always greater.

**Solution:**
1. Solve the inequality for $x$:
   $$|x - 3| < 2 \implies -2 < x - 3 < 2 \implies 1 < x < 5$$
2. Solve the inequality for $y$:
   $$|y + 2| < 3 \implies -3 < y + 2 < 3 \implies -5 < y < 1$$
3. Find the range of $xy$:
   - To find the bounds of $xy$, multiply the endpoints:
     - $1 \times (-5) = -5$
     - $1 \times 1 = 1$
     - $5 \times (-5) = -25$
     - $5 \times 1 = 5$
   - The minimum possible value of $xy$ approaches $-25$.
   - The maximum possible value of $xy$ approaches $5$.
   - Thus, the range of $xy$ is $(-25, 5)$.
4. Since $xy$ can be greater than $-15$ (e.g., $xy = 0$ when $x = 2, y = 0$) or less than $-15$ (e.g., $xy = -24$ when $x = 4.9, y = -4.9$), the relationship cannot be determined.

**Concepts Tested:** Inequalities, Absolute Value, Number properties (multiplication of ranges)
**Reasoning Pattern:** Finding the range of a product of two intervals and analyzing if it overlaps with a target comparison value.

---

## Data Interpretation Set (Questions 26–30)

### Data Description

#### Bar Chart: Annual Revenue of Division X and Division Y (in millions of dollars)

| Year | Division X Revenue | Division Y Revenue |
|---|---|---|
| 2021 | 10 | 15 |
| 2022 | 12 | 18 |
| 2023 | 15 | 15 |
| 2024 | 18 | 12 |
| 2025 | 20 | 10 |

#### Table: Operating Expenses as a Percentage of Revenue in 2025

| Division | Research & Development | Marketing | Administration |
|---|---|---|---|
| Division X | 40% | 30% | 20% |
| Division Y | 30% | 50% | 10% |

*(Note: Operating Profit is the remaining revenue after subtracting all operating expenses.)*

---

**Question 26** | Type: Single Choice | Medium | DI

In which year was the ratio of Division X's revenue to Division Y's revenue the greatest?

(A) 2021
(B) 2022
(C) 2023
(D) 2024
(E) 2025

**Answer:** (E) 2025
**Distractor Analysis:**
- (A): Student reverses the ratio (Y/X) and thinks 2021 is greatest.
- (C): Student chooses 2023 because the revenues are equal (ratio = 1).
- (D): Student picks 2024 because the difference is large, but does not calculate 2025.

**Solution:**
1. Compute the ratio of Division X's revenue to Division Y's revenue ($\frac{X}{Y}$) for each year:
   - 2021: $\frac{10}{15} \approx 0.67$
   - 2022: $\frac{12}{18} \approx 0.67$
   - 2023: $\frac{15}{15} = 1.0$
   - 2024: $\frac{18}{12} = 1.5$
   - 2025: $\frac{20}{10} = 2.0$
2. The ratio is greatest in 2025.

**Concepts Tested:** Data Interpretation, Ratios
**Reasoning Pattern:** Comparing calculated fractions across columns in a bar chart table.

---

**Question 27** | Type: Numeric Entry | Medium | DI

What was the percentage increase in the combined revenue of both divisions from 2021 to 2025?

[Numeric Entry]
___

**Answer:** 20
**Distractor Analysis:**
- 10: Student averages the individual percentage changes.
- 50: Student computes the change relative to the wrong base or makes an arithmetic error.

**Solution:**
1. Combined revenue in 2021 = $10 + 15 = 25$ million.
2. Combined revenue in 2025 = $20 + 10 = 30$ million.
3. Increase in combined revenue = $30 - 25 = 5$ million.
4. Percentage increase = $\frac{5}{25} \times 100\% = 20\%$.

**Concepts Tested:** Data Interpretation, Percentages (percentage increase)
**Reasoning Pattern:** Aggregating data across categories before calculating a percentage change.

---

**Question 28** | Type: Single Choice | Medium | DI

In 2025, how much more, in millions of dollars, did Division X spend on Research & Development than Division Y spent on Marketing?

(A) 1
(B) 2
(C) 3
(D) 4
(E) 5

**Answer:** (C) 3
**Distractor Analysis:**
- (A) 1: Student subtracts percentages directly ($40\% - 30\% = 10\%$) and applies it to a wrong base.
- (B) 2: Arithmetic error in calculating the individual amounts.
- (E) 5: Student compares 2025 revenues directly instead of expenses.

**Solution:**
1. Find Division X's revenue in 2025 = $20$ million.
2. Division X R&D expense = $40\%$ of $20$ million = $8$ million.
3. Find Division Y's revenue in 2025 = $10$ million.
4. Division Y Marketing expense = $50\%$ of $10$ million = $5$ million.
5. Difference = $8 - 5 = 3$ million.

**Concepts Tested:** Data Interpretation, Percentages
**Reasoning Pattern:** Cross-referencing values between a bar chart (revenues) and a table (percentages) to calculate absolute values.

---

**Question 29** | Type: Multiple Answer | Medium | DI

Which of the following statements can be inferred from the data?

[Select ALL that apply]

(A) In 2025, Division X's operating profit, in millions of dollars, was twice that of Division Y's operating profit.
(B) For Division Y, the revenue in 2024 was 20% lower than in 2023.
(C) Division X's revenue increased every year from 2021 to 2025.

**Answer:** (A), (B), and (C)
**Distractor Analysis:**
- (A) missed: Student confuses operating profit with revenue or fails to subtract expenses.
- (B) missed: Student calculates decrease relative to 2024 instead of 2023.
- (C) missed: Student misreads the table.

**Solution:**
- **(A)**:
  - Division X Operating Profit = $100\% - (40\% + 30\% + 20\%) = 10\%$ of $20$ million = $2$ million.
  - Division Y Operating Profit = $100\% - (30\% + 50\% + 10\%) = 10\%$ of $10$ million = $1$ million.
  - $2$ million is twice $1$ million. True.
- **(B)**: Division Y revenue in 2023 = $15$ million, and in 2024 = $12$ million.
  - Percentage decrease = $\frac{15 - 12}{15} = \frac{3}{15} = 20\%$. True.
- **(C)**: Division X revenue was 10 (2021), 12 (2022), 15 (2023), 18 (2024), 20 (2025). This is strictly increasing. True.

**Concepts Tested:** Data Interpretation, Percentages, Inference
**Reasoning Pattern:** Checking multi-part assertions by synthesizing table headers and chart trends.

---

**Question 30** | Type: Quantitative Comparison | Medium | DI

In 2025, Division X and Division Y combined their administration budgets.

Quantity A: The combined administration expense of the two divisions

Quantity B: $4.5 million

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (B): Student takes the simple average of percentages ($15\%$) and applies it to the average revenue, getting less.
- (C): Student assumes administration budgets are always equal.

**Solution:**
1. Division X administration expense in 2025 = $20\%$ of $20$ million = $4$ million.
2. Division Y administration expense in 2025 = $10\%$ of $10$ million = $1$ million.
3. Combined administration budget = $4 + 1 = 5$ million.
4. Compare Quantity A ($5$ million) and Quantity B ($4.5$ million): Quantity A is greater.

**Concepts Tested:** Data Interpretation, Percentages
**Reasoning Pattern:** Calculating and summing weighted parts from different bases to compare with a constant.

---

*End of 30 Questions*
