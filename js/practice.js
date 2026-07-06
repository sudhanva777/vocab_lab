/* ==========================================================================
   practice.js — universal quiz engine + reading passages + level tests.
   One engine renders every question type and ALWAYS shows explanations.
   ========================================================================== */

"use strict";

const Practice = {
  qs:[], idx:0, score:0, picked:null, locked:false,
  title:"", doneKey:null, startTs:0, timerInt:null, passageLevel:null,
  multiSel:new Set(), numVal:null, backTo:null,

  /** start a quiz: qs = question objects, doneKey = progress key or null.
   *  backTo (optional): a zero-arg function used by Exit / results to return
   *  to the launching module (e.g. a quant/syllogism hub). */
  start(qs, title, doneKey, passageLevel=null, backTo=null){
    if(!qs || !qs.length){ toast("Nothing to practise here yet","fa-circle-info"); return; }
    this.qs=qs; this.idx=0; this.score=0; this.locked=false; this.picked=null;
    this.title=title; this.doneKey=doneKey; this.passageLevel=passageLevel;
    this.backTo=(typeof backTo==="function")?backTo:null; this.numVal=null;
    this.startTs=Date.now(); this.multiSel.clear();
    clearInterval(this.timerInt);
    this.timerInt=setInterval(()=>{
      const el=document.getElementById("qTimer");
      if(el) el.textContent=fmtClock(Date.now()-this.startTs);
    },1000);
    setRoute("quiz-run");
    this.render();
  },

  q(){ return this.qs[this.idx]; },

  render(){
    const q=this.q();
    const passage = this.passageLevel!=null ? PASSAGES[this.passageLevel-1] : null;
    const quizCore=`
      <div class="quiz-top">
        <button class="btn btn-ghost btn-sm" onclick="Practice.quit()"><i class="fa-solid fa-xmark"></i> Exit</button>
        <div style="font-weight:800">${esc(this.title)}</div>
        <div class="quiz-timer"><i class="fa-regular fa-clock"></i><span id="qTimer">${fmtClock(Date.now()-this.startTs)}</span></div>
      </div>
      <div class="quiz-progress">${this.qs.map((_,i)=>{
        let c="qp-dot"; if(i===this.idx)c+=" now";
        else if(i<this.idx) c+= this.qs[i]._ok?" ok":" no";
        return `<span class="${c}"></span>`;}).join("")}
      </div>
      <div class="card q-card">
        <span class="q-type-tag">${esc(q.cat)}${q.multi?" · select all that apply":q.numeric!==undefined?" · numeric entry":""}</span>
        <div class="q-prompt">${q.prompt}</div>
        ${this.bodyHTML(q)}
        ${this.locked? this.explainHTML(q) : ""}
        ${this.locked? `<div style="text-align:right;margin-top:16px">
            <button class="btn btn-primary" onclick="Practice.next()">${this.idx<this.qs.length-1?'Next question <i class="fa-solid fa-arrow-right"></i>':'See results <i class="fa-solid fa-flag-checkered"></i>'}</button>
          </div>`:""}
      </div>`;

    view().innerHTML = passage
      ? `<div class="passage-wrap">
           <div class="card passage-panel">
             <div class="passage-topic">${esc(passage.topic)}</div>
             <h3>${esc(passage.title)}</h3>
             <div class="passage-text">${passage.text}</div>
             <div class="passage-meta">~${passage.wc} words · GRE Reading Comprehension level</div>
           </div>
           <div class="quiz-shell" style="max-width:none">${quizCore}</div>
         </div>`
      : `<div class="quiz-shell">${quizCore}</div>`;
    view().scrollTop=0;
  },

  /** question body: numeric-entry input, or the multiple-choice option list */
  bodyHTML(q){
    if(q.numeric!==undefined){
      const cls = this.locked ? (q._ok?"right":"wrong") : "";
      return `<div class="num-entry">
          <input type="text" inputmode="text" id="numInput" class="num-input ${cls}"
            placeholder="Type your answer" value="${this.numVal!=null?esc(this.numVal):""}"
            ${this.locked?"disabled":""} autocomplete="off"
            onkeydown="if(event.key==='Enter'){event.preventDefault();Practice.submitNumeric()}">
          ${q.unit?`<span class="num-unit">${esc(q.unit)}</span>`:""}
        </div>
        ${!this.locked?`<button class="btn btn-primary" style="margin-top:14px" onclick="Practice.submitNumeric()">Submit answer</button>`:""}`;
    }
    return `<div class="q-opts">
        ${q.opts.map((o,i)=>`
          <button class="q-opt ${this.optClass(i)}" data-i="${i}" onclick="Practice.pick(${i})" ${this.locked?"disabled":""}>
            <span class="q-letter">${q.multi&&this.multiSel.has(i)?"✓":String.fromCharCode(65+i)}</span>
            <span>${o.html}</span>
          </button>`).join("")}
      </div>
      ${q.multi&&!this.locked?`<button class="btn btn-primary" style="margin-top:16px" onclick="Practice.submitMulti()">Submit selection</button>`:""}`;
  },

  optClass(i){
    const q=this.q();
    if(!this.locked) return (q.multi&&this.multiSel.has(i))||this.picked===i ? "picked":"";
    const isRight = q.multi ? q.multi.includes(i) : i===q.correct;
    if(isRight) return "locked right";
    const wasPicked = q.multi ? this.multiSel.has(i) : this.picked===i;
    return wasPicked ? "locked wrong" : "locked";
  },

  pick(i){
    const q=this.q();
    if(this.locked) return;
    if(q.multi){ this.multiSel.has(i)?this.multiSel.delete(i):this.multiSel.add(i); this.render(); return; }
    this.picked=i;
    this.lock(i===q.correct);
  },

  submitMulti(){
    const q=this.q();
    if(!this.multiSel.size) return toast("Select at least one option","fa-hand-pointer");
    const want=[...q.multi].sort().join(","), got=[...this.multiSel].sort().join(",");
    this.lock(want===got);
  },

  /** numeric-entry grading: accepts plain numbers or simple a/b fractions */
  submitNumeric(){
    const el=document.getElementById("numInput");
    if(!el) return;
    const raw=el.value.trim();
    if(raw==="") return toast("Enter an answer first","fa-hand-pointer");
    this.numVal=raw;
    const q=this.q(), tol=q.numericTol!=null?q.numericTol:0.001;
    let val;
    if(raw.includes("/")){ const p=raw.split("/"); val=parseFloat(p[0])/parseFloat(p[1]); }
    else val=parseFloat(raw.replace(/[^0-9.\-]/g,""));
    this.lock(isFinite(val) && Math.abs(val-q.numeric)<=tol);
  },

  /** exposed so result / exit buttons can return to a launching module */
  goBack(){ if(typeof this.backTo==="function") this.backTo(); },

  lock(correct){
    const q=this.q();
    this.locked=true; q._ok=correct;
    if(correct) this.score++;
    // bookkeeping: daily stats, weak words, per-category stats, SRS schedule
    recordAnswer(q.wordId, correct, this.passageLevel!=null?"read":"quiz");
    recordCat(q.cat, correct);
    if(q.srs && q.wordId!=null) srsReview(q.wordId, correct);
    this.render();
  },

  explainHTML(q){
    const ok=q._ok;
    const isNum = q.numeric!==undefined;
    const correctLetters = isNum
      ? `${q.numeric}${q.unit?" "+esc(q.unit):""}`
      : q.multi
        ? q.multi.map(i=>String.fromCharCode(65+i)).join(", ")
        : String.fromCharCode(65+q.correct);
    const wrongWhys = isNum ? "" : q.opts.map((o,i)=>{
      const isRight = q.multi? q.multi.includes(i) : i===q.correct;
      if(isRight) return `<li><span class="li-ok">✓</span><b>${String.fromCharCode(65+i)}.</b> Correct — ${o.why?o.why:"this matches the meaning exactly."}</li>`;
      return o.why? `<li><span class="li-x">✕</span><b>${String.fromCharCode(65+i)}.</b> ${o.why}</li>`:"";
    }).join("");
    return `<div class="expl-panel">
      <div class="expl-head ${ok?'ok':'no'}">
        <i class="fa-solid ${ok?'fa-circle-check':'fa-circle-xmark'}"></i>
        ${ok?"Correct!":"Not quite — learn it now, own it forever"}
      </div>
      <div class="expl-body">
        <div class="eb-block"><div class="eb-label">Correct answer</div><b>${correctLetters}</b></div>
        <div class="eb-block"><div class="eb-label">Explanation</div>${q.explain.main}</div>
        ${wrongWhys?`<div class="eb-block"><div class="eb-label">Option by option</div><ul>${wrongWhys}</ul></div>`:""}
        ${q.explain.faster?`<div class="eb-block eb-tip"><div class="eb-label">Faster method</div>${q.explain.faster}</div>`:""}
        ${q.explain.trick?`<div class="eb-block eb-tip"><div class="eb-label">Short trick</div>${q.explain.trick}</div>`:""}
        ${q.explain.trap?`<div class="eb-block eb-trap"><div class="eb-label">Common GRE trap</div>${q.explain.trap}</div>`:""}
        ${q.explain.mistake?`<div class="eb-block eb-trap"><div class="eb-label">Common mistake</div>${q.explain.mistake}</div>`:""}
        ${q.explain.alt?`<div class="eb-block"><div class="eb-label">Alternative solution</div>${q.explain.alt}</div>`:""}
      </div>
    </div>`;
  },

  next(){
    if(this.idx<this.qs.length-1){
      this.idx++; this.locked=false; this.picked=null; this.multiSel.clear(); this.numVal=null;
      this.render();
    } else this.finish();
  },

  finish(){
    clearInterval(this.timerInt);
    const total=this.qs.length, pct=Math.round(this.score/total*100);
    const secs=Math.round((Date.now()-this.startTs)/1000);
    if(this.doneKey) setDone(this.doneKey, this.score, total);
    // weakest categories in this session
    const cats={};
    this.qs.forEach(q=>{ const c=cats[q.cat]||(cats[q.cat]={q:0,c:0}); c.q++; if(q._ok)c.c++; });
    const weakCats=Object.entries(cats).filter(([,v])=>v.c<v.q).sort((a,b)=>(a[1].c/a[1].q)-(b[1].c/b[1].q)).slice(0,3);
    const missed=this.qs.filter(q=>!q._ok && q.wordId!=null).map(q=>wordById(q.wordId));

    view().innerHTML=`
    <div class="quiz-shell">
      <div class="card result-hero anim-in">
        <div class="result-ring">${ringSVG(pct,110,pct>=70?"var(--green)":pct>=40?"var(--amber)":"var(--red)")}</div>
        <h2>${pct>=80?"Outstanding!":pct>=60?"Solid work!":"Good effort — review and retry"}</h2>
        <p>${esc(this.title)} complete</p>
        <div class="result-grid">
          <div class="result-cell"><div class="rc-n">${this.score}/${total}</div><div class="rc-l">Score</div></div>
          <div class="result-cell"><div class="rc-n">${pct}%</div><div class="rc-l">Accuracy</div></div>
          <div class="result-cell"><div class="rc-n">${fmtClock(secs*1000)}</div><div class="rc-l">Time</div></div>
          <div class="result-cell"><div class="rc-n">${missed.length}</div><div class="rc-l">To review</div></div>
        </div>
        ${weakCats.length?`<p style="font-size:13px"><b>Focus areas:</b> ${weakCats.map(([k,v])=>`${esc(k)} (${v.c}/${v.q})`).join(" · ")}</p>`:""}
        ${missed.length?`<div style="max-width:560px;margin:0 auto 20px;text-align:left">
          <div class="eyebrow" style="text-align:center">Suggested revision</div>
          ${missed.slice(0,8).map(w=>`<div class="word-row" onclick="renderWordPage(${w.id})">
            <div class="wr-word">${esc(w.w)}</div><div class="wr-meaning">${esc(w.m)}</div></div>`).join("")}
        </div>`:""}
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-ghost" onclick="renderDashboard()"><i class="fa-solid fa-house"></i> Dashboard</button>
          ${missed.length?`<button class="btn btn-warm" onclick="Practice.start(buildWeakQuiz(),'Weak-word quiz','weakquiz')"><i class="fa-solid fa-bolt"></i> Drill weak words</button>`:""}
          ${this.passageLevel?`<button class="btn btn-primary" onclick="renderLevel(${this.passageLevel})">Back to level</button>`:""}
          ${this.backTo?`<button class="btn btn-primary" onclick="Practice.goBack()"><i class="fa-solid fa-arrow-left"></i> Back to module</button>`:""}
        </div>
      </div>
    </div>`;
    updateSrsBadge(); updateTopbar();
  },

  quit(){
    clearInterval(this.timerInt);
    if(typeof this.backTo==="function") this.backTo();
    else if(this.passageLevel) renderLevel(this.passageLevel);
    else renderDashboard();
  }
};

function fmtClock(ms){
  const s=Math.floor(ms/1000), m=Math.floor(s/60);
  return `${String(m).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
}

/* ---------- reading passage entry point ---------- */
function openPassage(levelN){
  if(!window.PASSAGES || !PASSAGES[levelN-1]) return toast("Passage not available","fa-circle-info");
  Practice.start(buildPassageQuiz(levelN), `Reading · ${PASSAGES[levelN-1].title}`, `passage-${levelN}`, levelN);
}

/* ---------- level test entry point ---------- */
function openLevelTest(levelN){
  Practice.start(buildLevelTest(levelN), `Level ${levelN} Test`, `test-${levelN}`);
}
