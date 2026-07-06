/* ==========================================================================
   syllogisms.js — GRE Logical Reasoning — Syllogisms (Verbal Reasoning).
   Lessons + question bank (basic → 170). Reuses the shared quiz engine and
   the SC()/MC() builders from quant-schema.js.
   ========================================================================== */

"use strict";

/* small helper: a boxed "diagram" line (set notation / truth flow) */
function dia(s){ return `<div class="logic-dia">${s}</div>`; }

window.SYLLOGISM = {
  id:"syllogism",
  title:"GRE Logical Reasoning — Syllogisms",
  icon:"git-branch",
  blurb:"Deduce only what the premises force. Quantifiers, negation, contrapositives, necessary vs. sufficient conditions and multi-premise chains — with a proof, a diagram, the trap and a shortcut for every item.",

  /* ---------------------------------------------------------------- lessons */
  lessons:[
    { id:"quantifiers", title:"Quantifiers & Statement Types", minutes:7, html:`
      <p>Four statement shapes cover almost every syllogism. Read them as relationships between <b>categories</b> (sets), not as facts about the world.</p>
      <table class="data-table"><thead><tr><th>Statement</th><th>Set meaning</th><th>Picture</th></tr></thead><tbody>
        <tr><td><b>All A are B</b></td><td>A ⊆ B</td><td>circle A inside circle B</td></tr>
        <tr><td><b>No A are B</b></td><td>A ∩ B = ∅</td><td>two separate circles</td></tr>
        <tr><td><b>Some A are B</b></td><td>A ∩ B ≠ ∅</td><td>circles overlap</td></tr>
        <tr><td><b>Some A are not B</b></td><td>A has a part outside B</td><td>overlap with a tail outside</td></tr>
      </tbody></table>
      <div class="callout"><b>Conversion rule.</b> "Some A are B" ⟺ "Some B are A" (overlap is symmetric). But "All A are B" does <b>not</b> give "All B are A" — that reversal (the <i>converse</i>) is the single most common syllogism error.</div>
      <div class="callout warn"><b>Use the premises only.</b> Real-world truth is irrelevant. If the premises don't force a conclusion, the answer is "cannot be determined," even when the conclusion happens to be true in life.</div>` },

    { id:"negation", title:"Negation of Quantifiers", minutes:5, html:`
      <p>Negating a quantified statement flips the quantifier and negates the predicate:</p>
      <div class="formula">not (All A are B) = Some A are <b>not</b> B</div>
      <div class="formula">not (Some A are B) = No A are B</div>
      <div class="callout"><b>The classic slip.</b> The negation of "All students passed" is <b>"at least one student did not pass"</b> — <i>not</i> "no students passed." "None passed" is the <i>contrary</i>: it is stronger and need not be true.</div>` },

    { id:"conditional", title:"Conditionals, Contrapositive & Necessary vs. Sufficient", minutes:8, html:`
      <p>A conditional "If P then Q" (P → Q) says P is <b>sufficient</b> for Q, and Q is <b>necessary</b> for P. From it you may validly derive exactly one other statement — its <b>contrapositive</b>:</p>
      <div class="formula">P → Q &nbsp;≡&nbsp; ¬Q → ¬P</div>
      <table class="data-table"><thead><tr><th>Form</th><th>Statement</th><th>Valid?</th></tr></thead><tbody>
        <tr><td>Original</td><td>P → Q</td><td>given</td></tr>
        <tr><td>Contrapositive</td><td>¬Q → ¬P</td><td><b>Yes</b> — always equivalent</td></tr>
        <tr><td>Converse</td><td>Q → P</td><td>No — not implied</td></tr>
        <tr><td>Inverse</td><td>¬P → ¬Q</td><td>No — not implied</td></tr>
      </tbody></table>
      <ul class="lesson-list">
        <li><b>Modus ponens:</b> P → Q and P, therefore Q.</li>
        <li><b>Modus tollens:</b> P → Q and ¬Q, therefore ¬P.</li>
        <li><b>"Only A are B"</b> means B → A (all B are A) — the "only" flips the direction.</li>
      </ul>
      <div class="callout"><b>Necessary ≠ sufficient.</b> "Being 18 is necessary to vote" gives voter → 18. It does <b>not</b> give 18 → voter; a necessary condition can hold while the outcome fails.</div>` },

    { id:"chains", title:"Multi-Premise Chains", minutes:7, html:`
      <p>Chains link conditionals or category statements end to end. Line them up so each conclusion feeds the next premise.</p>
      <div class="formula">P → Q, &nbsp; Q → R, &nbsp; R → S &nbsp;⟹&nbsp; P → S</div>
      <p>The same chaining runs <b>backwards</b> through contrapositives: from ¬S you get ¬R, then ¬Q, then ¬P.</p>
      <div class="callout warn"><b>Two "some" statements chain to nothing.</b> "Some A are B" and "Some B are C" do <b>not</b> give "Some A are C" — the B's overlapping A may be entirely different from the B's overlapping C.</div>
      <div class="callout"><b>Disjunctive syllogism.</b> From "X is P or Q" and "X is not Q," conclude "X is P." Eliminate the impossible option.</div>` }
  ],

  /* -------------------------------------------------------------- questions */
  questions:[
    SC("Syllogism · Transitivity · Basic",
      `All poets are dreamers. All dreamers are idealists. Which of the following <b>must</b> be true?`,
      [{t:"All poets are idealists"},
       {t:"All idealists are poets", why:"This reverses 'all' (the converse) — being an idealist doesn't force being a poet."},
       {t:"No idealists are dreamers", why:"Contradicts the second premise, which places dreamers inside idealists."},
       {t:"Some idealists are not dreamers", why:"Possible, but not forced — the premises don't require idealists beyond the dreamers."}],
      0,
      { main:`Nested categories chain directly.${dia("poets ⊆ dreamers ⊆ idealists ⟹ poets ⊆ idealists")}Every poet is a dreamer, and every dreamer is an idealist, so every poet is an idealist.`,
        trick:`"All A are B, all B are C" ⟹ "All A are C." Chain the containments.`,
        trap:`Reversing an "all" statement — the converse ("all idealists are poets") is not implied.` }),

    SC("Syllogism · Modus Tollens · Basic",
      `If it rains, the match is cancelled. The match was <b>not</b> cancelled. What follows?`,
      [{t:"It did not rain"},
       {t:"It rained", why:"If it had rained the match would be cancelled — but it wasn't, so this is impossible."},
       {t:"The match was cancelled for another reason", why:"The match was not cancelled at all; this misreads the premise."},
       {t:"Nothing can be concluded", why:"Modus tollens gives a definite conclusion from 'not cancelled'."}],
      0,
      { main:`Apply the contrapositive.${dia("rain → cancelled;&nbsp; ¬cancelled → ¬rain")}Since the match was not cancelled, it did not rain (modus tollens).`,
        trick:`Denying the result (¬Q) lets you deny the cause (¬P). That's the contrapositive.`,
        trap:`Confusing this with the converse/inverse — you can only fire the rule backward from ¬Q, never from ¬P.` }),

    SC("Syllogism · Affirming the Consequent · Intermediate",
      `Every number divisible by 4 is even. A certain number is even. Which must be true?`,
      [{t:"Cannot be determined from the information given"},
       {t:"The number is divisible by 4", why:"This is the converse; 6 is even but not divisible by 4."},
       {t:"The number is not divisible by 4", why:"Also not forced — 8 is even and divisible by 4."},
       {t:"The number is odd", why:"Directly contradicts the given fact that the number is even."}],
      0,
      { main:`The rule runs divisible-by-4 → even, not the reverse.${dia("{÷4} ⊆ {even}, but {even} ⊄ {÷4}")}Knowing a number is even places it in the larger set; it may or may not sit in the ÷4 part (6 vs. 8).`,
        trick:`You may fire a conditional only forward from its trigger, or backward from the negated result — never from the result itself.`,
        trap:`Affirming the consequent: "even, therefore divisible by 4" is invalid.` }),

    MC("Syllogism · Necessary vs. Sufficient · Intermediate",
      `Being at least 18 years old is <b>necessary but not sufficient</b> to vote in a certain country. <i>Select all statements that must be true.</i>`,
      [{t:"Everyone who votes is at least 18"},
       {t:"Every 18-year-old is allowed to vote", why:"That would make 18 <i>sufficient</i>, which the premise explicitly denies."},
       {t:"At least one 18-year-old is not allowed to vote"},
       {t:"No one under 18 votes"}],
      [0,2,3],
      { main:`"Necessary" gives voter → (age ≥ 18).${dia("vote → age ≥ 18&nbsp;&nbsp;(contrapositive: age &lt; 18 → ¬vote)")}So everyone who votes is ≥ 18 (statement 1) and no one under 18 votes (statement 4, the contrapositive). "Not sufficient" means the implication 18 → vote fails, so some 18-year-old cannot vote (statement 3). Statement 2 asserts sufficiency and is false.`,
        trick:`Necessary → the arrow points from the outcome to the condition. "Not sufficient" guarantees a counterexample exists.`,
        trap:`Reading a necessary condition as if it were also sufficient.` }),

    SC("Syllogism · All + No · Advanced",
      `All robins are birds. No birds are reptiles. Which conclusion is valid?`,
      [{t:"No robins are reptiles"},
       {t:"Some robins are reptiles", why:"Contradicts the chain; robins sit inside birds, which are disjoint from reptiles."},
       {t:"All reptiles are birds", why:"Reverses 'no birds are reptiles' into a false containment."},
       {t:"Some reptiles are robins", why:"'Some' overlap is impossible when the categories are disjoint."}],
      0,
      { main:`Place robins inside birds, and birds apart from reptiles.${dia("robins ⊆ birds,&nbsp; birds ∩ reptiles = ∅ ⟹ robins ∩ reptiles = ∅")}Anything inside a set disjoint from reptiles is itself disjoint from reptiles.`,
        trick:`If A ⊆ B and B is separate from C, then A is separate from C.`,
        trap:`Looking for an overlap that the "No birds are reptiles" premise has already forbidden.` }),

    SC("Syllogism · Some + All · Advanced",
      `Some artists are engineers. All engineers are logical. What must be true?`,
      [{t:"Some artists are logical"},
       {t:"All artists are logical", why:"Only <i>some</i> artists are known to be engineers; the rest are unconstrained."},
       {t:"All logical people are artists", why:"Reverses the containment; logical people needn't be artists."},
       {t:"Some artists are not logical", why:"Not forced — nothing places any artist outside the logical set."}],
      0,
      { main:`Take an artist who is an engineer; engineers are logical, so that person is logical too.${dia("∃ x ∈ artists ∩ engineers;&nbsp; engineers ⊆ logical ⟹ x ∈ artists ∩ logical")}Hence some artists are logical.`,
        trick:`A "some" overlap survives when you push one category into a larger one.`,
        trap:`Upgrading "some" to "all" — only the artist-engineers are pinned down.` }),

    SC("Syllogism · Two 'Some' (invalid) · Advanced",
      `Some doctors are cyclists. Some cyclists are novelists. Which conclusion is valid?`,
      [{t:"No valid conclusion can be drawn"},
       {t:"Some doctors are novelists", why:"The classic trap: the cyclists who are doctors may be different people from the cyclists who are novelists."},
       {t:"All doctors are novelists", why:"Nothing forces any containment at all here."},
       {t:"No doctors are novelists", why:"Also unforced — they might overlap or not."}],
      0,
      { main:`Two overlaps that share the <i>middle</i> term needn't share each other.${dia("doctors ∩ cyclists ≠ ∅ and cyclists ∩ novelists ≠ ∅ ⇏ doctors ∩ novelists ≠ ∅")}The doctor-cyclists and the novelist-cyclists can be entirely separate cyclists, so nothing links doctors to novelists.`,
        trick:`Two "some" premises never combine into a valid conclusion.`,
        trap:`Chaining "some…some…" as if it were transitive like "all…all."` }),

    MC("Syllogism · Valid conversions · 170-Level",
      `Given: "All engineers are logical" and "Some logical people are impatient." <i>Select every statement that must be true.</i>`,
      [{t:"Some impatient people are logical"},
       {t:"All engineers are logical"},
       {t:"Some engineers are impatient", why:"The impatient logical people needn't be among the engineers — invalid."},
       {t:"All logical people are engineers", why:"Reverses the first premise; the converse of 'all' is not valid."}],
      [0,1],
      { main:`"Some logical are impatient" converts to "some impatient are logical" (statement 1). The premise "all engineers are logical" is given, hence true (statement 2).${dia("engineers ⊆ logical;&nbsp; logical ∩ impatient ≠ ∅")}But the overlap of logical-and-impatient may miss the engineer part entirely, so statement 3 fails; statement 4 is the invalid converse.`,
        trick:`"Some" statements convert freely; "all" statements never do.`,
        trap:`Assuming the impatient logicals fall inside the engineers.` }),

    SC("Syllogism · Backward chain · 170-Level",
      `Suppose: If P then Q; if Q then R; if R then S. It is known that S is false. What follows?`,
      [{t:"P is false"},
       {t:"Q is true", why:"If Q were true then R and S would follow, but S is false."},
       {t:"R is true", why:"R would force S, contradicting that S is false."},
       {t:"Nothing can be concluded", why:"The contrapositive chain gives a definite result."}],
      0,
      { main:`Run the contrapositives backward.${dia("¬S → ¬R → ¬Q → ¬P")}Since S is false, R is false, so Q is false, so P is false.`,
        trick:`A forward chain P→Q→R→S runs backward as ¬S→¬R→¬Q→¬P.`,
        trap:`Trying to conclude something positive — a false endpoint propagates falsity, not truth.` }),

    SC("Syllogism · Negating a quantifier · Intermediate",
      `Which statement is the correct negation of "All members attended the meeting"?`,
      [{t:"At least one member did not attend"},
       {t:"No member attended", why:"That is the contrary — much stronger than required, and it need not be true."},
       {t:"All members failed to attend", why:"Same over-strong error as 'no member attended.'"},
       {t:"Most members did not attend", why:"'Most' is a quantity claim the negation doesn't make."}],
      0,
      { main:`Negating a universal flips it to an existential.${dia("¬(All A are B) = Some A are not B")}"All attended" is false exactly when at least one member did not attend.`,
        trick:`not-All → Some-not; not-Some → None. Flip the quantifier, negate the predicate.`,
        trap:`Jumping from "not all attended" to "none attended."` }),

    SC("Syllogism · 'Only' reversal · Advanced",
      `"Only members may enter the club." Which statement is logically equivalent?`,
      [{t:"Anyone who enters the club is a member"},
       {t:"Every member enters the club", why:"'Only members may enter' permits entry to members; it doesn't require them to enter."},
       {t:"Non-members may enter if accompanied", why:"Adds a condition found nowhere in the statement."},
       {t:"Members may not enter", why:"Directly contradicts the statement."}],
      0,
      { main:`"Only A are B" reverses to "all B are A."${dia("enter → member&nbsp;&nbsp;(only members may enter)")}So anyone who enters must be a member.`,
        trick:`"Only" flips the arrow: "only members may enter" = enter → member, not member → enter.`,
        trap:`Reading "only members may enter" as "all members enter" (the converse).` }),

    MC("Syllogism · Biconditional · 170-Level",
      `"A student graduates <b>if and only if</b> the student passes all exams." <i>Select every statement that must be true.</i>`,
      [{t:"If a student graduates, the student passed all exams"},
       {t:"If a student passed all exams, the student graduates"},
       {t:"If a student did not graduate, the student failed at least one exam"},
       {t:"A student who fails an exam can still graduate", why:"The biconditional makes passing all exams necessary for graduation — failing one blocks it."}],
      [0,1,2],
      { main:`An "if and only if" carries both arrows and both contrapositives.${dia("graduate ↔ pass-all;&nbsp; ¬graduate ↔ ¬pass-all")}Statements 1–3 are the two directions and one contrapositive; statement 4 contradicts the necessity of passing all exams.`,
        trick:`"Iff" = the conditional both ways, so all four of {→, ←, and their contrapositives} hold.`,
        trap:`Allowing a graduate to have failed an exam — the biconditional forbids it.` }),

    SC("Syllogism · Premises only · Basic",
      `No cats are dogs. All dogs are mammals. What can be concluded about cats and mammals?`,
      [{t:"Nothing can be concluded from these premises"},
       {t:"All cats are mammals", why:"True in real life, but the premises don't force it — that's outside knowledge."},
       {t:"No cats are mammals", why:"Unsupported; the premises say nothing placing cats outside mammals."},
       {t:"Some cats are mammals", why:"Also unsupported by the premises alone."}],
      0,
      { main:`The premises link dogs to mammals and separate cats from dogs, but never connect cats to mammals.${dia("cats ∩ dogs = ∅,&nbsp; dogs ⊆ mammals ⇏ any cat–mammal relation")}So the cat–mammal relationship is undetermined by these premises.`,
        trick:`Track only the links the premises actually draw; a missing link means "cannot be determined."`,
        trap:`Importing the real-world fact that cats are mammals — syllogisms use the premises alone.` }),

    SC("Syllogism · Modus Ponens · Basic",
      `If a figure is a square, then it has four equal sides. Figure F is a square. What follows?`,
      [{t:"F has four equal sides"},
       {t:"F is a rectangle but not a square", why:"Contradicts the given that F is a square."},
       {t:"Any figure with four equal sides is a square", why:"The converse — a rhombus has four equal sides without being a square."},
       {t:"Nothing follows", why:"Modus ponens yields a direct conclusion."}],
      0,
      { main:`Fire the rule forward from its trigger.${dia("square → four equal sides;&nbsp; F is a square ⟹ F has four equal sides")}`,
        trick:`Trigger present ⟹ result follows (modus ponens).`,
        trap:`Sliding into the converse ("four equal sides ⟹ square"), which is false.` }),

    SC("Syllogism · Disjunctive · 170-Level",
      `Every book on the shelf is either fiction or reference. No reference book is on loan. Book X is on the shelf and is on loan. What must be true of X?`,
      [{t:"X is fiction"},
       {t:"X is a reference book", why:"Reference books are never on loan, but X is on loan — so X can't be reference."},
       {t:"X is not on the shelf", why:"Contradicts the given that X is on the shelf."},
       {t:"Cannot be determined", why:"Eliminating 'reference' leaves fiction as the forced conclusion."}],
      0,
      { main:`X is on the shelf, so X is fiction or reference. X is on loan, and no reference book is on loan, so X is not reference.${dia("(fiction ∨ reference) ∧ ¬reference ⟹ fiction")}Therefore X is fiction (disjunctive syllogism).`,
        trick:`Two claims, one eliminates a disjunct — keep the survivor.`,
        trap:`Failing to combine both premises; each alone is insufficient, together they pin X down.` }),

    MC("Syllogism · Conditional consequences · Advanced",
      `"If a candidate is hired, then the candidate passed the interview." <i>Select every statement that must be true.</i>`,
      [{t:"A candidate who did not pass the interview was not hired"},
       {t:"A candidate who passed the interview was hired", why:"The converse — passing doesn't guarantee being hired."},
       {t:"Everyone who was hired passed the interview"},
       {t:"Some candidates who passed were not hired", why:"Possible, but not forced; perhaps everyone who passed was hired."}],
      [0,2],
      { main:`A conditional gives you itself and its contrapositive, nothing more.${dia("hired → passed;&nbsp; contrapositive: ¬passed → ¬hired")}Statement 1 is the contrapositive; statement 3 restates the rule. The converse (2) and the existential (4) are not guaranteed.`,
        trick:`From one conditional, only the statement itself and its contrapositive are safe.`,
        trap:`Treating the converse ("passed ⟹ hired") as if it followed.` })
  ]
};
