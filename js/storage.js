/* ==========================================================================
   storage.js — data access, persistent state, spaced repetition, streaks
   Everything is stored in a single LocalStorage key so export/reset is easy.
   ========================================================================== */

"use strict";

/* ---------- word data assembly -------------------------------------------
   js/data/schema.js (loaded first) defines the W() factory; each
   js/data/words-XX.js file fills VOCAB[level] with compact entries.
   ALL_WORDS flattens them and assigns ids.
--------------------------------------------------------------------------- */

/** Flat list of all words with id + level attached (built once at startup). */
const ALL_WORDS = [];
const LEVELS = [];           // LEVELS[i] = {n, words:[...]}, i = 0..9
function buildWordIndex(){
  for(let n=1;n<=10;n++){
    const list = (window.VOCAB[n]||[]).map(entry=>{
      entry.id = ALL_WORDS.length;
      entry.level = n;
      ALL_WORDS.push(entry);
      return entry;
    });
    LEVELS.push({n, words:list});
  }
}
buildWordIndex();

const wordById = id => ALL_WORDS[id];

/* ---------- persistent state ---------------------------------------------- */
const LS_KEY = "vocabLab.v1";

const DEFAULT_STATE = () => ({
  learned:{},            // id -> true (marked as learned)
  favs:{},               // id -> true
  weak:{},               // id -> wrong-answer count (decays on correct review)
  srs:{},                // id -> {st:stage 0-5, due:timestamp, ok:correct streak}
  daily:{},              // 'YYYY-MM-DD' -> {sec,learned,qq,qc,rq,rc}  (quiz/read questions+correct)
  best:{},               // arbitrary best scores: quiz keys, games
  done:{},               // finished activities: e.g. 'quiz-3-1', 'test-2', 'passage-5'
  catStats:{},           // question-category -> {q,c} for strongest/weakest analysis
  settings:{theme:"dark", goal:20},
  since:Date.now()
});

let S = load();
function load(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(!raw) return DEFAULT_STATE();
    return Object.assign(DEFAULT_STATE(), JSON.parse(raw));
  }catch(e){ return DEFAULT_STATE(); }
}
let saveTimer=null;
function save(){          // debounced write so games/timers don't thrash storage
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>localStorage.setItem(LS_KEY, JSON.stringify(S)), 250);
}

/* ---------- date helpers ---------- */
const DAY = 864e5;
const todayKey = (t=Date.now()) => new Date(t).toISOString().slice(0,10);
function dayEntry(k=todayKey()){
  if(!S.daily[k]) S.daily[k]={sec:0,learned:0,qq:0,qc:0,rq:0,rc:0};
  return S.daily[k];
}

/* ---------- learned / favourites / weak ---------- */
function isLearned(id){ return !!S.learned[id]; }
function toggleLearned(id){
  if(S.learned[id]){ delete S.learned[id]; }
  else{
    S.learned[id]=true;
    dayEntry().learned++;
    if(!S.srs[id]) S.srs[id]={st:0,due:Date.now()+DAY,ok:0};   // enters spaced revision
  }
  save();
}
function isFav(id){ return !!S.favs[id]; }
function toggleFav(id){ S.favs[id]?delete S.favs[id]:S.favs[id]=true; save(); }

function markWrong(id){ S.weak[id]=(S.weak[id]||0)+1; if(S.srs[id]){S.srs[id].ok=0;} save(); }
function markRight(id){
  if(S.weak[id]){ S.weak[id]--; if(S.weak[id]<=0) delete S.weak[id]; }
  save();
}

/* ---------- spaced repetition (1 / 3 / 7 / 15 / 30 days) ---------- */
const SRS_GAPS=[1,3,7,15,30];
function srsDue(){
  const now=Date.now();
  return Object.keys(S.srs).filter(id=>S.srs[id].due<=now).map(Number);
}
function srsReview(id, correct){
  const r = S.srs[id] || (S.srs[id]={st:0,due:0,ok:0});
  if(correct){
    r.ok++;
    r.st=Math.min(r.st+1, SRS_GAPS.length-1);
  }else{
    r.ok=0; r.st=Math.max(0,r.st-1);
    markWrong(id);
  }
  r.due = Date.now() + SRS_GAPS[r.st]*DAY;
  save();
}
/** mastered = survived at least 3 SRS stages with a live correct streak */
function isMastered(id){
  const r=S.srs[id]; return !!r && r.st>=3 && r.ok>=2 && isLearned(id);
}

/* ---------- quiz bookkeeping ---------- */
function recordAnswer(wordId, correct, kind){          // kind: 'quiz' | 'read'
  const d=dayEntry();
  if(kind==="read"){ d.rq++; if(correct) d.rc++; }
  else{ d.qq++; if(correct) d.qc++; }
  if(wordId!=null){ correct?markRight(wordId):markWrong(wordId); }
  save();
}
function recordCat(cat, correct){
  const c = S.catStats[cat] || (S.catStats[cat]={q:0,c:0});
  c.q++; if(correct) c.c++; save();
}
function setDone(key, score, total){
  S.done[key]={score,total,ts:Date.now()};
  const prev=S.best[key];
  if(!prev || score>prev.score) S.best[key]={score,total};
  save();
}

/* ---------- aggregate stats ---------- */
function learnedCount(){ return Object.keys(S.learned).length; }
function levelLearned(n){ return LEVELS[n-1].words.filter(w=>isLearned(w.id)).length; }
function masteredList(){ return ALL_WORDS.filter(w=>isMastered(w.id)); }
function weakList(){ return Object.keys(S.weak).map(Number).sort((a,b)=>S.weak[b]-S.weak[a]).map(wordById).filter(Boolean); }
function favList(){ return Object.keys(S.favs).map(Number).map(wordById).filter(Boolean); }
function recentLearned(k=30){
  return Object.keys(S.learned).map(Number).slice(-k).reverse().map(wordById).filter(Boolean);
}
function totalAccuracy(){
  let q=0,c=0;
  for(const k in S.daily){ const d=S.daily[k]; q+=d.qq+d.rq; c+=d.qc+d.rc; }
  return q? Math.round(c/q*100) : 0;
}
function currentLevel(){                      // first level not fully learned
  for(const L of LEVELS){ if(L.words.length && levelLearned(L.n)<L.words.length) return L.n; }
  return 10;
}
function streakDays(){
  let s=0,t=Date.now();
  // today counts if any activity; otherwise streak may still be alive from yesterday
  const active=k=>{const d=S.daily[k]; return d&&(d.sec>30||d.learned>0||d.qq>0||d.rq>0);};
  if(!active(todayKey(t))) t-=DAY;
  while(active(todayKey(t))){ s++; t-=DAY; }
  return s;
}
function totalSeconds(){ let s=0; for(const k in S.daily) s+=S.daily[k].sec; return s; }
function fmtTime(sec){
  const h=Math.floor(sec/3600), m=Math.round(sec%3600/60);
  return h? `${h}h ${m}m` : `${m}m`;
}

/* ---------- study-time tracker (counts only while tab is visible) ---------- */
setInterval(()=>{ if(!document.hidden){ dayEntry().sec+=15; save(); } }, 15000);

/* ---------- misc utils shared across modules ---------- */
function shuffle(arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function sample(arr,k){ return shuffle(arr).slice(0,k); }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
function toast(msg, ico="fa-circle-check"){
  const t=document.getElementById("toast");
  t.innerHTML=`<i class="fa-solid ${ico}"></i>${msg}`;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>t.classList.remove("show"),2200);
}
function speak(text){
  if(!("speechSynthesis" in window)) return toast("Speech not supported here","fa-volume-xmark");
  const u=new SpeechSynthesisUtterance(text);
  u.rate=.85; u.lang="en-US";
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}

/* ---------- Data Analysis progress access helpers ---------- */
function loadDAProgress() {
  try {
    const raw = localStorage.getItem("greDataAnalysis.progress.v1");
    if (!raw) return { answers: {}, bonusAnswers: {} };
    return JSON.parse(raw) || { answers: {}, bonusAnswers: {} };
  } catch (e) {
    return { answers: {}, bonusAnswers: {} };
  }
}

function getDAStats() {
  const p = loadDAProgress();
  const answers = p.answers || {};
  const bonusAnswers = p.bonusAnswers || {};
  
  let answered = Object.keys(answers).length;
  let correct = Object.values(answers).filter(a => a.correct).length;
  let total = window.TOTAL_Q || 116;
  
  const caseStats = [];
  if (window.CASES) {
    window.CASES.forEach((c, ci) => {
      let cCorrect = 0, cAnswered = 0;
      c.questions.forEach((q, qi) => {
        const a = answers[ci + "-" + qi];
        if (a) {
          cAnswered++;
          if (a.correct) cCorrect++;
        }
      });
      caseStats.push({
        id: c.id,
        title: c.title,
        correct: cCorrect,
        answered: cAnswered,
        total: c.questions.length
      });
    });
  }
  
  const conceptMap = {};
  if (window.CASES) {
    window.CASES.forEach((c, ci) => {
      c.questions.forEach((q, qi) => {
        const cat = q.concept;
        if (!conceptMap[cat]) conceptMap[cat] = { q: 0, c: 0 };
        const a = answers[ci + "-" + qi];
        if (a) {
          conceptMap[cat].q++;
          if (a.correct) conceptMap[cat].c++;
        }
      });
    });
  }
  
  let wGot = 0, wAll = 0;
  if (window.CASES) {
    window.CASES.forEach((c, ci) => {
      c.questions.forEach((q, qi) => {
        const w = q.diff || 5;
        wAll += w;
        const a = answers[ci + "-" + qi];
        if (a && a.correct) wGot += w;
      });
    });
  }
  const estScore = wAll ? Math.max(130, Math.min(170, Math.round(130 + 40 * (wGot / wAll)))) : 130;
  
  return { answered, correct, total, caseStats, conceptMap, estScore, bonusAnswers };
}
