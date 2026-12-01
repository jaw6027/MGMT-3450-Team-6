export function validateRequirements(value,{base,text,date,prototypeIds,prototypes,tests}) {
  if(value!==undefined && (!Array.isArray(value) || value.length>500))throw Error('Use at most 500 testing requirements.');
  return (value || []).map(r=>{
    const result={...base(r,'Requirement name'),prototypeId:text(r.prototypeId,'Requirement prototype',true),criterion:text(r.criterion || '','Requirement criterion'),dueDate:date(r.dueDate,'Requirement due date'),evidenceRef:text(r.evidenceRef || '','Supporting evidence reference'),independent:r.independent===true};
    if(r.independent!==undefined && typeof r.independent!=='boolean')throw Error('Independent evidence setting must be true or false.');
    if(!prototypeIds.has(result.prototypeId))throw Error('Choose an existing prototype for the requirement.');
    if(!Array.isArray(r.testIds) || r.testIds.length>500 || new Set(r.testIds).size!==r.testIds.length)throw Error('Choose unique linked tests for the requirement.');
    const proto=prototypes.find(p=>p.id===result.prototypeId);
    result.testIds=r.testIds.map(id=>{
      const t=tests.find(t=>t.id===id);
      if(!t || (t.targetKind==='prototype'?t.targetId!==proto.id:t.targetId!==proto.materialId))throw Error('Linked tests must target this prototype version or its primary material.');
      return id;
    });
    return result;
  });
}
export function requirementReadiness(requirement,project,today) {
  const linked=requirement.testIds.map(id=>project.tests.find(t=>t.id===id)).filter(Boolean);
  const unfinished=linked.filter(t=>t.status!=='Complete');
  const reasons=[];
  if(!requirement.criterion)reasons.push('Acceptance criterion not documented');
  const undocumented=linked.filter(t=>t.status==='Complete' && ((!t.file && !t.sourceRef && !requirement.evidenceRef) || (requirement.independent && (t.evidence!=='Independent lab report' || !t.sourceRef))));
  for(const t of undocumented)reasons.push(`${t.name}: ${requirement.independent?'independent lab report and source reference needed':'supporting evidence reference or attachment needed'}`);
  const dueDates=[requirement.dueDate,...unfinished.map(t=>t.dueDate)].filter(Boolean);
  if(!linked.length)reasons.push('No tests linked');
  if(unfinished.length)reasons.push(`${unfinished.length} linked test(s) incomplete`);
  if(linked.some(t=>t.outcome==='Does not meet recorded criterion'))reasons.push('A linked result does not meet its recorded criterion; review the design');
  let status;
  if(linked.length && !unfinished.length)status=undocumented.length || !requirement.criterion?'Missing documentation':'Completed';
  else if(dueDates.some(date=>date<today))status='Overdue';
  else if(!linked.length || (!dueDates.length && !linked.some(t=>t.status==='In progress')))status='Unscheduled';
  else status='Pending';
  return {status,reasons,completedTests:linked.length-unfinished.length,totalTests:linked.length};
}
