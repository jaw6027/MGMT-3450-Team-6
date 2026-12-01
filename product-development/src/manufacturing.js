export const pairCosts=[['materialCents','Base material'],['pvcCents','Additional PVC'],['backingCents','Additional backing'],['laborCents','Labor'],['packagingCents','Packaging'],['overheadCents','Variable overhead']];
export const moneyFields=[...pairCosts,['batchCents','Other batch costs'],['fixedCents','Allocated fixed costs'],['priceCents','Selling price per pair']];
export function validateScenarios(value,{base,text,choice,materialIds,prototypeIds}) {
  if(value!==undefined && (!Array.isArray(value) || value.length>500))throw Error('Use at most 500 manufacturing scenarios.');
  return (value || []).map(r=>{
    const result={...base(r,'Scenario name'),targetKind:choice(r.targetKind,['project','material','prototype'],'scenario target'),targetId:text(r.targetId || '','Scenario target'),sourceRef:text(r.sourceRef || '','Scenario assumptions / sources')};
    if(result.targetKind==='project')result.targetId='';
    else if(!(result.targetKind==='material'?materialIds:prototypeIds).has(result.targetId))throw Error('Choose an existing material combination or prototype for the scenario.');
    for(const [key,label] of moneyFields){const v=r[key]??null;if(v!==null && (!Number.isSafeInteger(v) || v<0 || v>1000000000))throw Error(`${label}: enter nonnegative USD with at most two decimals, up to $10,000,000, or leave blank.`);result[key]=v;}
    for(const key of ['productionQuantity','salesQuantity']){const v=r[key]??null;if(v!==null && (!Number.isSafeInteger(v) || v<0 || v>1000000))throw Error('Production and sales quantities must be whole pairs from 0 to 1,000,000, or blank.');result[key]=v;}
    if(result.productionQuantity!==null && result.salesQuantity!==null && result.salesQuantity>result.productionQuantity)throw Error('Expected sales cannot exceed production quantity for this batch.');
    return result;
  });
}
export function calculateScenario(s) {
  const missing=[...moneyFields.map(([key])=>key),'productionQuantity','salesQuantity'].filter(key=>s[key]===null || s[key]===undefined);
  const known=keys=>keys.every(key=>s[key]!==null && s[key]!==undefined);
  const variableCents=known(pairCosts.map(([key])=>key))?pairCosts.reduce((sum,[key])=>sum+s[key],0):null;
  const setupCents=known(['fixedCents','batchCents'])?s.fixedCents+s.batchCents:null;
  const totalCents=variableCents!==null && setupCents!==null && known(['productionQuantity'])?variableCents*s.productionQuantity+setupCents:null;
  const revenueCents=known(['priceCents','salesQuantity'])?s.priceCents*s.salesQuantity:null;
  const contributionCents=variableCents!==null && known(['priceCents'])?s.priceCents-variableCents:null;
  const profitCents=totalCents!==null && revenueCents!==null?revenueCents-totalCents:null;
  const margin=profitCents!==null && revenueCents>0?profitCents/revenueCents*100:null;
  // Batch profit expenses ALL produced pairs, including unsold inventory, with no salvage value.
  let breakEvenQuantity=null,breakEvenReason='Missing inputs';
  if(totalCents!==null && known(['priceCents','productionQuantity'])){
    const required=totalCents===0?0:s.priceCents>0?Math.ceil(totalCents/s.priceCents):null;
    if(required===null)breakEvenReason='Not achievable: zero selling price and positive batch cost';
    else if(required>s.productionQuantity)breakEvenReason='Not achievable within this production batch';
    else {breakEvenQuantity=required;breakEvenReason='Recover all costs of the committed batch';}
  }
  const costVolumeBreakEven=setupCents!==null && contributionCents>0?Math.ceil(setupCents/contributionCents):null;
  return {missing,variableCents,setupCents,totalCents,revenueCents,contributionCents,profitCents,margin,breakEvenQuantity,breakEvenReason,costVolumeBreakEven};
}
export function scenariosCSV(project) {
  const headers=['Scenario','Target type','Target','Assumptions / sources',...moneyFields.map(([,label])=>label+' USD'), 'Production pairs','Expected sales pairs','Variable cost per pair USD','Total batch cost USD','Estimated revenue USD','Contribution per pair USD','Estimated batch profit USD','Profit margin %','Batch break-even sales pairs','Break-even explanation','Cost-volume break-even pairs'];
  const dollars=v=>v===null?'':v/100;
  const rows=project.scenarios.map(s=>{const c=calculateScenario(s),target=(s.targetKind==='material'?project.materials:project.prototypes).find(r=>r.id===s.targetId)?.name || 'Whole project';return [s.name,s.targetKind,target,s.sourceRef,...moneyFields.map(([key])=>dollars(s[key])),s.productionQuantity,s.salesQuantity,...[c.variableCents,c.totalCents,c.revenueCents,c.contributionCents,c.profitCents].map(dollars),c.margin===null?'':Number(c.margin.toFixed(2)),c.breakEvenQuantity,c.breakEvenReason,c.costVolumeBreakEven];});
  const cell=v=>{let str=String(v??'');if(typeof v!=='number' && /^\s*[=+@\-]/.test(str))str="'"+str;return '"'+str.replaceAll('"','""')+'"';};
  return '\uFEFF'+[headers,...rows].map(row=>row.map(cell).join(',')).join('\r\n');
}
