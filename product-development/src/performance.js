// Each recorded trial stays separate; grouping is deliberately conservative.
export function performanceGroups(project, sampleIds, category='', criterion='') {
  const tests=project.tests.filter(t=>t.targetKind==='material' && sampleIds.includes(t.targetId) && (!category || t.category===category) && (!criterion || t.criterion===criterion));
  const groups=new Map();
  for(const t of tests.filter(t=>t.status==='Complete' && t.result!==null)) {
    const key=JSON.stringify([t.category,t.unit,t.method,t.conditions,t.sampleSize,t.evidence,t.criterion]);
    if(!groups.has(key))groups.set(key,{category:t.category,unit:t.unit,method:t.method,conditions:t.conditions,sampleSize:t.sampleSize,evidence:t.evidence,criterion:t.criterion,tests:[]});
    groups.get(key).tests.push(t);
  }
  return {groups:[...groups.values()],missing:sampleIds.filter(id=>!tests.some(t=>t.targetId===id && t.status==='Complete' && t.result!==null))};
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mountPerformance({getProject,getSelected}) {
  const node=document.createElement('section');node.id='performance-charts';node.className='card enhancement-card';
  node.innerHTML='<h3>Recorded performance charts</h3><p>Use the existing sample checkboxes above (up to three). Each trial is shown separately. Chart length does not mean better performance. Different units, methods, conditions, sample sizes, evidence types, or acceptance criteria stay in separate charts.</p><div class="enhancement-controls"><label>Performance category<select id="performance-category" aria-label="Performance category"></select></label><label>Acceptance criterion<select id="performance-criterion" aria-label="Acceptance criterion"></select></label></div><div id="performance-results" aria-live="polite"></div>';
  document.getElementById('experiment-results').after(node);
  const category=node.querySelector('#performance-category'),criterion=node.querySelector('#performance-criterion');
  function options(select,values,label){const prior=select.value;select.innerHTML=`<option value="">${label}</option>`+values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');if(values.includes(prior))select.value=prior;}
  function render(){
    const p=getProject(),ids=getSelected(),name=id=>p.materials.find(m=>m.id===id)?.name || 'Unknown sample';
    const linked=p.tests.filter(t=>t.targetKind==='material' && ids.includes(t.targetId));
    options(category,[...new Set(linked.map(t=>t.category))].sort(),'All recorded categories');
    options(criterion,[...new Set(linked.filter(t=>!category.value || t.category===category.value).map(t=>t.criterion).filter(Boolean))].sort(),'All recorded criteria');
    const {groups,missing}=performanceGroups(p,ids,category.value,criterion.value);
    node.querySelector('#performance-results').innerHTML=(!ids.length?'<p>Select samples to chart their results.</p>':'')+(missing.length?`<p>No completed numerical results for this selection: ${missing.map(id=>esc(name(id))).join(', ')}. Planned, qualitative-only, and missing results are not plotted as zero.</p>`:'')+groups.map(g=>{
      const low=Math.min(0,...g.tests.map(t=>t.result)),high=Math.max(0,...g.tests.map(t=>t.result)),span=high-low || 1,x=v=>20+260*((v-low)/span),zero=x(0);
      const absent=ids.filter(id=>!g.tests.some(t=>t.targetId===id));
      return `<article class="performance-group"><h4>${esc(g.category)} · ${esc(g.unit)}</h4><p>Method: ${esc(g.method)}<br>Conditions: ${esc(g.conditions)}<br>n=${g.sampleSize} · ${esc(g.evidence)}<br>Criterion: ${esc(g.criterion || 'Not recorded')}</p><p class="planner-caption">Each bar starts at zero; signed values share this chart’s scale (${low} to ${high} ${esc(g.unit)}). Scales differ between charts.</p>${g.tests.map(t=>`<div class="performance-trial"><strong>${esc(name(t.targetId))} · ${esc(t.name)}</strong><svg viewBox="0 0 300 28" role="img" aria-label="${esc(name(t.targetId)+': '+t.result+' '+g.unit)}"><line x1="${zero}" x2="${zero}" y1="0" y2="28" stroke="currentColor"/><rect x="${Math.min(zero,x(t.result))}" y="5" width="${Math.abs(x(t.result)-zero)}" height="18" rx="2" fill="currentColor"/></svg><span>${t.result} ${esc(g.unit)} · ${esc(t.date)} · ${esc(t.sourceRef || 'Source reference not recorded')}</span></div>`).join('')}${absent.length?`<p>No matching numerical trial in this group: ${absent.map(id=>esc(name(id))).join(', ')}.</p>`:''}</article>`;
    }).join('')+(!groups.length && ids.length?'<p>No compatible numerical trials to display. Record results against the exact material sample; prototype tests remain in the existing test register.</p>':'');
  }
  category.addEventListener('change',render);criterion.addEventListener('change',render);
  return {render};
}
