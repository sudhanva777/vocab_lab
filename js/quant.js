/* ==========================================================================
   quant.js — Advanced GRE Quant Mastery + GRE Logical Reasoning (Syllogisms).

   Reuses the existing infrastructure with ZERO duplication:
     • rendering into #view, setRoute(), renderIcons()  (app shell)
     • Practice.start(...)                              (quiz engine)
     • S.done / S.catStats / setDone() / save()         (progress + storage)
     • the flat design-system CSS classes               (styles.css)

   Public entry points (wired from the sidebar in app.js):
     Quant.hub()        — the Quant Mastery landing page
     Syllogism.open()   — the Syllogisms module
   ========================================================================== */

"use strict";

/* ---- module registry -------------------------------------------------------
   Quant modules live in window.QUANT[...]; the syllogism module is a single
   top-level module. All share the shape {id,title,icon,blurb,lessons,questions}. */
const QUANT_ORDER = ["settheory","tables","permcomb","wordproblems"];

function moduleById(id){
  if(window.QUANT && QUANT[id]) return QUANT[id];
  if(window.SYLLOGISM && SYLLOGISM.id===id) return SYLLOGISM;
  return null;
}
function moduleRoute(id){ return id==="syllogism" ? "syllogism" : "quant"; }
function moduleBack(id){ return id==="syllogism" ? renderDashboard : ()=>Quant.hub(); }

/* ---- progress helpers (derived entirely from existing S state) ------------ */
const QUANT_CAT_RX = /^(Set Theory|Tables|Perm\/Comb|Mixed|Syllogism)/;

function quantLessonKey(id, lessonId){ return `qlesson-${id}-${lessonId}`; }
function quantQuizKey(id){ return `qz-${id}`; }

function quantAllLessons(){
  let n=0; QUANT_ORDER.forEach(k=>{ if(QUANT[k]) n+=QUANT[k].lessons.length; });
  if(window.SYLLOGISM) n+=SYLLOGISM.lessons.length;
  return n;
}
function quantLessonsDone(){
  return Object.keys(S.done).filter(k=>k.indexOf("qlesson-")===0).length;
}
function quantQuizzesDone(){
  return Object.keys(S.done).filter(k=>k.indexOf("qz-")===0).length;
}
/** accuracy across all quant/logic categories, plus strong/weak topic tallies */
function quantStats(){
  let q=0,c=0; const topics={};
  for(const cat in S.catStats){
    if(!QUANT_CAT_RX.test(cat)) continue;
    const v=S.catStats[cat]; q+=v.q; c+=v.c;
    const top=cat.split(" · ")[0];
    const t=topics[top]||(topics[top]={q:0,c:0}); t.q+=v.q; t.c+=v.c;
  }
  const acc = q? Math.round(c/q*100) : 0;
  const ranked=Object.entries(topics).filter(([,v])=>v.q>0)
    .sort((a,b)=>(b[1].c/b[1].q)-(a[1].c/a[1].q));
  return { answered:q, correct:c, acc, strong:ranked[0]||null, weak:ranked[ranked.length-1]||null, topics };
}
/** blended mastery % and a clearly-labelled estimated GRE-readiness band */
function quantMastery(){
  const lessonPct = quantAllLessons()? quantLessonsDone()/quantAllLessons()*100 : 0;
  const st=quantStats();
  const mastery=Math.round(0.5*lessonPct + 0.5*st.acc);
  const readiness=130+Math.round(mastery*0.40);      // 0% → 130, 100% → 170
  return { mastery, readiness, lessonPct:Math.round(lessonPct), acc:st.acc, stats:st };
}

/* ==========================================================================
   Quant Mastery hub
   ========================================================================== */
const Quant = {
  openDataAnalysis(){
    setRoute("data-analysis");
    view().innerHTML = `
      <div style="width:100%; height:calc(100vh - 120px); position:relative; overflow:hidden; border-radius:var(--radius); border:1px solid var(--glass-brd); background:var(--panel);">
        <iframe id="daIframe" src="modules/data-analysis/index.html?theme=${S.settings.theme}" style="width:100%; height:100%; border:none; background:transparent;"></iframe>
      </div>
    `;
    if(window.renderIcons) window.renderIcons();
  },

  hub(){
    setRoute("quant");
    const m=quantMastery();
    const cards=QUANT_ORDER.map(k=>QUANT[k]).filter(Boolean).map(mod=>{
      const done=mod.lessons.filter(L=>S.done[quantLessonKey(mod.id,L.id)]).length;
      const quiz=S.done[quantQuizKey(mod.id)];
      return `<div class="card module-card" onclick="Module.topic('${mod.id}')">
        <div class="mc-ico"><i data-lucide="${mod.icon}"></i></div>
        <h3>${esc(mod.title)}</h3>
        <p>${esc(mod.blurb)}</p>
        <div class="mc-meta">
          <span class="chip"><i data-lucide="book-open-check"></i> ${done}/${mod.lessons.length} lessons</span>
          <span class="chip"><i data-lucide="list-checks"></i> ${mod.questions.length} questions</span>
          ${quiz?`<span class="chip grn"><i data-lucide="circle-check"></i> ${quiz.score}/${quiz.total}</span>`:""}
        </div>
      </div>`;}).join("");

    // Calculate Data Analysis completed info
    const daStats = getDAStats();
    const daCard = `
      <div class="card module-card" onclick="Quant.openDataAnalysis()">
        <div class="mc-ico"><i data-lucide="bar-chart-3"></i></div>
        <h3>GRE Data Analysis Mastery Lab</h3>
        <p>14 case studies, 116 interactive charts and tables, and 170-level challenge gauntlet.</p>
        <div class="mc-meta">
          <span class="chip"><i data-lucide="list-checks"></i> ${daStats.answered} / ${daStats.total} answered</span>
          ${daStats.answered ? `<span class="chip grn"><i data-lucide="circle-check"></i> Est. Score: ${daStats.estScore}</span>` : ""}
        </div>
      </div>
    `;

    view().innerHTML=`
      <div class="page-head">
        <div class="eyebrow">Advanced GRE Quant Mastery</div>
        <h1>Quant Mastery</h1>
        <p>Set theory, data interpretation, counting and elite mixed word problems — lessons, interactive diagrams and 170-level practice, all tracked below.</p>
      </div>

      <div class="grid grid-4" style="margin-bottom:6px">
        ${statTile("gauge", m.mastery+"%", "Mastery")}
        ${statTile("graduation-cap", "~"+m.readiness, "Est. GRE readiness")}
        ${statTile("book-open-check", quantLessonsDone()+"/"+quantAllLessons(), "Lessons done")}
        ${statTile("target", (m.acc||0)+"%", "Quant accuracy")}
      </div>

      <div class="grid grid-2" style="margin:14px 0 6px">
        <div class="card">
          <div class="eyebrow">Overall mastery</div>
          <div class="pbar" style="margin:10px 0 6px"><div style="width:${m.mastery}%"></div></div>
          <div class="mc-sub">${quantQuizzesDone()} quiz${quantQuizzesDone()===1?"":"zes"} completed · ${fmtTime(totalSeconds())} studied · ${streakDays()}-day streak</div>
        </div>
        <div class="card">
          <div class="eyebrow">Strong vs weak topics</div>
          <div class="mc-sub" style="display:flex;align-items:center;gap:7px;margin-top:8px"><i data-lucide="trending-up" style="color:var(--green)"></i> Strongest: <b>${m.stats.strong?esc(m.stats.strong[0]):"—"}</b> ${m.stats.strong?`(${Math.round(m.stats.strong[1].c/m.stats.strong[1].q*100)}%)`:""}</div>
          <div class="mc-sub" style="display:flex;align-items:center;gap:7px;margin-top:6px"><i data-lucide="trending-down" style="color:var(--red)"></i> Weakest: <b>${m.stats.weak?esc(m.stats.weak[0]):"—"}</b> ${m.stats.weak?`(${Math.round(m.stats.weak[1].c/m.stats.weak[1].q*100)}%)`:""}</div>
        </div>
      </div>

      <div class="eyebrow" style="margin:20px 0 10px">Modules</div>
      <div class="grid grid-2">${cards}${daCard}</div>`;
  }
};

function statTile(icon, num, label){
  return `<div class="card stat-card">
    <div class="sc-ico"><i data-lucide="${icon}"></i></div>
    <div class="sc-num">${num}</div>
    <div class="sc-label">${esc(label)}</div>
  </div>`;
}

/* ==========================================================================
   Syllogism module entry
   ========================================================================== */
const Syllogism = {
  open(){ setRoute("syllogism"); Module.topic("syllogism"); }
};

/* ==========================================================================
   Generic module renderer (topic page, lesson viewer, quiz launcher)
   Works for every module object, so quant and logic share one implementation.
   ========================================================================== */
const Module = {
  /* topic / module landing: lesson list + practice launcher */
  topic(id){
    const mod=moduleById(id); if(!mod) return;
    setRoute(moduleRoute(id));
    const isSyl = id==="syllogism";
    const lessons=mod.lessons.map((L,i)=>{
      const done=!!S.done[quantLessonKey(id,L.id)];
      return `<div class="lesson-row" onclick="Module.lesson('${id}',${i})">
        <div class="lr-ico ${done?"done":""}"><i data-lucide="${done?"circle-check":"circle-dot"}"></i></div>
        <div class="lr-body"><h4>${esc(L.title)}</h4>
          <p>${L.minutes} min read${L.venn?" · interactive Venn diagram":""}</p></div>
        <i data-lucide="chevron-right" class="lr-chev"></i>
      </div>`;}).join("");
    const quiz=S.done[quantQuizKey(id)];

    view().innerHTML=`
      <div class="page-head">
        <button class="btn btn-ghost btn-sm" style="margin-bottom:12px" onclick="(${isSyl?"renderDashboard":"Quant.hub"})()"><i data-lucide="arrow-left"></i> ${isSyl?"Dashboard":"Quant Mastery"}</button>
        <div class="eyebrow">${isSyl?"Verbal Reasoning":"Quant module"}</div>
        <h1>${esc(mod.title)}</h1>
        <p>${esc(mod.blurb)}</p>
      </div>

      <div class="eyebrow" style="margin:6px 0 10px">Lessons</div>
      <div class="lesson-list-wrap">${lessons}</div>

      <div class="card" style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap">
        <div>
          <h4 style="margin:0 0 3px;font-size:14.5px">Practice set — ${mod.questions.length} questions</h4>
          <p class="mc-sub" style="margin:0">Single choice · multiple answer · numeric entry · quantitative comparison${isSyl?"":" · data interpretation"}. Every answer is fully explained.</p>
          ${quiz?`<p class="mc-sub" style="margin:6px 0 0">Best: <b>${quiz.score}/${quiz.total}</b> (${Math.round(quiz.score/quiz.total*100)}%)</p>`:""}
        </div>
        <button class="btn btn-primary" onclick="Module.quiz('${id}')"><i data-lucide="play"></i> ${quiz?"Retake":"Start"} practice</button>
      </div>`;
  },

  /* lesson viewer: content + (optional) interactive Venn + prev/next */
  lesson(id, idx){
    const mod=moduleById(id); if(!mod) return;
    setRoute(moduleRoute(id));
    const L=mod.lessons[idx]; if(!L) return;
    setDone(quantLessonKey(id,L.id), 1, 1);            // mark viewed (reuses S.done)

    const prev=idx>0, next=idx<mod.lessons.length-1;
    view().innerHTML=`
      <div class="lesson-shell">
        <button class="btn btn-ghost btn-sm" style="margin-bottom:14px" onclick="Module.topic('${id}')"><i data-lucide="arrow-left"></i> ${esc(mod.title)}</button>
        <div class="card lesson-card">
          <div class="eyebrow">Lesson ${idx+1} of ${mod.lessons.length} · ${L.minutes} min</div>
          <h2 class="lesson-title">${esc(L.title)}</h2>
          <div class="lesson-body">${L.html}</div>
          ${L.venn?`<div id="vennHost"></div>`:""}
        </div>
        <div class="lesson-nav">
          <button class="btn btn-ghost" ${prev?"":"disabled"} onclick="Module.lesson('${id}',${idx-1})"><i data-lucide="arrow-left"></i> Previous</button>
          ${next
            ? `<button class="btn btn-primary" onclick="Module.lesson('${id}',${idx+1})">Next lesson <i data-lucide="arrow-right"></i></button>`
            : `<button class="btn btn-primary" onclick="Module.quiz('${id}')">Practice questions <i data-lucide="arrow-right"></i></button>`}
        </div>
      </div>`;
    view().scrollTop=0;
    if(L.venn) VennTool.mount("vennHost", L.venn);
  },

  /* launch the module's question bank through the shared quiz engine */
  quiz(id){
    const mod=moduleById(id); if(!mod) return;
    Practice.start(mod.questions, mod.title, quantQuizKey(id), null, ()=>Module.topic(id));
  }
};

/* ==========================================================================
   VennTool — interactive, clickable Venn regions (flat highlight only).
   Regions are computed exactly with canvas composite operations, so the
   highlight is pixel-accurate with no fancy graphics or libraries.
   ========================================================================== */
const VennTool = {
  cv:null, circles:[], n:2, region:null,

  regionDefs(n){
    return n===2 ? {
      onlyA:{inc:[0],exc:[1], label:"Only A", note:"A \\ B — in A but not B."},
      onlyB:{inc:[1],exc:[0], label:"Only B", note:"B \\ A — in B but not A."},
      AB:{inc:[0,1],exc:[], label:"A ∩ B", note:"In both A and B (the overlap)."},
      neither:{inc:[],exc:[0,1], label:"Neither", note:"(A ∪ B)′ — outside both sets."}
    } : {
      onlyA:{inc:[0],exc:[1,2], label:"Only A", note:"In A alone — not B, not C."},
      onlyB:{inc:[1],exc:[0,2], label:"Only B", note:"In B alone — not A, not C."},
      onlyC:{inc:[2],exc:[0,1], label:"Only C", note:"In C alone — not A, not B."},
      AB:{inc:[0,1],exc:[2], label:"A ∩ B only", note:"In A and B but not C."},
      AC:{inc:[0,2],exc:[1], label:"A ∩ C only", note:"In A and C but not B."},
      BC:{inc:[1,2],exc:[0], label:"B ∩ C only", note:"In B and C but not A."},
      ABC:{inc:[0,1,2],exc:[], label:"All three", note:"A ∩ B ∩ C — in every set; added back in inclusion–exclusion."},
      neither:{inc:[],exc:[0,1,2], label:"Neither", note:"(A ∪ B ∪ C)′ — outside all three sets."}
    };
  },

  mount(hostId, n){
    const host=document.getElementById(hostId); if(!host) return;
    this.n=n; this.region=null;
    const DPR=Math.min(window.devicePixelRatio||1, 2);
    const W=360, H=n===2?200:230;
    this.circles = n===2
      ? [{x:145,y:100,r:74},{x:215,y:100,r:74}]
      : [{x:150,y:92,r:66},{x:230,y:92,r:66},{x:190,y:162,r:66}];
    const defs=this.regionDefs(n);
    const btns=Object.keys(defs).map(k=>
      `<button class="venn-btn" data-r="${k}" onclick="VennTool.pick('${k}')">${defs[k].label}</button>`).join("");

    host.innerHTML=`<div class="venn-tool">
      <canvas id="vennCanvas" width="${W*DPR}" height="${H*DPR}" style="width:${W}px;height:${H}px"></canvas>
      <div class="venn-side">
        <div class="venn-btns">${btns}</div>
        <div class="venn-caption" id="vennCaption">Click a region to highlight it.</div>
      </div>
    </div>`;
    this.cv=document.getElementById("vennCanvas");
    this.cv.getContext("2d").scale(DPR,DPR);
    this.draw();
  },

  pick(key){
    const defs=this.regionDefs(this.n);
    this.region=defs[key];
    document.querySelectorAll(".venn-btn").forEach(b=>b.classList.toggle("on", b.dataset.r===key));
    const cap=document.getElementById("vennCaption");
    if(cap) cap.innerHTML=`<b>${this.region.label}</b> — ${this.region.note}`;
    this.draw();
  },

  draw(){
    const cv=this.cv; if(!cv) return;
    const ctx=cv.getContext("2d");
    const DPR=Math.min(window.devicePixelRatio||1, 2);
    const W=cv.width/DPR, H=cv.height/DPR;
    ctx.clearRect(0,0,W,H);
    const accent=cssVar("--accent"), border=cssVar("--glass-brd"),
          text=cssVar("--text"), soft=cssVar("--accent-bg");
    const path=(c2,c)=>{ c2.beginPath(); c2.arc(c.x,c.y,c.r,0,Math.PI*2); };

    /* faint fill of all circles so the structure is always visible */
    ctx.save();
    this.circles.forEach(c=>{ path(ctx,c); ctx.fillStyle=soft; ctx.fill(); });
    ctx.restore();

    /* solid highlight of the selected region via composite ops on a layer */
    if(this.region){
      const off=document.createElement("canvas"); off.width=cv.width; off.height=cv.height;
      const o=off.getContext("2d"); o.scale(DPR,DPR); o.fillStyle=accent;
      const R=this.region;
      if(R.inc.length===0){                          // "neither": whole minus circles
        o.fillRect(0,0,W,H);
        this.circles.forEach(c=>{ o.globalCompositeOperation="destination-out"; path(o,c); o.fill(); });
      }else{
        o.globalCompositeOperation="source-over"; path(o,this.circles[R.inc[0]]); o.fill();
        for(let k=1;k<R.inc.length;k++){ o.globalCompositeOperation="destination-in"; path(o,this.circles[R.inc[k]]); o.fill(); }
        R.exc.forEach(e=>{ o.globalCompositeOperation="destination-out"; path(o,this.circles[e]); o.fill(); });
      }
      ctx.globalAlpha=0.85; ctx.drawImage(off,0,0,W,H); ctx.globalAlpha=1;
    }

    /* circle outlines + labels on top */
    ctx.lineWidth=1.6; ctx.strokeStyle=accent;
    this.circles.forEach(c=>{ path(ctx,c); ctx.stroke(); });
    ctx.fillStyle=text; ctx.font="700 15px Inter"; ctx.textAlign="center"; ctx.textBaseline="middle";
    const labels = this.n===2 ? ["A","B"] : ["A","B","C"];
    const lp = this.n===2
      ? [{x:95,y:100},{x:265,y:100}]
      : [{x:112,y:70},{x:268,y:70},{x:190,y:200}];
    labels.forEach((t,i)=>{ ctx.fillText(t, lp[i].x, lp[i].y); });
  }
};

/* read a CSS custom property (theme-aware) */
function cssVar(name){ return getComputedStyle(document.body).getPropertyValue(name).trim() || "#2563EB"; }
