/* =========================================================================
   CHART RENDERING (pure SVG, generated from the data above)
   ========================================================================= */

function esc(s){ return String(s); }

function niceMax(v){
  if(v<=0) return 10;
  const mag = Math.pow(10, Math.floor(Math.log10(v)));
  const norm = v/mag;
  let n;
  if(norm<=1) n=1; else if(norm<=2) n=2; else if(norm<=5) n=5; else n=10;
  return n*mag;
}

function renderGridAndAxis(maxVal, ticks, ML, MT, plotW, plotH, W){
  let g='';
  for(let i=0;i<=ticks;i++){
    const val = maxVal/ticks*i;
    const y = MT+plotH-(val/maxVal)*plotH;
    g += `<line x1="${ML}" y1="${y.toFixed(1)}" x2="${W-16}" y2="${y.toFixed(1)}" stroke="var(--border-soft)" stroke-width="1"/>`;
    g += `<text x="${ML-10}" y="${(y+4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--text-faint)" font-family="var(--mono)">${Math.round(val)}</text>`;
  }
  return g;
}

function chartBar(data){
  const {categories, series} = data;
  const W=680,H=380, ML=44,MR=16,MT=18,MB=54;
  const plotW=W-ML-MR, plotH=H-MT-MB;
  const flatMax = Math.max(...series.flatMap(s=>s.values));
  const maxVal = niceMax(flatMax*1.15);
  const groupW = plotW/categories.length;
  const barPad = groupW*0.14;
  const barW = (groupW - 2*barPad)/series.length;
  let bars='';
  categories.forEach((cat,ci)=>{
    const gx = ML+ci*groupW;
    series.forEach((s,si)=>{
      const val = s.values[ci];
      const bh = (val/maxVal)*plotH;
      const bx = gx+barPad+si*barW;
      const by = MT+plotH-bh;
      bars += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(barW*0.82).toFixed(1)}" height="${bh.toFixed(1)}" fill="${COLORS.series[si]}" rx="2"/>`;
      bars += `<text x="${(bx+barW*0.41).toFixed(1)}" y="${(by-5).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="var(--text-dim)" font-family="var(--mono)">${val}</text>`;
    });
    bars += `<text x="${(gx+groupW/2).toFixed(1)}" y="${H-MB+18}" text-anchor="middle" font-size="10.5" fill="var(--text)">${cat}</text>`;
  });
  const grid = renderGridAndAxis(maxVal,5,ML,MT,plotW,plotH,W);
  let legend='';
  series.forEach((s,i)=>{
    const lx = ML + i*120;
    legend += `<rect x="${lx}" y="${H-20}" width="10" height="10" rx="2" fill="${COLORS.series[i]}"/><text x="${lx+14}" y="${H-11}" font-size="10" fill="var(--text-dim)">${s.label}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg">${grid}${bars}${legend}</svg>`;
}

function chartLine(data){
  const {categories, series} = data;
  const vals = series[0].values;
  const W=680,H=340, ML=44,MR=20,MT=18,MB=34;
  const plotW=W-ML-MR, plotH=H-MT-MB;
  const maxVal = niceMax(Math.max(...vals)*1.15);
  const stepX = plotW/(categories.length-1);
  const pts = vals.map((v,i)=>{
    const x = ML+i*stepX;
    const y = MT+plotH-(v/maxVal)*plotH;
    return [x,y,v];
  });
  const pathD = pts.map((p,i)=> (i===0?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
  const areaD = pathD + ` L ${pts[pts.length-1][0].toFixed(1)} ${(MT+plotH).toFixed(1)} L ${pts[0][0].toFixed(1)} ${(MT+plotH).toFixed(1)} Z`;
  let dots='';
  pts.forEach((p,i)=>{
    dots += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.5"/>`;
    dots += `<text x="${p[0].toFixed(1)}" y="${(p[1]-10).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="var(--text-dim)" font-family="var(--mono)">${p[2]}</text>`;
    dots += `<text x="${p[0].toFixed(1)}" y="${H-10}" text-anchor="middle" font-size="10" fill="var(--text)">${categories[i]}</text>`;
  });
  const grid = renderGridAndAxis(maxVal,5,ML,MT,plotW,plotH,W);
  return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg">${grid}
    <path d="${areaD}" fill="var(--accent)" opacity="0.08"/>
    <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
    ${dots}</svg>`;
}

function chartScatter(data){
  const {points, outlierIndex, xLabel, yLabel} = data;
  const W=680,H=380, ML=48,MR=20,MT=18,MB=44;
  const plotW=W-ML-MR, plotH=H-MT-MB;
  const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
  const xMax=niceMax(Math.max(...xs)*1.15), yMax=niceMax(Math.max(...ys)*1.1);
  const yMin=0;
  let dots='';
  points.forEach((p,i)=>{
    const x = ML+(p[0]/xMax)*plotW;
    const y = MT+plotH-((p[1]-yMin)/(yMax-yMin))*plotH;
    const isOut = i===outlierIndex;
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isOut?6:5}" fill="${isOut?'var(--incorrect)':'var(--accent2)'}" opacity="${isOut?0.95:0.85}" stroke="${isOut?'var(--incorrect)':'none'}" stroke-width="${isOut?1.5:0}"/>`;
  });
  const gridX = renderGridAndAxis(yMax,5,ML,MT,plotW,plotH,W);
  // x-axis ticks
  let xticks='';
  const xTickCount=6;
  for(let i=0;i<=xTickCount;i++){
    const val = Math.round(xMax/xTickCount*i);
    const x = ML+(val/xMax)*plotW;
    xticks += `<text x="${x.toFixed(1)}" y="${H-14}" text-anchor="middle" font-size="10" fill="var(--text-faint)" font-family="var(--mono)">${val}</text>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="chart-svg">${gridX}${xticks}${dots}
    <text x="${ML+plotW/2}" y="${H-1}" text-anchor="middle" font-size="10.5" fill="var(--text-dim)">${xLabel}</text>
    </svg>`;
}

function chartHistBox(data){
  const {histLabels, histCounts, box} = data;
  const W=680,H=230, ML=44,MR=16,MT=14,MB=42;
  const plotW=W-ML-MR, plotH=H-MT-MB;
  const maxVal = niceMax(Math.max(...histCounts)*1.2);
  const bw = plotW/histLabels.length;
  let bars='';
  histLabels.forEach((lab,i)=>{
    const val = histCounts[i];
    const bh=(val/maxVal)*plotH;
    const bx=ML+i*bw+bw*0.08;
    const by=MT+plotH-bh;
    bars+=`<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(bw*0.84).toFixed(1)}" height="${bh.toFixed(1)}" fill="var(--accent2)" rx="2"/>`;
    bars+=`<text x="${(bx+bw*0.42).toFixed(1)}" y="${(by-5).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="var(--text-dim)" font-family="var(--mono)">${val}</text>`;
    bars+=`<text x="${(ML+i*bw+bw/2).toFixed(1)}" y="${H-MB+18}" text-anchor="middle" font-size="10" fill="var(--text)">${lab}</text>`;
  });
  const grid = renderGridAndAxis(maxVal,4,ML,MT,plotW,plotH,W);
  const histSvg = `<svg viewBox="0 0 ${W} ${H}" class="chart-svg">${grid}${bars}</svg>`;

  // box plot on its own number line
  const BW=680,BH=120, BML=44,BMR=30,BMT=28,BMB=36;
  const bplotW=BW-BML-BMR;
  const bMin = Math.floor(box.min/10)*10 - 5;
  const bMax = Math.ceil(box.max/10)*10 + 5;
  const sx = v => BML + (v-bMin)/(bMax-bMin)*bplotW;
  const midY = BMT + (BH-BMT-BMB)/2;
  const boxH = 34;
  let bx='';
  bx += `<line x1="${sx(bMin).toFixed(1)}" y1="${BH-BMB+16}" x2="${sx(bMax).toFixed(1)}" y2="${BH-BMB+16}" stroke="var(--border-soft)" stroke-width="1"/>`;
  for(let v=Math.ceil(bMin/10)*10; v<=bMax; v+=10){
    bx += `<line x1="${sx(v).toFixed(1)}" y1="${BH-BMB+12}" x2="${sx(v).toFixed(1)}" y2="${BH-BMB+20}" stroke="var(--border-soft)" stroke-width="1"/>`;
    bx += `<text x="${sx(v).toFixed(1)}" y="${BH-BMB+34}" text-anchor="middle" font-size="9.5" fill="var(--text-faint)" font-family="var(--mono)">${v}</text>`;
  }
  // whiskers
  bx += `<line x1="${sx(box.min).toFixed(1)}" y1="${midY}" x2="${sx(box.q1).toFixed(1)}" y2="${midY}" stroke="var(--text-dim)" stroke-width="1.5"/>`;
  bx += `<line x1="${sx(box.q3).toFixed(1)}" y1="${midY}" x2="${sx(box.max).toFixed(1)}" y2="${midY}" stroke="var(--text-dim)" stroke-width="1.5"/>`;
  bx += `<line x1="${sx(box.min).toFixed(1)}" y1="${midY-9}" x2="${sx(box.min).toFixed(1)}" y2="${midY+9}" stroke="var(--text-dim)" stroke-width="1.5"/>`;
  bx += `<line x1="${sx(box.max).toFixed(1)}" y1="${midY-9}" x2="${sx(box.max).toFixed(1)}" y2="${midY+9}" stroke="var(--text-dim)" stroke-width="1.5"/>`;
  // box
  bx += `<rect x="${sx(box.q1).toFixed(1)}" y="${midY-boxH/2}" width="${(sx(box.q3)-sx(box.q1)).toFixed(1)}" height="${boxH}" fill="var(--accent)" fill-opacity="0.16" stroke="var(--accent)" stroke-width="1.6"/>`;
  // median
  bx += `<line x1="${sx(box.median).toFixed(1)}" y1="${midY-boxH/2}" x2="${sx(box.median).toFixed(1)}" y2="${midY+boxH/2}" stroke="var(--accent)" stroke-width="2.4"/>`;
  // labels
  const labelDefs = [["Min",box.min],["Q1",box.q1],["Med",box.median],["Q3",box.q3],["Max",box.max]];
  labelDefs.forEach(([lab,v])=>{
    bx += `<text x="${sx(v).toFixed(1)}" y="${midY-boxH/2-8}" text-anchor="middle" font-size="9.5" fill="var(--text-dim)" font-family="var(--mono)">${lab} ${v}</text>`;
  });
  const boxSvg = `<svg viewBox="0 0 ${BW} ${BH}" class="chart-svg">${bx}</svg>`;

  return `<div style="display:grid;grid-template-columns:1fr;gap:4px;">
    <div class="chart-caption" style="text-align:left;margin-bottom:-2px;">HISTOGRAM — score distribution (40 students)</div>
    ${histSvg}
    <div class="chart-caption" style="text-align:left;margin:10px 0 -2px;">BOX PLOT — five-number summary</div>
    ${boxSvg}
  </div>`;
}

function chartPieTable(data){
  const {pieLabels, pieValues, rowLabels, colLabels, table, summary} = data;
  const total = pieValues.reduce((a,b)=>a+b,0);
  const cx=100, cy=100, r=88;
  let acc=-90;
  let slices='';
  pieValues.forEach((v,i)=>{
    const angle = v/total*360;
    const start = acc, end = acc+angle;
    const toRad = d=>d*Math.PI/180;
    const x1=cx+r*Math.cos(toRad(start)), y1=cy+r*Math.sin(toRad(start));
    const x2=cx+r*Math.cos(toRad(end)), y2=cy+r*Math.sin(toRad(end));
    const large = angle>180?1:0;
    slices += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${COLORS.series[i]}" stroke="var(--panel)" stroke-width="2"/>`;
    // label at mid angle
    const mid = (start+end)/2;
    const lx = cx+(r*0.65)*Math.cos(toRad(mid)), ly = cy+(r*0.65)*Math.sin(toRad(mid));
    slices += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0B0F14" font-family="var(--mono)">${Math.round(v/total*100)}%</text>`;
    acc = end;
  });
  let legend='';
  pieLabels.forEach((lab,i)=>{
    legend += `<div style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--text-dim);margin-bottom:6px;">
      <span style="width:10px;height:10px;border-radius:2px;background:${COLORS.series[i]};display:inline-block;"></span>
      ${lab} — <span style="font-family:var(--mono);color:var(--text);">${pieValues[i]}</span> employees</div>`;
  });
  const pieSvg = `<svg viewBox="0 0 200 200" style="width:200px;height:200px;flex:0 0 auto;">${slices}</svg>`;

  // two-way table
  let twt = `<table class="data-table"><tr><th class="rowlabel">Department</th>`;
  colLabels.forEach(c=> twt += `<th>${c}</th>`);
  twt += `<th class="total">Total</th></tr>`;
  rowLabels.forEach((r,ri)=>{
    twt += `<tr><td class="rowlabel">${r}</td>`;
    let rowSum=0;
    table[ri].forEach(v=>{ twt+=`<td>${v}</td>`; rowSum+=v; });
    twt += `<td class="total">${rowSum}</td></tr>`;
  });
  twt += `<tr><td class="rowlabel total">Total</td>`;
  colLabels.forEach((c,ci)=>{
    const colSum = table.reduce((a,row)=>a+row[ci],0);
    twt += `<td class="total">${colSum}</td>`;
  });
  const grand = table.flat().reduce((a,b)=>a+b,0);
  twt += `<td class="total"><b>${grand}</b></td></tr></table>`;

  // summary table
  let sumT = `<table class="data-table"><tr><th class="rowlabel">Department</th><th>Employees</th><th>Avg. Age</th><th>Avg. Salary ($k)</th></tr>`;
  rowLabels.forEach((r,i)=>{
    sumT += `<tr><td class="rowlabel">${r}</td><td>${pieValues[i]}</td><td>${summary.age[i]}</td><td>${summary.salary[i]}</td></tr>`;
  });
  sumT += `</table>`;

  return `<div>
    <div class="chart-caption" style="text-align:left;margin-bottom:8px;">PIE CHART — share of employees by department (n = ${total})</div>
    <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
      ${pieSvg}
      <div>${legend}</div>
    </div>
    <div class="table-title">TWO-WAY TABLE — department vs. preferred work mode</div>
    ${twt}
    <div class="table-title">SUMMARY TABLE — department averages</div>
    ${sumT}
  </div>`;
}

function chartPie(data){
  const {pieLabels, pieValues, note} = data;
  const total = pieValues.reduce((a,b)=>a+b,0);
  const cx=100, cy=100, r=88;
  let acc=-90, slices='';
  pieValues.forEach((v,i)=>{
    const angle = v/total*360;
    const start = acc, end = acc+angle;
    const toRad = d=>d*Math.PI/180;
    const x1=cx+r*Math.cos(toRad(start)), y1=cy+r*Math.sin(toRad(start));
    const x2=cx+r*Math.cos(toRad(end)), y2=cy+r*Math.sin(toRad(end));
    const large = angle>180?1:0;
    slices += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${COLORS.series[i%COLORS.series.length]}" stroke="var(--panel)" stroke-width="2"/>`;
    const mid = (start+end)/2;
    const lr = angle<20 ? r*0.86 : r*0.62;
    const lx = cx+lr*Math.cos(toRad(mid)), ly = cy+lr*Math.sin(toRad(mid));
    slices += `<text x="${lx.toFixed(1)}" y="${(ly+3).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#0B0F14" font-family="var(--mono)">${Math.round(v/total*100)}%</text>`;
    acc = end;
  });
  let legend='';
  pieLabels.forEach((lab,i)=>{
    legend += `<div style="display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--text-dim);margin-bottom:6px;">
      <span style="width:10px;height:10px;border-radius:2px;background:${COLORS.series[i%COLORS.series.length]};display:inline-block;"></span>
      ${lab} — <span style="font-family:var(--mono);color:var(--text);">${pieValues[i]}%</span></div>`;
  });
  return `<div>
    <div style="display:flex;gap:26px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">
      <svg viewBox="0 0 200 200" style="width:210px;height:210px;flex:0 0 auto;">${slices}</svg>
      <div>${legend}</div>
    </div>
    ${note?`<div class="chart-caption" style="text-align:left;">${note}</div>`:''}
  </div>`;
}

function chartFreqBar(data){
  const {rows, colA, colB, note} = data;
  let t = `<table class="data-table"><tr><th class="rowlabel">${colA}</th>`;
  rows.forEach(r=> t += `<th>${r[0]}</th>`);
  t += `<th class="total">Total</th></tr><tr><td class="rowlabel">${colB}</td>`;
  let sum=0;
  rows.forEach(r=>{ t += `<td>${r[1]}</td>`; sum += r[1]; });
  t += `<td class="total"><b>${sum}</b></td></tr></table>`;
  const bar = chartBar({categories:rows.map(r=>String(r[0])), series:[{label:colB, values:rows.map(r=>r[1])}]});
  return `<div>
    <div class="table-title">FREQUENCY TABLE</div>${t}
    <div class="chart-caption" style="text-align:left;margin:12px 0 -2px;">BAR VIEW — same data, drawn as a distribution</div>${bar}
    ${note?`<div class="chart-caption" style="text-align:left;">${note}</div>`:''}
  </div>`;
}

function chartBarTable(data){
  const bar = chartBar(data);
  const {tableTitle, tableCols, tableRows, note} = data;
  let t = `<table class="data-table"><tr>` + tableCols.map((c,i)=>`<th class="${i===0?'rowlabel':''}">${c}</th>`).join('') + `</tr>`;
  tableRows.forEach(r=>{ t += `<tr>` + r.map((v,i)=>`<td class="${i===0?'rowlabel':''}">${v}</td>`).join('') + `</tr>`; });
  t += `</table>`;
  return `<div>${bar}
    <div class="table-title">${tableTitle}</div>${t}
    ${note?`<div class="chart-caption" style="text-align:left;">${note}</div>`:''}
  </div>`;
}

function chartTable(data){
  const {tableTitle, tableCols, tableRows, note} = data;
  let t = `<table class="data-table"><tr>` + tableCols.map((c,i)=>`<th class="${i===0?'rowlabel':''}">${c}</th>`).join('') + `</tr>`;
  tableRows.forEach(r=>{ t += `<tr>` + r.map((v,i)=>`<td class="${i===0?'rowlabel':''}">${v}</td>`).join('') + `</tr>`; });
  t += `</table>`;
  return `<div>
    ${tableTitle?`<div class="table-title" style="margin-top:0;">${tableTitle}</div>`:''}${t}
    ${note?`<div class="chart-caption" style="text-align:left;">${note}</div>`:''}
  </div>`;
}

function renderChart(chart){
  if(chart.type==="pie") return chartPie(chart);
  if(chart.type==="freqbar") return chartFreqBar(chart);
  if(chart.type==="bartable") return chartBarTable(chart);
  if(chart.type==="bar") return chartBar(chart);
  if(chart.type==="line") return chartLine(chart);
  if(chart.type==="scatter") return chartScatter(chart);
  if(chart.type==="histbox") return chartHistBox(chart);
  if(chart.type==="pietable") return chartPieTable(chart);
  if(chart.type==="table") return chartTable(chart);
  return "";
}
