const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {resolve} = require('node:path');
const {pathToFileURL} = require('node:url');
const url = pathToFileURL(resolve('index.html')).href;
(async () => {
 const browser = await chromium.launch({executablePath:process.env.CHROME_BIN || undefined});
 const errors = [];
 async function open(options, route='') {
  const context = await browser.newContext(options);
  await context.route(/^https?:/, request=>request.abort());
  await context.addInitScript(()=>{
   localStorage.setItem('gg-ck','yes');
   sessionStorage.setItem('gg-bridal-crown-popup-seen','1');
  });
  const page = await context.newPage();
  page.setDefaultTimeout(7000);
  page.on('pageerror', error=>errors.push(error.message));
  await page.goto(url+route);
  return page;
 }
 async function verifyCatalogue(page) {
  const cards=await page.locator('article[data-service]').evaluateAll(items=>items.map(card=>{
   const product=prod(card.dataset.service);
   const link=card.querySelector('.pcf a');
   const button=card.querySelector('.pcf button');
   return [product.slug,product.variants.length,link?.getAttribute('href'),button?.textContent,link?.textContent];
  }));
  assert(cards.length>0);
  for(const [slug,variants,route,button,label] of cards) {
   if(variants>1) {
    assert.equal(route,'#/products/'+slug);
    assert.equal(label,'Select options');
    assert.equal(button,undefined);
   } else {
    assert.equal(button,'Add to cart');
   }
  }
  return cards.length;
 }
 try {
  const desktop=await open({viewport:{width:1440,height:950}},'#/collections/hair-dye');
  await verifyCatalogue(desktop);
  const label=desktop.locator('[data-service="hair-chunks"]').getByRole('link',{name:'Select options'});
  await label.scrollIntoViewIfNeeded();
  await label.click();
  await desktop.getByRole('heading',{name:'Hair Chunks',exact:true}).waitFor();
  assert.equal(await desktop.locator('#cC').textContent(),'0');
  assert.equal(await desktop.locator('.cart-flight').count(),0);
  assert.equal(await desktop.locator('#pV [aria-pressed=true]').count(),0);
  const add=desktop.locator('[data-pdp]');
  await add.click();
  assert.equal(await desktop.locator('#pOptionError').textContent(),'Choose an option to continue.');
  assert(await desktop.getByRole('button',{name:'1 chunk',exact:true}).evaluate(el=>document.activeElement===el));
  assert.equal(await desktop.locator('#cC').textContent(),'0');
  await desktop.locator('#pBuy').click();
  assert.match(desktop.url(),/#\/products\/hair-chunks$/);
  const third=desktop.getByRole('button',{name:'3 chunks',exact:true});
  await third.focus();
  await desktop.keyboard.press('Enter');
  assert.equal(await third.getAttribute('aria-pressed'),'true');
  assert.equal(await desktop.locator('#pOptionError').textContent(),'');
  await desktop.locator('#qp').click();
  const whatsApp=new URL(await desktop.locator('#pBuy').getAttribute('href'));
  assert.match(whatsApp.searchParams.get('text'),/Hair Chunks \(3 chunks\) x 2/);
  await add.click();
  await desktop.waitForFunction(()=>document.querySelector('#cC').textContent==='2');
  assert.equal(await desktop.locator('#spM').textContent(),'3 chunks · Qty 2');
  await desktop.getByRole('button',{name:'5 chunks',exact:true}).click();
  await desktop.locator('#qm').click();
  await add.click();
  await desktop.waitForFunction(()=>document.querySelector('#cC').textContent==='3');
  await desktop.locator('#bC').click();
  assert.equal(await desktop.locator('#dCB .ci').count(),2);
  assert.match(await desktop.locator('#dCB').textContent(),/3 chunks/);
  assert.match(await desktop.locator('#dCB').textContent(),/5 chunks/);
  await desktop.reload();
  assert.equal(await desktop.locator('#cC').textContent(),'3');
  await verifyCatalogue(desktop);
  console.log('Desktop details routing, required selection, keyboard, WhatsApp draft, variant-specific cart rows, and persistence passed.');

  const mobile=await open({viewport:{width:320,height:780},isMobile:true,hasTouch:true});
  await verifyCatalogue(mobile);
  assert(await mobile.locator('.party-feature .btn').evaluate(el=>el.getBoundingClientRect().right<=el.closest('.party-feature__copy').getBoundingClientRect().right+1));
  await mobile.locator('[data-service="bridal-makeup-baraat"] .pcf a').tap();
  await mobile.getByRole('button',{name:'At home',exact:true}).tap();
  await mobile.locator('[data-pdp]').tap();
  await mobile.waitForFunction(()=>document.querySelector('#cC').textContent==='1');
  assert.equal(await mobile.locator('#spM').textContent(),'At home');
  await mobile.goto(url+'#/deals');
  const deal=mobile.locator('[data-addx]').first();
  assert.equal(await deal.textContent(),'Add to cart');
  await deal.tap();
  await mobile.waitForFunction(()=>document.querySelector('#cC').textContent==='2');
  await mobile.goto(url+'#/monthly-deals');
  assert.equal(await mobile.locator('[data-addx]').first().textContent(),'Add to cart');
  await mobile.goto(url+'#/vouchers');
  const voucher=mobile.locator('[data-addx]').first();
  assert.equal(await voucher.textContent(),'Add to cart');
  await voucher.tap();
  await mobile.waitForFunction(()=>document.querySelector('#cC').textContent==='3');
  await mobile.goto(url+'#/search?q=hair%20chunks');
  await verifyCatalogue(mobile);
  console.log('Mobile homepage services, bridal choices, deal and voucher quick-add, and search results passed.');

  const reduced=await open({viewport:{width:1440,height:950},reducedMotion:'reduce'},'#/products/hair-chunks');
  await reduced.getByRole('button',{name:'1 chunk',exact:true}).click();
  await reduced.locator('[data-pdp]').click();
  assert.equal(await reduced.locator('#cC').textContent(),'1');
  assert.equal(await reduced.locator('.cart-flight').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Reduced-motion option checkout passed.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
