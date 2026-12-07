const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const index=pathToFileURL(resolve('index.html')).href;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN || undefined});
 const errors=[];
 async function open(options,hash,dark=false){
  const context=await browser.newContext({...options,offline:true});
  await context.addInitScript(dark=>{
   if(dark)localStorage.setItem('gg-theme','dark');
   localStorage.setItem('gg-ck','yes');
   sessionStorage.setItem('gg-bridal-crown-popup-seen','1');
   window.open=url=>{window.lastCheckout=url;};
  },dark);
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.setDefaultTimeout(6000);
  await page.goto(index+hash);
  await page.locator('#brand-loader').waitFor({state:'hidden'});
  return page;
 }
 const header=p=>p.locator('#bC');
 const drawer=p=>p.locator('#dC');
 const dialog=p=>p.getByRole('alertdialog',{name:'Remove this item?'});
 const drawerAction=p=>drawer(p).getByRole('button',{name:'Continue shopping'});
 const body=p=>p.locator('#dCB');
 async function clickHeader(p){
  await p.waitForFunction(()=>{const el=document.querySelector('#bC');const rect=el.getBoundingClientRect();return el.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2));});
  const rect=await header(p).boundingBox();
  await p.mouse.click(rect.x+rect.width/2,rect.y+rect.height/2);
 }
 const full=p=>p.locator('#cart-page-items');
 try{
  const desktop=await open({viewport:{width:1440,height:900}},'#/deals');
  await desktop.evaluate(()=>scrollTo({top:560,behavior:'instant'}));
  const scroll=await desktop.evaluate(()=>scrollY);
  const startUrl=desktop.url();
  await clickHeader(desktop);
  assert(await drawer(desktop).getByRole('heading',{name:'Your cart is empty'}).isVisible());
  assert.equal(await drawer(desktop).locator('[data-cart-totals], [data-cart-checkout]').count(),0);
  const drawerBox=await body(desktop).boundingBox();
  const emptyBox=await body(desktop).locator('.cart-empty').boundingBox();
  assert(Math.abs(drawerBox.y+drawerBox.height/2-emptyBox.y-emptyBox.height/2)<2);
  assert(await drawer(desktop).locator('.cart-empty-mark img').evaluate(img=>img.decode().then(()=>img.naturalWidth>0)));
  await desktop.waitForFunction(()=>document.querySelector('#dC').getBoundingClientRect().right<=innerWidth+1);
  await drawerAction(desktop).click();
  assert.equal(desktop.url(),startUrl);
  assert.equal(await desktop.evaluate(()=>scrollY),scroll);
  assert(await header(desktop).evaluate(el=>el===document.activeElement));
  await clickHeader(desktop);
  await desktop.keyboard.press('Escape');
  assert(await header(desktop).evaluate(el=>el===document.activeElement));
  await clickHeader(desktop);
  await desktop.waitForFunction(()=>document.elementFromPoint(35,200)?.id==='ov');
  await desktop.mouse.click(35,200);
  assert.equal(await drawer(desktop).getAttribute('aria-hidden'),'true');
  assert.equal(await desktop.evaluate(()=>scrollY),scroll);
  assert(await header(desktop).evaluate(el=>el===document.activeElement));

  await desktop.locator('#deal-mithai-deal [data-addx]').click();
  await clickHeader(desktop);
  assert(await drawer(desktop).getByRole('button',{name:'Checkout on WhatsApp'}).isVisible());
  await drawer(desktop).getByRole('button',{name:'Checkout on WhatsApp'}).click();
  assert.match(await desktop.evaluate(()=>new URL(window.lastCheckout).searchParams.get('text')),/Estimated total: Rs\. 4,999/);
  await drawer(desktop).getByRole('button',{name:/Remove Mithai Deal/}).click();
  await dialog(desktop).getByRole('button',{name:'Remove',exact:true}).click();
  assert.equal(await desktop.locator('#cC').textContent(),'0');
  assert.equal(await drawer(desktop).locator('[data-cart-totals]').count(),0);
  await drawerAction(desktop).waitFor({state:'visible'});
  assert(await drawerAction(desktop).evaluate(el=>el===document.activeElement));
  await drawerAction(desktop).click();
  assert(await header(desktop).evaluate(el=>el===document.activeElement));
  console.log('Drawer centering, fresh and last-item empty states, checkout gating, close actions, focus and preserved scroll passed.');

  const mobile=await open({viewport:{width:320,height:740},isMobile:true,hasTouch:true,reducedMotion:'reduce'},'#/cart',true);
  assert.equal(await mobile.locator('#cart-page-count').textContent(),'No items yet');
  assert.equal(await mobile.locator('#cart-page-summary, [data-cart-checkout]').count(),0);
  assert.equal(await mobile.locator('#mn').evaluate(el=>el.scrollWidth),320);
  await full(mobile).getByRole('link',{name:'Continue shopping'}).tap();
  await mobile.getByRole('heading',{name:'All Services',level:1}).waitFor();
  await mobile.goto(index+'#/cart');
  await full(mobile).getByRole('link',{name:'View deals'}).tap();
  await mobile.getByRole('heading',{name:'Latest Deals',level:1}).waitFor();
  await mobile.locator('#deal-student-deal [data-addx]').tap();
  await header(mobile).tap();
  await drawer(mobile).getByRole('link',{name:'View cart'}).tap();
  await mobile.getByRole('heading',{name:'Shopping cart',level:1}).waitFor();
  assert.equal(await mobile.locator('#cart-page-total').textContent(),'Rs. 999');
  await full(mobile).getByRole('button',{name:'Decrease'}).tap();
  await dialog(mobile).getByRole('button',{name:'Remove',exact:true}).tap();
  assert.equal(await mobile.locator('#cC').textContent(),'0');
  assert.equal(await mobile.locator('#cart-page-summary, [data-cart-checkout]').count(),0);
  assert(await full(mobile).getByRole('link',{name:'Continue shopping'}).evaluate(el=>el===document.activeElement));
  await mobile.reload();
  assert.equal(await mobile.locator('#cart-page-count').textContent(),'No items yet');
  assert.equal(await mobile.locator('#cart-page-summary, [data-cart-checkout]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('Branded 320 px empty page, service and deal destinations, full-page last-item removal, focus and persisted empty state passed.');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
