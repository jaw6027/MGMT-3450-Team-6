import {chromium,expect} from '@playwright/test';
import assert from 'node:assert/strict';
import {demoProject,storageKey} from '../product-development/src/model.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']});
try{
  const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PRODUCT_TEST_URL || 'http://127.0.0.1:4190/docs/product-development/');
  await expect(page.locator('#notebook-mode')).toContainText('fictional');
  await expect(page.locator('#sample-cards [data-sample-action="test"]').first()).toBeDisabled();
  await page.getByRole('button',{name:'My project',exact:true}).click();
  await expect(page.locator('#sample-cards')).toContainText('Your notebook is ready');
  await page.getByRole('button',{name:'+ Add a sample',exact:true}).click();
  await page.getByLabel('Material name',{exact:true}).fill('Cactus baseline');
  await page.getByRole('button',{name:'Save record',exact:true}).click();
  await expect(page.locator('#sample-cards')).toContainText('Cactus baseline');
  await page.locator('#sample-cards .sample-details > summary').click();
  await page.locator('#sample-cards').getByRole('button',{name:'Add changed version',exact:true}).click();
  await expect(page.getByLabel('Baseline material (optional)',{exact:true})).not.toHaveValue('');
  await page.getByLabel('Material name',{exact:true}).fill('Cactus + PVC');
  await page.getByLabel('What changed from baseline',{exact:true}).fill('Added PVC coating');
  await page.getByLabel('PVC amount / coating (include units or confirmed none)',{exact:true}).fill('Amount not measured');
  await page.getByRole('button',{name:'Save record',exact:true}).click();
  const variant=page.locator('.sample-card').filter({has:page.getByRole('heading',{name:'Cactus + PVC',exact:true})});
  await variant.getByRole('button',{name:'Record a test',exact:true}).click();
  await expect(page.getByLabel('Test target',{exact:true})).toHaveValue(/^material:/);
  await expect(page.getByLabel('Test target',{exact:true}).locator('option:checked')).toHaveText('Material · Cactus + PVC');
  await expect(page.getByLabel('Numeric result',{exact:true})).toHaveValue('');
  await page.getByLabel('Test name',{exact:true}).fill('PVC bending trial');
  await page.getByRole('button',{name:'Save record',exact:true}).click();
  await expect(variant).toContainText('1 pending material tests');
  await variant.getByRole('button',{name:'Compare with baseline',exact:true}).click();
  await expect(page.locator('#comparison-details')).toHaveAttribute('open','');
  await expect(page.locator('#experiment-results')).toBeVisible();
  await expect(page.locator('#comparison .comparison-card')).toHaveCount(2);
  await expect(page.locator('#experiment-results')).toContainText('PVC bending trial');

  const baseline=page.locator('.sample-card').filter({has:page.getByRole('heading',{name:'Cactus baseline',exact:true})});
  await baseline.getByRole('button',{name:'Record a test',exact:true}).click();
  const fillFields=async fields=>{
    for(const [label,value] of Object.entries(fields))await page.getByLabel(label,{exact:true}).fill(value);
  };
  await page.getByLabel('Test category',{exact:true}).selectOption('Tear resistance');
  await page.getByLabel('Test status',{exact:true}).selectOption('Complete');
  await fillFields({
    'Test name':'Classroom tear trial',
    'Test / planned date':'2026-12-01',
    'Method / standard and version':'Fictional classroom protocol v1',
    'Test conditions':'Dry, room temperature',
    'Tester / lab name':'Classroom example',
    'Sample size':'3',
    'Numeric result':'12',
    'Result unit':'N'
  });
  await page.getByRole('button',{name:'Save record',exact:true}).click();
  const experiments=page.locator('#experiment-results');
  const matchTest=experiments.getByRole('button',{name:'Record matching test on Cactus + PVC',exact:true});
  await baseline.getByRole('button',{name:'View sample results',exact:true}).click();
  await expect(matchTest).toHaveCount(0);
  await variant.getByRole('button',{name:'Compare with baseline',exact:true}).click();
  await expect(matchTest).toHaveCount(1);
  await matchTest.click();
  await expect(page.getByLabel('Test target',{exact:true}).locator('option:checked')).toHaveText('Material · Cactus + PVC');
  for(const [label,value] of Object.entries({
    'Test name':'Classroom tear trial',
    'Test category':'Tear resistance',
    'Test status':'Planned',
    'Method / standard and version':'Fictional classroom protocol v1',
    'Test conditions':'Dry, room temperature',
    'Sample size':'3',
    'Result unit':'N',
    'Test / planned date':'',
    'Tester / lab name':'',
    'Numeric result':'',
    'Qualitative result':''
  }))await expect(page.getByLabel(label,{exact:true})).toHaveValue(value);
  await expect(page.getByLabel('Test conditions',{exact:true})).toBeVisible();
  await page.getByLabel('Test status',{exact:true}).selectOption('Complete');
  await fillFields({'Test / planned date':'2026-12-01','Tester / lab name':'Classroom example','Numeric result':'18'});
  await page.getByRole('button',{name:'Save record',exact:true}).click();
  await expect(experiments.getByRole('row').filter({hasText:'Cactus baseline'})).toContainText('12 N');
  await expect(experiments.getByRole('row').filter({hasText:'Cactus + PVC'}).filter({hasText:'Classroom tear trial'})).toContainText('18 N');

  await page.getByLabel('Find a sample',{exact:true}).fill('nothing-matches');
  await expect(page.locator('#sample-cards')).toContainText('No samples match');
  await page.getByLabel('Find a sample',{exact:true}).fill('PVC');
  await expect(page.locator('.sample-card')).toHaveCount(1);
  await page.reload();
  await expect(page.locator('.sample-card')).toHaveCount(2);
  const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),storageKey);assert.equal(saved.materials.length,2);assert.equal(saved.tests.length,3);
  await page.locator('#sample-notebook').scrollIntoViewIfNeeded();await page.screenshot({path:'../notebook-desktop.png'});
  await page.setViewportSize({width:390,height:844});await page.locator('#sample-notebook').scrollIntoViewIfNeeded();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:'../notebook-mobile.png'});
  // Restored names remain text, never markup.
  const p=demoProject();p.materials[0].name='<img src=x onerror=alert(1)>';
  await page.evaluate(({p,key})=>localStorage.setItem(key,JSON.stringify(p)),{p,key:storageKey});await page.reload();
  await expect(page.locator('#sample-cards img')).toHaveCount(0);assert.deepEqual(errors,[]);
  console.log('Sample notebook passed: sample and variation creation, matching test setup, independent results, baseline comparison, search, persistence, escaping, and mobile layout.');
}finally{await browser.close();}
