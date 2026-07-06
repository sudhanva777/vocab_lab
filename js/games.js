/* ==========================================================================
   games.js — matching game, drag & drop, memory game
   All games pull 8-pair rounds from a chosen level (defaults to current).
   ========================================================================== */

"use strict";

const Games = {
  level:1,

  hub(){
    setRoute("games");
    this.level=currentLevel();
    const lvlOpts=LEVELS.filter(L=>L.words.length).map(L=>
      `<option value="${L.n}" ${L.n===this.level?"selected":""}>Level ${L.n}</option>`).join("");
    view().innerHTML=`
    <div class="page-head"><div class="eyebrow">Play & retain</div>
      <h1>Vocabulary Games</h1>
      <p>Games force fast recall — the same skill the GRE demands under time pressure.</p></div>
    <div style="margin-bottom:18px"><label style="font-size:13px;color:var(--text-dim);font-weight:500">Practise words from:
      <select id="gameLevel" onchange="Games.level=+this.value"
        style="margin-left:10px;padding:7px 12px;border-radius:6px;background:var(--bg-soft);color:var(--text);border:1px solid var(--glass-brd);font-family:inherit;font-weight:500">${lvlOpts}</select></label></div>
    <div class="grid grid-3">
      <div class="card level-card" onclick="Games.matching()">
        <div class="lv-badge"><i data-lucide="link-2"></i></div><div class="lv-num">GAME 01</div><h3>Matching</h3>
        <div class="lv-desc">Connect each word to its meaning. Beat the clock, chain a combo.</div>
        <span class="chip acc">Best: ${S.best["game-match"]?S.best["game-match"].score+" pts":"—"}</span>
      </div>
      <div class="card level-card" onclick="Games.dragdrop()">
        <div class="lv-badge"><i data-lucide="target"></i></div><div class="lv-num">GAME 02</div><h3>Drag & Drop</h3>
        <div class="lv-desc">Drag every word onto its correct definition slot. Instant feedback.</div>
        <span class="chip acc">Best: ${S.best["game-dd"]?S.best["game-dd"].score+" pts":"—"}</span>
      </div>
      <div class="card level-card" onclick="Games.memory()">
        <div class="lv-badge"><i data-lucide="brain"></i></div><div class="lv-num">GAME 03</div><h3>Memory Flip</h3>
        <div class="lv-desc">Flip cards to find word–meaning pairs. Fewer moves, higher score.</div>
        <span class="chip acc">Best: ${S.best["game-mem"]?S.best["game-mem"].score+" pts":"—"}</span>
      </div>
    </div>`;
  },

  pairs(n=8){
    const learned=LEVELS[this.level-1].words.filter(w=>isLearned(w.id));
    const pool = learned.length>=n ? learned : LEVELS[this.level-1].words;
    return sample(pool,n);
  },

  /* ---------------- MATCHING ---------------- */
  m:{}, // match state
  matching(){
    const words=this.pairs(8);
    this.m={words, selW:null, selM:null, done:0, score:0, t0:Date.now(), int:null,
      left:shuffle(words), right:shuffle(words)};
    clearInterval(this.m.int);
    this.m.int=setInterval(()=>{const e=document.getElementById("mTimer"); if(e)e.textContent=fmtClock(Date.now()-this.m.t0);},500);
    setRoute("game-run");
    view().innerHTML=`
    <div class="game-head">
      <button class="btn btn-ghost btn-sm" onclick="clearInterval(Games.m.int);Games.hub()"><i class="fa-solid fa-arrow-left"></i> Games</button>
      <h2 style="margin:0;font-family:var(--font-display)">Matching</h2>
      <div class="game-score">Score <b id="mScore">0</b> · <span id="mTimer">00:00</span></div>
    </div>
    <div class="match-grid">
      <div class="match-col" id="mWords">${this.m.left.map(w=>
        `<button class="match-tile" data-id="${w.id}" onclick="Games.mPick(this,'w')">${esc(w.w)}</button>`).join("")}</div>
      <div class="match-col" id="mMeans">${this.m.right.map(w=>
        `<button class="match-tile" data-id="${w.id}" onclick="Games.mPick(this,'m')">${esc(w.m)}</button>`).join("")}</div>
    </div>`;
  },
  mPick(el, side){
    const st=this.m;
    if(el.classList.contains("done")) return;
    const key = side==="w"?"selW":"selM";
    if(st[key]) st[key].classList.remove("sel");
    st[key]=el; el.classList.add("sel");
    if(st.selW && st.selM){
      const a=st.selW, b=st.selM;
      st.selW=st.selM=null;
      if(a.dataset.id===b.dataset.id){
        a.classList.add("done"); b.classList.add("done");
        a.classList.remove("sel"); b.classList.remove("sel");
        st.score+=10; st.done++;
        markRight(+a.dataset.id);
      }else{
        a.classList.add("miss"); b.classList.add("miss");
        st.score=Math.max(0,st.score-2);
        markWrong(+a.dataset.id);
        setTimeout(()=>{a.classList.remove("sel","miss"); b.classList.remove("sel","miss");},380);
      }
      document.getElementById("mScore").textContent=st.score;
      if(st.done===st.words.length){
        clearInterval(st.int);
        const secs=Math.round((Date.now()-st.t0)/1000);
        const bonus=Math.max(0,60-secs);
        st.score+=bonus;
        setDone("game-match", st.score, 999);
        setTimeout(()=>this.gameOver("Matching complete!",st.score,`Time ${fmtClock(secs*1000)} · speed bonus +${bonus}`),420);
      }
    }
  },

  /* ---------------- DRAG & DROP ---------------- */
  d:{},
  dragdrop(){
    const words=this.pairs(6);
    this.d={words, placed:0, score:0};
    setRoute("game-run");
    view().innerHTML=`
    <div class="game-head">
      <button class="btn btn-ghost btn-sm" onclick="Games.hub()"><i class="fa-solid fa-arrow-left"></i> Games</button>
      <h2 style="margin:0;font-family:var(--font-display)">Drag & Drop</h2>
      <div class="game-score">Score <b id="dScore">0</b></div>
    </div>
    <div class="dd-zone">
      <div class="dd-words" id="ddWords">${shuffle(words).map(w=>
        `<div class="dd-word" draggable="true" data-id="${w.id}" id="ddw-${w.id}">${esc(w.w)}</div>`).join("")}</div>
      <div>${shuffle(words).map(w=>
        `<div class="dd-slot" data-id="${w.id}">${esc(w.m)}<div class="dd-placed"></div></div>`).join("")}</div>
    </div>
    <p style="color:var(--text-faint);font-size:12.5px;margin-top:14px"><i class="fa-solid fa-circle-info"></i> Tip: on touch screens, tap a word then tap its meaning.</p>`;
    // pointer + drag support
    let touchSel=null;
    document.querySelectorAll(".dd-word").forEach(el=>{
      el.addEventListener("dragstart",e=>{e.dataTransfer.setData("id",el.dataset.id); el.classList.add("dragging");});
      el.addEventListener("dragend",()=>el.classList.remove("dragging"));
      el.addEventListener("click",()=>{ touchSel=el; document.querySelectorAll(".dd-word").forEach(x=>x.style.outline=""); el.style.outline="3px solid var(--amber)"; });
    });
    document.querySelectorAll(".dd-slot").forEach(slot=>{
      slot.addEventListener("dragover",e=>{e.preventDefault(); slot.classList.add("over");});
      slot.addEventListener("dragleave",()=>slot.classList.remove("over"));
      slot.addEventListener("drop",e=>{e.preventDefault(); slot.classList.remove("over"); this.dPlace(e.dataTransfer.getData("id"), slot);});
      slot.addEventListener("click",()=>{ if(touchSel){ this.dPlace(touchSel.dataset.id, slot); touchSel=null; }});
    });
  },
  dPlace(id, slot){
    if(slot.classList.contains("ok")) return;
    const st=this.d;
    if(String(slot.dataset.id)===String(id)){
      slot.classList.add("ok");
      slot.querySelector(".dd-placed").textContent=wordById(+id).w;
      const wEl=document.getElementById("ddw-"+id); if(wEl) wEl.remove();
      st.score+=10; st.placed++;
      markRight(+id);
    }else{
      slot.classList.add("no");
      st.score=Math.max(0,st.score-2);
      markWrong(+id);
      setTimeout(()=>slot.classList.remove("no"),380);
    }
    document.getElementById("dScore").textContent=st.score;
    if(st.placed===st.words.length){
      setDone("game-dd", st.score, 999);
      setTimeout(()=>this.gameOver("All words placed!",st.score,"Every drop locked a word–meaning link"),400);
    }
  },

  /* ---------------- MEMORY FLIP ---------------- */
  g:{},
  memory(){
    const words=this.pairs(6);
    const cards=shuffle(words.flatMap(w=>[
      {id:w.id, face:w.w, kind:"w"},
      {id:w.id, face:w.m, kind:"m"}]));
    this.g={cards, open:[], matched:0, moves:0, t0:Date.now(), int:null, lock:false, total:words.length};
    clearInterval(this.g.int);
    this.g.int=setInterval(()=>{const e=document.getElementById("gTimer"); if(e)e.textContent=fmtClock(Date.now()-this.g.t0);},500);
    setRoute("game-run");
    view().innerHTML=`
    <div class="game-head">
      <button class="btn btn-ghost btn-sm" onclick="clearInterval(Games.g.int);Games.hub()"><i class="fa-solid fa-arrow-left"></i> Games</button>
      <h2 style="margin:0;font-family:var(--font-display)">Memory Flip</h2>
      <div class="game-score">Moves <b id="gMoves">0</b> · <span id="gTimer">00:00</span> · Best <b>${S.best["game-mem"]?S.best["game-mem"].score:"—"}</b></div>
    </div>
    <div class="mem-grid">${cards.map((c,i)=>`
      <div class="mem-card" data-i="${i}" onclick="Games.gFlip(${i})">
        <div class="mem-face front"><i class="fa-solid fa-brain"></i></div>
        <div class="mem-face back">${esc(c.face)}</div>
      </div>`).join("")}</div>`;
  },
  gFlip(i){
    const st=this.g;
    if(st.lock) return;
    const el=document.querySelector(`.mem-card[data-i="${i}"]`);
    if(!el||el.classList.contains("flip")||el.classList.contains("matched")) return;
    el.classList.add("flip");
    st.open.push(i);
    if(st.open.length===2){
      st.moves++; document.getElementById("gMoves").textContent=st.moves;
      const [a,b]=st.open.map(x=>st.cards[x]);
      const [ea,eb]=st.open.map(x=>document.querySelector(`.mem-card[data-i="${x}"]`));
      st.open=[];
      if(a.id===b.id && a.kind!==b.kind){
        ea.classList.add("matched"); eb.classList.add("matched");
        st.matched++;
        if(st.matched===st.total){
          clearInterval(st.int);
          const secs=Math.round((Date.now()-st.t0)/1000);
          const score=Math.max(10, 200 - st.moves*8 - secs);
          setDone("game-mem", score, 999);
          setTimeout(()=>this.gameOver("Board cleared!",score,`${st.moves} moves · ${fmtClock(secs*1000)}`),450);
        }
      }else{
        st.lock=true;
        setTimeout(()=>{ea.classList.remove("flip"); eb.classList.remove("flip"); st.lock=false;},700);
      }
    }
  },

  gameOver(title, score, sub){
    view().innerHTML=`
    <div class="quiz-shell"><div class="card result-hero anim-in">
      <div style="margin-bottom:12px;color:var(--accent)"><i data-lucide="trophy" style="width:44px;height:44px"></i></div>
      <h2>${esc(title)}</h2>
      <p>${esc(sub)}</p>
      <div class="result-grid" style="grid-template-columns:1fr">
        <div class="result-cell"><div class="rc-n">${score}</div><div class="rc-l">Points</div></div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="Games.hub()"><i class="fa-solid fa-gamepad"></i> Play again</button>
        <button class="btn btn-ghost" onclick="renderDashboard()"><i class="fa-solid fa-house"></i> Dashboard</button>
      </div>
    </div></div>`;
  }
};
