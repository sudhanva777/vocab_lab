# GRE Quantitative Reasoning — Elite (Score ~168–170)

> **20 Questions** | 5 Single Choice · 4 Multiple Answer · 4 Numeric Entry · 3 Quantitative Comparison · 1 DI Set (4 questions)
> Each question is designed to be exceptionally difficult, combining at least three distinct mathematical concepts and requiring 5+ reasoning steps.

---

**Question 1** | Type: Quantitative Comparison | Elite (168-170)

A group of 100 students took three tests: Math, Physics, and Chemistry. 85 passed Math, 80 passed Physics, and 75 passed Chemistry. 10 students failed all three tests, and exactly 10 students passed exactly one test. A student is selected at random. Let $P$ be the probability that this student passed all three tests.

Quantity A: $P$

Quantity B: 0.65

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (B): Student calculates the average of passing percentages and compares it directly, missing the tight constraints.
- (C): Student assumes the double overlaps partition equally and guesses 0.65.
- (D): Student assumes the problem is underdetermined because the individual overlaps are not specified.

**Solution:**
1. Let $x_1$, $x_2$, and $x_3$ be the number of students who passed exactly 1, 2, and 3 tests, respectively.
2. The number of students who passed at least one test is:
   $$x_1 + x_2 + x_3 = 100 - 10 = 90 \text{ (Equation 1)}$$
3. We are given $x_1 = 10$. Substitute this into Equation 1:
   $$10 + x_2 + x_3 = 90 \implies x_2 + x_3 = 80 \implies x_2 = 80 - x_3$$
4. The sum of the individual test pass counts is:
   $$\text{Math} + \text{Physics} + \text{Chemistry} = x_1 + 2x_2 + 3x_3$$
   $$85 + 80 + 75 = 240 \implies x_1 + 2x_2 + 3x_3 = 240$$
5. Substitute $x_1 = 10$ and $x_2 = 80 - x_3$ into this equation:
   $$10 + 2(80 - x_3) + 3x_3 = 240$$
   $$10 + 160 - 2x_3 + 3x_3 = 240$$
   $$170 + x_3 = 240 \implies x_3 = 70$$
6. The probability that a randomly chosen student passed all three tests is:
   $$P = \frac{x_3}{100} = \frac{70}{100} = 0.70$$
7. Compare Quantity A (0.70) and Quantity B (0.65): Quantity A is greater.

**Concepts Tested:** Sets (three-set Venn diagrams), Probability, Statistics (sum of partitions)
**Reasoning Pattern:** Setting up and solving a constrained multi-variable system of equations from partition sums.
**Why This Is Elite:** Requires translating a word problem into Venn partitions, incorporating complement failed categories, and using algebraic substitution to prove that the triple overlap is uniquely determined.

---

**Question 2** | Type: Single Choice | Elite (168-170)

A student chooses a subset of 3 distinct numbers from the set $\{1, 2, 3, \dots, 10\}$ at random. What is the probability that the sum of the three chosen numbers is divisible by 3?

(A) $\frac{3}{10}$
(B) $\frac{1}{3}$
(C) $\frac{7}{20}$
(D) $\frac{2}{5}$
(E) $\frac{9}{20}$

**Answer:** (C) $\frac{7}{20}$
**Distractor Analysis:**
- (B) $\frac{1}{3}$: Student assumes that since remainders are modulo 3, the probability of any sum mod 3 must be exactly $\frac{1}{3}$.
- (D) $\frac{2}{5}$: Student miscounts the case combinations.

**Solution:**
1. Partition the set $\{1, 2, \dots, 10\}$ into three groups based on their remainder when divided by 3:
   - Group 0 (remainder 0): $R_0 = \{3, 6, 9\}$ (3 numbers)
   - Group 1 (remainder 1): $R_1 = \{1, 4, 7, 10\}$ (4 numbers)
   - Group 2 (remainder 2): $R_2 = \{2, 5, 8\}$ (3 numbers)
2. For the sum of 3 numbers to be divisible by 3, the sum of their remainders must be a multiple of 3.
3. This can happen in two ways:
   - **Case 1**: All 3 numbers are chosen from the same group.
     - All from $R_0$: $C(3, 3) = 1$ way.
     - All from $R_1$: $C(4, 3) = 4$ ways.
     - All from $R_2$: $C(3, 3) = 1$ way.
     - Subtotal = $1 + 4 + 1 = 6$ ways.
   - **Case 2**: Exactly 1 number is chosen from each of the three groups.
     - Ways = $C(3, 1) \times C(4, 1) \times C(3, 1) = 3 \times 4 \times 3 = 36$ ways.
4. Total favorable ways = $6 + 36 = 42$ ways.
5. Total possible ways to choose 3 numbers from 10 is:
   $$C(10, 3) = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120 \text{ ways}$$
6. Probability = $\frac{42}{120} = \frac{7}{20}$.

**Concepts Tested:** Probability, Combinatorics (combinations), Number Theory (modular arithmetic)
**Reasoning Pattern:** Using equivalence relation partitioning (congruence classes) to classify and count combinatorial outcomes.
**Why This Is Elite:** Requires the student to recognize that number selection can be mapped to residue classes, partition the set into three unequal classes, and execute a multi-case combinatorial setup.

---

**Question 3** | Type: Numeric Entry | Elite (168-170)

A company has three branches—A, B, and C. The table below shows the employee ratios and average salaries:

| Branch | Ratio of Employees | Average Salary of Male Employees | Average Salary of Female Employees |
|---|---|---|---|
| A | 2 | $60,000 | $50,000 |
| B | 3 | $70,000 | $60,000 |
| C | 5 | $80,000 | $70,000 |

At each branch, the ratio of male to female employees is 3:2. What is the average salary, in dollars, of all employees in the company?

[Numeric Entry]
___

**Answer:** 69000
**Distractor Analysis:**
- 65000: Student averages the male and female averages separately and then averages them together.
- 70000: Student computes the simple average of the male and female salaries.

**Solution:**
1. The male-to-female ratio at each branch is 3:2. This means that at every branch, $\frac{3}{5} = 60\%$ of the employees are male, and $\frac{2}{5} = 40\%$ are female.
2. Find the average salary at each branch:
   - Branch A: $0.60 \times \$60,000 + 0.40 \times \$50,000 = \$36,000 + \$20,000 = \$56,000$
   - Branch B: $0.60 \times \$70,000 + 0.40 \times \$60,000 = \$42,000 + \$24,000 = \$66,000$
   - Branch C: $0.60 \times \$80,000 + 0.40 \times \$70,000 = \$48,000 + \$28,000 = \$76,000$
3. The ratio of employees among branches A, B, and C is 2:3:5. Use these as weights to find the overall average salary:
   $$\text{Average} = \frac{2 \times \$56,000 + 3 \times \$66,000 + 5 \times \$76,000}{2 + 3 + 5}$$
   $$\text{Average} = \frac{\$112,000 + \$198,000 + \$380,000}{10} = \frac{\$690,000}{10} = \$69,000$$

**Concepts Tested:** Weighted Average, Ratios, Tables, Percentages
**Reasoning Pattern:** Simplifying multi-group averages by identifying uniform sub-group proportions.
**Why This Is Elite:** Requires a two-stage weighted average calculation, combining relative branch sizes and internal gender ratios to find the grand mean.

---

**Question 4** | Type: Multiple Answer | Elite (168-170)

In a survey of 150 college students, 90 study Spanish, 70 study French, and 50 study German. Let $X$ be the number of students who study all three languages. If at least 10 students study none of the three languages, and exactly 40 students study exactly two of the three languages, which of the following are possible values of $X$?

[Select ALL that apply]

(A) 5
(B) 10
(C) 15
(D) 20
(E) 25

**Answer:** (C), (D), and (E)
**Distractor Analysis:**
- (A) and (B) selected: Student fails to set up the lower bound constraint for the union of sets, missing that $X < 15$ forces the number of students studying none to be less than 10.

**Solution:**
1. Let $x_1$, $x_2$, and $x_3$ be the number of students studying exactly 1, 2, and 3 languages.
2. We are given:
   - Total students = 150.
   - At least 10 study none $\implies$ Union $U = x_1 + x_2 + x_3 \leq 140$.
   - Exactly 2 languages = $x_2 = 40$.
   - All three = $x_3 = X$.
   - So: $x_1 + 40 + X \leq 140 \implies x_1 + X \leq 100 \text{ (Inequality 1)}$.
3. The sum of the individual language counts is:
   $$\text{Spanish} + \text{French} + \text{German} = x_1 + 2x_2 + 3x_3$$
   $$90 + 70 + 50 = 210 \implies x_1 + 2(40) + 3X = 210 \implies x_1 + 3X = 130 \text{ (Equation 2)}$$
4. From Equation 2: $x_1 = 130 - 3X$.
5. Substitute $x_1$ into Inequality 1:
   $$130 - 3X + X \leq 100 \implies 130 - 2X \leq 100 \implies 2X \geq 30 \implies X \geq 15$$
6. Also, check non-negativity of $x_1$:
   $$x_1 \geq 0 \implies 130 - 3X \geq 0 \implies X \leq 43.3$$
7. Thus, the range of possible values for $X$ is $[15, 43.3]$.
8. Check the choices: 15, 20, and 25 are in the range. 5 and 10 are not.

**Concepts Tested:** Sets (three-set Venn diagrams), Inequalities, Algebraic limits
**Reasoning Pattern:** Constructing inequality constraints from physical properties of set unions and non-negativity bounds.
**Why This Is Elite:** Demands formulating a system of set-partition inequalities and resolving them to find a restricted domain of feasibility for the triple overlap.

---

**Question 5** | Type: Single Choice | Elite (168-170)

A bag contains 4 red balls and 6 blue balls. A person draws balls one at a time at random without replacement until they have drawn 3 balls of the same color. What is the probability that the drawing stops on the 4th draw?

(A) $\frac{8}{35}$
(B) $\frac{11}{35}$
(C) $\frac{13}{35}$
(D) $\frac{16}{35}$
(E) $\frac{18}{35}$

**Answer:** (C) $\frac{13}{35}$
**Distractor Analysis:**
- (B) $\frac{11}{35}$: Student forgets that the remaining pool of balls changes differently depending on which color is drawn in the first three steps.
- (D) $\frac{16}{35}$: Arithmetic error.

**Solution:**
1. For the drawing to stop on the 4th draw, the 4th ball drawn must be the 3rd ball of some color.
2. This implies that the first 3 draws must contain exactly 2 of that color and 1 of the other color.
3. **Case 1**: The drawing stops on the 3rd Red ball (so the 4th ball is Red, and the first 3 draws contain exactly 2 Red and 1 Blue).
   - Probability of choosing exactly 2 Red and 1 Blue in the first 3 draws:
     $$P(\text{2R, 1B in first 3}) = 3 \times \frac{4}{10} \times \frac{3}{9} \times \frac{6}{8} = \frac{3}{10}$$
   - Given 2 Red and 1 Blue are drawn, the remaining balls are $4-2 = 2$ Red and $6-1 = 5$ Blue (total 7).
   - The probability that the 4th ball is Red is $\frac{2}{7}$.
   - Probability for Case 1 = $\frac{3}{10} \times \frac{2}{7} = \frac{6}{70} = \frac{3}{35}$.
4. **Case 2**: The drawing stops on the 3rd Blue ball (so the 4th ball is Blue, and the first 3 draws contain exactly 2 Blue and 1 Red).
   - Probability of choosing exactly 2 Blue and 1 Red in the first 3 draws:
     $$P(\text{2B, 1R in first 3}) = 3 \times \frac{6}{10} \times \frac{5}{9} \times \frac{4}{8} = \frac{1}{2}$$
   - Given 2 Blue and 1 Red are drawn, the remaining balls are $4-1 = 3$ Red and $6-2 = 4$ Blue (total 7).
   - The probability that the 4th ball is Blue is $\frac{4}{7}$.
   - Probability for Case 2 = $\frac{1}{2} \times \frac{4}{7} = \frac{2}{7} = \frac{10}{35}$.
5. Total probability = $\frac{3}{35} + \frac{10}{35} = \frac{13}{35}$.

**Concepts Tested:** Probability (without replacement), Counting, Multi-stage casework
**Reasoning Pattern:** Factoring sequence termination criteria into conditional probabilities of historical prefixes and next-step actions.
**Why This Is Elite:** Blends combinatorics and conditional probability in a sequential search model where the path history dictates the branching probabilities of the stopping event.

---

**Question 6** | Type: Numeric Entry | Elite (168-170)

A group of 50 students took a test. The average score of the class was 85. The students are divided into Group A (average 70), Group B (average 85), and Group C (average 90). If the number of students in Group B is at least twice the number of students in Group A, what is the maximum possible number of students in Group C?

[Numeric Entry]
___

**Answer:** 24
**Distractor Analysis:**
- 25: Student calculates the bound $c \leq 25$ but fails to verify that $c$ must be a multiple of 3 to allow integer group sizes.
- 26: Student rounds up the inequality bound.

**Solution:**
1. Let $a$, $b$, and $c$ be the number of students in groups A, B, and C.
2. We are given:
   - $a + b + c = 50 \implies b = 50 - a - c$
   - $b \geq 2a \implies 50 - a - c \geq 2a \implies 3a + c \leq 50 \text{ (Inequality 1)}$
   - The sum of the scores is:
     $$70a + 85b + 90c = 85 \times 50 = 4250$$
3. Substitute $b = 50 - a - c$ into the sum equation:
   $$70a + 85(50 - a - c) + 90c = 4250$$
   $$70a + 4250 - 85a - 85c + 90c = 4250$$
   $$-15a + 5c = 0 \implies 5c = 15a \implies c = 3a \implies a = \frac{c}{3}$$
4. Substitute $a = \frac{c}{3}$ into Inequality 1:
   $$3\left(\frac{c}{3}\right) + c \leq 50 \implies 2c \leq 50 \implies c \leq 25$$
5. Since $a = \frac{c}{3}$ and $a$ must be an integer, $c$ must be divisible by 3.
6. The maximum multiple of 3 that is less than or equal to 25 is 24.
7. Verify for $c = 24$:
   - $a = \frac{24}{3} = 8$
   - $b = 50 - 8 - 24 = 18$
   - Check inequality: $18 \geq 2(8) \implies 18 \geq 16$ (Valid).
   - Maximum possible number of students in Group C is 24.

**Concepts Tested:** Weighted Average, Inequalities, Sets, Number Theory (divisibility)
**Reasoning Pattern:** Constraining system variables with a linear mixture model, inequalities, and integer constraints.
**Why This Is Elite:** Requires solving a system of weighted averages under inequality constraints and then applying modular divisibility requirements to locate the maximum integer lattice point.

---

**Question 7** | Type: Single Choice | Elite (168-170)

A box contains 5 cards, each with an integer score. The median of these scores is 10. If 3 cards are drawn at random without replacement, the probability that the median of the drawn cards is 10 is $\frac{7}{10}$. Which of the following could be the scores on the 5 cards?

(A) $\{5, 8, 10, 11, 12\}$
(B) $\{5, 10, 10, 11, 12\}$
(C) $\{10, 10, 10, 10, 10\}$
(D) $\{5, 5, 10, 12, 12\}$
(E) $\{5, 5, 5, 10, 12\}$

**Answer:** (B) $\{5, 10, 10, 11, 12\}$
**Distractor Analysis:**
- (A): Student assumes distinct cards give a $\frac{7}{10}$ probability, but the probability for distinct cards is actually $\frac{2}{5} = \frac{4}{10}$.
- (D): Student assumes duplicate outer elements give the correct probability, but that gives $\frac{2}{5}$.

**Solution:**
1. The total number of ways to choose 3 cards from 5 is $C(5, 3) = 10$.
2. For the probability of the median being 10 to be $\frac{7}{10}$, exactly 7 of these 10 combinations must have a median of 10.
3. Test option (B) $\{5, 10_1, 10_2, 11, 12\}$:
   - Identify all combinations of 3 cards and their medians:
     - Combinations containing both 10s: $\{5, 10, 10\}$, $\{10, 10, 11\}$, $\{10, 10, 12\}$ $\implies 3$ combinations (all have median 10).
     - Combinations containing exactly one 10 (either $10_1$ or $10_2$):
       - To get a median of 10, we must choose one card smaller than 10 (from $\{5\}$) and one card larger than 10 (from $\{11, 12\}$).
       - Bounded choices: $1 \times 2 = 2$ pairs.
       - Since there are two 10s, this gives $2 \times 2 = 4$ combinations: $\{5, 10_1, 11\}$, $\{5, 10_2, 11\}$, $\{5, 10_1, 12\}$, and $\{5, 10_2, 12\}$.
     - Total combinations with median 10 = $3 + 4 = 7$.
     - Probability = $\frac{7}{10}$. This matches the target.

**Concepts Tested:** Statistics (median of subsets), Probability, Combinatorics
**Reasoning Pattern:** Analyzing the combinatorial distribution of sub-medians under duplicate elements.
**Why This Is Elite:** Requires mapping statistical definitions of medians to combinatorial combinations and analyzing how duplicates of the median value alter the probability distribution of sample medians.

---

**Question 8** | Type: Numeric Entry | Elite (168-170)

A positive integer $n$ is selected at random from the set $\{1, 2, 3, \dots, 96\}$. What is the probability that the product $n(n+1)(n+2)$ is divisible by 8? Enter your answer as a fraction (like 5/8).

[Numeric Entry]
___

**Answer:** 5/8
**Distractor Analysis:**
- 1/2: Student assumes half of the integers are divisible by 8.
- 3/4: Student miscalculates the modular cases.

**Solution:**
1. Let $P(n) = n(n+1)(n+2)$.
2. We want to find for how many values of $n \in \{1, 2, \dots, 96\}$, $P(n)$ is divisible by 8.
3. Analyze $P(n)$ modulo 8 based on the parity of $n$:
   - **Case 1: $n$ is even**.
     - If $n$ is even, then $n$ and $n+2$ are consecutive even numbers, and $n+1$ is odd.
     - One of the consecutive even numbers $n$ and $n+2$ must be a multiple of 4, and the other must be a multiple of 2.
     - Their product $n(n+2)$ is divisible by $4 \times 2 = 8$.
     - Thus, $P(n)$ is divisible by 8 for all even $n$.
     - In any block of 8 consecutive integers, there are 4 even values of $n$.
   - **Case 2: $n$ is odd**.
     - If $n$ is odd, then $n$ and $n+2$ are both odd, and $n+1$ is even.
     - For $P(n)$ to be divisible by 8, $n+1$ must be divisible by 8.
     - This occurs only when $n \equiv 7 \pmod 8$.
     - In any block of 8 consecutive integers, there is exactly 1 such value of $n$.
4. Within each block of 8 consecutive integers, the number of values of $n$ for which $P(n)$ is divisible by 8 is $4 + 1 = 5$.
5. Since 96 is a multiple of 8 ($96 = 12 \times 8$), the set $\{1, 2, \dots, 96\}$ contains exactly 12 full blocks of 8.
6. The probability is:
   $$\text{Probability} = \frac{5 \times 12}{8 \times 12} = \frac{5}{8}$$

**Concepts Tested:** Number Theory (remainders, divisibility cycles), Probability, Counting
**Reasoning Pattern:** Factoring polynomial terms modulo 8 and using periodic properties of modular cycles to calculate overall frequencies.
**Why This Is Elite:** Integrates algebraic factorization, modular analysis of even/odd parity cases, and cycle-based counting to resolve a complex divisibility probability.

---

**Question 9** | Type: Quantitative Comparison | Elite (168-170)

A point $P$ is chosen at random inside an equilateral triangle of side length 6.

Quantity A: The probability that the distance from $P$ to any of the three vertices is at least 2

Quantity B: 0.50

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (B): Student assumes that because the radius is 2, the area must cover more than half the triangle.
- (C): Student guesses the probability is exactly half.

**Solution:**
1. The total area of an equilateral triangle with side length $s = 6$ is:
   $$\text{Total Area} = \frac{\sqrt{3}}{4} s^2 = \frac{\sqrt{3}}{4} (36) = 9\sqrt{3} \approx 9 \times 1.732 = 15.588$$
2. The region where the distance from $P$ to a vertex is less than 2 consists of three circular sectors of radius $r = 2$ centered at the three vertices.
3. Since each angle of an equilateral triangle is $60^\circ$, each sector represents $\frac{60}{360} = \frac{1}{6}$ of a circle of radius 2.
4. The sum of the areas of the three sectors is:
   $$\text{Sectors Area} = 3 \times \left( \frac{1}{6} \pi r^2 \right) = \frac{1}{2} \pi (2)^2 = 2\pi \approx 2 \times 3.1415 = 6.283$$
5. The area where the distance from $P$ to any vertex is at least 2 is:
   $$\text{Favorable Area} = \text{Total Area} - \text{Sectors Area} = 9\sqrt{3} - 2\pi \approx 15.588 - 6.283 = 9.305$$
6. The probability (Quantity A) is:
   $$\text{Probability} = \frac{9\sqrt{3} - 2\pi}{9\sqrt{3}} = 1 - \frac{2\pi}{9\sqrt{3}} \approx \frac{9.305}{15.588} \approx 0.597$$
7. Since $0.597 > 0.50$, Quantity A is greater.

**Concepts Tested:** Geometry (areas of triangles/sectors), Probability, Estimation/Ratios
**Reasoning Pattern:** Utilizing area subtraction in geometric probability models and using decimal bounds to compare complex ratios without a calculator.
**Why This Is Elite:** Combines equilateral triangle geometry, sector angle divisions, and geometric probability area subtraction, requiring non-trivial decimal estimation of $\pi$ and $\sqrt{3}$.

---

**Question 10** | Type: Numeric Entry | Elite (168-170)

How many points $(x, y)$ with integer coordinates satisfy all three inequalities: $y \geq 0$, $y \leq x$, and $x + 2y \leq 8$?

[Numeric Entry]
___

**Answer:** 18
**Distractor Analysis:**
- 12: Student forgets the case where $y = 0$.
- 15: Student misses the boundary points on the line.

**Solution:**
1. We are given the constraints:
   - $y \geq 0$
   - $y \leq x$
   - $x \leq 8 - 2y$
2. Combine the inequalities for $x$:
   $$y \leq x \leq 8 - 2y$$
3. For integer solutions to exist, the lower bound of $x$ must be less than or equal to the upper bound:
   $$y \leq 8 - 2y \implies 3y \leq 8 \implies y \leq 2.67$$
4. Since $y$ must be a non-negative integer, the possible values for $y$ are $\{0, 1, 2\}$.
5. Find the range of $x$ for each possible value of $y$:
   - If $y = 0$:
     $$0 \leq x \leq 8 - 2(0) \implies 0 \leq x \leq 8$$
     Integer values: $\{0, 1, 2, 3, 4, 5, 6, 7, 8\}$ $\implies 9$ points.
   - If $y = 1$:
     $$1 \leq x \leq 8 - 2(1) \implies 1 \leq x \leq 6$$
     Integer values: $\{1, 2, 3, 4, 5, 6\}$ $\implies 6$ points.
   - If $y = 2$:
     $$2 \leq x \leq 8 - 2(2) \implies 2 \leq x \leq 4$$
     Integer values: $\{2, 3, 4\}$ $\implies 3$ points.
6. The total number of integer points is:
   $$\text{Total} = 9 + 6 + 3 = 18$$

**Concepts Tested:** Coordinate Geometry, Inequalities (systems), Counting (lattice points)
**Reasoning Pattern:** Bounding variables via algebraic chains to partition and enumerate discrete grid points.
**Why This Is Elite:** Requires the student to bound a multi-variable inequalities system, extract discrete steps for one variable, and count lattice points under non-trivial boundaries.

---

**Question 11** | Type: Single Choice | Elite (168-170)

The sequence $a_n$ is defined by $a_1 = 1$, and $a_{n+1} = a_n^2 + 1$ for all integers $n \geq 1$. What is the remainder when $a_{100}$ is divided by 5?

(A) 0
(B) 1
(C) 2
(D) 3
(E) 4

**Answer:** (B) 1
**Distractor Analysis:**
- (C) 2: Student miscalculates the pattern index or starts the cycle from the wrong index.
- (A) 0: Student thinks the sequence must become a multiple of 5 eventually.

**Solution:**
1. Compute the first few terms of the sequence modulo 5:
   - $a_1 = 1 \equiv 1 \pmod 5$
   - $a_2 = 1^2 + 1 = 2 \equiv 2 \pmod 5$
   - $a_3 = 2^2 + 1 = 5 \equiv 0 \pmod 5$
   - $a_4 = 0^2 + 1 = 1 \equiv 1 \pmod 5$
   - $a_5 = 1^2 + 1 = 2 \equiv 2 \pmod 5$
2. The sequence modulo 5 is periodic: $[1, 2, 0, 1, 2, 0, \dots]$ with a period of length 3.
3. To find $a_{100} \pmod 5$, find the remainder of the index 100 when divided by the period length 3:
   $$100 = 3 \times 33 + 1 \implies 100 \equiv 1 \pmod 3$$
4. Therefore, $a_{100} \equiv a_1 \equiv 1 \pmod 5$.
5. The remainder is 1.

**Concepts Tested:** Sequences, Number Theory (modular arithmetic, periodic residues)
**Reasoning Pattern:** Mapping sequence terms to periodic residue classes to simplify large index calculations.
**Why This Is Elite:** Combines recursively defined sequences with modular arithmetic, requiring the identification of a cyclic recurrence relation to solve.

---

**Question 12** | Type: Multiple Answer | Elite (168-170)

A set $S$ consists of 7 distinct positive integers. The median of $S$ is 20, and the mean is 22. If the largest element of $S$ is 40, which of the following statements must be true?

[Select ALL that apply]

(A) The sum of the three smallest elements is at most 51.
(B) The largest possible value of the smallest element is 14.
(C) The range of $S$ is at least 26.

**Answer:** (A), (B), and (C)
**Distractor Analysis:**
- (A) missed: Student fails to maximize the middle-upper terms to minimize the lower sum.
- (B) missed: Student miscalculates the boundary values of the sorted set.

**Solution:**
1. Let the sorted set elements be $x_1 < x_2 < x_3 < x_4 < x_5 < x_6 < x_7 = 40$.
2. We are given $x_4 = 20$, and the sum of all elements is:
   $$x_1 + x_2 + x_3 + 20 + x_5 + x_6 + 40 = 7 \times 22 = 154$$
   $$x_1 + x_2 + x_3 + x_5 + x_6 = 94 \text{ (Equation 1)}$$
3. Analyze the statements:
   - **(A)**: To maximize the sum $x_1 + x_2 + x_3$, we must minimize $x_5$ and $x_6$.
     - Since they are distinct integers and $x_4 = 20 < x_5 < x_6 < 40$:
       - The smallest possible values are $x_5 = 21$ and $x_6 = 22$.
     - Substitute into Equation 1:
       $$x_1 + x_2 + x_3 + 21 + 22 = 94 \implies x_1 + x_2 + x_3 = 51$$
     - Thus, the sum of the three smallest elements is at most 51. True.
   - **(B)**: To maximize the smallest element $x_1$, we want to make $x_1, x_2, x_3$ as large and close to each other as possible.
     - We know $x_1 + x_2 + x_3 \leq 51$.
     - Let $x_1 + x_2 + x_3 = 51$. Since $x_1 < x_2 < x_3 < 20$:
       - The largest possible values for $x_3$ and $x_2$ are $x_3 = 19$ and $x_2 = 18$.
       - Then $x_1 + 18 + 19 = 51 \implies x_1 = 14$.
       - The largest possible value of the smallest element is 14. True.
   - **(C)**: The range of $S$ is $40 - x_1$.
     - Since the maximum value of $x_1$ is 14, the minimum possible range is $40 - 14 = 26$.
     - Thus, the range is at least 26. True.

**Concepts Tested:** Statistics (mean, median, range), Sets (inequalities in sorted sets)
**Reasoning Pattern:** Applying extremal values optimization on structured arrays under inequality and sum constraints.
**Why This Is Elite:** Demands complex multi-variable optimization of discrete values on a sorted array, tracking multiple bounds simultaneously.

---

**Question 13** | Type: Numeric Entry | Elite (168-170)

A factory has three machines—A, B, and C. The probability that Machine A breaks down on any given day is 0.1, for Machine B is 0.2, and for Machine C is 0.3. If the machines break down independently, what is the probability that exactly two machines break down on a given day?

[Numeric Entry]
___

**Answer:** 0.092
**Distractor Analysis:**
- 0.006: Student calculates the probability that all three break down.
- 0.06: Student multiplies two of the probabilities and ignores the third's complement.

**Solution:**
1. Identify the mutually exclusive scenarios where exactly two machines break down:
   - **Scenario 1**: A and B break down, C does not.
     $$P(A \cap B \cap C^c) = 0.1 \times 0.2 \times (1 - 0.3) = 0.02 \times 0.7 = 0.014$$
   - **Scenario 2**: A and C break down, B does not.
     $$P(A \cap C \cap B^c) = 0.1 \times 0.3 \times (1 - 0.2) = 0.03 \times 0.8 = 0.024$$
   - **Scenario 3**: B and C break down, A does not.
     $$P(B \cap C \cap A^c) = 0.2 \times 0.3 \times (1 - 0.1) = 0.06 \times 0.9 = 0.054$$
2. Sum the probabilities of these scenarios:
   $$P(\text{exactly 2}) = 0.014 + 0.024 + 0.054 = 0.092$$

**Concepts Tested:** Probability (independent events, exactly-k events), Sets (complements)
**Reasoning Pattern:** Partitioning a compound event into independent sub-events using complement probabilities.
**Why This Is Elite:** Integrates independent events and complement calculations in a multi-case probabilistic model.

---

**Question 14** | Type: Single Choice | Elite (168-170)

Four letters—A, B, C, and D—are written on four envelopes, and the corresponding four letters are written on four sheets of paper. If the sheets are placed into the envelopes at random (one sheet per envelope), what is the probability that exactly two sheets are placed in the correct envelopes?

(A) $\frac{1}{12}$
(B) $\frac{1}{8}$
(C) $\frac{1}{4}$
(D) $\frac{3}{8}$
(E) $\frac{1}{2}$

**Answer:** (C) $\frac{1}{4}$
**Distractor Analysis:**
- (E) $\frac{1}{2}$: Student assumes a simple ratio or symmetric pairing probability.
- (D) $\frac{3}{8}$: Student miscalculates the number of derangement configurations.

**Solution:**
1. Total possible arrangements of placing 4 sheets in 4 envelopes is $4! = 24$.
2. For exactly 2 sheets to be placed in the correct envelopes:
   - First, select the 2 sheets that are correct:
     $$C(4, 2) = 6 \text{ ways}$$
   - The remaining 2 sheets must both be placed in the WRONG envelopes.
   - If the remaining sheets are $X$ and $Y$, and their envelopes are $E_X$ and $E_Y$:
     - $X$ must go to $E_Y$ and $Y$ must go to $E_X$ (exactly 1 way to derange 2 elements).
3. The number of favorable arrangements is:
   $$\text{Favorable} = C(4, 2) \times 1 = 6 \text{ ways}$$
4. Probability = $\frac{6}{24} = \frac{1}{4}$.

**Concepts Tested:** Combinatorics (derangements, combinations), Probability
**Reasoning Pattern:** Separating a permutation matching task into matching combinations and mismatching derangements.
**Why This Is Elite:** Requires knowledge of derangement theory (partial matching of permutations) combined with probability partitions.

---

**Question 15** | Type: Quantitative Comparison | Elite (168-170)

$f(x) = x^2 + px + q$ where $p$ and $q$ are integers. The roots of $f(x) = 0$ are two distinct prime numbers.

Quantity A: $p + q$

Quantity B: 11

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (D)
**Distractor Analysis:**
- (C): Student finds only the roots 3 and 7, getting $p+q = 11$, and assumes it is the only solution.
- (B): Student tests smaller prime roots and assumes the value is always smaller.

**Solution:**
1. Let the two distinct prime roots of $f(x) = 0$ be $r_1$ and $r_2$.
2. Using Vieta's formulas:
   - $r_1 + r_2 = -p \implies p = -(r_1 + r_2)$
   - $r_1 r_2 = q$
3. Express Quantity A ($p + q$) in terms of the roots:
   $$p + q = r_1 r_2 - (r_1 + r_2)$$
4. Test different prime root pairs:
   - **Case 1**: Let the roots be 2 and 3:
     $$p + q = 2(3) - (2 + 3) = 6 - 5 = 1 \implies \text{Quantity B is greater}$$
   - **Case 2**: Let the roots be 3 and 7:
     $$p + q = 3(7) - (3 + 7) = 21 - 10 = 11 \implies \text{Quantities are equal}$$
   - **Case 3**: Let the roots be 5 and 7:
     $$p + q = 5(7) - (5 + 7) = 35 - 12 = 23 \implies \text{Quantity A is greater}$$
5. Since Quantity A can be less than, equal to, or greater than 11, the relationship cannot be determined.

**Concepts Tested:** Algebra (Vieta's formulas), Number Theory (prime numbers), Quantitative Comparison
**Reasoning Pattern:** Parametrizing polynomial coefficients via integer factors and testing boundary primes.
**Why This Is Elite:** Blends quadratic coefficients with prime constraints, requiring Vieta's formulas and case-based number analysis to discover multiple possible relationships.

---

**Question 16** | Type: Single Choice | Elite (168-170)

A set of 5 integers has a mean of 10 and a median of 10. If the absolute deviation of each integer from the mean is at most 3, what is the minimum possible value of the smallest integer in the set?

(A) 5
(B) 6
(C) 7
(D) 8
(E) 9

**Answer:** (C) 7
**Distractor Analysis:**
- (A) 5: Student assumes the deviation limits can be exceeded or ignores the bound.
- (D) 8: Student makes a calculation error in constructing the extreme set.

**Solution:**
1. Let the 5 integers be $x_1 \leq x_2 \leq x_3 \leq x_4 \leq x_5$.
2. We are given:
   - Mean $= 10 \implies \sum x_i = 50$
   - Median $x_3 = 10$
3. The absolute deviation of each integer from the mean is at most 3:
   $$|x_i - 10| \leq 3 \implies 7 \leq x_i \leq 13 \text{ for all } i$$
4. Therefore, the minimum possible value of any element, including the smallest integer $x_1$, is 7.
5. Check if a valid set can be constructed with $x_1 = 7$:
   - Let $x_1 = 7$ and $x_3 = 10$.
   - The sum of the remaining elements is:
     $$x_2 + x_4 + x_5 = 50 - 17 = 33$$
   - Since $x_1 \leq x_2 \leq x_3$, we must have $7 \leq x_2 \leq 10$.
   - Since $x_3 \leq x_4 \leq x_5 \leq 13$, we must have $10 \leq x_4 \leq x_5 \leq 13$.
   - Choose the maximum values for $x_4$ and $x_5$ to minimize $x_2$:
     - Let $x_4 = 13$ and $x_5 = 13$.
     - Then $x_2 = 33 - 26 = 7$.
   - The resulting set is $\{7, 7, 10, 13, 13\}$.
   - Verify: Mean = $\frac{7+7+10+13+13}{5} = 10$, Median = 10, bounds are respected.
6. The minimum possible value of the smallest element is 7.

**Concepts Tested:** Statistics (mean, median, absolute deviation), Inequalities, Sets
**Reasoning Pattern:** Constructing extreme cases by shifting distribution weights to their boundaries.
**Why This Is Elite:** Integrates absolute deviation inequalities with mean/median equations, requiring the student to prove feasibility of the boundary value.

---

## Data Interpretation Set (Questions 17–20)

### Data Description

This data set represents a study of 200 students analyzing the relationship between hours studied and exam performance.

#### Frequency Table: Distribution of Hours Studied

| Hours Studied | Number of Students |
|---|---|
| 0–5 hours | 40 |
| 6–10 hours | 60 |
| 11–15 hours | 70 |
| 16–20 hours | 30 |
| **Total** | **200** |

#### Cross-Table: Exam Status by Study Group

| Study Group | Passed Exam (Score ≥ 70) | Failed Exam (Score < 70) | Total |
|---|---|---|---|
| Group X (0–10 hours) | 30 | 70 | 100 |
| Group Y (11–20 hours) | 90 | 10 | 100 |
| **Total** | **120** | **80** | **200** |

*Note: The scatter plot (not pictured) shows a general positive correlation between hours studied and exam scores.*

---

**Question 17** | Type: Single Choice | Elite (168-170) | DI

What is the probability that a randomly selected student passed the exam, given that they studied for 10 hours or less?

(A) 0.15
(B) 0.30
(C) 0.45
(D) 0.60
(E) 0.75

**Answer:** (B) 0.30
**Distractor Analysis:**
- (A) 0.15: Student uses the wrong denominator (total population).
- (D) 0.60: Student calculates the percentage of passing students who are in Group X.

**Solution:**
1. The condition is "studied for 10 hours or less", which corresponds to Group X.
2. From the cross-table, the total number of students in Group X is 100.
3. The number of students in Group X who passed the exam is 30.
4. Conditional Probability = $\frac{30}{100} = 0.30$.

**Concepts Tested:** Data Interpretation, Probability (conditional)
**Reasoning Pattern:** Extracting subset counts from a cross-table to evaluate conditional events.
**Why This Is Elite:** Focuses on extracting correct row-versus-column base rates from a multi-dimensional table.

---

**Question 18** | Type: Numeric Entry | Elite (168-170) | DI

What percent of all students who failed the exam were in Group Y?

[Numeric Entry]
___

**Answer:** 12.5
**Distractor Analysis:**
- 10: Student confuses the count (10) with the percentage (12.5%).
- 5: Student divides by 200 instead of 80.

**Solution:**
1. Total number of students who failed the exam is 80 (from the total of the "Failed Exam" column).
2. The number of students in Group Y who failed the exam is 10.
3. Percentage = $\frac{10}{80} \times 100\% = 12.5\%$.

**Concepts Tested:** Data Interpretation, Percentages
**Reasoning Pattern:** Performing percentage calculations using column totals as the base rate.
**Why This Is Elite:** Evaluates a student's ability to avoid base rate neglect under multiple overlapping groups.

---

**Question 19** | Type: Multiple Answer | Elite (168-170) | DI

Which of the following statements can be inferred from the data?

[Select ALL that apply]

(A) There is a positive correlation between hours studied and exam scores.
(B) A student who studies for 15 hours is guaranteed to pass the exam.
(C) More than 70% of the students who passed the exam studied for more than 10 hours.

**Answer:** (A) and (C)
**Distractor Analysis:**
- (B) selected: Student commits a generalization error, assuming a correlation ensures individual certainty.

**Solution:**
- **(A)**: The positive correlation is stated in the description of the scatter plot. True.
- **(B)**: Group Y (11–20 hours) has 10 students who failed the exam. Thus, studying for 15 hours does not guarantee a pass. False.
- **(C)**: Total passed = 120. Those who studied >10 hours (Group Y) who passed = 90.
  - Percentage = $\frac{90}{120} \times 100\% = 75\%$. Since $75\% > 70\%$, this is True.

**Concepts Tested:** Data Interpretation, Percentages, Statistics (correlation vs. causation)
**Reasoning Pattern:** Synthesizing graphical descriptions and table aggregates to evaluate statements.
**Why This Is Elite:** Tests qualitative understanding of statistics (correlation vs. absolute guarantees) combined with exact percentage calculations.

---

**Question 20** | Type: Quantitative Comparison | Elite (168-170) | DI

Quantity A: The percentage of students in Group X who failed the exam

Quantity B: The percentage of all 200 students who studied for 5 hours or less

(A) Quantity A is greater
(B) Quantity B is greater
(C) The two quantities are equal
(D) The relationship cannot be determined from the information given

**Answer:** (A)
**Distractor Analysis:**
- (C): Student assumes they are equal because they are both subgroups.
- (B): Student miscalculates the base for Quantity B.

**Solution:**
1. Quantity A: Percentage of students in Group X who failed = $\frac{70}{100} \times 100\% = 70\%$.
2. Quantity B: Percentage of all 200 students who studied for 5 hours or less = $\frac{40}{200} \times 100\% = 20\%$.
3. Since $70\% > 20\%$, Quantity A is greater.

**Concepts Tested:** Data Interpretation, Percentages, Quantitative Comparison
**Reasoning Pattern:** Comparing percentages derived from different base numbers.
**Why This Is Elite:** Requires extracting figures across two different tables (frequency and cross-tables) and comparing their percentages.

---

*End of 20 Questions*
