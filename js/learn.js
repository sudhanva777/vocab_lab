/* ==========================================================================
   learn.js — learning mode, full word page, flashcards, review lists
   ========================================================================== */

"use strict";

/* ---------- shared word-page body (used by learn mode + word detail) ------ */
function wordBodyHTML(w, revealed){
  if(!revealed){
    return `<div class="meaning-zone">
      <div class="reveal-cover" onclick="LearnMode.reveal()" tabindex="0" role="button"
           onkeydown="if(event.key==='Enter'||event.key===' ')LearnMode.reveal()">
        <i class="fa-solid fa-eye" style="margin-right:9px"></i>Tap to reveal the meaning
      </div></div>`;
  }
  const diffStars = "★".repeat(w.d)+"☆".repeat(5-w.d);
  const freqStars = "★".repeat(w.fr)+"☆".repeat(5-w.fr);
  return `<div class="meaning-zone anim-in">
    <div class="big-meaning">${esc(w.m)}</div>

    <div class="w-section"><div class="w-label"><i class="fa-solid fa-graduation-cap"></i>Advanced meaning</div>
      <div class="w-text dim">${esc(w.adv)}</div></div>

    <div class="w-section"><div class="w-label"><i class="fa-solid fa-child"></i>Very simple explanation</div>
      <div class="w-text">${esc(simpleExplain(w))}</div></div>

    <div class="w-section"><div class="w-label amber"><i class="fa-solid fa-lightbulb"></i>Memory trick</div>
      <div class="trick-box">${esc(w.t)}</div></div>

    <div class="w-section"><div class="w-label"><i class="fa-solid fa-quote-left"></i>Examples</div>
      <div class="ex-quote">${esc(w.x)}<span class="ex-src">Everyday example</span></div>
      <div class="ex-quote">${esc(w.g)}<span class="ex-src">GRE-style example</span></div>
      <div class="ex-quote">${esc(ieltsLine(w))}<span class="ex-src">IELTS tip</span></div>
      <div class="ex-quote">${esc(toeflLine(w))}<span class="ex-src">TOEFL tip</span></div></div>

    <div class="w-section"><div class="w-label green"><i class="fa-solid fa-equals"></i>Synonyms</div>
      <div class="syn-row">${w.s.map(s=>`<span class="syn-chip s">${esc(s)}</span>`).join("")||'<span class="w-text dim">—</span>'}</div></div>

    <div class="w-section"><div class="w-label pink"><i class="fa-solid fa-not-equal"></i>Antonyms</div>
      <div class="syn-row">${w.a.map(a=>`<span class="syn-chip a">${esc(a)}</span>`).join("")||'<span class="w-text dim">—</span>'}</div></div>

    ${w.f.length?`<div class="w-section"><div class="w-label"><i class="fa-solid fa-sitemap"></i>Word family & related</div>
      <div class="syn-row">${w.f.map(f=>`<span class="syn-chip f">${esc(f)}</span>`).join("")}</div></div>`:""}

    <div class="w-section"><div class="w-label"><i class="fa-solid fa-book"></i>Example paragraph</div>
      <div class="w-text dim">${esc(w.x)} ${esc(w.g)} ${esc(paraTail(w))}</div></div>

    <div class="w-section"><div class="w-label green"><i class="fa-solid fa-circle-check"></i>Usage tips</div>
      <div class="w-text dim">${esc(usageTip(w))}</div></div>

    <div class="w-section"><div class="w-label pink"><i class="fa-solid fa-triangle-exclamation"></i>Common mistakes</div>
      <div class="w-text dim">${esc(mistakeTip(w))}</div></div>

    <div class="w-section" style="display:flex;gap:10px;flex-wrap:wrap">
      <span class="chip amb" title="How hard this word is">Difficulty ${diffStars}</span>
      <span class="chip acc" title="How often exams test it">Exam frequency ${freqStars}</span>
      <span class="chip">Level ${w.level}</span>
      <span class="chip">${esc(w.pos)}</span>
    </div>
  </div>`;
}

/* derived, semantically-safe helper texts (kept honest: built from real data) */
function simpleExplain(w){
  return `Imagine you need one simple idea: "${w.m}". That is all "${w.w}" says — nothing more complicated.`;
}
function ieltsLine(w){
  return `In IELTS writing, use "${w.w}" instead of a plain word like "${w.s[0]||w.m.split(" ")[0]}" to show strong vocabulary — examiners reward precise academic words.`;
}
function toeflLine(w){
  return `In TOEFL reading, "${w.w}" usually signals the idea of "${w.m}" — spotting it fast helps you answer vocabulary questions in seconds.`;
}
function paraTail(w){
  return `Notice how "${w.w}" always carries the sense of "${w.m}" — meeting it in different sentences like these is how the meaning sticks.`;
}
function usageTip(w){
  const posName={"v.":"verb","n.":"noun","adj.":"adjective","adv.":"adverb"}[w.pos]||w.pos;
  return `Use "${w.w}" as a ${posName}. It fits formal and academic writing well. On the GRE, expect it in Text Completion and Sentence Equivalence — pair it mentally with ${w.s.slice(0,2).join(" and ")||"its meaning"}.`;
}
function mistakeTip(w){
  return w.a.length
    ? `Students often flip the meaning under time pressure. Remember: "${w.w}" means "${w.m}" — NOT "${w.a[0]}", which is its opposite.`
    : `Don't confuse "${w.w}" with words that merely look similar. Anchor it to one idea: "${w.m}".`;
}

/* ---------- LEARNING MODE (one word at a time) ---------- */
const LearnMode = {
  level:1, idx:0, revealed:false,

  open(level, idx=0){
    this.level=level;
    // resume at first unlearned word unless an index was requested
    const words=LEVELS[level-1].words;
    this.idx = idx || Math.max(0, words.findIndex(w=>!isLearned(w.id)));
    if(this.idx<0) this.idx=0;
    this.revealed=false;
    setRoute(`learn/${level}`);
    this.render();
  },

  word(){ return LEVELS[this.level-1].words[this.idx]; },

  render(){
    const words=LEVELS[this.level-1].words;
    const w=this.word();
    if(!w){ view().innerHTML='<div class="empty-note">This level has no words yet.</div>'; return; }
    const learnedInLevel=levelLearned(this.level);
    view().innerHTML=`
    <div class="learn-shell">
      <div class="learn-top">
        <button class="btn btn-ghost btn-sm" onclick="renderLevel(${this.level})"><i class="fa-solid fa-arrow-left"></i> Level ${this.level}</button>
        <div class="learn-count">Word ${this.idx+1} / ${words.length} · learned ${learnedInLevel}/${words.length}</div>
      </div>
      <div class="pbar" style="margin-bottom:18px"><div style="width:${(this.idx+1)/words.length*100}%"></div></div>

      <div class="card word-card" id="wordCard">
        <div class="word-head">
          <div>
            <h2 class="word-title">${esc(w.w)}</h2>
            <div class="word-pron">/${esc(w.p)}/<span class="pos">${esc(w.pos)}</span></div>
          </div>
          <div class="word-actions">
            <button class="icon-btn" onclick="speak('${esc(w.w)}')" title="Speak word" aria-label="Speak word"><i class="fa-solid fa-volume-high"></i></button>
            <button class="icon-btn ${isFav(w.id)?'on-fav':''}" id="favBtn" onclick="LearnMode.fav()" title="Favourite" aria-label="Favourite"><i class="fa-solid fa-heart"></i></button>
            <button class="icon-btn ${isLearned(w.id)?'on-learned':''}" id="lrnBtn" onclick="LearnMode.learn()" title="Mark as learned" aria-label="Mark as learned"><i class="fa-solid fa-check"></i></button>
          </div>
        </div>
        ${wordBodyHTML(w,this.revealed)}
      </div>

      <div class="learn-nav">
        <button class="btn btn-ghost" onclick="LearnMode.prev()" ${this.idx===0?"disabled":""}><i class="fa-solid fa-chevron-left"></i> Previous</button>
        <button class="btn btn-ghost btn-sm" onclick="LearnMode.toggleReveal()">${this.revealed?'<i class="fa-solid fa-eye-slash"></i> Hide meaning':'<i class="fa-solid fa-eye"></i> Reveal meaning'}</button>
        <button class="btn btn-primary" onclick="LearnMode.next()">Next <i class="fa-solid fa-chevron-right"></i></button>
      </div>
    </div>`;
  },

  reveal(){ this.revealed=true; this.render(); },
  toggleReveal(){ this.revealed=!this.revealed; this.render(); },
  fav(){ toggleFav(this.word().id); this.render(); },
  learn(){
    const w=this.word();
    toggleLearned(w.id);
    if(isLearned(w.id)){
      toast(`"${w.w}" marked as learned`);
      const n=levelLearned(this.level);
      // nudge toward the checkpoint quiz after every 20 learned words
      if(n>0 && n%20===0 && n<100) setTimeout(()=>toast(`${n} words done — checkpoint quiz unlocked!`,"fa-bolt"),900);
      this.next();
    } else this.render();
  },
  prev(){ if(this.idx>0){ this.idx--; this.revealed=false; this.render(); } },
  next(){
    const words=LEVELS[this.level-1].words;
    if(this.idx<words.length-1){ this.idx++; this.revealed=false; this.render(); }
    else renderLevel(this.level);
  }
};

/* ---------- FLASHCARD MODE ---------- */
const Flash = {
  level:1, order:[], idx:0, flipped:false,

  open(level){
    this.level=level;
    this.order=shuffle(LEVELS[level-1].words);
    this.idx=0; this.flipped=false;
    setRoute(`flash/${level}`);
    this.render();
  },
  word(){ return this.order[this.idx]; },
  render(){
    const w=this.word();
    if(!w){ view().innerHTML='<div class="empty-note">No words in this level yet.</div>'; return; }
    view().innerHTML=`
    <div class="learn-shell">
      <div class="learn-top">
        <button class="btn btn-ghost btn-sm" onclick="renderLevel(${this.level})"><i class="fa-solid fa-arrow-left"></i> Level ${this.level}</button>
        <div class="learn-count">Card ${this.idx+1} / ${this.order.length}</div>
      </div>
      <div class="flash-stage">
        <div class="flash-card ${this.flipped?'flipped':''}" id="flashCard" onclick="Flash.flip()" tabindex="0"
             onkeydown="if(event.key===' '||event.key==='Enter'){event.preventDefault();Flash.flip()}">
          <div class="flash-face front">
            <div class="flash-word">${esc(w.w)}</div>
            <div class="word-pron" style="margin-top:12px">/${esc(w.p)}/<span class="pos">${esc(w.pos)}</span></div>
            <div class="flash-hint"><i class="fa-solid fa-rotate"></i> tap / space to flip</div>
          </div>
          <div class="flash-face back">
            <div class="big-meaning" style="font-size:18px">${esc(w.m)}</div>
            <div class="w-section"><div class="w-label green">Synonyms</div>
              <div class="syn-row">${w.s.map(s=>`<span class="syn-chip s">${esc(s)}</span>`).join("")||"—"}</div></div>
            <div class="w-section"><div class="w-label pink">Antonyms</div>
              <div class="syn-row">${w.a.map(a=>`<span class="syn-chip a">${esc(a)}</span>`).join("")||"—"}</div></div>
            <div class="w-section"><div class="w-label">Example</div>
              <div class="w-text dim" style="font-style:italic">${esc(w.x)}</div></div>
            <div class="w-section"><div class="w-label amber">Memory trick</div>
              <div class="w-text dim">${esc(w.t)}</div></div>
          </div>
        </div>
      </div>
      <div class="learn-nav">
        <button class="btn btn-ghost" onclick="Flash.prev()" ${this.idx===0?"disabled":""}><i class="fa-solid fa-chevron-left"></i> Previous</button>
        <button class="btn btn-ghost btn-sm" onclick="speak('${esc(w.w)}')"><i class="fa-solid fa-volume-high"></i> Speak</button>
        <button class="btn btn-primary" onclick="Flash.next()">Next <i class="fa-solid fa-chevron-right"></i></button>
      </div>
    </div>`;
  },
  flip(){ this.flipped=!this.flipped; document.getElementById("flashCard").classList.toggle("flipped",this.flipped); },
  prev(){ if(this.idx>0){this.idx--; this.flipped=false; this.render();} },
  next(){
    if(this.idx<this.order.length-1){ this.idx++; this.flipped=false; this.render(); }
    else { toast("Deck finished — nice work!","fa-trophy"); renderLevel(this.level); }
  }
};

/* ---------- WORD DETAIL PAGE (opened from search / lists) ---------- */
function renderWordPage(id){
  const w=wordById(id); if(!w) return;
  setRoute(`word/${id}`);
  view().innerHTML=`
  <div class="learn-shell">
    <div class="learn-top">
      <button class="btn btn-ghost btn-sm" onclick="history.back()"><i class="fa-solid fa-arrow-left"></i> Back</button>
      <span class="chip acc">Level ${w.level} · word ${w.id - LEVELS[w.level-1].words[0].id + 1}/100</span>
    </div>
    <div class="card word-card">
      <div class="word-head">
        <div>
          <h2 class="word-title">${esc(w.w)}</h2>
          <div class="word-pron">/${esc(w.p)}/<span class="pos">${esc(w.pos)}</span></div>
        </div>
        <div class="word-actions">
          <button class="icon-btn" onclick="speak('${esc(w.w)}')" aria-label="Speak"><i class="fa-solid fa-volume-high"></i></button>
          <button class="icon-btn ${isFav(w.id)?'on-fav':''}" onclick="toggleFav(${w.id});renderWordPage(${w.id})" aria-label="Favourite"><i class="fa-solid fa-heart"></i></button>
          <button class="icon-btn ${isLearned(w.id)?'on-learned':''}" onclick="toggleLearned(${w.id});renderWordPage(${w.id})" aria-label="Learned"><i class="fa-solid fa-check"></i></button>
        </div>
      </div>
      ${wordBodyHTML(w,true)}
    </div>
  </div>`;
}

/* ---------- REVIEW MODE (weak / favs / recent / mastered lists) ---------- */
function renderReview(tab="weak"){
  setRoute("review");
  const tabs=[
    ["weak","Weak words",weakList()],
    ["fav","Favourites",favList()],
    ["recent","Recently learned",recentLearned()],
    ["mastered","Mastered",masteredList()]
  ];
  const active=tabs.find(t=>t[0]===tab)||tabs[0];
  const list=active[2];
  view().innerHTML=`
  <div class="page-head"><div class="eyebrow">Targeted practice</div>
    <h1>Review Mode</h1><p>Focus exactly where it matters — your weak spots, favourites, and recent words.</p></div>
  <div class="pill-tabs">
    ${tabs.map(t=>`<button class="pill-tab ${t[0]===tab?'on':''}" onclick="renderReview('${t[0]}')">${t[1]} (${t[2].length})</button>`).join("")}
    ${tab==="weak"&&list.length?`<button class="btn btn-warm btn-sm" style="margin-left:auto" onclick="Practice.start(buildWeakQuiz(),'Weak-word quiz','weakquiz')"><i class="fa-solid fa-bolt"></i> Quiz my weak words</button>`:""}
  </div>
  ${list.length? list.map(w=>`
    <div class="word-row" onclick="renderWordPage(${w.id})">
      <div class="wr-word">${esc(w.w)}</div>
      <div class="wr-meaning">${esc(w.m)}</div>
      <div class="wr-tags">
        ${S.weak[w.id]?`<span class="chip red">×${S.weak[w.id]}</span>`:""}
        ${isMastered(w.id)?'<span class="chip grn">mastered</span>':""}
        ${isFav(w.id)?'<span class="chip" style="color:var(--pink)"><i class="fa-solid fa-heart"></i></span>':""}
        <span class="chip">L${w.level}</span>
      </div>
    </div>`).join("")
  : `<div class="empty-note"><i class="fa-regular fa-face-smile"></i>Nothing here yet.<br>${tab==="weak"?"Wrong quiz answers will appear here automatically.":tab==="fav"?"Tap the ♥ on any word to bookmark it.":"Keep learning — this list fills up as you go."}</div>`}`;
}

/* ---------- TODAY'S REVISION (spaced repetition) ---------- */
function renderSrs(){
  setRoute("srs");
  const due=srsDue().map(wordById).filter(Boolean);
  view().innerHTML=`
  <div class="page-head"><div class="eyebrow">Spaced repetition · 1 / 3 / 7 / 15 / 30 days</div>
    <h1>Today's Revision</h1>
    <p>Only the words whose memory is about to fade are shown — reviewing them today locks them into long-term memory.</p></div>
  ${due.length?`
    <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:18px">
      <div><b style="font-size:22px">${due.length}</b> <span style="color:var(--text-dim)">words due today</span></div>
      <button class="btn btn-primary" onclick="Practice.start(buildSrsQuiz(),\"Today's revision\",'srs')"><i class="fa-solid fa-play"></i> Start revision quiz</button>
    </div>
    ${due.slice(0,60).map(w=>`
      <div class="word-row" onclick="renderWordPage(${w.id})">
        <div class="wr-word">${esc(w.w)}</div>
        <div class="wr-meaning">${esc(w.m)}</div>
        <div class="wr-tags"><span class="chip amb">stage ${(S.srs[w.id].st+1)}/5</span><span class="chip">L${w.level}</span></div>
      </div>`).join("")}`
  :`<div class="empty-note"><i class="fa-solid fa-mug-hot"></i>All caught up! No words due for revision right now.<br>Learn new words and they'll return here after 1, 3, 7, 15 and 30 days.</div>`}`;
  updateSrsBadge();
}
function updateSrsBadge(){
  const el=document.getElementById("srsCount");
  if(el){ const n=srsDue().length; el.textContent=n; el.style.display=n?"":"none"; }
}
