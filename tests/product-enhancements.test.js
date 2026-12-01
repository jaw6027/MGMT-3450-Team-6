import test from 'node:test';
import assert from 'node:assert/strict';
import {demoProject,emptyProject,validateProject} from '../product-development/src/model.js';
import {requirementReadiness} from '../product-development/src/readiness.js';
import {pairCosts,moneyFields,calculateScenario,scenariosCSV} from '../product-development/src/manufacturing.js';
import {productSnapshot,validateProductSnapshot,productReport} from '../product-development/src/reports.js';
const requirement=p=>({id:'req-1',name:'PRIVATE REQUIREMENT',prototypeId:p.prototypes[0].id,testIds:[],criterion:'Document a handling result',dueDate:'',evidenceRef:'',independent:false,notes:''});
const scenario=()=>({id:'scenario-1',name:'PRIVATE SCENARIO',targetKind:'project',targetId:'',sourceRef:'Illustrative test fixture only',notes:'',materialCents:100,pvcCents:50,backingCents:50,laborCents:200,packagingCents:25,overheadCents:75,batchCents:2500,fixedCents:10000,priceCents:1000,productionQuantity:100,salesQuantity:80});
test('readiness derives unscheduled, pending, overdue, missing documentation and completed from linked version evidence',()=>{
  const p=demoProject(),r=requirement(p),today='2026-11-30';
  assert.equal(requirementReadiness(r,p,today).status,'Unscheduled');
  r.dueDate='2026-11-29';assert.equal(requirementReadiness(r,p,today).status,'Overdue');
  r.dueDate='2026-12-01';r.testIds=[p.tests[0].id];assert.equal(requirementReadiness(r,p,today).status,'Completed');
  p.tests[0].sourceRef='';assert.equal(requirementReadiness(r,p,today).status,'Missing documentation');
  r.evidenceRef='Internal notebook 42';assert.equal(requirementReadiness(r,p,today).status,'Completed');
  r.independent=true;assert.equal(requirementReadiness(r,p,today).status,'Missing documentation');
  p.tests[0].evidence='Independent lab report';p.tests[0].sourceRef='Report 42';assert.equal(requirementReadiness(r,p,today).status,'Completed');
  p.tests[0].status='Planned';assert.equal(requirementReadiness(r,p,today).status,'Pending');
  r.dueDate='';p.tests[0].dueDate='';assert.equal(requirementReadiness(r,p,today).status,'Unscheduled');
  p.tests[0].status='In progress';assert.equal(requirementReadiness(r,p,today).status,'Pending');
  p.tests[0].dueDate='2026-11-29';assert.equal(requirementReadiness(r,p,today).status,'Overdue');
});
test('requirements reject unrelated tests, dangling links, duplicate IDs and invalid dates',()=>{
  const p=demoProject(),r=requirement(p);p.requirements=[r];assert.equal(validateProject(p).requirements.length,1);
  for(const testIds of [['missing'],[p.tests[1].id],[p.tests[0].id,p.tests[0].id]])assert.throws(()=>validateProject({...p,requirements:[{...r,testIds}]}));
  assert.throws(()=>validateProject({...p,requirements:[{...r,prototypeId:'missing'}]}),/existing prototype/);
  assert.throws(()=>validateProject({...p,requirements:[{...r,dueDate:'2026-02-30'}]}),/valid/);
  assert.throws(()=>validateProject({...p,requirements:[{...r,id:p.materials[0].id}]}),/unique/);
});
test('manufacturing costs charge every produced pair once, with separate sales and two explicit break-even measures',()=>{
  const c=calculateScenario(scenario());assert.deepEqual(c.missing,[]);assert.equal(c.variableCents,500);assert.equal(c.totalCents,62500);assert.equal(c.revenueCents,80000);assert.equal(c.contributionCents,500);assert.equal(c.profitCents,17500);assert.equal(c.margin,21.875);assert.equal(c.breakEvenQuantity,63);assert.equal(c.costVolumeBreakEven,25);
  const loss=calculateScenario({...scenario(),salesQuantity:10});assert.equal(loss.profitCents,-52500);assert.equal(loss.margin,-525);
  const low=calculateScenario({...scenario(),priceCents:400});assert.equal(low.contributionCents,-100);assert.equal(low.costVolumeBreakEven,null);assert.equal(low.breakEvenQuantity,null);assert.match(low.breakEvenReason,/Not achievable/);
});
test('zero and missing inputs remain distinct; zero price, zero revenue, and impossible break-even never produce NaN or infinity',()=>{
  const s=scenario();assert.equal(calculateScenario({...s,productionQuantity:0,salesQuantity:0}).margin,null);
  assert.equal(calculateScenario({...s,priceCents:0}).breakEvenQuantity,null);
  const incomplete=calculateScenario({...s,materialCents:null});assert.equal(incomplete.variableCents,null);assert.equal(incomplete.profitCents,null);assert.equal(incomplete.revenueCents,80000);assert.ok(incomplete.missing.includes('materialCents'));
  const free={...s,productionQuantity:0,salesQuantity:0};for(const [key] of moneyFields)free[key]=0;assert.equal(calculateScenario(free).breakEvenQuantity,0);assert.equal(calculateScenario(free).profitCents,0);
  assert.equal(calculateScenario({...s,priceCents:500}).costVolumeBreakEven,null);
});
test('scenario validation rejects invalid money, fractional quantities, excessive sales and unknown links',()=>{
  const p=emptyProject(),s=scenario();p.scenarios=[s];assert.equal(validateProject(p).scenarios[0].priceCents,1000);
  for(const bad of [{laborCents:-1},{laborCents:1.5},{laborCents:Infinity},{salesQuantity:101},{salesQuantity:0.5},{productionQuantity:1000001},{targetKind:'material',targetId:'missing'}])assert.throws(()=>validateProject({...p,scenarios:[{...s,...bad}]}));
  assert.equal(validateProject({...p,scenarios:[{...s,laborCents:null}]}).scenarios[0].laborCents,null);
});
test('new records round-trip full local/cloud snapshots, old backups migrate, CSV escapes fields and public reports omit private projections',()=>{
  const p=demoProject();p.requirements=[requirement(p)];p.scenarios=[scenario()];
  const restored=validateProductSnapshot(JSON.parse(JSON.stringify(productSnapshot(p)))).project;
  assert.deepEqual(restored.requirements,p.requirements);assert.deepEqual(restored.scenarios,p.scenarios);
  const old=demoProject();delete old.scenarios;delete old.requirements;const migrated=validateProductSnapshot(old).project;assert.deepEqual(migrated.scenarios,[]);assert.deepEqual(migrated.requirements,[]);assert.equal(migrated.tests.length,old.tests.length);
  const report=productReport(p);assert.ok(!report.includes('PRIVATE SCENARIO'));assert.ok(!report.includes('PRIVATE REQUIREMENT'));
  p.scenarios[0].name='=HYPERLINK("x")';const csv=scenariosCSV(p);assert.ok(csv.includes("\"'=HYPERLINK"));assert.ok(csv.includes('"175"'));assert.ok(csv.includes('21.88'));
  assert.equal(pairCosts.length,6);assert.equal(p.expenses.length,0);
});
