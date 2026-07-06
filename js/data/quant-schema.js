/* ==========================================================================
   quant-schema.js — shared builders for the Advanced GRE Quant + Logic banks.
   MUST load before the quant/syllogism data files. Produces question objects
   in the exact shape the existing Practice engine consumes, so the same quiz
   runner powers vocabulary, quant and logic with no duplicated engine code.

   Question object: { cat, prompt(html), opts?, correct?, multi?, numeric?,
                      unit?, numericTol?, qc?, explain:{main,faster,trick,trap,mistake,alt} }
   ========================================================================== */

"use strict";

window.QUANT = window.QUANT || {};

/* Single choice.  opts = [{t:"html", why:"why wrong"}...]  (correct.why optional) */
function SC(cat, prompt, opts, correct, explain){
  return { cat, prompt, opts: opts.map(o=>({html:o.t, why:o.why||null})), correct, explain };
}

/* Multiple choice (select all).  correctArr = array of correct indices. */
function MC(cat, prompt, opts, correctArr, explain){
  return { cat, prompt, opts: opts.map(o=>({html:o.t, why:o.why||null})),
           multi: correctArr.slice().sort((a,b)=>a-b), correct:-1, explain };
}

/* Numeric entry.  answer = number; extra = {unit, tol}. */
function NE(cat, prompt, answer, explain, extra){
  extra = extra || {};
  return { cat, prompt, numeric: answer, unit: extra.unit||null,
           numericTol: extra.tol!=null?extra.tol:0.001, explain };
}

/* Quantitative Comparison — the four fixed ETS options; correct = 0..3. */
const QC_OPTS = [
  { html:"Quantity A is greater" },
  { html:"Quantity B is greater" },
  { html:"The two quantities are equal" },
  { html:"The relationship cannot be determined from the information given" }
];
function QC(cat, prompt, correct, explain){
  return { cat, prompt, opts: QC_OPTS.map(o=>({html:o.html, why:null})), correct, explain, qc:true };
}

/* Small helpers used inside prompts/lessons. */
function qcStem(a, b){                       // renders the Quantity A / Quantity B block
  return `<div class="qc-stem"><div class="qc-col"><span class="qc-tag">Quantity A</span>${a}</div>
          <div class="qc-col"><span class="qc-tag">Quantity B</span>${b}</div></div>`;
}
