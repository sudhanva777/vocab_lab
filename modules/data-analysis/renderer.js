/* =========================================================================
   APP STATE + RENDERING LOGIC
   ========================================================================= */

const state = {
  caseIdx: 0,
  qIdx: 0,
  answers: {},        // key "c-q" -> {selected, submitted, correct}
  selection: null,    // current in-progress selection before submit
  mode: 'main',       // 'main' | 'bonus'
  reviewMode: false,  // browsing questions after completing everything
  showResults: false, // user has explicitly gone to the results screen
  bonusOrder: null,   // BONUS indices sorted by user's weakest concepts
  bonusIdx: 0,
  bonusAnswers: {},   // bonus index -> {selected, correct}
};

function qKey(ci,qi){ return ci+"-"+qi; }

function totalAnswered(){ return Object.keys(state.answers).length; }
function totalCorrect(){ return Object.values(state.answers).filter(a=>a.correct).length; }

function isMultiCorrect(sel, correctArr){
  if(!sel) return false;
  const a = [...sel].sort().join(",");
  const b = [...correctArr].sort().join(",");
  return a===b;
}

function checkAnswer(question, sel){
  if(question.type==="single") return sel===question.correct;
  if(question.type==="multi") return isMultiCorrect(sel, question.correct);
  if(question.type==="qc") return sel===question.correct;
  if(question.type==="numeric"){
    if(sel===null||sel===undefined||sel==="") return false;
    const v = parseFloat(sel);
    if(isNaN(v)) return false;
    return Math.abs(v-question.correct) <= (question.tol!==undefined?question.tol:0.01);
  }
  return false;
}

function mainDone(){
  return CASES.every((c,ci)=>c.questions.every((q,qi)=>state.answers[qKey(ci,qi)]));
}

function renderApp(){
  const app = document.getElementById('app');

  if(state.mode==='bonus'){ renderBonusView(); return; }

  const doneAll = mainDone();
  if(doneAll && state.showResults && !state.reviewMode){
    app.innerHTML = renderComplete();
    attachCompleteHandlers();
    return;
  }

  const c = CASES[state.caseIdx];
  const q = c.questions[state.qIdx];
  const key = qKey(state.caseIdx, state.qIdx);
  const answered = state.answers[key];

  app.innerHTML = `
    ${renderMasthead()}
    ${renderCaseTabs()}
    <div class="case-title-row">
      <div class="case-heading">
        <h2>${c.title}</h2>
        <div class="case-sub">${c.subtitle}</div>
      </div>
      <div class="qcounter">Question <b>${state.qIdx+1}</b> of ${c.questions.length} in this case &nbsp;·&nbsp; Overall <b>${CASES.slice(0,state.caseIdx).reduce((a,cc)=>a+cc.questions.length,0)+state.qIdx+1}</b> / ${TOTAL_Q}${mainDone()?' &nbsp;·&nbsp; <a href="#" id="backResultsLink" style="color:var(--accent);text-decoration:none;">Results →</a>':''}</div>
    </div>
    ${c.lesson?`<details class="lesson"><summary>&#128214; Instructor briefing — read this before the questions</summary><div class="lesson-body">${c.lesson}</div></details>`:''}
    <div class="chart-panel">${renderChart(c.chart)}</div>
    <div class="question-card" id="qcard">
      ${renderQuestionMeta(q)}
      <div class="q-prompt">${q.q}</div>
      ${renderAnswerArea(q, key, answered)}
      ${renderBtnRow(q, key, answered)}
      ${answered ? renderFeedback(q, answered) : ""}
    </div>
  `;
  attachHandlers(q, key, answered);
}

function renderMasthead(){
  const pct = Math.round((totalAnswered()/TOTAL_Q)*100);
  return `
  <div class="masthead">
    <div class="masthead-top">
      <div>
        <div class="masthead-eyebrow">ETS-Style Practice · Quantitative Reasoning</div>
        <h1 class="title">GRE Data Analysis Lab</h1>
        <div class="subtitle">10 case studies · 100 questions · beginner → official 170-level · + 20-question challenge</div>
      </div>
      <div class="score-chip">Score: <b>${totalCorrect()}</b> / ${totalAnswered()} answered &nbsp;|&nbsp; <b>${pct}%</b> complete</div>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
  </div>`;
}

function renderCaseTabs(){
  return `<div class="case-tabs">
    ${CASES.map((c,ci)=>{
      const dots = c.questions.map((q,qi)=>{
        const a = state.answers[qKey(ci,qi)];
        let cls = 'ct-dot';
        if(ci===state.caseIdx && qi===state.qIdx) cls+=' current';
        else if(a) cls += a.correct ? ' done-correct' : ' done-incorrect';
        return `<span class="${cls}"></span>`;
      }).join('');
      return `<div class="case-tab ${ci===state.caseIdx?'active':''}" data-case="${ci}">
        <div class="ct-num">CASE ${ci+1} / ${CASES.length}</div>
        <div class="ct-diff">${c.diffLabel}</div>
        <div class="ct-dots">${dots}</div>
      </div>`;
    }).join('')}
  </div>`;
}

function renderQuestionMeta(q){
  const typeLabel = {single:"Single Answer", multi:"Multiple Answer", numeric:"Numeric Entry", qc:"Quantitative Comparison"}[q.type];
  return `<div class="q-meta-row">
    <span class="q-tag type">${typeLabel}</span>
    <span class="q-tag">${q.concept}</span>
    <span class="q-tag">Difficulty ${q.diff}/10</span>
    <span class="q-tag">${q.time}</span>
  </div>`;
}

function renderAnswerArea(q, key, answered){
  const locked = !!answered;
  const sel = answered ? answered.selected : state.selection;

  if(q.type==="single"){
    return `<div class="opt-list" data-kind="single">
      ${q.opts.map((o,i)=>{
        let cls='opt'+(locked?' locked':'');
        if(!locked && sel===i) cls+=' selected';
        if(locked){
          if(i===q.correct) cls+=' correct-reveal';
          else if(i===sel) cls+=' incorrect-reveal';
        }
        return `<div class="${cls}" data-idx="${i}">
          <div class="opt-marker oval">${String.fromCharCode(65+i)}</div>
          <div class="opt-text">${o}</div>
        </div>`;
      }).join('')}
    </div>`;
  }
  if(q.type==="multi"){
    const selArr = sel || [];
    return `<div class="opt-list" data-kind="multi">
      ${q.opts.map((o,i)=>{
        let cls='opt'+(locked?' locked':'');
        const isSel = selArr.includes(i);
        if(!locked && isSel) cls+=' selected';
        if(locked){
          const shouldBe = q.correct.includes(i);
          if(shouldBe) cls+=' correct-reveal';
          else if(isSel) cls+=' incorrect-reveal';
        }
        return `<div class="${cls}" data-idx="${i}">
          <div class="opt-marker square">${isSel||('' )}${isSel?'✓':''}</div>
          <div class="opt-text">${o}</div>
        </div>`;
      }).join('')}
    </div>
    <div class="numeric-hint">Select all choices that apply — there may be more than one correct answer.</div>`;
  }
  if(q.type==="numeric"){
    const val = locked ? (answered.selected!==null&&answered.selected!==undefined?answered.selected:'') : (sel!==null&&sel!==undefined?sel:'');
    return `<div class="numeric-row">
      <input type="text" inputmode="decimal" class="numeric-box ${locked?'locked':''}" id="numinput" placeholder="Enter value" value="${val}" ${locked?'disabled':''}/>
      <span class="numeric-hint">Numeric entry — type your answer as a number.</span>
    </div>`;
  }
  if(q.type==="qc"){
    const options = ["Quantity A is greater","Quantity B is greater","The two quantities are equal","The relationship cannot be determined from the information given"];
    const letters = ["A","B","C","D"];
    return `
    <div class="qc-grid">
      <div class="qc-box"><div class="qc-label">Quantity A</div><div class="qc-value">${q.qA}</div></div>
      <div class="qc-box"><div class="qc-label">Quantity B</div><div class="qc-value">${q.qB}</div></div>
    </div>
    <div class="opt-list" data-kind="qc">
      ${options.map((o,i)=>{
        const L = letters[i];
        let cls='opt'+(locked?' locked':'');
        if(!locked && sel===L) cls+=' selected';
        if(locked){
          if(L===q.correct) cls+=' correct-reveal';
          else if(L===sel) cls+=' incorrect-reveal';
        }
        return `<div class="${cls}" data-val="${L}">
          <div class="opt-marker oval">${L}</div>
          <div class="opt-text">${o}</div>
        </div>`;
      }).join('')}
    </div>`;
  }
  return "";
}

function selectionReady(){
  const s = state.selection;
  if(s===null || s===undefined) return false;
  if(Array.isArray(s)) return s.length>0;
  if(typeof s==='string') return s.trim()!=="";
  return true; // number = a chosen single-answer index
}

function renderBtnRow(q, key, answered){
  const isFirst = state.caseIdx===0 && state.qIdx===0;
  const isLast = state.caseIdx===CASES.length-1 && state.qIdx===CASES[state.caseIdx].questions.length-1;
  if(!answered){
    return `<div class="btn-row">
      <button class="ghost-btn" id="prevBtn" ${isFirst?'disabled':''}>← Previous</button>
      <button class="primary-btn" id="submitBtn" ${selectionReady()?'':'disabled'}>Submit Answer</button>
    </div>`;
  }
  return `<div class="btn-row">
      <button class="ghost-btn" id="prevBtn" ${isFirst?'disabled':''}>← Previous</button>
      <button class="primary-btn" id="nextBtn">${isLast?'See Final Results →':'Next Question →'}</button>
    </div>`;
}

function diffDots(n){
  let d='';
  for(let i=1;i<=10;i++) d += `<span class="diff-dot ${i<=n?'on':''}"></span>`;
  return `<span class="diff-dots">${d}</span>`;
}

function renderFeedback(q, answered){
  const right = answered.correct;
  let correctText = "";
  if(q.type==="single") correctText = String.fromCharCode(65+q.correct)+". "+q.opts[q.correct];
  else if(q.type==="multi") correctText = q.correct.map(i=>String.fromCharCode(65+i)+". "+q.opts[i]).join("; ");
  else if(q.type==="numeric") correctText = q.correct;
  else if(q.type==="qc") correctText = q.correct+". "+({A:"Quantity A is greater",B:"Quantity B is greater",C:"The two quantities are equal",D:"Cannot be determined"})[q.correct];

  return `<div class="feedback">
    <div class="verdict ${right?'right':'wrong'}">
      <span class="verdict-icon">${right?'✓':'✕'}</span>
      ${right ? "Correct" : "Not quite"}
    </div>
    <div class="fb-section">
      <div class="fb-label">Correct Answer</div>
      <div class="fb-body">${correctText}</div>
    </div>
    <div class="fb-section">
      <div class="fb-label">Full Solution</div>
      <div class="fb-body">${q.sol}</div>
    </div>
    <div class="fb-section">
      <div class="fb-label">Fast GRE Shortcut</div>
      <div class="fb-body">${q.short}</div>
    </div>
    <div class="fb-section">
      <div class="fb-label">Common Trap</div>
      <div class="fb-body">${q.trap}</div>
    </div>
    ${q.wrongs ? `<div class="fb-section">
      <div class="fb-label">Why Each Wrong Choice Is Wrong</div>
      <div class="fb-body"><ul class="wrong-list">${q.wrongs.map((w,i)=> w ? `<li><span class="wl-letter">${String.fromCharCode(65+i)} ✕</span>${w}</li>` : '').join('')}</ul></div>
    </div>` : ''}
    ${q.tip ? `<div class="fb-section">
      <div class="fb-label">Confidence Tip</div>
      <div class="fb-body">${q.tip}</div>
    </div>` : ''}
    <div class="fb-grid">
      <div>Concept: <b>${q.concept}</b></div>
      <div>Difficulty: <b>${q.diff}/10</b> ${diffDots(q.diff)}</div>
      <div>Est. time on real GRE: <b>${q.time}</b></div>
    </div>
  </div>`;
}

function conceptStats(){
  return ALL_CONCEPTS.map(concept=>{
    let cCorrect=0, cTotal=0;
    CASES.forEach((c,ci)=>c.questions.forEach((q,qi)=>{
      if(q.concept===concept){ cTotal++; const a=state.answers[qKey(ci,qi)]; if(a&&a.correct) cCorrect++; }
    }));
    return {concept, cCorrect, cTotal, acc: cTotal? cCorrect/cTotal : 0};
  });
}

function estimatedScore(){
  let wGot=0, wAll=0;
  CASES.forEach((c,ci)=>c.questions.forEach((q,qi)=>{
    const w = q.diff || 5;
    wAll += w;
    const a = state.answers[qKey(ci,qi)];
    if(a && a.correct) wGot += w;
  }));
  const acc = wAll ? wGot/wAll : 0;
  return Math.max(130, Math.min(170, Math.round(130 + 40*acc)));
}

function renderComplete(){
  const total = TOTAL_Q;
  const correct = totalCorrect();
  const pct = Math.round(correct/total*100);
  const caseBreak = CASES.map((c,ci)=>{
    let cCorrect=0;
    c.questions.forEach((q,qi)=>{ const a=state.answers[qKey(ci,qi)]; if(a&&a.correct) cCorrect++; });
    return {title:"Case "+c.id, correct:cCorrect, of:c.questions.length};
  });
  const stats = conceptStats();
  const strengths = stats.filter(s=>s.acc>=0.8 && s.cTotal>=3);
  const weak = stats.filter(s=>s.acc<0.6);
  const needsWork = stats.filter(s=>s.acc<0.75).sort((a,b)=>a.acc-b.acc);
  const est = estimatedScore();
  const bonusDone = Object.keys(state.bonusAnswers).length >= BONUS.length;
  const bonusCorrect = Object.values(state.bonusAnswers).filter(a=>a.correct).length;

  return `
    ${renderMasthead()}
    <div class="complete-wrap">
      <h2>Program Complete — Final Performance Review</h2>
      <div class="subtitle">You've worked through all ${CASES.length} case studies and ${TOTAL_Q} GRE-style Data Analysis questions.</div>
      <div class="complete-score">${correct} / ${total}</div>
      <div class="subtitle">${pct}% overall accuracy${bonusDone?` &nbsp;·&nbsp; Challenge: ${bonusCorrect}/${BONUS.length}`:''}</div>

      <div class="est-panel">
        <div class="table-title" style="margin-top:0;">ESTIMATED READINESS — DATA ANALYSIS TOPICS</div>
        <div class="est-num">~${est} / 170</div>
        <div class="est-note">Difficulty-weighted estimate for the Data Analysis portion of GRE Quant only. Untimed practice scores read higher than exam conditions — treat this as a direction, not a prediction.</div>
      </div>

      <div class="table-title" style="text-align:left;">STRENGTHS &amp; WEAKNESSES BY TOPIC</div>
      <div class="sw-cols">
        <div class="sw-col strong"><h4>SOLID (≥ 80%)</h4>
          ${strengths.length ? strengths.map(s=>`<div><b>${s.concept}</b> — ${s.cCorrect}/${s.cTotal}</div>`).join('') : '<div>Keep working — no topic has reached 80% yet.</div>'}
        </div>
        <div class="sw-col weak"><h4>NEEDS REVIEW (&lt; 60%)</h4>
          ${weak.length ? weak.map(s=>`<div><b>${s.concept}</b> — ${s.cCorrect}/${s.cTotal}</div>`).join('') : '<div>None — every topic is at 60% or better. Push the weakest ones toward 90%.</div>'}
        </div>
      </div>

      <div class="table-title" style="text-align:left;">SCORE BY CASE STUDY</div>
      <div class="breakdown">
        ${caseBreak.map(cb=>`<div class="b-card"><div class="b-title">${cb.title}</div><div class="b-score">${cb.correct}/${cb.of}</div></div>`).join('')}
      </div>

      <div class="table-title" style="text-align:left;">ACCURACY BY CONCEPT</div>
      <div class="breakdown">
        ${stats.map(cb=>`<div class="b-card"><div class="b-title">${cb.concept}</div><div class="b-score">${cb.cCorrect}/${cb.cTotal} · ${Math.round(cb.acc*100)}%</div></div>`).join('')}
      </div>

      <div class="table-title" style="text-align:left;">PERSONALIZED REVISION PLAN</div>
      <div class="plan-list">
        ${needsWork.length ? needsWork.map(s=>`<div class="plan-item"><b>${s.concept}</b> <span class="plan-acc">(${Math.round(s.acc*100)}% — priority)</span><br>${CONCEPT_ADVICE[s.concept] || 'Re-attempt every missed question in this topic, reading the full solution and shortcut for each.'}</div>`).join('') : '<div class="plan-item"><b>Full pass achieved.</b> Re-run the set under strict timing (use each question\'s expected-time tag as a countdown) — speed under pressure is the remaining variable between practice and a 170.</div>'}
      </div>

      <div class="btn-stack">
        <button class="primary-btn" id="challengeBtn">${bonusDone ? 'Retry the 170-Level Challenge' : 'Start the 170-Level Challenge — 20 Bonus Questions'}</button>
        <button class="ghost-btn" id="reviewBtn">Review Questions &amp; Solutions</button>
        <button class="ghost-btn" id="restartBtn">Restart Entire Program</button>
      </div>
      <div class="est-note" style="margin-top:10px;">The challenge bank re-orders itself so questions targeting your weakest concepts come first.</div>
    </div>
  `;
}

function attachCompleteHandlers(){
  const app = document.getElementById('app');
  const restartBtn = document.getElementById('restartBtn');
  if(restartBtn) restartBtn.addEventListener('click', ()=>{
    state.caseIdx=0; state.qIdx=0; state.answers={}; state.selection=null;
    state.reviewMode=false; state.showResults=false; state.bonusAnswers={}; state.bonusOrder=null; state.bonusIdx=0;
    renderApp(); window.scrollTo({top:0,behavior:'smooth'});
  });
  const reviewBtn = document.getElementById('reviewBtn');
  if(reviewBtn) reviewBtn.addEventListener('click', ()=>{
    state.reviewMode=true; state.caseIdx=0; state.qIdx=0;
    renderApp(); window.scrollTo({top:0,behavior:'smooth'});
  });
  const challengeBtn = document.getElementById('challengeBtn');
  if(challengeBtn) challengeBtn.addEventListener('click', ()=>{
    startChallenge();
  });
}

/* =========================================================================
   170-LEVEL CHALLENGE MODE
   ========================================================================= */

function startChallenge(){
  const stats = {};
  conceptStats().forEach(s=>{ stats[s.concept]=s.acc; });
  state.bonusOrder = BONUS.map((q,i)=>i).sort((a,b)=>{
    const accA = stats[BONUS[a].concept]!==undefined ? stats[BONUS[a].concept] : 0.5;
    const accB = stats[BONUS[b].concept]!==undefined ? stats[BONUS[b].concept] : 0.5;
    return accA - accB || a - b;
  });
  state.bonusAnswers = {};
  state.bonusIdx = 0;
  state.selection = null;
  state.mode = 'bonus';
  renderApp();
  window.scrollTo({top:0,behavior:'smooth'});
}

function bonusAnsweredCount(){ return Object.keys(state.bonusAnswers).length; }
function bonusCorrectCount(){ return Object.values(state.bonusAnswers).filter(a=>a.correct).length; }

function renderBonusMasthead(){
  const pct = Math.round((bonusAnsweredCount()/BONUS.length)*100);
  return `
  <div class="masthead">
    <div class="masthead-top">
      <div>
        <div class="masthead-eyebrow challenge-eyebrow">170-Level Challenge · Weakest Concepts First</div>
        <h1 class="title">Challenge Gauntlet</h1>
        <div class="subtitle">${BONUS.length} bonus questions at the top of the GRE difficulty scale — no figures, pure reasoning.</div>
      </div>
      <div class="score-chip">Challenge: <b>${bonusCorrectCount()}</b> / ${bonusAnsweredCount()} answered &nbsp;|&nbsp; <b>${pct}%</b> complete</div>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
  </div>`;
}

function renderBonusView(){
  const app = document.getElementById('app');
  if(bonusAnsweredCount() >= BONUS.length){
    const correct = bonusCorrectCount();
    app.innerHTML = `
      ${renderBonusMasthead()}
      <div class="complete-wrap">
        <h2>Challenge Complete</h2>
        <div class="complete-score">${correct} / ${BONUS.length}</div>
        <div class="subtitle">${correct>=17 ? 'That is genuine 168–170 territory. You are exam-ready on Data Analysis.' : correct>=13 ? 'Strong — the misses above pinpoint exactly what stands between you and 170.' : 'These are the hardest questions the GRE writes. Study each solution, then retry — the order adapts to your weak spots.'}</div>
        <div class="btn-stack">
          <button class="ghost-btn" id="bonusReviewBtn">Review Challenge Solutions</button>
          <button class="primary-btn" id="backToResultsBtn">Back to Final Results</button>
        </div>
      </div>`;
    const back = document.getElementById('backToResultsBtn');
    if(back) back.addEventListener('click', ()=>{ state.mode='main'; state.reviewMode=false; state.showResults=true; renderApp(); window.scrollTo({top:0,behavior:'smooth'}); });
    const rev = document.getElementById('bonusReviewBtn');
    if(rev) rev.addEventListener('click', ()=>{ state.bonusIdx=0; state.bonusReview=true; renderBonusQuestion(); });
    return;
  }
  renderBonusQuestion();
}

function renderBonusQuestion(){
  const app = document.getElementById('app');
  const bIdx = state.bonusOrder[state.bonusIdx];
  const q = BONUS[bIdx];
  const answered = state.bonusAnswers[bIdx];

  app.innerHTML = `
    ${renderBonusMasthead()}
    <div class="case-title-row">
      <div class="case-heading">
        <h2>Bonus Question ${state.bonusIdx+1} of ${BONUS.length}</h2>
        <div class="case-sub">Targeting: ${q.concept} &nbsp;·&nbsp; <a href="#" id="quitBonusLink" style="color:var(--accent);text-decoration:none;">Back to results →</a></div>
      </div>
      <div class="qcounter">Difficulty <b>${q.diff}</b>/10</div>
    </div>
    <div class="question-card" id="qcard">
      ${renderQuestionMeta(q)}
      <div class="q-prompt">${q.q}</div>
      ${renderAnswerArea(q, 'b-'+bIdx, answered)}
      ${renderBonusBtnRow(answered)}
      ${answered ? renderFeedback(q, answered) : ''}
    </div>
  `;
  attachBonusHandlers(q, bIdx, answered);
}

function renderBonusBtnRow(answered){
  const isFirst = state.bonusIdx===0;
  const isLast = state.bonusIdx===BONUS.length-1;
  if(!answered){
    return `<div class="btn-row">
      <button class="ghost-btn" id="bPrevBtn" ${isFirst?'disabled':''}>← Previous</button>
      <button class="primary-btn" id="bSubmitBtn" ${selectionReady()?'':'disabled'}>Submit Answer</button>
    </div>`;
  }
  return `<div class="btn-row">
      <button class="ghost-btn" id="bPrevBtn" ${isFirst?'disabled':''}>← Previous</button>
      <button class="primary-btn" id="bNextBtn">${isLast?'Finish Challenge →':'Next Question →'}</button>
    </div>`;
}

function attachBonusHandlers(q, bIdx, answered){
  const app = document.getElementById('app');
  const quit = document.getElementById('quitBonusLink');
  if(quit) quit.addEventListener('click', (e)=>{ e.preventDefault(); state.mode='main'; state.reviewMode=false; state.showResults=true; renderApp(); window.scrollTo({top:0,behavior:'smooth'}); });

  if(!answered){
    app.querySelectorAll('[data-kind="single"] .opt, [data-kind="qc"] .opt').forEach(el=>{
      el.addEventListener('click', ()=>{
        state.selection = el.parentElement.dataset.kind==="single" ? parseInt(el.dataset.idx) : el.dataset.val;
        const b = document.getElementById('bSubmitBtn'); if(b) b.disabled=false;
        renderBonusQuestion();
      });
    });
    app.querySelectorAll('[data-kind="multi"] .opt').forEach(el=>{
      el.addEventListener('click', ()=>{
        const idx = parseInt(el.dataset.idx);
        if(!Array.isArray(state.selection)) state.selection=[];
        const pos = state.selection.indexOf(idx);
        if(pos>=0) state.selection.splice(pos,1); else state.selection.push(idx);
        const b = document.getElementById('bSubmitBtn'); if(b) b.disabled = state.selection.length===0;
        renderBonusQuestion();
      });
    });
    const numInput = document.getElementById('numinput');
    if(numInput){
      numInput.addEventListener('input', ()=>{
        state.selection = numInput.value;
        const b = document.getElementById('bSubmitBtn'); if(b) b.disabled = numInput.value.trim()==="";
      });
    }
    const submit = document.getElementById('bSubmitBtn');
    if(submit) submit.addEventListener('click', ()=>{
      const correct = checkAnswer(q, state.selection);
      state.bonusAnswers[bIdx] = {selected: state.selection, correct};
      if(window.DAProgress) DAProgress.onBonus(correct);
      state.selection = null;
      renderBonusQuestion();
    });
  } else {
    const next = document.getElementById('bNextBtn');
    if(next) next.addEventListener('click', ()=>{
      if(state.bonusIdx < BONUS.length-1){ state.bonusIdx++; }
      state.selection=null;
      renderBonusView();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
  const prev = document.getElementById('bPrevBtn');
  if(prev) prev.addEventListener('click', ()=>{
    if(state.bonusIdx>0){ state.bonusIdx--; state.selection=null; renderBonusQuestion(); window.scrollTo({top:0,behavior:'smooth'}); }
  });
}

function attachHandlers(q, key, answered){
  const app = document.getElementById('app');

  // case tab nav
  app.querySelectorAll('.case-tab').forEach(el=>{
    el.addEventListener('click', ()=>{
      state.caseIdx = parseInt(el.dataset.case);
      state.qIdx = 0;
      state.selection = null;
      renderApp();
    });
  });

  if(!answered){
    // single / qc option select
    app.querySelectorAll('[data-kind="single"] .opt, [data-kind="qc"] .opt').forEach(el=>{
      el.addEventListener('click', ()=>{
        if(el.parentElement.dataset.kind==="single"){
          state.selection = parseInt(el.dataset.idx);
        } else {
          state.selection = el.dataset.val;
        }
        const submitBtn = document.getElementById('submitBtn');
        if(submitBtn) submitBtn.disabled=false;
        renderSelectionOnly();
      });
    });
    // multi select toggle
    app.querySelectorAll('[data-kind="multi"] .opt').forEach(el=>{
      el.addEventListener('click', ()=>{
        const idx = parseInt(el.dataset.idx);
        if(!Array.isArray(state.selection)) state.selection=[];
        const pos = state.selection.indexOf(idx);
        if(pos>=0) state.selection.splice(pos,1); else state.selection.push(idx);
        const submitBtn = document.getElementById('submitBtn');
        if(submitBtn) submitBtn.disabled = state.selection.length===0;
        renderSelectionOnly();
      });
    });
    // numeric input
    const numInput = document.getElementById('numinput');
    if(numInput){
      numInput.addEventListener('input', ()=>{
        state.selection = numInput.value;
        const submitBtn = document.getElementById('submitBtn');
        if(submitBtn) submitBtn.disabled = numInput.value.trim()==="";
      });
    }
    const submitBtn = document.getElementById('submitBtn');
    if(submitBtn){
      submitBtn.addEventListener('click', ()=>{
        const correct = checkAnswer(q, state.selection);
        state.answers[key] = {selected: state.selection, correct, submitted:true};
        if(window.DAProgress) DAProgress.onAnswer(q, correct);
        state.selection = null;
        renderApp();
      });
    }
  } else {
    const nextBtn = document.getElementById('nextBtn');
    if(nextBtn){
      nextBtn.addEventListener('click', ()=>{
        goNext();
      });
    }
  }

  const prevBtn = document.getElementById('prevBtn');
  if(prevBtn){
    prevBtn.addEventListener('click', goPrev);
  }

  const restartBtn = document.getElementById('restartBtn');
  if(restartBtn){
    restartBtn.addEventListener('click', ()=>{
      state.caseIdx=0; state.qIdx=0; state.answers={}; state.selection=null; state.showResults=false;
      renderApp();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }

  const backLink = document.getElementById('backResultsLink');
  if(backLink){
    backLink.addEventListener('click', (e)=>{
      e.preventDefault();
      state.reviewMode = false;
      state.showResults = true;
      renderApp();
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }
}

/* lightweight re-render of just option highlighting, to avoid full re-render flicker while selecting */
function renderSelectionOnly(){
  renderApp();
  // restore focus scroll position is fine since re-render is cheap; browsers keep scroll position naturally
}

function goNext(){
  const c = CASES[state.caseIdx];
  if(state.qIdx < c.questions.length-1){
    state.qIdx++;
  } else if(state.caseIdx < CASES.length-1){
    state.caseIdx++;
    state.qIdx=0;
  } else {
    // last question of last case → open final results
    state.reviewMode = false;
    state.showResults = true;
  }
  state.selection = null;
  renderApp();
  window.scrollTo({top:0,behavior:'smooth'});
}

function goPrev(){
  if(state.qIdx>0){ state.qIdx--; }
  else if(state.caseIdx>0){ state.caseIdx--; state.qIdx = CASES[state.caseIdx].questions.length-1; }
  state.selection = null;
  renderApp();
  window.scrollTo({top:0,behavior:'smooth'});
}

/* Expose key functions on window so progress.js and the theme bridge can call them */
window.renderApp = renderApp;
window.totalAnswered = totalAnswered;
window.totalCorrect = totalCorrect;
window.mainDone = mainDone;
window.conceptStats = conceptStats;
window.estimatedScore = estimatedScore;

if(window.DAProgress) DAProgress.restore();
renderApp();
