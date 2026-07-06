/* ==========================================================================
   generators.js — builds every question object consumed by the quiz engine.

   Question shape:
   { cat:'Synonym', prompt:'html', opts:[{html,word?}], correct:idx,
     wordId, explain:{main, whyWrong:[...per option or null]}, multi?:[idx..] }
   ========================================================================== */

"use strict";

/* pick n distractor words: same level pool preferred, similar POS when possible */
function distractors(word, pool, n){
  const same = pool.filter(w=>w.id!==word.id && w.pos===word.pos);
  const rest = pool.filter(w=>w.id!==word.id && w.pos!==word.pos);
  return sample(same, n).concat(sample(rest, Math.max(0,n-Math.min(n,same.length)))).slice(0,n);
}

/* wrap options + correct answer into shuffled quiz question */
function buildQ(cat, prompt, correctOpt, wrongOpts, wordId, explain){
  const opts = shuffle([{...correctOpt,ok:true}, ...wrongOpts]);
  return {cat, prompt, opts, correct:opts.findIndex(o=>o.ok), wordId, explain};
}

/* ---------- individual question builders ---------- */

function qMeaning(word, pool){                       // word -> pick the meaning
  const wrong = distractors(word,pool,3);
  return buildQ("Meaning Recognition",
    `What does <span class="qword">${esc(word.w)}</span> mean?`,
    {html:esc(word.m)},
    wrong.map(w=>({html:esc(w.m), why:`This is the meaning of "<b>${esc(w.w)}</b>", not "${esc(word.w)}".`})),
    word.id,
    {main:`<b>${esc(word.w)}</b> (${esc(word.pos)}) means: <b>${esc(word.m)}</b>. ${esc(word.t)}`});
}

function qReverse(word, pool){                       // meaning -> pick the word
  const wrong = distractors(word,pool,3);
  return buildQ("Word Recognition",
    `Which word means: “${esc(word.m)}”?`,
    {html:`<b>${esc(word.w)}</b>`},
    wrong.map(w=>({html:`<b>${esc(w.w)}</b>`, why:`"<b>${esc(w.w)}</b>" means: ${esc(w.m)}.`})),
    word.id,
    {main:`<b>${esc(word.w)}</b> = ${esc(word.m)}. Example: <i>${esc(word.x)}</i>`});
}

function qSynonym(word, pool){
  if(!word.s.length) return null;
  const syn = word.s[Math.floor(Math.random()*word.s.length)];
  const wrong = distractors(word,pool,3)
    .map(w=>({html:esc(w.s[0]||w.w), why:`"${esc(w.s[0]||w.w)}" relates to "<b>${esc(w.w)}</b>" (${esc(w.m)}) — a different idea.`}));
  return buildQ("Synonym",
    `Choose the closest <b>synonym</b> of <span class="qword">${esc(word.w)}</span>.`,
    {html:esc(syn)}, wrong, word.id,
    {main:`<b>${esc(word.w)}</b> means "${esc(word.m)}" — closest match: <b>${esc(syn)}</b>. Full synonym set: ${word.s.map(esc).join(", ")}.`});
}

function qAntonym(word, pool){
  if(!word.a.length) return null;
  const ant = word.a[Math.floor(Math.random()*word.a.length)];
  const wrong = [
    {html:esc(word.s[0]||word.m.split(" ").slice(0,2).join(" ")), why:`That is a <b>synonym</b> of "${esc(word.w)}" — the same meaning, not the opposite.`},
    ...distractors(word,pool,2).map(w=>({html:esc(w.a[0]||w.w), why:`That word is unrelated to "${esc(word.w)}" — it belongs with "<b>${esc(w.w)}</b>".`}))
  ];
  return buildQ("Antonym",
    `Choose the best <b>antonym</b> (opposite) of <span class="qword">${esc(word.w)}</span>.`,
    {html:esc(ant)}, wrong, word.id,
    {main:`<b>${esc(word.w)}</b> = ${esc(word.m)}, so its opposite is <b>${esc(ant)}</b>.`});
}

function qUsage(word, pool){                          // choose the sentence that uses the word correctly
  const wrong = distractors(word,pool,3).map(w=>{
    // swap the target word into another word's sentence -> semantically wrong usage
    const bad = w.x.replace(new RegExp(w.w,"i"), word.w);
    return {html:esc(bad), why:`This sentence needs "<b>${esc(w.w)}</b>" (${esc(w.m)}) — "${esc(word.w)}" doesn't fit the meaning.`};
  });
  return buildQ("Word Usage",
    `In which sentence is <span class="qword">${esc(word.w)}</span> used <b>correctly</b>?`,
    {html:esc(word.x)}, wrong, word.id,
    {main:`"${esc(word.w)}" means <b>${esc(word.m)}</b>, which only makes sense in the correct sentence.`});
}

function qContext(word, pool){                        // simple context clue
  const wrong = distractors(word,pool,3);
  return buildQ("Context",
    `“${esc(word.g)}”<br><br>In this sentence, <span class="qword">${esc(word.w)}</span> most nearly means…`,
    {html:esc(word.m)},
    wrong.map(w=>({html:esc(w.m), why:`That's the meaning of "<b>${esc(w.w)}</b>". The sentence context points to "${esc(word.m)}".`})),
    word.id,
    {main:`Context clue: the sentence only works if <b>${esc(word.w)}</b> means "<b>${esc(word.m)}</b>". ${esc(word.t)}`});
}

/* ---------- checkpoint quiz: ~20 questions over a 20-word slice ---------- */
function buildCheckpointQuiz(levelN, part){          // part: 0..4 (words 1-20, 21-40 …)
  const words = LEVELS[levelN-1].words.slice(part*20, part*20+20);
  const pool = LEVELS[levelN-1].words;
  const makers=[qMeaning,qReverse,qSynonym,qAntonym,qUsage,qContext];
  const qs=[];
  shuffle(words).forEach((w,i)=>{
    let q=null, tries=0;
    while(!q && tries<4){ q = makers[(i+tries)%makers.length](w,pool); tries++; }
    if(q) qs.push(q);
  });
  return shuffle(qs).slice(0,20);
}

/* ---------- sentence completion: fill-in-the-blank at GRE difficulty ---------- */
function buildSentenceSet(levelN, half){             // half: 0 (words 1-50) or 1 (51-100)
  const words = LEVELS[levelN-1].words.slice(half*50, half*50+50);
  const pool = LEVELS[levelN-1].words;
  return shuffle(words).map(word=>{
    const sentence = word.g || word.x;
    const rx = new RegExp(word.w.replace(/[ye]$/,"")+"\\w*","i");   // catch inflections (abate/abating, mollify/mollified)
    const blanked = rx.test(sentence)
      ? sentence.replace(rx,'<span class="blank">&nbsp;</span>')
      : sentence+' — the missing word is <span class="blank">&nbsp;</span>';
    const wrong = distractors(word,pool,3).map(w=>({
      html:`<b>${esc(w.w)}</b>`,
      why:`<b>${esc(w.w)}</b> means "${esc(w.m)}" — it clashes with the logic of the sentence.`}));
    return buildQ("Sentence Completion",
      blanked+`<br><span style="font-size:12px;color:var(--text-faint);font-weight:600">Select the word that best completes the sentence.</span>`,
      {html:`<b>${esc(word.w)}</b>`}, wrong, word.id,
      {main:`The sentence needs a word meaning "<b>${esc(word.m)}</b>" — that is exactly <b>${esc(word.w)}</b> (${esc(word.pos)}). Full sentence: <i>${esc(sentence)}</i>`});
  });
}

/* ---------- passage question supplement: vocabulary-in-context ---------- */
function buildPassageVocabQs(passage, levelN){
  const pool = LEVELS[levelN-1].words;
  const text = passage.text.replace(/<[^>]+>/g," ");
  const found = pool.filter(w=>new RegExp("\\b"+w.w.slice(0,Math.max(4,w.w.length-2)),"i").test(text));
  return sample(found, Math.min(found.length, 38)).map(word=>{
    // grab the sentence from the passage containing the word
    const sentences = text.split(/(?<=[.!?])\s+/);
    const hit = sentences.find(s=>new RegExp("\\b"+word.w.slice(0,Math.max(4,word.w.length-2)),"i").test(s)) || word.g;
    const wrong = distractors(word,pool,3);
    return buildQ("Vocabulary in Context",
      `“…${esc(hit.trim())}…”<br><br>As used in the passage, <span class="qword">${esc(word.w)}</span> most nearly means:`,
      {html:esc(word.m)},
      wrong.map(w=>({html:esc(w.m), why:`That is the meaning of "<b>${esc(w.w)}</b>" — the passage context doesn't support it here.`})),
      word.id,
      {main:`In this sentence, <b>${esc(word.w)}</b> carries its core meaning: "<b>${esc(word.m)}</b>". ${esc(word.t)}`});
  });
}

/* convert a hand-authored passage question (from passages.js) to engine format */
function passageQ(raw){
  return {
    cat:raw.cat, prompt:raw.q,
    opts:raw.o.map((txt,i)=>({html:txt, why:raw.why[i]||null, ok:Array.isArray(raw.c)?raw.c.includes(i):i===raw.c})),
    correct:Array.isArray(raw.c)?-1:raw.c,
    multi:Array.isArray(raw.c)?raw.c:null,
    wordId:null,
    explain:{main:raw.ex}
  };
}

/* full passage question set: authored + generated vocab-in-context (~50) */
function buildPassageQuiz(levelN){
  const p = PASSAGES[levelN-1];
  const authored = p.questions.map(passageQ);
  const vocab = buildPassageVocabQs(p, levelN);
  return authored.concat(shuffle(vocab)).slice(0, 50);
}

/* ---------- level test: the full mixed exam after 100 words ---------- */
function buildLevelTest(levelN){
  const pool = LEVELS[levelN-1].words;
  const words = shuffle(pool);
  const qs=[];
  const makers=[qMeaning,qReverse,qSynonym,qAntonym,qUsage,qContext];
  // 20 mixed vocabulary questions
  words.slice(0,20).forEach((w,i)=>{ const q=makers[i%makers.length](w,pool); if(q) qs.push(q); });
  // 10 sentence completion
  qs.push(...sample(buildSentenceSet(levelN,0).concat(buildSentenceSet(levelN,1)),10));
  // 10 passage questions (authored subset + vocab-in-context)
  if(window.PASSAGES && PASSAGES[levelN-1]) qs.push(...sample(buildPassageQuiz(levelN),10));
  return shuffle(qs);
}

/* ---------- personalised weak-word quiz ---------- */
function buildWeakQuiz(){
  const weak = weakList().slice(0,20);
  if(!weak.length) return [];
  const makers=[qMeaning,qContext,qSynonym,qReverse];
  return weak.map((w,i)=>makers[i%makers.length](w, ALL_WORDS)).filter(Boolean);
}

/* ---------- SRS revision quiz (today's due words) ---------- */
function buildSrsQuiz(){
  const due = srsDue().map(wordById).filter(Boolean).slice(0,30);
  const makers=[qMeaning,qSynonym,qContext,qReverse,qAntonym];
  return due.map((w,i)=>{
    let q=null,t=0;
    while(!q&&t<4){ q=makers[(i+t)%makers.length](w, ALL_WORDS); t++; }
    if(q) q.srs=true;                       // flags the engine to update SRS schedule
    return q;
  }).filter(Boolean);
}
