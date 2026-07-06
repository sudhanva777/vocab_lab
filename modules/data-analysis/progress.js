/* ==========================================================================
   progress.js — persistence + parent progress bridge (added for integration).

   This is the ONLY new file in the module. It:
     • saves/restores the learner's answers to localStorage (resume session),
     • applies the theme passed by the host app (?theme= or a live message),
     • reports progress to the parent window via postMessage so the main
       GRE Mastery Lab dashboard / analytics update automatically.

   It touches the original app only through three additive calls that the
   build inserted into renderer.js: DAProgress.onAnswer(), .onBonus(), .restore().
   ========================================================================== */

"use strict";

const DAProgress = {
  KEY: "greDataAnalysis.progress.v1",

  /* load saved answers into the app state, apply theme, then report once */
  restore(){
    try{
      const raw = localStorage.getItem(this.KEY);
      if(raw){
        const s = JSON.parse(raw);
        if(s && s.answers)      Object.assign(state.answers, s.answers);
        if(s && s.bonusAnswers) Object.assign(state.bonusAnswers, s.bonusAnswers);
      }
    }catch(e){ /* ignore corrupt storage */ }
    try{ this.applyTheme(new URLSearchParams(location.search).get("theme")); }catch(e){}
    this.emit();
  },

  save(){
    try{ localStorage.setItem(this.KEY, JSON.stringify({
      answers: state.answers, bonusAnswers: state.bonusAnswers
    })); }catch(e){}
  },

  onAnswer(){ this.save(); this.emit(); },
  onBonus(){  this.save(); this.emit(); },

  /* push a progress snapshot up to the host application */
  emit(){
    if(typeof TOTAL_Q === "undefined") return;
    let concepts = [];
    try{ concepts = conceptStats().map(c=>({ concept:c.concept, correct:c.cCorrect, total:c.cTotal })); }catch(e){}
    let est = null;
    try{ est = estimatedScore(); }catch(e){}
    const msg = {
      type:"da-progress",
      answered: totalAnswered(),
      correct:  totalCorrect(),
      total:    TOTAL_Q,
      done:     mainDone(),
      estScore: est,
      concepts
    };
    try{ if(window.parent && window.parent !== window) window.parent.postMessage(msg, "*"); }catch(e){}
  },

  applyTheme(t){
    if(!t) return;
    document.documentElement.setAttribute("data-theme", t);
    if(document.body) document.body.setAttribute("data-theme", t);
  }
};

/* host can push a live theme change while the module is open */
window.addEventListener("message", e=>{
  const d = e.data || {};
  if(d.type === "da-settheme"){
    DAProgress.applyTheme(d.theme);
    if(window.renderApp) renderApp();      // re-render so SVG picks up themed colors
  }
});
