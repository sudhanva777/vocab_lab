/* ==========================================================================
   app.js — router, dashboard, levels, statistics (canvas charts), search,
   theme switching, keyboard navigation, init.
   ========================================================================== */

"use strict";

const view = () => document.getElementById("view");
let route = "dashboard";
function setRoute(r){
  route=r;
  document.querySelectorAll(".nav-item").forEach(b=>{
    b.classList.toggle("active", r.startsWith(b.dataset.route));
  });
  document.getElementById("sidebar").classList.remove("open");
  updateTopbar(); updateSrsBadge();
}

/* SVG progress ring used on dashboard + results */
function ringSVG(pct, size=96, color="var(--accent)"){
  const r=(size-12)/2, c=2*Math.PI*r, off=c*(1-pct/100);
  return `<div class="ring-wrap" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(128,128,160,.18)" stroke-width="9"/>
      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="9"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"
        transform="rotate(-90 ${size/2} ${size/2})" style="transition:stroke-dashoffset .8s var(--ease)"/>
    </svg>
    <div class="ring-txt" style="font-size:${size/4.8}px">${pct}%<small>done</small></div>
  </div>`;
}

/* ==========================================================================
   DASHBOARD
   ========================================================================== */
function renderDashboard(){
  setRoute("dashboard");
  const learned=learnedCount(), total=ALL_WORDS.length||1000;
  const pct=Math.round(learned/total*100);
  const lvl=currentLevel();
  const today=dayEntry();
  const goal=S.settings.goal;
  const weak=weakList().length, mastered=masteredList().length;
  const due=srsDue().length;

  const qm=quantMastery();
  const qPct=qm.mastery;
  const daStats=getDAStats();
  const daPct=daStats.total ? Math.round(daStats.answered / daStats.total * 100) : 0;

  const cards=[
    ["fa-book-open","var(--grad-1)",learned,`/ ${total}`,"Words learned"],
    ["fa-hourglass-half","var(--grad-2)",total-learned,"","Words remaining"],
    ["fa-bullseye","var(--grad-3)",`${Math.min(today.learned,goal)}/${goal}`,"","Today's goal"],
    ["fa-crosshairs","var(--grad-warm)",totalAccuracy()+"%","","Accuracy"],
    ["fa-heart-crack","var(--grad-2)",weak,"","Weak words"],
    ["fa-medal","var(--grad-3)",mastered,"","Mastered words"],
    ["fa-fire","var(--grad-warm)",streakDays(),` day${streakDays()===1?"":"s"}`,"Study streak"],
    ["fa-clock","var(--grad-1)",fmtTime(totalSeconds()),"","Time spent"],
  ];

  view().innerHTML=`
  <div class="hero-card anim-in">
    <div>
      <div class="eyebrow">Level ${lvl} of 10 · ${levelLearned(lvl)}/100 words in progress</div>
      <h1 class="hero-title">${learned===0?"Welcome to your 1000-word journey":learned<total?"Keep the momentum going":"All 1000 words conquered"}</h1>
      <p class="hero-sub">${due?`You have <b>${due} words due for revision</b> — reviewing them first is the fastest way to lock in memory.`:"Learn new words, then quizzes, games and spaced revision make them permanent."}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="LearnMode.open(${lvl})"><i class="fa-solid fa-play"></i> Continue learning</button>
        ${due?`<button class="btn btn-ghost" onclick="renderSrs()"><i class="fa-solid fa-clock-rotate-left"></i> Revise ${due} due</button>`:""}
      </div>
    </div>
    <div class="hero-ring">${ringSVG(pct,130,"var(--accent)")}</div>
  </div>

  <div class="grid grid-4">
    ${cards.map(([ico,grad,num,small,label],i)=>`
      <div class="card stat-card anim-in" style="animation-delay:${i*40}ms">
        <div class="sc-ico" style="background:${grad}"><i class="fa-solid ${ico}"></i></div>
        <div class="sc-num">${num}<small>${small}</small></div>
        <div class="sc-label">${label}</div>
        <i class="fa-solid ${ico} sc-spark"></i>
      </div>`).join("")}
  </div>

  <div class="today-strip">
    <span class="chip acc"><i class="fa-solid fa-bolt"></i> Today: ${today.learned} learned</span>
    <span class="chip grn"><i class="fa-solid fa-check"></i> ${today.qc+today.rc}/${today.qq+today.rq} questions right</span>
    <span class="chip amb"><i class="fa-regular fa-clock"></i> ${fmtTime(today.sec)} studied today</span>
  </div>

  <div style="margin:16px 0 14px; display:grid; gap:12px;">
    <div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);font-weight:700;margin-bottom:4px">
        <span>Vocabulary progress</span><span>${learned} / ${total} (${pct}%)</span></div>
      <div class="pbar"><div style="width:${pct}%"></div></div>
    </div>
    <div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);font-weight:700;margin-bottom:4px">
        <span>Quant &amp; Reasoning mastery</span><span>${qm.mastery}% (Est. GRE: ~${qm.readiness})</span></div>
      <div class="pbar"><div style="width:${qPct}%"></div></div>
    </div>
    <div>
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);font-weight:700;margin-bottom:4px">
        <span>Data Analysis progress</span><span>${daStats.answered} / ${daStats.total} answered (${daPct}%)</span></div>
      <div class="pbar"><div style="width:${daPct}%"></div></div>
    </div>
  </div>

  <div class="eyebrow" style="margin:20px 0 10px">Vocabulary Lab</div>
  <div class="grid grid-3">
    <div class="card level-card" onclick="renderLevels()">
      <div class="lv-badge"><i data-lucide="layers"></i></div><div class="lv-num">EXPLORE</div><h3>All Levels</h3>
      <div class="lv-desc">10 levels × 100 words, from foundation to 170-level vocabulary.</div></div>
    <div class="card level-card" onclick="renderReview('weak')">
      <div class="lv-badge"><i data-lucide="target"></i></div><div class="lv-num">FIX</div><h3>Weak Words</h3>
      <div class="lv-desc">${weak? weak+" words need attention — quiz them now.":"No weak words yet. Quizzes will find them."}</div></div>
    <div class="card level-card" onclick="Games.hub()">
      <div class="lv-badge"><i data-lucide="gamepad-2"></i></div><div class="lv-num">PLAY</div><h3>Games</h3>
      <div class="lv-desc">Matching, drag & drop, and memory flip — recall at speed.</div></div>
  </div>

  <div class="eyebrow" style="margin:24px 0 10px">Quant &amp; Reasoning</div>
  <div class="grid grid-3">
    <div class="card level-card" onclick="Quant.hub()">
      <div class="lv-badge"><i data-lucide="sigma"></i></div><div class="lv-num">MATH</div><h3>Quant Mastery</h3>
      <div class="lv-desc">Set theory, counting, and word problems with interactive diagrams.</div></div>
    <div class="card level-card" onclick="Quant.openDataAnalysis()">
      <div class="lv-badge"><i data-lucide="bar-chart-3"></i></div><div class="lv-num">DATA</div><h3>Data Analysis Lab</h3>
      <div class="lv-desc">14 case studies, 116 charts and tables, and 170-level challenge.</div></div>
    <div class="card level-card" onclick="Syllogism.open()">
      <div class="lv-badge"><i data-lucide="git-branch"></i></div><div class="lv-num">LOGIC</div><h3>Syllogisms</h3>
      <div class="lv-desc">Analyze premises, quantifiers, and rules of logical inference.</div></div>
  </div>`;
}

/* ==========================================================================
   LEVELS overview + level detail journey
   ========================================================================== */
const LEVEL_NAMES=[
  "Foundation I","Foundation II","Core GRE I","Core GRE II","Momentum",
  "Advanced I","Advanced II","Expert I","Expert II","Summit"];
const LEVEL_DESCS=[
  "High-frequency academic starters every exam expects you to know.",
  "Everyday academic words that appear across GRE, IELTS and TOEFL.",
  "The classic GRE list begins — words that decide easy questions.",
  "More core GRE vocabulary with tricky look-alikes.",
  "Mid-difficulty words that separate 155 from 160 scorers.",
  "Frequent but harder words; nuance starts to matter.",
  "Words with subtle tones — praise, blame, irony.",
  "Low-frequency, high-value words for hard Text Completions.",
  "The vocabulary of dense academic prose.",
  "The final ascent — own these and no passage can scare you."];

function renderLevels(){
  setRoute("levels");
  view().innerHTML=`
  <div class="page-head"><div class="eyebrow">10 levels · 1000 words</div>
    <h1>Choose Your Level</h1>
    <p>Each level: 100 words → checkpoint quizzes → sentence completion → reading passage → level test.</p></div>
  <div class="grid grid-3">
    ${LEVELS.map((L,i)=>{
      const done=levelLearned(L.n), tot=L.words.length||100;
      const pct=Math.round(done/tot*100);
      const complete=done===tot&&tot>0;
      const testDone=S.done["test-"+L.n];
      return `<div class="card level-card anim-in" style="animation-delay:${i*35}ms" onclick="renderLevel(${L.n})">
        <div class="lv-badge"><i data-lucide="${complete?"trophy":["sprout","leaf","book","book-open","flame","gem","rocket","brain","zap","crown"][i]}"></i></div>
        <div class="lv-num">LEVEL ${L.n} · ${tot} WORDS</div>
        <h3>${LEVEL_NAMES[i]}</h3>
        <div class="lv-desc">${LEVEL_DESCS[i]}</div>
        <div class="pbar ${complete?'green':''}"><div style="width:${pct}%"></div></div>
        <div class="lv-meta">
          <span class="chip">${done}/${tot} learned</span>
          ${testDone?`<span class="chip grn">test ${Math.round(testDone.score/testDone.total*100)}%</span>`:""}
        </div>
      </div>`;}).join("")}
  </div>`;
}

function renderLevel(n){
  setRoute(`level/${n}`);
  const L=LEVELS[n-1];
  const done=levelLearned(n), tot=L.words.length||100;
  const steps=[];

  // 1. learn + flashcards
  steps.push({ico:"fa-book-open",grad:"var(--grad-1)",t:"Learn the 100 words",
    d:`${done}/${tot} learned — one rich word page at a time`,
    btn:`<button class="btn btn-primary btn-sm" onclick="LearnMode.open(${n})">${done?"Continue":"Start"}</button>
         <button class="btn btn-ghost btn-sm" onclick="Flash.open(${n})"><i class="fa-solid fa-clone"></i> Flashcards</button>`,
    done:done===tot});

  // 2. checkpoint quizzes every 20 words
  for(let p=0;p<5;p++){
    const need=(p+1)*20, key=`quiz-${n}-${p}`, best=S.best[key];
    steps.push({ico:"fa-bolt",grad:"var(--grad-2)",t:`Checkpoint quiz ${p+1} · words ${p*20+1}–${need}`,
      d: best?`Best score ${best.score}/${best.total}`:`Unlocks after learning ${need} words (${Math.min(done,need)}/${need})`,
      btn:`<button class="btn btn-sm ${done>=need?"btn-primary":"btn-ghost"}" ${done>=need?"":"disabled"}
        onclick="Practice.start(buildCheckpointQuiz(${n},${p}),'Checkpoint ${p+1} · Level ${n}','${key}')">
        ${best?"Retake":"Take quiz"}</button>`,
      done:!!S.done[key]});
  }

  // 3. sentence completion after 50 / 100 words
  for(let h=0;h<2;h++){
    const need=(h+1)*50, key=`sent-${n}-${h}`, best=S.best[key];
    steps.push({ico:"fa-pen-nib",grad:"var(--grad-warm)",t:`Sentence completion ${h+1} · GRE fill-in-the-blank`,
      d: best?`Best ${best.score}/${best.total} · 50 questions`:`50 questions · unlocks at ${need} words (${Math.min(done,need)}/${need})`,
      btn:`<button class="btn btn-sm ${done>=need?"btn-warm":"btn-ghost"}" ${done>=need?"":"disabled"}
        onclick="Practice.start(buildSentenceSet(${n},${h}),'Sentence Completion ${h+1} · Level ${n}','${key}')">
        ${best?"Retake":"Start"}</button>`,
      done:!!S.done[key]});
  }

  // 4. reading passage
  const pKey=`passage-${n}`, pBest=S.best[pKey];
  const hasPassage=window.PASSAGES&&PASSAGES[n-1];
  steps.push({ico:"fa-file-lines",grad:"var(--grad-3)",t:`Reading passage · ${hasPassage?PASSAGES[n-1].title:"—"}`,
    d: pBest?`Best ${pBest.score}/${pBest.total} · GRE Reading Comprehension`:`600+ word GRE passage using this level's vocabulary, with ~50 questions`,
    btn:`<button class="btn btn-sm ${done>=tot?"btn-green":"btn-ghost"}" ${done>=tot&&hasPassage?"":"disabled"}
      onclick="openPassage(${n})">${pBest?"Reread":"Read & answer"}</button>`,
    done:!!S.done[pKey]});

  // 5. level test
  const tKey=`test-${n}`, tBest=S.best[tKey];
  steps.push({ico:"fa-graduation-cap",grad:"var(--grad-1)",t:"Level test · the full exam",
    d: tBest?`Best ${tBest.score}/${tBest.total} (${Math.round(tBest.score/tBest.total*100)}%)`:"Vocabulary + sentence completion + reading, all mixed",
    btn:`<button class="btn btn-sm ${done>=tot?"btn-primary":"btn-ghost"}" ${done>=tot?"":"disabled"}
      onclick="openLevelTest(${n})">${tBest?"Retake test":"Take test"}</button>`,
    done:!!S.done[tKey]});

  view().innerHTML=`
  <div class="page-head">
    <button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="renderLevels()"><i class="fa-solid fa-arrow-left"></i> All levels</button>
    <div class="eyebrow">Level ${n} · ${LEVEL_NAMES[n-1]}</div>
    <h1>${tot} Words · One Journey</h1>
    <p>${LEVEL_DESCS[n-1]}</p>
    <div style="margin-top:14px;max-width:420px"><div class="pbar"><div style="width:${Math.round(done/tot*100)}%"></div></div></div>
  </div>
  <div class="journey">
    ${steps.map(s=>`
      <div class="j-step anim-in">
        <div class="j-ico" style="background:${s.grad}"><i class="fa-solid ${s.ico}"></i></div>
        <div class="j-body"><h4>${s.t}</h4><p>${s.d}</p></div>
        ${s.done?'<i class="fa-solid fa-circle-check j-done"></i>':""}
        <div style="display:flex;gap:8px">${s.btn}</div>
      </div>`).join("")}
  </div>
  <div style="margin-top:26px">
    <div class="eyebrow">Browse all ${tot} words</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">
      ${L.words.map(w=>`<button class="chip ${isLearned(w.id)?'grn':''}" style="cursor:pointer"
        onclick="renderWordPage(${w.id})">${esc(w.w)}</button>`).join("")}
    </div>
  </div>`;
}

/* ==========================================================================
   STATISTICS with canvas charts
   ========================================================================== */
function renderStats(){
  setRoute("stats");
  renderStats.activeTab = renderStats.activeTab || "vocab";
  const active = renderStats.activeTab;

  const tabs = `
    <div class="pill-tabs" style="margin-bottom:20px;">
      <button class="pill-tab ${active==='vocab'?'on':''}" onclick="renderStats.switchTab('vocab')">Vocabulary Stats</button>
      <button class="pill-tab ${active==='quant'?'on':''}" onclick="renderStats.switchTab('quant')">Quant &amp; Logic Stats</button>
      <button class="pill-tab ${active==='da'?'on':''}" onclick="renderStats.switchTab('da')">Data Analysis Stats</button>
    </div>
  `;

  if (active === "vocab") {
    const cats=Object.entries(S.catStats).filter(([,v])=>v.q>=3);
    const sorted=[...cats].sort((a,b)=>(b[1].c/b[1].q)-(a[1].c/a[1].q));
    const strongest=sorted[0], weakest=sorted[sorted.length-1];
    const quizzes=Object.entries(S.done).filter(([k])=>k.startsWith("quiz-")||k.startsWith("sent-")||k==="weakquiz");
    const reads=Object.entries(S.done).filter(([k])=>k.startsWith("passage-"));
    const avg=list=>list.length?Math.round(list.reduce((a,[,v])=>a+v.score/v.total*100,0)/list.length):0;

    view().innerHTML=`
    <div class="page-head"><div class="eyebrow">Your numbers</div>
      <h1>Statistics</h1><p>Progress compounds — watch it happen.</p></div>

    ${tabs}

    <div class="grid grid-4">
      <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-1)"><i class="fa-solid fa-book"></i></div>
        <div class="sc-num">${learnedCount()}<small>/ ${ALL_WORDS.length}</small></div><div class="sc-label">Words learned</div></div>
      <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-3)"><i class="fa-solid fa-crosshairs"></i></div>
        <div class="sc-num">${totalAccuracy()}%</div><div class="sc-label">Total accuracy</div></div>
      <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-2)"><i class="fa-solid fa-bolt"></i></div>
        <div class="sc-num">${avg(quizzes)}%</div><div class="sc-label">Avg quiz score</div></div>
      <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-warm)"><i class="fa-solid fa-file-lines"></i></div>
        <div class="sc-num">${avg(reads)}%</div><div class="sc-label">Avg reading score</div></div>
    </div>

    <div class="grid grid-2" style="margin-top:16px">
      <div class="card"><div class="eyebrow">Weekly activity · words + minutes</div><canvas id="chWeek" class="chart"></canvas></div>
      <div class="card"><div class="eyebrow">30-day accuracy trend</div><canvas id="chMonth" class="chart"></canvas></div>
    </div>

    <div class="grid grid-2" style="margin-top:16px">
      <div class="card">
        <div class="eyebrow">Strong vs weak question types</div>
        ${cats.length? `
          <div style="margin:12px 0 6px;font-size:13.5px;display:flex;align-items:center;gap:7px"><i data-lucide="trending-up" style="color:var(--green)"></i>Strongest: <b>${strongest?esc(strongest[0]):"—"}</b> ${strongest?`(${Math.round(strongest[1].c/strongest[1].q*100)}%)`:""}</div>
          <div style="margin-bottom:14px;font-size:13.5px;display:flex;align-items:center;gap:7px"><i data-lucide="trending-down" style="color:var(--red)"></i>Weakest: <b>${weakest?esc(weakest[0]):"—"}</b> ${weakest?`(${Math.round(weakest[1].c/weakest[1].q*100)}%)`:""}</div>
          ${sorted.map(([k,v])=>{
            const p=Math.round(v.c/v.q*100);
            return `<div style="margin-bottom:10px">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-dim);font-weight:700;margin-bottom:4px">
                <span>${esc(k)}</span><span>${p}% (${v.c}/${v.q})</span></div>
              <div class="pbar ${p>=70?'green':''}"><div style="width:${p}%"></div></div></div>`;}).join("")}`
        :'<div class="empty-note" style="padding:26px"><i class="fa-solid fa-chart-simple"></i>Answer a few quizzes to unlock this breakdown.</div>'}
      </div>
      <div class="card">
        <div class="eyebrow">Study time</div>
        <div style="font-size:34px;font-weight:800;margin:10px 0 4px">${fmtTime(totalSeconds())}</div>
        <div style="color:var(--text-dim);font-size:13px;margin-bottom:16px">total time · streak ${streakDays()} day${streakDays()===1?"":"s"}</div>
        <div class="eyebrow">Level progress</div>
        ${LEVELS.map(L=>{
          const p=L.words.length?Math.round(levelLearned(L.n)/L.words.length*100):0;
          return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
            <span style="font-family:var(--font-mono);font-size:11px;width:26px;color:var(--text-faint)">L${L.n}</span>
            <div class="pbar" style="flex:1"><div style="width:${p}%"></div></div>
            <span style="font-size:11px;color:var(--text-dim);width:36px;text-align:right">${p}%</span></div>`;}).join("")}
      </div>
    </div>`;

    drawWeekChart(); drawMonthChart();
  }
  else if (active === "quant") {
    const qm = quantMastery();
    view().innerHTML = `
      <div class="page-head"><div class="eyebrow">Your numbers</div>
        <h1>Statistics</h1><p>Progress compounds — watch it happen.</p></div>
      
      ${tabs}

      <div class="grid grid-4" style="margin-bottom:16px">
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-1)"><i class="fa-solid fa-gauge"></i></div>
          <div class="sc-num">${qm.mastery}%</div><div class="sc-label">Overall Mastery</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-3)"><i class="fa-solid fa-graduation-cap"></i></div>
          <div class="sc-num">~${qm.readiness}</div><div class="sc-label">Est. GRE Readiness</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-2)"><i class="fa-solid fa-book-open-check"></i></div>
          <div class="sc-num">${quantLessonsDone()}<small>/ ${quantAllLessons()}</small></div><div class="sc-label">Lessons Done</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-warm)"><i class="fa-solid fa-target"></i></div>
          <div class="sc-num">${qm.acc}%</div><div class="sc-label">Quant Accuracy</div></div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="eyebrow">Concept Accuracy Breakdown</div>
          <div style="margin-top:10px;">
            ${Object.keys(qm.stats.topics).length ? Object.entries(qm.stats.topics).map(([k,v])=>{
              const p=Math.round(v.c/v.q*100);
              return `<div style="margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-dim);font-weight:700;margin-bottom:4px">
                  <span>${esc(k)}</span><span>${p}% (${v.c}/${v.q})</span></div>
                <div class="pbar ${p>=70?'green':''}"><div style="width:${p}%"></div></div></div>`;
            }).join("") : '<div class="empty-note" style="padding:26px"><i class="fa-solid fa-chart-simple"></i>Start quant quizzes to see concept breakdown.</div>'}
          </div>
        </div>
        <div class="card">
          <div class="eyebrow">Quant &amp; Logic Summary</div>
          <div style="font-size:13.5px; line-height:1.7; margin-top:10px;">
            <div style="margin-bottom:8px;">Total Questions Answered: <b>${qm.stats.answered}</b></div>
            <div style="margin-bottom:8px;">Total Correct Answers: <b>${qm.stats.correct}</b></div>
            <div style="margin-bottom:8px; display:flex; align-items:center; gap:7px;">
              <i data-lucide="trending-up" style="color:var(--green)"></i> Strongest: <b>${qm.stats.strong?esc(qm.stats.strong[0]):"—"}</b> ${qm.stats.strong?`(${Math.round(qm.stats.strong[1].c/qm.stats.strong[1].q*100)}%)`:""}
            </div>
            <div style="margin-bottom:8px; display:flex; align-items:center; gap:7px;">
              <i data-lucide="trending-down" style="color:var(--red)"></i> Weakest: <b>${qm.stats.weak?esc(qm.stats.weak[0]):"—"}</b> ${qm.stats.weak?`(${Math.round(qm.stats.weak[1].c/qm.stats.weak[1].q*100)}%)`:""}
            </div>
          </div>
        </div>
      </div>
    `;
  }
  else if (active === "da") {
    const da = getDAStats();
    const pct = da.total ? Math.round(da.answered / da.total * 100) : 0;
    const accPct = da.answered ? Math.round(da.correct / da.answered * 100) : 0;
    
    const conceptArray = Object.entries(da.conceptMap).map(([concept, v]) => ({
      concept,
      cCorrect: v.c,
      cTotal: v.q,
      acc: v.q ? v.c / v.q : 0
    }));
    
    const strengths = conceptArray.filter(s => s.acc >= 0.8 && s.cTotal >= 3);
    const weak = conceptArray.filter(s => s.acc < 0.6);
    const needsWork = conceptArray.filter(s => s.acc < 0.75).sort((a,b) => a.acc - b.acc);
    
    const challengeTotal = window.BONUS ? window.BONUS.length : 20;
    const challengeAnswered = Object.keys(da.bonusAnswers).length;
    const challengeCorrect = Object.values(da.bonusAnswers).filter(a => a.correct).length;

    view().innerHTML = `
      <div class="page-head"><div class="eyebrow">Your numbers</div>
        <h1>Statistics</h1><p>Progress compounds — watch it happen.</p></div>
      
      ${tabs}

      <div class="grid grid-4" style="margin-bottom:16px">
        <div class="card stat-card" onclick="Quant.openDataAnalysis()" style="cursor:pointer;"><div class="sc-ico" style="background:var(--grad-1)"><i data-lucide="bar-chart-3"></i></div>
          <div class="sc-num">${da.answered}<small>/ ${da.total}</small></div><div class="sc-label">Questions Answered</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-3)"><i data-lucide="crosshair"></i></div>
          <div class="sc-num">${accPct}%</div><div class="sc-label">Data Accuracy</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-2)"><i data-lucide="graduation-cap"></i></div>
          <div class="sc-num">~${da.estScore}</div><div class="sc-label">Est. Quant Score</div></div>
        <div class="card stat-card"><div class="sc-ico" style="background:var(--grad-warm)"><i data-lucide="award"></i></div>
          <div class="sc-num">${challengeCorrect}<small>/ ${challengeTotal}</small></div><div class="sc-label">Challenge gauntlet</div></div>
      </div>

      <div style="margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-dim);font-weight:700;margin-bottom:6px">
          <span>Overall completion</span><span>${da.answered} / ${da.total} (${pct}%)</span></div>
        <div class="pbar"><div style="width:${pct}%"></div></div>
      </div>

      <div class="grid grid-2" style="margin-top:16px">
        <div class="card">
          <div class="eyebrow">STRENGTHS &amp; WEAKNESSES BY CONCEPT</div>
          <div class="sw-cols" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:10px;">
            <div class="sw-col strong" style="background:var(--bg-soft); border:1px solid var(--glass-brd); border-radius:var(--radius-md); padding:12px;">
              <h4 style="color:var(--green); font-size:11px; font-family:var(--font-mono); margin-top:0;">SOLID (≥ 80%)</h4>
              ${strengths.length ? strengths.map(s=>`<div style="font-size:12px; margin-bottom:4px;"><b>${s.concept}</b> — ${s.cCorrect}/${s.cTotal}</div>`).join('') : '<div style="font-size:12px; color:var(--text-faint);">None yet.</div>'}
            </div>
            <div class="sw-col weak" style="background:var(--bg-soft); border:1px solid var(--glass-brd); border-radius:var(--radius-md); padding:12px;">
              <h4 style="color:var(--red); font-size:11px; font-family:var(--font-mono); margin-top:0;">NEEDS REVIEW (&lt; 60%)</h4>
              ${weak.length ? weak.map(s=>`<div style="font-size:12px; margin-bottom:4px;"><b>${s.concept}</b> — ${s.cCorrect}/${s.cTotal}</div>`).join('') : '<div style="font-size:12px; color:var(--text-faint);">None.</div>'}
            </div>
          </div>
        </div>

        <div class="card">
          <div class="eyebrow">PERSONALIZED REVISION PLAN</div>
          <div class="plan-list" style="margin-top:10px;">
            ${needsWork.length ? needsWork.map(s=>`
              <div class="plan-item" style="background:var(--bg-soft); border:1px solid var(--glass-brd); border-radius:var(--radius-md); padding:10px; margin-bottom:6px; font-size:12.5px;">
                <b>${s.concept}</b> <span class="plan-acc" style="color:var(--red); font-family:var(--font-mono); font-size:11px;">(${Math.round(s.acc*100)}% accuracy)</span><br>
                <div style="font-size:12px; color:var(--text-dim); margin-top:4px;">
                  ${CONCEPT_ADVICE[s.concept] || 'Review missed questions and read details.'}
                </div>
              </div>`).join('') : '<div class="plan-item" style="background:var(--bg-soft); border:1px solid var(--glass-brd); border-radius:var(--radius-md); padding:10px; font-size:12.5px; color:var(--green)"><b>Full pass achieved!</b> Maintain speed and double-check mixtures and charts.</div>'}
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <div class="eyebrow">Case Study Accuracy Breakdown</div>
        <div class="breakdown" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:10px; margin-top:10px;">
          ${da.caseStats.map(cb => {
            const p = cb.total ? Math.round(cb.answered / cb.total * 100) : 0;
            const correctPct = cb.answered ? Math.round(cb.correct / cb.answered * 100) : 0;
            return `
              <div style="background:var(--bg-soft); border:1px solid var(--glass-brd); border-radius:var(--radius-md); padding:10px;">
                <div style="font-weight:600; font-size:12.5px; margin-bottom:4px;">${cb.title}</div>
                <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--text-dim); margin-bottom:4px;">
                  <span>${cb.correct}/${cb.total} correct</span>
                  <span>${correctPct}% accuracy</span>
                </div>
                <div class="pbar ${correctPct>=75?'green':''}"><div style="width:${p}%"></div></div>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  if (window.renderIcons) window.renderIcons();
}

renderStats.switchTab = function(tab) {
  renderStats.activeTab = tab;
  renderStats();
};

/* ---- canvas helpers (device-pixel aware) ---- */
function prepCanvas(id){
  const cv=document.getElementById(id); if(!cv) return null;
  const dpr=window.devicePixelRatio||1, r=cv.getBoundingClientRect();
  cv.width=r.width*dpr; cv.height=220*dpr;
  const ctx=cv.getContext("2d"); ctx.scale(dpr,dpr);
  return {ctx,w:r.width,h:220};
}
const css=v=>getComputedStyle(document.body).getPropertyValue(v).trim();

function drawWeekChart(){
  const c=prepCanvas("chWeek"); if(!c) return;
  const {ctx,w,h}=c;
  const days=[...Array(7)].map((_,i)=>{
    const t=Date.now()-(6-i)*DAY, k=todayKey(t), d=S.daily[k]||{learned:0,sec:0};
    return {label:new Date(t).toLocaleDateString("en",{weekday:"short"}), words:d.learned, mins:Math.round(d.sec/60)};
  });
  const max=Math.max(4,...days.map(d=>Math.max(d.words,d.mins)));
  const bw=w/7;
  ctx.font="600 11px Inter"; ctx.textAlign="center";
  days.forEach((d,i)=>{
    const x=i*bw+bw/2;
    const wh=(d.words/max)*(h-58), mh=(d.mins/max)*(h-58);
    ctx.fillStyle=css("--accent");   roundBar(ctx,x-13,h-34-wh,11,wh);
    ctx.fillStyle=css("--green");    roundBar(ctx,x+2,h-34-mh,11,mh);
    ctx.fillStyle=css("--text-faint"); ctx.fillText(d.label,x,h-14);
  });
  ctx.fillStyle=css("--accent"); ctx.fillRect(w-150,8,10,10);
  ctx.fillStyle=css("--text-dim"); ctx.textAlign="left"; ctx.fillText("words",w-134,17);
  ctx.fillStyle=css("--green"); ctx.fillRect(w-84,8,10,10);
  ctx.fillStyle=css("--text-dim"); ctx.fillText("minutes",w-68,17);
}
function roundBar(ctx,x,y,w,h){
  if(h<2) h=2;
  ctx.beginPath();
  ctx.roundRect? ctx.roundRect(x,y,w,h,4) : ctx.rect(x,y,w,h);
  ctx.fill();
}
function drawMonthChart(){
  const c=prepCanvas("chMonth"); if(!c) return;
  const {ctx,w,h}=c;
  const pts=[...Array(30)].map((_,i)=>{
    const k=todayKey(Date.now()-(29-i)*DAY), d=S.daily[k];
    const q=d?d.qq+d.rq:0, cc=d?d.qc+d.rc:0;
    return q? Math.round(cc/q*100) : null;
  });
  // grid
  ctx.strokeStyle=css("--glass-brd"); ctx.lineWidth=1;
  [0,25,50,75,100].forEach(p=>{
    const y=14+(h-52)*(1-p/100);
    ctx.beginPath(); ctx.moveTo(30,y); ctx.lineTo(w-8,y); ctx.stroke();
    ctx.fillStyle=css("--text-faint"); ctx.font="600 10px Inter"; ctx.textAlign="right";
    ctx.fillText(p+"%",26,y+3);
  });
  // line
  ctx.strokeStyle=css("--accent"); ctx.lineWidth=2.5; ctx.lineJoin="round";
  ctx.beginPath();
  let started=false;
  pts.forEach((p,i)=>{
    if(p==null) return;
    const x=30+(w-42)*(i/29), y=14+(h-52)*(1-p/100);
    started? ctx.lineTo(x,y):(ctx.moveTo(x,y),started=true);
  });
  ctx.stroke();
  // dots
  ctx.fillStyle=css("--accent");
  pts.forEach((p,i)=>{
    if(p==null) return;
    const x=30+(w-42)*(i/29), y=14+(h-52)*(1-p/100);
    ctx.beginPath(); ctx.arc(x,y,3,0,7); ctx.fill();
  });
  if(!started){
    ctx.fillStyle=css("--text-faint"); ctx.font="600 12px Inter"; ctx.textAlign="center";
    ctx.fillText("Answer questions to see your accuracy trend",w/2,h/2);
  }
}

/* ==========================================================================
   SEARCH with autocomplete + highlight
   ========================================================================== */
function initSearch(){
  const inp=document.getElementById("searchInput");
  const drop=document.getElementById("searchDrop");
  let sel=-1, hits=[];

  const close=()=>{drop.classList.remove("open"); sel=-1;};
  const run=()=>{
    const q=inp.value.trim().toLowerCase();
    if(q.length<1){ close(); return; }
    hits=ALL_WORDS.filter(w=>w.w.toLowerCase().includes(q) || w.m.toLowerCase().includes(q)).slice(0,12);
    if(!hits.length){ drop.innerHTML='<div class="search-hit" style="cursor:default;color:var(--text-faint)">No matches</div>'; drop.classList.add("open"); return; }
    drop.innerHTML=hits.map((w,i)=>{
      const hi=esc(w.w).replace(new RegExp("("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","i"),"<b>$1</b>");
      return `<div class="search-hit ${i===sel?'sel':''}" data-id="${w.id}">
        <span style="font-family:var(--font-display);font-weight:600">${hi}</span>
        <span class="sh-meaning">${esc(w.m)}</span>
        <span class="sh-lvl">L${w.level}</span></div>`;
    }).join("");
    drop.classList.add("open");
    drop.querySelectorAll(".search-hit").forEach(el=>el.addEventListener("mousedown",e=>{
      e.preventDefault(); renderWordPage(+el.dataset.id); close(); inp.blur();
    }));
  };

  inp.addEventListener("input",()=>{sel=-1; run();});
  inp.addEventListener("focus",run);
  inp.addEventListener("blur",()=>setTimeout(close,150));
  inp.addEventListener("keydown",e=>{
    if(e.key==="ArrowDown"){e.preventDefault(); sel=Math.min(sel+1,hits.length-1); run();}
    else if(e.key==="ArrowUp"){e.preventDefault(); sel=Math.max(sel-1,0); run();}
    else if(e.key==="Enter"&&sel>=0&&hits[sel]){ renderWordPage(hits[sel].id); close(); inp.blur(); }
    else if(e.key==="Escape"){ close(); inp.blur(); }
  });
}

/* ==========================================================================
   theme, topbar, keyboard, init
   ========================================================================== */
function applyTheme(){
  document.body.dataset.theme=S.settings.theme;
  const ic=document.querySelector("#themeToggle i");
  if(ic) ic.className=S.settings.theme==="dark"?"fa-solid fa-moon":"fa-solid fa-sun";
  const iframe = document.getElementById("daIframe");
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage({ type: "da-settheme", theme: S.settings.theme }, "*");
  }
}
function toggleTheme(){
  S.settings.theme=S.settings.theme==="dark"?"light":"dark";
  save(); applyTheme();
  if(route==="stats") renderStats();     // re-draw charts with new palette
}

function updateTopbar(){
  const st=document.getElementById("streakNum");
  if(st) st.textContent=streakDays();
  const goal=document.getElementById("goalChip");
  if(goal){
    const t=dayEntry();
    goal.innerHTML=`<i class="fa-solid fa-bullseye" style="color:var(--green)"></i> ${Math.min(t.learned,S.settings.goal)}/${S.settings.goal} today`;
  }
}

document.addEventListener("keydown",e=>{
  const tag=document.activeElement.tagName;
  if(tag==="INPUT"||tag==="TEXTAREA") return;
  if(e.key==="/"){ e.preventDefault(); document.getElementById("searchInput").focus(); return; }
  // learning + flashcard shortcuts
  if(route.startsWith("learn/")){
    if(e.key==="ArrowRight") LearnMode.next();
    else if(e.key==="ArrowLeft") LearnMode.prev();
    else if(e.key===" "){ e.preventDefault(); LearnMode.toggleReveal(); }
    else if(e.key.toLowerCase()==="l") LearnMode.learn();
  }else if(route.startsWith("flash/")){
    if(e.key==="ArrowRight") Flash.next();
    else if(e.key==="ArrowLeft") Flash.prev();
    else if(e.key===" "){ e.preventDefault(); Flash.flip(); }
  }else if(route==="quiz-run" && !Practice.locked){
    const n="1234".indexOf(e.key);
    if(n>=0 && Practice.q() && n<Practice.q().opts.length) Practice.pick(n);
  }else if(route==="quiz-run" && Practice.locked && e.key==="Enter"){
    Practice.next();
  }
});

/* message listener for Data Analysis module iframe */
window.addEventListener("message", e => {
  const d = e.data || {};
  if (d.type === "da-progress") {
    const prev = S.dataAnalysis || { answered: 0, correct: 0 };
    const diffAns = d.answered - prev.answered;
    const diffCorr = d.correct - prev.correct;

    S.dataAnalysis = {
      answered: d.answered,
      correct: d.correct,
      total: d.total,
      done: d.done,
      estScore: d.estScore,
      concepts: d.concepts,
      ts: Date.now()
    };

    if (diffAns > 0) {
      const today = dayEntry();
      today.qq += diffAns;
      today.qc += diffCorr;
    }

    save();
    updateTopbar();
  }
});

document.getElementById("themeToggle").addEventListener("click",toggleTheme);
document.getElementById("hamburger").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{
  const r=b.dataset.route;
  if(r==="dashboard") renderDashboard();
  else if(r==="levels") renderLevels();
  else if(r==="srs") renderSrs();
  else if(r==="review") renderReview("weak");
  else if(r==="games") Games.hub();
  else if(r==="stats") renderStats();
  else if(r==="quant") Quant.hub();
  else if(r==="data-analysis") Quant.openDataAnalysis();
  else if(r==="syllogism") Syllogism.open();
}));

/* boot */
applyTheme();
initSearch();
renderDashboard();
updateSrsBadge();
