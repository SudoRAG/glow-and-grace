const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const index=pathToFileURL(resolve('index.html')).href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN || undefined});
 const errors=[];
 async function setup(options,{legacy,dark=false}={}){
  const context=await browser.newContext({...options,offline:true});
  await context.addInitScript(({legacy,dark})=>{
   localStorage.setItem('gg-ck','yes');
   sessionStorage.setItem('gg-bridal-crown-popup-seen','1');
   if(dark)localStorage.setItem('gg-theme','dark');
   if(legacy&&localStorage.getItem('gg-cart')===null){
    localStorage.setItem('gg-cart',JSON.stringify(legacy));
   }
   window.open=url=>{window.checkoutUrl=url;};
  },{legacy,dark});
  const page=await context.newPage();
  page.setDefaultTimeout(7000);
  page.on('pageerror',error=>errors.push(error.message));
  return page;
 }
 const drawer=p=>p.locator('#dC');
 const cart=p=>p.locator('#cart-page-items');
 const entry=(container,name)=>container.locator('.ci').filter({hasText:name});
 async function summary(parent,expected){
  const scope=parent.locator('[data-cart-totals]');
  const active=expected.savings!==null;
  assert.equal(await scope.locator('[data-cart-subtotal]').textContent(),expected.subtotal);
  assert.equal(await scope.locator('[data-cart-total]').textContent(),expected.total);
  assert.equal(await scope.locator('[data-cart-savings-note]').isVisible(),active);
  if(active){
   assert.equal(await scope.locator('[data-cart-discount]').textContent(),expected.savings);
   assert.equal(await scope.locator('[data-cart-savings-note]').textContent(),expected.note);
  }
 }
 try{
  const desktop=await setup({viewport:{width:1440,height:950},reducedMotion:'reduce'});
  await desktop.goto(index+'#/collections/bridal-makeup');
  const baraat=desktop.locator('[data-service="bridal-makeup-baraat"]');
  assert.equal(await baraat.locator('.discount-badge').textContent(),'17% off');
  assert.equal(await baraat.locator('.ws').textContent(),'Rs. 30,000');
  assert(await baraat.getByRole('link',{name:'Select options'}).isVisible());
  await desktop.goto(index+'#/products/hair-chunks');
  await desktop.getByRole('button',{name:'3 chunks',exact:true}).click();
  await desktop.locator('#qp').click();
  await desktop.locator('[data-pdp]').click();
  await desktop.goto(index+'#/deals');
  const deal=desktop.locator('#deal-mithai-deal');
  assert.equal(await deal.locator('.discount-badge').textContent(),'38% off');
  await deal.locator('[data-addx]').click();
  await desktop.locator('#bC').click();
  const sale=entry(drawer(desktop),'Mithai Deal');
  const full=entry(drawer(desktop),'Hair Chunks');
  assert.equal(await full.locator('.discount-badge, del').count(),0);
  assert.equal(await full.locator('.ci-prices small').textContent(),'Rs. 500 each');
  assert.equal(await sale.locator('.discount-badge').textContent(),'38% off');
  assert.equal(await sale.locator('.ci-prices del').textContent(),'Rs. 8,000');
  assert.equal(await sale.locator('.ci-prices strong').textContent(),'Rs. 4,999');
  assert.equal(await sale.locator('.ci-prices small').count(),0);
  await summary(desktop.locator('body').locator('#dC').locator('..').filter({has:drawer(desktop)}),{
   subtotal:'Rs. 9,000',total:'Rs. 5,999',savings:'− Rs. 3,001',note:'You save Rs. 3,001 (33%)'
  });
  await sale.getByRole('button',{name:'Increase'}).click();
  assert.equal(await sale.locator('.ci-prices del').textContent(),'Rs. 16,000');
  assert.equal(await sale.locator('.ci-prices strong').textContent(),'Rs. 9,998');
  assert.equal(await sale.locator('.ci-prices small').textContent(),'Rs. 4,999 each');
  const revised={subtotal:'Rs. 17,000',total:'Rs. 10,998',savings:'− Rs. 6,002',note:'You save Rs. 6,002 (35%)'};
  assert.equal(await drawer(desktop).locator('[data-cart-total]').textContent(),revised.total);
  assert.equal(await drawer(desktop).locator('[data-cart-savings-note]').textContent(),revised.note);
  await drawer(desktop).getByRole('link',{name:'View cart'}).click();
  await desktop.getByRole('heading',{level:1,name:'Shopping cart'}).waitFor();
  await summary(desktop.locator('#mn'),revised);
  assert.equal(await entry(cart(desktop),'Mithai Deal').locator('.discount-badge').textContent(),'38% off');
  await desktop.locator('#cart-page-checkout').click();
  const draft=await desktop.evaluate(()=>new URL(window.checkoutUrl).searchParams.get('text'));
  assert.match(draft,/Mithai Deal x 2 = Rs\. 9,998/);
  assert.match(draft,/Estimated total: Rs\. 10,998/);
  assert.doesNotMatch(draft,/16,000|delivery|coupon|fee/i);
  await desktop.reload();
  await summary(desktop.locator('#mn'),revised);
  await entry(cart(desktop),'Mithai Deal').getByRole('button',{name:/Remove/}).click();
  await desktop.getByRole('alertdialog').getByRole('button',{name:'Remove',exact:true}).click();
  await summary(desktop.locator('#mn'),{subtotal:'Rs. 1,000',total:'Rs. 1,000',savings:null});
  console.log('Catalogue badges, mixed carts, quantity, matching cart views, WhatsApp draft, reload and zero-savings display passed.');

  const legacy=[
   {k:'Mithai Deal|',n:'Mithai Deal',p:4999,i:'skin',v:'',q:2},
   {k:'Gift service|',n:'Gift service',p:2000,i:'skin',v:'',q:1}
  ];
  const mobile=await setup({viewport:{width:320,height:740},hasTouch:true,isMobile:true,reducedMotion:'reduce'},{legacy,dark:true});
  await mobile.goto(index+'#/deals');
  await mobile.locator('#bC').tap();
  const legacySale=entry(drawer(mobile),'Mithai Deal');
  assert.equal(await legacySale.locator('.discount-badge').textContent(),'38% off');
  assert.equal(await legacySale.locator('.ci-prices del').textContent(),'Rs. 16,000');
  assert.equal(await drawer(mobile).locator('[data-cart-savings-note]').textContent(),'You save Rs. 6,002 (33%)');
  assert.equal(await entry(drawer(mobile),'Gift service').locator('.discount-badge').count(),0);
  assert(await drawer(mobile).locator('#dCB').evaluate(el=>el.scrollWidth===el.clientWidth));
  await mobile.locator('#brand-loader').waitFor({state:'hidden'});
  await drawer(mobile).getByRole('link',{name:'View cart'}).tap();
  await cart(mobile).waitFor({state:'visible'});
  assert(await cart(mobile).evaluate(el=>el.scrollWidth===el.clientWidth));
  await summary(mobile.locator('#mn'),{subtotal:'Rs. 18,000',total:'Rs. 11,998',savings:'− Rs. 6,002',note:'You save Rs. 6,002 (33%)'});
  assert.deepEqual(errors,[]);
  console.log('320 px dark drawer and full page, legacy prices and missing comparison prices passed.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
