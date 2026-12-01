import test from 'node:test';
import assert from 'node:assert/strict';
import {demoProject} from '../product-development/src/model.js';
import {performanceGroups} from '../product-development/src/performance.js';
test('performance charts isolate incompatible context and preserve trials, negative values, zero and missing results',()=>{
  const p=demoProject(),t={...p.tests[0],targetKind:'material',targetId:p.materials[0].id};
  p.tests=[t,{...t,id:'repeat',result:0},{...t,id:'negative',result:-2},...['method','conditions','unit','evidence','criterion'].map(key=>({...t,id:key,[key]:'different'})),{...t,id:'size',sampleSize:9},{...t,id:'pending',targetId:p.materials[1].id,status:'Planned',result:null},{...t,id:'prototype',targetKind:'prototype',targetId:p.prototypes[0].id}];
  const result=performanceGroups(p,p.materials.map(m=>m.id));
  assert.equal(result.groups.length,7);assert.deepEqual(result.groups[0].tests.map(t=>t.result),[3.5,0,-2]);
  assert.deepEqual(result.missing,p.materials.slice(1).map(m=>m.id));
  assert.equal(performanceGroups(p,[t.targetId],'Abrasion').groups.length,0);
  assert.equal(performanceGroups(p,[t.targetId],'','different').groups.length,1);
  p.tests[0].result=8;assert.equal(performanceGroups(p,[t.targetId]).groups[0].tests[0].result,8);
});
