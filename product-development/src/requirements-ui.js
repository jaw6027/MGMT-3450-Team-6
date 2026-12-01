import {requirementReadiness} from './readiness.js';
import {todayPacific} from '../../src/personal-data.js';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mountRequirements({getProject,isPersonal,commit,notify}) {
  const section=document.createElement('details');section.id='requirements-panel';section.className='lab-details';
  section.innerHTML='<summary>Testing requirements & readiness<small>Manage requirements for each prototype version</small></summary><section class="card enhancement-card"><h2>Testing requirements & readiness</h2><p>Internal development tracking only. Completed means linked testing work and documentation are recorded; it does not mean the result meets a criterion, the evidence was independently verified, or the glove is safe, compliant, or certified.</p><button class="button" id="add-requirement">+ Add requirement</button><label>Filter prototype version<select id="requirement-filter" aria-label="Filter prototype version"></select></label><div id="readiness-summary" aria-live="polite"></div><div id="requirement-list"></div></section>';
  document.getElementById('attention-panel').after(section);
  const dialog=document.createElement('dialog');dialog.id='requirement-dialog';dialog.setAttribute('aria-labelledby','requirement-title');
  dialog.innerHTML='<form id="requirement-form"><h2 id="requirement-title">Testing requirement</h2><div class="enhancement-form"><label>Requirement name<input name="name" required maxlength="3000"></label><label>Prototype version<select name="prototypeId" aria-label="Prototype version" required></select></label><label>Requirement acceptance criterion<textarea name="criterion" maxlength="3000"></textarea></label><label>Requirement deadline<input name="dueDate" type="date"></label><fieldset><legend>Linked planned or completed tests</legend><p>Tests of this prototype version or its primary material. Material evidence is not finished-glove verification.</p><div id="requirement-tests"></div></fieldset><label>Supporting evidence reference<textarea name="evidenceRef" maxlength="3000"></textarea></label><label><input name="independent" type="checkbox"> Require independent laboratory report evidence</label><label>Requirement notes<textarea name="notes" maxlength="3000"></textarea></label></div><p id="requirement-error" role="alert"></p><div class="page-actions"><button class="button primary" type="submit">Save requirement</button><button class="button" id="delete-requirement" type="button">Delete requirement</button><button class="button" id="cancel-requirement" type="button">Cancel</button></div></form>';
  document.body.append(dialog);const form=dialog.querySelector('form'),filter=section.querySelector('#requirement-filter');let editing=null,expectedProject=null;
  const field=name=>form.elements.namedItem(name);
  function testChoices(ids=[]){const p=getProject(),proto=p.prototypes.find(p=>p.id===field('prototypeId').value);dialog.querySelector('#requirement-tests').innerHTML=p.tests.filter(t=>proto && (t.targetKind==='prototype'?t.targetId===proto.id:t.targetId===proto.materialId)).map(t=>`<label class="check-choice"><input type="checkbox" name="testIds" value="${esc(t.id)}" ${ids.includes(t.id)?'checked':''}> ${esc(t.name)} · ${esc(t.status)} · ${esc(t.evidence)}</label>`).join('') || '<p>No tests for this version or primary material yet. Save the requirement now, then use Record test in the existing test register.</p>';}
  function open(record){
    if(!isPersonal())return;editing=record;expectedProject=JSON.stringify(getProject());form.reset();dialog.querySelector('#requirement-error').textContent='';
    field('prototypeId').innerHTML=getProject().prototypes.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
    for(const name of ['name','prototypeId','criterion','dueDate','evidenceRef','notes'])if(record)field(name).value=record[name];
    field('independent').checked=record?.independent || false;testChoices(record?.testIds);
    dialog.querySelector('#delete-requirement').hidden=!record;dialog.showModal();
  }
  field('prototypeId').addEventListener('change',()=>testChoices());
  section.querySelector('#add-requirement').addEventListener('click',()=>open(null));
  section.addEventListener('click',event=>{const b=event.target.closest('[data-requirement]');if(b)open(getProject().requirements.find(r=>r.id===b.dataset.requirement));});
  dialog.querySelector('#cancel-requirement').addEventListener('click',()=>dialog.close());
  function save(remove=false){try{
    if(!isPersonal() || JSON.stringify(getProject())!==expectedProject)throw Error('Project changed while editing. Cancel and reopen this requirement.');
    const next=structuredClone(getProject());
    if(remove)next.requirements=next.requirements.filter(r=>r.id!==editing.id);
    else {const record={id:editing?.id || 'requirement-'+crypto.randomUUID(),testIds:[...form.querySelectorAll('[name="testIds"]:checked')].map(i=>i.value),independent:field('independent').checked};for(const name of ['name','prototypeId','criterion','dueDate','evidenceRef','notes'])record[name]=field(name).value;const index=next.requirements.findIndex(r=>r.id===record.id);if(index<0)next.requirements.push(record);else next.requirements[index]=record;}
    commit(next);dialog.close();notify(remove?'Requirement deleted':'Requirement saved on this device');
  }catch(e){dialog.querySelector('#requirement-error').textContent=e.message;}}
  form.addEventListener('submit',event=>{event.preventDefault();save();});
  dialog.querySelector('#delete-requirement').addEventListener('click',()=>{if(confirm('Delete this requirement? Linked tests and prototype history will be preserved.'))save(true);});
  filter.addEventListener('change',render);
  function render(){const p=getProject(),prior=filter.value;filter.innerHTML='<option value="">All prototype versions</option>'+p.prototypes.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');if(p.prototypes.some(p=>p.id===prior))filter.value=prior;
    section.querySelector('#add-requirement').disabled=!isPersonal() || !p.prototypes.length;
    const rows=p.requirements.filter(r=>!filter.value || r.prototypeId===filter.value).map(r=>({r,...requirementReadiness(r,p,todayPacific())})),done=rows.filter(r=>r.status==='Completed').length;
    section.querySelector('#readiness-summary').innerHTML=`<p>${done} of ${rows.length} requirements completed · ${rows.length-done} outstanding</p><progress aria-label="Documented development requirements" value="${done}" max="${rows.length || 1}"></progress><p>${['Unscheduled','Pending','Overdue','Missing documentation'].map(s=>`${s}: ${rows.filter(r=>r.status===s).length}`).join(' · ')}</p>`;
    section.querySelector('#requirement-list').innerHTML=rows.map(({r,status,reasons,completedTests,totalTests})=>`<article class="requirement-item"><h3>${esc(r.name)} · ${esc(status)}</h3><p>${esc(p.prototypes.find(p=>p.id===r.prototypeId)?.name)} · Deadline: ${esc(r.dueDate || 'Not scheduled')}</p><p>Criterion: ${esc(r.criterion || 'Not documented')} · ${completedTests}/${totalTests} linked tests complete</p><p>${reasons.map(esc).join('; ') || 'Linked work and evidence recorded; review outcomes before making decisions.'}</p><p>Evidence requested: ${r.independent?'Independent lab report':'Documented evidence'} · ${esc(r.evidenceRef || 'No additional reference')}</p><button class="button" data-requirement="${esc(r.id)}" ${isPersonal()?'':'disabled'}>Edit requirement</button></article>`).join('') || '<p>No requirements recorded for this selection. Add a prototype version first, then record its testing requirements. No required tests are inferred automatically.</p>';
  }
  return {render};
}
