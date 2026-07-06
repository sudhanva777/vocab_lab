/* ==========================================================================
   schema.js — word-entry factory. MUST load before words-01.js … words-10.js,
   which call W() at load time. storage.js (loaded after the data) builds the
   flat index from window.VOCAB.
   ========================================================================== */

"use strict";

window.VOCAB = window.VOCAB || {};

/**
 * Compact word entry factory used by the data files.
 * @param w   word            @param p    pronunciation ("uh-BAYT")
 * @param pos part of speech  @param m    simple meaning
 * @param adv advanced meaning ("" = reuse simple)
 * @param x   everyday example sentence
 * @param g   GRE-style example sentence
 * @param t   memory trick
 * @param s   synonyms  "a|b|c"      @param a antonyms "x|y"
 * @param f   word family "abatement (n.)|..." ("" = none)
 * @param d   difficulty 1–5         @param fr exam frequency 1–5
 */
function W(w,p,pos,m,adv,x,g,t,s,a,f,d,fr){
  return {w,p,pos,m,adv:adv||m,x,g,t,
    s:s?s.split("|"):[], a:a?a.split("|"):[], f:f?f.split("|"):[], d,fr};
}
