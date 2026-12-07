
/* ===== CONFIG ===== */
var PHONE='923001234567', EMAIL='glowandgrace@gmail.com', MONTH='December';
function wa(t){return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(t)}
function rs(n){return 'Rs. '+Number(n).toLocaleString('en-PK')}
var LOCAL={
 heroA:'images/web/salon-front-1920.webp', heroB:'images/web/offer-spotlight-bridal.webp', heroC:'images/web/salon-reception-1440.webp',
 bannerBridal:'images/web/featured-bridal.webp', bannerParty:'images/web/featured-party.webp',
 hair:serviceArtwork['hair-treatment'].medium, hairCut:serviceArtwork['hair-cut'].medium, hairDye:serviceArtwork['hair-colour'].medium,
 makeup:'images/web/featured-party.webp', makeupB:'images/web-gallery/photo-16-640.webp',
 bridal:'images/web/bridal-preview.webp', bridalB:'images/web/offer-spotlight-bridal.webp',
 skin:serviceArtwork['facial-mask'].medium, skinB:serviceArtwork['hydra-facial'].medium,
 nail:'images/web-gallery/photo-22-640.webp', nailB:'images/web-gallery/photo-23-640.webp',
 spa:serviceArtwork['spa-massage'].medium, spaB:serviceArtwork['body-scrub'].medium,
 wax:serviceArtwork.waxing.medium, lash:serviceArtwork['lash-extensions'].medium,
 mehndi:serviceArtwork.mehndi.medium, salon:'images/web/salon-reception-640.webp'};
function imageInfo(key){return serviceArtwork[key]||galleryPhotosById.get(key)}
function IM(key,size='medium'){return imageInfo(key)?.[size]||LOCAL[key]||''}
function pic(k,cls,alt){return '<div class="ph '+(cls||'')+'"><img src="'+IM(k)+'" alt="'+(alt||'')+'" loading="lazy" decoding="async" onerror="this.style.display=\'none\'"></div>'}

/* ===== NAV TREE ===== */
var NAV=[
 {t:'Home',h:'#/'},
 {t:'Services',cols:[
  {h:'Hair',l:[['Hair Dye','#/collections/hair-dye'],['Hair Care','#/collections/hair-care'],['Hair Style','#/collections/hair-style']]},
  {h:'Makeup',l:[['Bridal packages','#/collections/bridal-makeup'],['Party Makeup','#/collections/party-makeup']]},
  {h:'Skincare',l:[['Signature Facial','#/collections/signature-facial'],['Regular Facials','#/collections/regular-facials'],['Hydra Facial','#/collections/hydra-facial']]},
  {h:'Body',l:[['Massage','#/collections/massage'],['Body Spa','#/collections/body-spa'],['Wax &amp; Threading','#/collections/wax-threading']]},
  {h:'Hands &amp; Feet',l:[['Manicure','#/collections/manicure'],['Pedicure','#/collections/pedicure'],['Nails','#/collections/nails']]},
  {h:'Specialities',l:[['Eyelash Extensions','#/collections/eyelash'],['Mehndi','#/collections/mehndi'],['All services','#/collections/all']]}]},
 {t:'Vouchers',c1:[['The Glow Saver','#/vouchers#glow-saver'],['The Crown Code','#/vouchers#crown-code'],['Saheliyaan Da Chamba','#/vouchers#saheliyaan'],['The Bridal Crown','#/vouchers#bridal-crown']]},
 {t:'Special Deals',c1:[['Mithai Deal','#/deals'],['Party Makeup Special Offers','#/deals'],['Dermabrasion Deal','#/deals'],['Hydra Facial 14 in 1','#/deals'],['Hydra Facial 7 in 1','#/deals'],['Student Deals','#/deals'],['Friends Spa Party','#/deals'],['Kids Spa Party','#/deals']]},
 {t:'Monthly Deals',c1:[['Skincare Deals','#/monthly-deals'],['Hair Dye Deals','#/monthly-deals'],['Hair Care Deals','#/monthly-deals']]},
 {t:'Price Plan',h:'#/price-plan'},{t:'About us',h:'#/about'},{t:'Contact',h:'#/contact'},{t:'Career',h:'#/career'}];

/* ===== COLLECTIONS ===== */
var COLS=[['hair-dye','Hair Dye','Hair','hairDye'],['hair-care','Hair Care','Hair','hair'],['hair-style','Hair Style','Hair','hairCut'],
['bridal-makeup','Bridal Makeup','Makeup','bridal'],['party-makeup','Party Makeup','Makeup','makeup'],
['signature-facial','Signature Facial','Skincare','skinB'],['regular-facials','Regular Facials','Skincare','skin'],['hydra-facial','Hydra Facial','Skincare','skinB'],
['massage','Massage','Body','spa'],['body-spa','Body Spa','Body','spaB'],['wax-threading','Wax &amp; Threading','Body','wax'],
['manicure','Manicure','Hands &amp; Feet','nail'],['pedicure','Pedicure','Hands &amp; Feet','nailB'],['nails','Nails','Hands &amp; Feet','nail'],
['eyelash','Eyelash Extensions','Specialities','lash'],['mehndi','Mehndi','Specialities','mehndi']];
const serviceGroups=[
 {slug:'makeup',category:'Makeup',label:'Makeup',title:'Makeup Services',image:'makeup-party',
  description:'Bridal, Mehndi and party looks, with service details and booking options for each.'},
 {slug:'hair',category:'Hair',label:'Hair',title:'Hair Services',image:'hair-result'},
 {slug:'skin-care',category:'Skincare',label:'Skin Care',title:'Skin Care Services',image:'facial-mask'},
 {slug:'hands-feet',category:'Hands &amp; Feet',label:'Hands & Feet',title:'Hand and Foot Services',image:'photo-23'},
 {slug:'body',category:'Body',label:'Body & Spa',title:'Body & Spa Services',image:'spa-kit'},
 {slug:'lashes-mehndi',category:'Specialities',label:'Lashes & Mehndi',title:'Lashes & Mehndi Services',image:'lash-extensions'}
];

/* ===== SERVICES ===== */
var RAW=[
['bridal-makeup-baraat','Bridal Makeup Baraat','bridal-makeup',25000,30000,'bridal',4.9,47,['At salon','At home'],['HD bridal makeup','Hairstyle and dupatta setting','Eyelashes','Touch up kit','Draping help']],
['bridal-makeup-walima','Bridal Makeup Walima','bridal-makeup',22000,26000,'bridalB',4.9,33,['At salon','At home'],['Soft glam bridal makeup','Hairstyle and dupatta setting','Eyelashes','Touch up kit']],
['nikah-engagement-makeup','Nikah &amp; Engagement Makeup','bridal-makeup',15000,0,'makeupB',4.8,28,['At salon','At home'],['Event makeup','Hair setting','Eyelashes','Nail polish']],
['mehndi-makeup','Mehndi Makeup','bridal-makeup',12000,0,'makeup',4.7,24,['At salon','At home'],['Colourful mehndi look','Hair setting','Eyelashes','Flower styling']],
['party-makeup','Party Makeup','party-makeup',5000,7000,'makeup',4.7,61,['Soft glam','Full glam'],['Party makeup','Hair setting','Eyelashes','Setting spray']],
['signature-soft-glam','Signature Soft Glam','party-makeup',7000,0,'makeupB',4.8,17,['Day','Night'],['Senior artist','Skin prep','Makeup and lashes','Hair setting']],
['hair-cut-regular','Hair Cut Regular','hair-style',1200,0,'hairCut',4.6,34,['Short','Medium','Long','X-Long'],['Face shape consultation','Wash','Cut of your choice','Blow dry finish']],
['hair-cut-signature','Hair Cut Signature','hair-style',2500,3200,'hairCut',4.8,21,['Short','Medium','Long','X-Long'],['Senior stylist','Wash and scalp massage','Layered or butterfly cut','Blow dry and serum']],
['blow-dry','Blow Dry &amp; Styling','hair-style',1000,0,'hair',4.5,18,['Short','Medium','Long'],['Wash and conditioner','Round brush blow dry','Heat protection','Light hold finish']],
['hair-setting','Hair Setting','hair-style',1800,0,'hair',4.7,12,['Curls','Waves','Straight','Updo'],['Tong or roller setting','Dupatta friendly pinning','Hair spray finish']],
['hair-dye-global','Hair Dye Global Colour','hair-dye',4000,5500,'hairDye',4.6,29,['Short','Medium','Long','X-Long'],['Ammonia free colour','Full head application','After colour mask','Blow dry']],
['balayage-ombre','Balayage / Ombre','hair-dye',9000,12000,'hairDye',4.9,16,['Medium','Long','X-Long'],['Free hand painting','Toner session','Bond protector','Blow dry and style']],
['foil-streaking','Foil Streaking','hair-dye',6000,0,'hairDye',4.5,11,['Half head','Full head'],['Foil highlights','Toner','Colour lock mask']],
['cap-streaking','Cap Streaking','hair-dye',3500,0,'hairDye',4.3,9,['Half head','Full head'],['Cap highlights','Toner','Wash and dry']],
['baby-lights','Baby Lights','hair-dye',7000,0,'hairDye',4.7,8,['Medium','Long'],['Fine micro highlights','Toner','Treatment mask']],
['hair-chunks','Hair Chunks','hair-dye',500,0,'hairDye',4.4,22,['1 chunk','3 chunks','5 chunks'],['Fashion colour chunk','Bleach where needed','Colour sealing']],
['hair-keratin','Hair Keratin Treatment','hair-care',12000,16000,'hair',4.8,41,['Short','Medium','Long','X-Long'],['Clarifying wash','Keratin application','Heat sealing','Aftercare advice']],
['hair-botox','Hair Botox','hair-care',10000,0,'hair',4.6,19,['Short','Medium','Long','X-Long'],['Deep repair complex','Heat sealing','Frizz control','Blow dry']],
['hair-spa','Hair Spa','hair-care',2500,3500,'hair',4.7,52,['Short','Medium','Long'],['Steam treatment','Deep conditioning mask','Head massage','Blow dry']],
['protein-hair-facial','Protein Hair Facial','hair-care',4000,0,'hair',4.5,14,['Short','Medium','Long'],['Protein infusion','Scalp exfoliation','Steam','Blow dry']],
['hair-oiling','Hair Oiling &amp; Head Massage','hair-care',1200,0,'hair',4.6,38,['30 min','45 min'],['Warm oil application','Pressure point massage','Steam towel wrap']],
['hair-straightening','Hair Straightening','hair-care',11000,0,'hairDye',4.4,13,['Short','Medium','Long','X-Long'],['Rebonding system','Neutraliser','Treatment mask','Blow dry']],
['hair-extensions','Hair Extensions Natural','hair-care',15000,0,'hairDye',4.5,6,['Natural','Synthetic'],['Colour matching','Clip or tape fitting','Blend cut','Styling']],
['egyptian-gold-facial','Egyptian Gold Facial','signature-facial',4500,6000,'skinB',4.8,26,['Face','Face &amp; neck'],['Gold mask','Deep cleanse','20 min massage','Brightening serum']],
['omega-3-facial','Omega-3 Facial','signature-facial',5500,0,'skinB',4.7,15,['Face','Face &amp; neck'],['Omega complex','Deep cleanse','Massage','Hydrating mask']],
['whitening-signature-facial','Whitening Signature Facial','signature-facial',6500,8000,'skinB',4.8,23,['Face','Face &amp; neck'],['Brightening peel','Vitamin C serum','Massage','Cooling mask']],
['organic-glow-facial','Organic Glow Facial','signature-facial',5000,0,'skin',4.6,12,['Face','Face &amp; neck'],['Fruit enzyme cleanse','Organic mask','Massage','SPF finish']],
['deep-cleansing-facial','Deep Cleansing Facial','regular-facials',2500,0,'skin',4.6,44,['Face','Face &amp; neck'],['Steam and extraction','Scrub','Mask','Moisturiser']],
['fruity-whitening-facial','Fruity Whitening Facial','regular-facials',3000,4000,'skin',4.5,31,['Face','Face &amp; neck'],['Fruit peel','Brightening mask','Massage','Toner finish']],
['face-polish','Face Polish','regular-facials',1500,0,'skin',4.5,37,['Face','Face &amp; neck'],['Polishing scrub','Massage','Mask','Soothing lotion']],
['hydra-facial-7','Hydra Facial 7 in 1','hydra-facial',8000,11000,'skinB',4.9,35,['Face','Face &amp; neck'],['Cleanse and peel','Extraction','Hydration serum','LED therapy','Cooling mask']],
['hydra-facial-14','Hydra Facial 14 in 1','hydra-facial',12000,16000,'skinB',4.9,27,['Face','Face &amp; neck'],['14 step protocol','Deep extraction','Serum infusion','RF and LED','Cooling mask']],
['dermabrasion','Dermabrasion','hydra-facial',8000,10000,'skinB',4.6,14,['Face','Face &amp; neck'],['Micro crystal resurfacing','Serum infusion','Calming mask','SPF finish']],
['relaxing-massage','Relaxing Body Massage','massage',4000,0,'spa',4.7,29,['30 min','60 min','90 min'],['Full body relaxing massage','Aroma oil','Steam towel finish']],
['deep-tissue-massage','Deep Tissue Massage','massage',5500,0,'spaB',4.7,18,['60 min','90 min'],['Deep pressure work','Knot release','Stretching','Aroma oil']],
['hot-stone-massage','Hot Stone Massage','massage',6500,8000,'spaB',4.8,16,['60 min','90 min'],['Heated basalt stones','Full body massage','Aroma oil','Relaxation tea']],
['full-body-ubtan','Full Body Whitening Ubtan','body-spa',7000,9000,'spa',4.7,21,['Standard','Premium'],['Traditional ubtan','Full body scrub','Milk wrap','Moisture seal']],
['body-polish','Body Polish &amp; Scrub','body-spa',5000,0,'spa',4.6,19,['Standard','Premium'],['Exfoliating scrub','Steam','Body mask','Lotion finish']],
['full-body-spa','Full Body Spa','body-spa',9000,12000,'spaB',4.8,13,['90 min','120 min'],['Scrub and wrap','Full body massage','Steam','Mani-pedi soak']],
['waxing','Waxing','wax-threading',500,0,'wax',4.5,48,['Underarms','Half arms','Full arms','Half legs','Full legs','Full body'],['Warm or cold wax','Pre wax cleanse','Soothing gel']],
['threading','Threading','wax-threading',200,0,'wax',4.7,66,['Eyebrows','Upper lip','Chin','Full face'],['Precision threading','Aloe soothing gel']],
['manicure','Manicure','manicure',1800,0,'nail',4.6,42,['Simple','Whitening','Spa'],['Soak and cuticle care','Shaping','Scrub and massage','Polish']],
['pedicure','Pedicure','pedicure',2200,3000,'nailB',4.7,39,['Simple','Whitening','Spa'],['Foot soak','Callus care','Scrub and massage','Polish']],
['whitening-mani-pedi','Whitening Mani-Pedi','pedicure',3500,5000,'nail',4.8,25,['Standard','Premium'],['Hand and feet polishing','Scrubbing','Massage','Whitening finish']],
['nail-colour','Nail Colour Application','nails',600,0,'nailB',4.4,30,['Regular','Glitter','French'],['Shaping and buffing','Base coat','Colour','Top coat']],
['nail-art','Nail Art','nails',300,0,'nail',4.6,27,['Simple','Detailed','3D'],['Design consultation','Hand painted art','Gel sealing']],
['synthetic-nails','Acrylic / Synthetic Nails','nails',5000,6500,'nailB',4.5,15,['Short','Medium','Long'],['Tip application','Shaping','Colour or French','Top coat']],
['classic-eyelash','Classic Eyelash Extensions','eyelash',4500,0,'lash',4.8,22,['Classic','Hybrid','Volume'],['Lash mapping','One to one extensions','Aftercare advice']],
['eyelash-lifting','Eyelash Lifting','eyelash',3500,0,'lash',4.6,14,['Lift','Lift &amp; tint'],['Silicone rod lift','Keratin nourishment','Optional tint']],
['regular-mehndi','Regular Mehndi','mehndi',1500,0,'mehndi',4.7,33,['One hand','Both hands','Hands &amp; feet'],['Organic cone','Design of your choice','Aftercare oil']],
['bridal-mehndi','Bridal Mehndi','mehndi',8000,10000,'mehndi',4.9,19,['Hands','Hands &amp; feet','Full bridal'],['Intricate bridal design','Organic cone','Up to 4 hours','Aftercare oil']]];
var PR=RAW.map(function(a){return{slug:a[0],name:a[1],col:a[2],price:a[3],was:a[4],img:servicePhotos[a[0]]?.[0]||a[5],rating:a[6],reviews:a[7],variants:a[8],inc:a[9]}});
function byCol(c){return PR.filter(function(p){return p.col===c})}
function colOf(s){return COLS.filter(function(c){return c[0]===s})[0]}
function prod(s){return PR.filter(function(p){return p.slug===s})[0]}

/* ===== DEALS / VOUCHERS / REVIEWS ===== */
var DEALS=[
{s:'mithai-deal',n:'Mithai Deal',p:4999,w:8000,i:'deal-mithai',g:'Special Deals',inc:['Whitening facial','Hair spa','Manicure','Threading','Head massage']},
{s:'party-makeup-offer',n:'Party Makeup Special Offers',p:3999,w:6000,i:'makeup',g:'Special Deals',inc:['Party makeup','Hair setting','Eyelashes','Nail polish','Face polish']},
{s:'hydra-14',n:'Hydra Facial 14 in 1',p:9999,w:16000,i:'deal-hydra-14',g:'Hydra Facial Deals',inc:['14 step hydra facial','Extraction','Serum infusion','LED therapy','Cooling mask']},
{s:'hydra-7',n:'Hydra Facial 7 in 1',p:6499,w:11000,i:'deal-hydra-7',g:'Hydra Facial Deals',inc:['7 step hydra facial','Deep cleanse','Hydration serum','Cooling mask']},
{s:'friends-spa-party',n:'Friends Spa Party',p:7999,w:12000,i:'group-voucher',g:'Body Spa Deals',inc:['For 3 friends','Mini facial each','Mani-pedi each','Head massage','Chai and snacks']},
{s:'kids-spa-party',n:'Kids Spa Party',p:3499,w:5000,i:'nailB',g:'Body Spa Deals',inc:['For 3 kids','Gentle facial','Nail paint','Hair braiding','Party photos']},
{s:'dermabrasion-deal',n:'Dermabrasion Deal',p:5999,w:9000,i:'skin-polish',g:'Special Deals',inc:['Dermabrasion session','Serum infusion','Calming mask','Face polish']},
{s:'student-deal',n:'Student Deals',p:999,w:1800,i:'deal-student',g:'Student Deals',inc:['Hair cut','Hair wash','Hair setting','Eyebrows','Face polish']}];
var MONTHLY=[
{s:'m-skincare',n:'Skincare Deals',p:2999,w:4800,i:'skin',g:'Monthly Deal',inc:['2 facials in one month','Face polish','Threading','Free skin consult']},
{s:'m-hair-dye',n:'Hair Dye Deals',p:4999,w:7500,i:'hairDye',g:'Monthly Deal',inc:['Global colour','Highlights','Colour lock mask','Blow dry']},
{s:'m-hair-care',n:'Hair Care Deals',p:1999,w:3200,i:'hair',g:'Monthly Deal',inc:['Hair cut','Hair spa','Head massage','Blow dry and serum']}];
var VOUCH=[
{s:'glow-saver',n:'The Glow Saver',t:'Skincare Voucher',p:1799,w:2800,i:'voucher-glow-saver',mins:90,inc:['Organic Whitening Facial','Simple Manicure-Pedicure','Face Polisher','Back Massage','Neck n Shoulder Massage']},
{s:'crown-code',n:'The Crown Code',t:'Hair Voucher',p:3499,w:5500,i:'hair',mins:120,inc:['Hair Cut of your choice','Hair Spa with steam','Head Massage','Hair Mask','Blow Dry and serum']},
{s:'saheliyaan',n:'Saheliyaan Da Chamba',t:'Group Voucher',p:6999,w:11000,i:'group-voucher',mins:150,inc:['For 3 friends','Mini Facial each','Threading each','Hand and Feet Polish','Chai and snacks']},
{s:'bridal-crown',n:'The Bridal Crown',t:'Bridal Voucher',p:19999,w:26000,i:'bridal',mins:240,inc:['Full Bridal Makeup','Hairstyle and Dupatta Setting','Nail Art','Pre-Bridal Facial','Touch up kit']}];
var TESTI=[
['Rida Nabi','I am so thrilled to be here, such a luxury spa day. Highly recommended, very well trained staff and a beautiful ambiance. Great experience, totally loved it.'],
['Nimra Naz','I had the best services there. The newly designed atmosphere and newly built salon is too beautiful. The management and the staff are very cooperative. I highly recommend it.'],
['Hina Zahra','I got hair services from Glow &amp; Grace Salon. I am satisfied and really amazed with their services. Staff is also cooperative. Good luck to all the team.'],
['Haiqa Mir','I loved the services. I have been coming here for the last 2 years. Highly cooperative staff. Recommended.'],
['Rameen Khan','I availed your services today. It was a wonderful experience. The staff was so cooperative and friendly. Now I am going to be your regular client.'],
['Zainab Aly','I got the manicure pedicure deal there. The staff behaviour was so cooperative and good, and the deal was reasonable. I will definitely come again.'],
['Aarfa Malik','Treated in a very good way. Staff is cooperative and proficient, services are awesome. Very nice experience, keep the good work up.']];
var FAQS=[
['Where do I see all services and prices?','Open the <a href="#/price-plan" style="color:var(--pk)">Price Plan</a> for the full list, or browse <a href="#/collections/all" style="color:var(--pk)">all services</a> by collection.'],
['How do I book?','Add services to your cart and press Checkout on WhatsApp, or use the <a href="#/contact" style="color:var(--pk)">contact form</a>. The salon replies to confirm the time.'],
['Do you take walk-ins?','Yes for threading, blow dry and nail polish. Bridal, colour, keratin and hydra facial need a booking, ideally 3 to 7 days ahead.'],
['Do you do home service?','Bridal and party makeup can be done at your home inside Multan for an extra charge. Ask on WhatsApp for a quote.'],
['What are the salon timings?','10 AM to 11 PM, Monday to Saturday. Sunday is our off day.'],
['How do I pay?','Cash, debit and credit cards, or bank transfer at the salon. Vouchers are paid in advance and confirmed with a payment slip on WhatsApp.']];

/* ===== HELPERS ===== */
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(s){return String(s).replace(/&amp;/g,'&')}
function stars(r){var n=Math.round(r);return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)}
function crumbs(a){return '<div class="w"><p class="crumb">'+a.map(function(x,i){return i<a.length-1?'<a href="'+x[1]+'">'+x[0]+'</a> / ':x[0]}).join('')+'</p></div>'}
function discountLabel(current,original){
 const percent=Math.round(100*(original-current)/original);
 return percent?percent+'%':'<1%';
}
function saleBadge(current,original){
 return original>current?'<span class="tg discount-badge">'+esc(discountLabel(current,original))+' off</span>':'';
}
function cardPrice(current,original){
 const onSale=original>current;
 return '<div class="pr'+(onSale?'':' pr-regular')+'">'+rs(current)+
  (onSale?'<del class="ws">'+rs(original)+'</del>':'')+'</div>';
}
function cartButton(action,value,classes='',style=''){
 return '<button type="button" class="btn cart-cta '+classes+'" '+action+'="'+esc(value)+'"'+(style?' style="'+style+'"':'')+'>'+
 '<svg class="ui-icon cart-cta-bag" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7L6 7Zm3 0a3 3 0 0 1 6 0"/></svg>'+
 '<svg class="ui-icon cart-cta-spinner" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-8-8"/></svg>'+
 '<svg class="ui-icon cart-cta-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>'+
 '<span class="cart-cta-label">Add to cart</span></button>';
}
function pcard(p,inHomeRail){var c=colOf(p.col)||['','',''];
 const productUrl='#/products/'+p.slug;
 const action=p.variants.length>1
  ? '<a class="btn o s f" href="'+productUrl+'">Select options</a>'
  : cartButton('data-add',p.slug,'s f');
 const art=p.img.startsWith('makeup-')?serviceArtwork[p.img]:null;
 const sizes=inHomeRail===true
  ? '(min-width: 960px) min(calc((100vw - 104px) / 5), 244px), 205px'
  : '(max-width: 400px) calc(100vw - 40px), (max-width: 880px) calc((100vw - 58px) / 2), min(calc((100vw - 94px) / 4), 307px)';
 const photo=art
  ? '<div class="ph makeup-card-photo" data-portrait="'+p.img+'"><img src="'+art.medium+'" srcset="'+art.small+' 300w, '+art.medium+' 600w, '+art.full+' 900w" sizes="'+sizes+'" width="600" height="800" alt="'+esc(art.alt)+'" loading="lazy" decoding="async"></div>'
  : pic(p.img,'',plain(p.name));
 return '<article class="pc rv" data-service="'+p.slug+'" data-collection="'+p.col+'"><a href="'+productUrl+'">'+saleBadge(p.price,p.was)+photo+'</a>'+
 '<div class="pcb"><span class="sb">'+c[1]+'</span><h3><a href="'+productUrl+'">'+p.name+'</a></h3>'+
 '<div class="rt"><span class="st">'+stars(p.rating)+'</span>'+p.rating+' ('+p.reviews+')</div>'+
 cardPrice(p.price,p.was)+
 '<div class="pcf">'+action+'</div></div></article>'}
function dcard(d){
 return '<article class="pc rv">'+saleBadge(d.p,d.w)+pic(d.i,'',imageInfo(d.i)?.alt||plain(d.n))+
 '<div class="pcb"><span class="sb">'+d.g+'</span><h3>'+d.n+'</h3>'+
 cardPrice(d.p,d.w)+
 '<ul style="list-style:none;font-size:.76rem;color:var(--mu)">'+d.inc.slice(0,3).map(function(x){return '<li>&gt; '+x+'</li>'}).join('')+'</ul>'+
 '<div class="pcf">'+cartButton('data-addx',[plain(d.n),d.p,d.i,d.w].join('|'),'s f')+'</div></div></article>'}
function tcard(t){return '<figure class="tq rv"><span class="st">★★★★★</span><p>'+t[1]+'</p>'+
 '<figcaption style="display:flex;flex-direction:column;align-items:center;gap:7px"><span class="av">'+t[0].split(' ').map(function(w){return w[0]}).join('')+'</span><b>'+t[0]+'</b></figcaption></figure>'}
function acc(f){return '<details class="ac2"><summary>'+f[0]+'</summary><div class="bd">'+f[1]+'</div></details>'}

/* ===== ROUTES ===== */
var RT={};

function featureBanners(voucher, party, walima) {
 var slides=[
  {name:voucher.n, price:voucher.p, copy:'Bridal makeup, hairstyle, dupatta setting and pre-bridal care.', photo:'crown',
   link:'#/vouchers#'+voucher.s, action:'View voucher', preview:true},
  {name:party.n, price:party.p, copy:'Party makeup, hair setting, lashes, nail polish and face polish.', photo:'party',
   link:'#/deals#deal-'+party.s, action:'View deal'},
  {name:walima.name, price:walima.price, copy:'Soft glam makeup, hairstyle, dupatta setting and lashes.', photo:'walima',
   link:'#/products/'+walima.slug, action:'View service'}
 ];
 return '<section class="offer-spotlight" id="first-visit-offer" data-scroll-section="Featured offers" aria-labelledby="offer-spotlight-heading">'+
  '<h2 class="visually-hidden" id="offer-spotlight-heading">Featured offers</h2>'+
  '<ul class="offer-spotlight-track" id="offer-spotlight-track" tabindex="0" aria-label="Salon offers" role="list">'+
  slides.map(function(slide){
   var photo='images/web/offer-banner-'+slide.photo+'-';
   return '<li class="offer-spotlight-slide"><div class="offer-spotlight-copy"><h3><span>'+slide.name+'</span> '+rs(slide.price)+'</h3>'+
    '<p>'+slide.copy+'</p><div class="offer-spotlight-actions">'+
    (slide.preview?'<a class="offer-spotlight-link" href="'+slide.link+'" data-first-visit-open>Preview voucher</a><a class="offer-spotlight-details" href="'+slide.link+'">'+slide.action+'</a>'
      :'<a class="offer-spotlight-link" href="'+slide.link+'">'+slide.action+'</a>')+
    '</div></div><div class="offer-spotlight-photo"><img src="'+photo+'960.webp" srcset="'+photo+'480.webp 480w, '+photo+'960.webp 960w, '+photo+'1200.webp 1200w"'+
    ' sizes="(max-width: 700px) 430px, 540px" width="1200" height="600" alt="" loading="lazy" decoding="async"></div></li>';
  }).join('')+'</ul><div class="offer-spotlight-controls" hidden><div class="offer-spotlight-dots" role="group" aria-label="Choose an offer"></div></div></section>';
}

function bridalVoucherPopup(voucher) {
 return '<dialog class="first-visit-dialog" id="first-visit-popup" aria-labelledby="first-visit-popup-title" aria-describedby="first-visit-popup-details">'+
  '<button class="first-visit-popup-close" type="button" aria-label="Close special offer" autofocus>'+
  '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>'+
  '<div class="first-visit-popup-frame">'+bannerArt('crimson','(max-width: 600px) calc(100vw - 32px), 520px',{className:'first-visit-popup-art'})+
  '<div class="first-visit-popup-actions"><h2 id="first-visit-popup-title">'+voucher.n+'</h2>'+
  '<p id="first-visit-popup-details">'+rs(voucher.p)+' · Bridal makeup, hair and dupatta setting, nail art and a pre-bridal facial.</p>'+
  '<a class="first-visit-popup-link" href="#/contact#cF?offer='+encodeURIComponent(voucher.n)+'">Ask about this voucher</a></div></div></dialog>';
}

/* ---------- HOME: exact reference section order ---------- */
RT.home=function(){
 var bridalVoucher=VOUCH.find(function(v){return v.s==='bridal-crown'});
 var partyDeal=DEALS.find(function(d){return d.s==='party-makeup-offer'});
 var walima=prod('bridal-makeup-walima');
 var baraat=prod('bridal-makeup-baraat');
 var SL=[
 {ey:'Glow &amp; Grace Beauty Salon',h:'Discover your natural beauty.',p:'Explore hair, makeup and skincare in Gulgasht, Multan. Open Monday to Saturday, 10 AM to 11 PM.',i:'storefront',a:['Explore services','#/collections/all'],b:['View bridal packages','#/collections/bridal-makeup']},
 {ey:'Bridal voucher',h:bridalVoucher.n,p:'Bridal makeup, hairstyle, dupatta setting and pre-bridal care for '+rs(bridalVoucher.p)+'.',i:'gallery-crown',a:['View voucher','#/vouchers#'+bridalVoucher.s],b:['Explore bridal makeup','#/collections/bridal-makeup']},
 {ey:'Special deals',h:partyDeal.n,p:'Party makeup, hair setting, lashes, nail polish and face polish for '+rs(partyDeal.p)+'.',i:'gallery-party',a:['View this deal','#/deals#deal-'+partyDeal.s],b:['View monthly deals','#/monthly-deals']},
 {ey:'Bridal makeup',h:walima.name,p:'Soft glam makeup, hairstyle, dupatta setting and lashes for '+rs(walima.price)+'.',i:'gallery-walima',a:['View Walima makeup','#/products/'+walima.slug],b:['View bridal packages','#/collections/bridal-makeup']},
 {ey:'Bridal makeup',h:baraat.name,p:'HD bridal makeup, hairstyle, dupatta setting and a touch-up kit for '+rs(baraat.price)+'.',i:'gallery-baraat',a:['View Baraat makeup','#/products/'+baraat.slug],b:['View bridal packages','#/collections/bridal-makeup']}];
 var CAT=[
  ['Makeup','#/collections/makeup','makeup-party','50% 26%'],
  ['Hair','#/collections/hair-care','hair-result'],
  ['Skin','#/collections/regular-facials','facial-mask'],
  ['Vouchers','#/vouchers','voucher-gift'],
  ['Eyelash','#/collections/eyelash','lash-extensions','48% 50%'],
  ['Nails','#/collections/nails','photo-23','50% 42%'],
  ['Body Spa','#/collections/body-spa','spa-kit'],
  ['Mehndi','#/collections/mehndi','simple-mehndi','52% 50%']
 ];
 var MK=['bridal-makeup-baraat','bridal-makeup-walima','nikah-engagement-makeup','party-makeup','mehndi-makeup'].map(prod);
 var HAIRT=[['hair-style','Hair Style','hairCut'],['hair-dye','Hair Dye','hairDye'],['hair-care','Hair Care','hair']];
 var COLL=[['signature-facial','Signature Facial'],['eyelash','UV Eyelash Extensions'],['hair-care','Hair'],['bridal-makeup','Makeup'],['body-spa','Body Spa'],['mehndi','Mehndi']];
 var V=VOUCH[0];
 return ''+
/* 4 HERO */
'<section class="hero" id="storefront" data-scroll-section="Home" aria-label="Featured">'+
 '<div class="hero-track" id="hero-track">'+
 SL.map(function(s,x){return '<div class="hs'+(x?'':' on')+'" data-s="'+x+'"'+(x?' inert':'')+'><div class="hsi"><div class="ph">'+bannerArt(s.i,'100vw',{eager:x===0})+'</div>'+
 '<div class="hov"><div class="hc"><span class="ey">'+s.ey+'</span><h1>'+heroWords(s.h)+'</h1><p>'+s.p+'</p>'+
 '<div class="hb"><a class="btn" href="'+s.a[1]+'">'+s.a[0]+'</a><a class="btn w" href="'+s.b[1]+'">'+s.b[0]+'</a></div></div></div></div></div>'}).join('')+
 '</div><div class="hdt" id="hD" role="group" aria-label="Choose a featured slide"></div></section>'+featureBanners(bridalVoucher,partyDeal,walima)+restoredHome.marquee+
/* 5 CATEGORY ROW */
'<nav class="cats" id="featured-heading" tabindex="-1" data-scroll-section="Browse by category" aria-label="Browse by category">'+
 CAT.map(function([label,href,photo,focalPoint='50% 50%']){
  const source=IM(photo,'small');
  return '<a class="cat" href="'+href+'"><div class="ph"><img src="'+source+'" style="object-position:'+focalPoint+'" alt="" loading="lazy" decoding="async"></div><span>'+label+'</span></a>';
 }).join('')+'</nav>'+
/* 6 MAKEUP SERVICES */
'<section class="sec t" id="makeup-services" data-scroll-section="Makeup services"><div class="w"><div class="rh"><div><span class="ey">Most booked</span><h2>Makeup Services</h2></div>'+
 '<div style="display:flex;gap:14px;align-items:center"><div class="rnav" data-rail="r1"><button data-d="-1" aria-label="Scroll left"><svg class="i" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg></button><button data-d="1" aria-label="Scroll right"><svg class="i" viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg></button></div>'+
 '<a class="lk" href="#/collections/makeup">View all</a></div></div>'+
 '<div class="rail" id="r1">'+MK.map(function(service){return pcard(service,true)}).join('')+'</div></div></section>'+
/* 7 TOP HAIR SERVICES */
'<section class="sec" id="hair-services" data-scroll-section="Hair services"><div class="w"><div class="rh"><div><span class="ey">Hair studio</span><h2>Top Hair Services</h2></div><a class="lk" href="#/collections/hair-care">View all</a></div>'+
 '<div class="g g3">'+HAIRT.map(function(t){var n=byCol(t[0]).length;
  return '<a class="tile rv" href="#/collections/'+t[0]+'">'+pic(collectionPhotos[t[0]]||t[2],'',t[1])+'<span class="ov"><b>'+t[1]+'</b><small>'+n+' items</small><span class="btn s w">View services</span></span></a>'}).join('')+'</div></div></section>'+
/* 8 LATEST DEALS */
'<div class="sec t deals-band">'+restoredHome.deals+'</div>'+
/* 9 OUR COLLECTIONS */
'<section class="sec" id="salon-collections" data-scroll-section="Our collections"><div class="w"><div class="ctr"><span class="ey">Browse</span><h2>Our Collections</h2></div>'+
 '<div class="g g3">'+COLL.map(function(c){var col=colOf(c[0]),n=byCol(c[0]).length;
  return '<a class="tile rv" href="#/collections/'+c[0]+'">'+pic(collectionPhotos[c[0]]||col[3],'',c[1])+'<span class="ov"><b>'+c[1]+'</b><small>'+n+' Items</small><span class="btn s w">View services</span></span></a>'}).join('')+'</div></div></section>'+
/* 10 BANNER: BIG DAY */
'<section class="bn bn--portrait">'+pic('bannerBridal','','Bride with a champagne veil and gold jewelry')+'<div class="bo"></div>'+
 '<div class="bw"><div class="bc"><h2>Get a new look for your Big day</h2>'+
 '<p>Unleash your inner glow. Whether you are attending a wedding, celebrating a milestone, or simply want to feel confident and radiant, our expert makeup artists will create a customised look that enhances your natural beauty.</p>'+
 '<a class="btn w" href="#/collections/bridal-makeup">View bridal makeup</a></div></div></section>'+
/* 11 VOUCHER SPOTLIGHT */
'<section class="sec" id="salon-vouchers" data-scroll-section="Vouchers"><div class="w"><div class="vsp">'+pic(V.i,'rv',imageInfo(V.i)?.alt||V.n)+
 '<div class="rv"><span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">'+V.t+'</span>'+
 '<h2 style="font-size:clamp(1.7rem,3.4vw,2.6rem);margin:6px 0 6px">'+V.n+'</h2>'+
 '<div class="pr" style="font-size:2rem">'+rs(V.p)+'<span class="ws">'+rs(V.w)+'</span></div>'+
 '<p class="vn" style="margin-top:8px">Voucher services included:</p>'+
 '<ul class="vl">'+V.inc.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
 '<p class="vn">Total time: almost '+V.mins+' mins. To confirm, share your payment slip, name and number with us on WhatsApp.</p>'+
 '<div style="display:flex;gap:10px;flex-wrap:wrap">'+cartButton('data-addx',[plain(V.n),V.p,V.i,V.w].join('|'))+
 '<a class="btn o" href="#/vouchers">All vouchers</a><a class="lk" href="#/contact#cF?offer=Salon+vouchers">Ask about vouchers</a></div></div></div></div></section>'+
/* 12 BANNER: PARTY MAKEUP */
'<section class="party-feature" aria-labelledby="party-feature-title"><div class="party-feature__layout">'+
 '<div class="party-feature__copy"><h2 id="party-feature-title">Perfect Party <em>Makeup Awaits</em></h2>'+
 '<p>Personalised party makeup that brings out your features, from soft glam to a bolder evening look.</p>'+
 '<a class="btn" href="#/collections/party-makeup">View services <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a></div>'+
 '<picture class="party-feature__media">'+
 '<source media="(max-width: 480px)" srcset="images/web/party-feature-mobile-200.webp 200w, images/web/party-feature-mobile-480.webp 480w" sizes="calc(39vw - 16px)" width="480" height="720">'+
 '<img class="party-feature__portrait rv" src="images/web/party-feature-desktop-384.webp" srcset="images/web/party-feature-desktop-384.webp 384w, images/web/party-feature-desktop-768.webp 768w" sizes="(max-width: 620px) calc(39vw - 16px), (max-width: 860px) calc(41vw - 16px), 336px" alt="Party makeup with loose waves and a burgundy outfit" width="768" height="768" loading="lazy" decoding="async">'+
 '</picture></div></section>'+
/* 13 MARQUEE */
'<div class="mq lt" aria-hidden="true"><div class="mqt" id="mq3"></div></div>'+
/* 14 HAPPY CUSTOMERS */
restoredHome.salon+restoredHome.reviews+
/* FAQ (extra, kept below the fold) */
'<div class="sec t faq-band">'+restoredHome.faq+'</div>'+restoredHome.visit+bridalVoucherPopup(bridalVoucher);
};

/* ---------- COLLECTION ---------- */
RT.collection=function(slug){
 const group=serviceGroups.find(entry=>entry.slug===slug);
 if(group){
  const collections=COLS.filter(collection=>collection[2]===group.category);
  const items=collections.flatMap(collection=>byCol(collection[0]));
  return crumbs([['Home','#/'],['Services','#/collections/all'],[esc(group.label)]])+
  '<div class="w ph1"><h1>'+esc(group.title)+'</h1><p>'+esc(group.description||'Explore '+items.length+' services with prices, details and booking options.')+'</p></div>'+
  '<section class="sec" style="padding-top:18px"><div class="w">'+
  '<div class="chips" style="justify-content:center;margin-bottom:28px"><span class="chip on" aria-current="page">All '+esc(group.label.toLowerCase())+'</span>'+
  collections.map(collection=>'<a class="chip" href="#/collections/'+collection[0]+'">'+collection[1]+'</a>').join('')+'</div>'+
  '<div class="g g4'+(slug==='makeup'?'':' collection-service-grid collection-service-grid-treatment')+'">'+items.map(pcard).join('')+'</div></div></section>';
 }
 if(slug==='all'){
  var par=[];COLS.forEach(function(c){if(par.indexOf(c[2])<0)par.push(c[2])});
  return crumbs([['Home','#/'],['Services']])+
  '<div class="w ph1"><h1>All Services</h1><p>'+COLS.length+' collections and '+PR.length+' services. Add what you need to your cart and send the whole list to the salon on WhatsApp.</p></div>'+
  '<section class="sec" style="padding-top:20px"><div class="w">'+par.map(function(p){
   return '<div style="margin-bottom:40px"><div class="rh"><h2 style="font-size:1.5rem">'+p+'</h2></div><div class="g g4">'+
   COLS.filter(function(c){return c[2]===p}).map(function(c){
    return '<a class="tile rv" href="#/collections/'+c[0]+'">'+pic(collectionPhotos[c[0]]||c[3],'',plain(c[1]))+'<span class="ov"><b>'+c[1]+'</b><small>'+byCol(c[0]).length+' Items</small></span></a>'}).join('')+'</div></div>'}).join('')+'</div></section>';
 }
 var c=colOf(slug); if(!c)return RT.notfound();
 var items=byCol(slug), sibs=COLS.filter(function(x){return x[2]===c[2]});
 const parent=serviceGroups.find(entry=>entry.category===c[2]);
 var more=PR.filter(function(p){return p.col!==slug}).slice(0,4);
 return crumbs([['Home','#/'],['Services','#/collections/all'],[c[1]]])+
 '<div class="w ph1"><span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">'+c[2]+'</span>'+
 '<h1>'+c[1]+'</h1><p>'+items.length+' service'+(items.length>1?'s':'')+' in this collection. Prices are indicative and confirmed by the salon before your appointment.</p></div>'+
 '<section class="sec" style="padding-top:18px"><div class="w">'+
 '<div class="chips" style="justify-content:center;margin-bottom:28px">'+
 (parent?'<a class="chip" href="#/collections/'+parent.slug+'">All '+esc(parent.label.toLowerCase())+'</a>':'')+
 sibs.map(function(s){return '<a class="chip'+(s[0]===slug?' on':'')+'" href="#/collections/'+s[0]+'">'+s[1]+'</a>'}).join('')+
 '<a class="chip" href="#/collections/all">All services</a></div>'+
  '<div class="g g4 collection-service-grid'+(c[2]!=='Makeup'?' collection-service-grid-treatment':'')+'">'+items.map(pcard).join('')+'</div>'+
 '<div style="margin-top:48px"><div class="rh"><h2 style="font-size:1.4rem">You may also like</h2></div><div class="g g4">'+more.map(pcard).join('')+'</div></div>'+
 '</div></section>';
};

/* ---------- PRODUCT ---------- */
RT.product=function(slug){
 var p=prod(slug); if(!p)return RT.notfound();
 var c=colOf(p.col)||['','',''];
 var rel=byCol(p.col).filter(function(x){return x.slug!==slug}).concat(PR.filter(function(x){return x.col!==p.col})).slice(0,4);
 const photos=servicePhotos[slug]||[p.img];
 const galleryClass=c[2]==='Makeup'?' pgal-makeup':p.col==='nails'?' pgal-portrait':'';
 const hasOptions=p.variants.length>1;
 return crumbs([['Home','#/'],['Services','#/collections/all'],[c[1],'#/collections/'+p.col],[p.name]])+
 '<section class="sec" style="padding-top:12px"><div class="w"><div class="pdp">'+
 '<div class="pgal'+galleryClass+'"><div class="ph mn"><img src="'+IM(photos[0],'full')+'" alt="'+esc(imageInfo(photos[0])?.alt||plain(p.name))+'" data-photo="'+photos[0]+'" id="pImg" decoding="async"></div>'+
 '<div class="pth" id="pTh" role="group" aria-label="Service photo examples">'+photos.map(function(key,index){
  const label=imageInfo(key)?.alt||'Photo '+(index+1);
  return '<button type="button" class="ph" data-th="'+key+'" aria-controls="pImg" aria-pressed="'+(index===0)+'" aria-label="'+esc(label)+'"><img src="'+IM(key,'small')+'" data-photo="'+key+'" alt="" loading="lazy" decoding="async"></button>';
 }).join('')+'</div></div>'+
 '<div><span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">'+c[1]+'</span>'+
 '<h1 style="font-size:clamp(1.7rem,3.4vw,2.6rem)">'+p.name+'</h1>'+
 '<div class="rt" style="justify-content:flex-start;margin:8px 0"><span class="st">'+stars(p.rating)+'</span> '+p.rating+' out of 5 &middot; '+p.reviews+' reviews</div>'+
 '<div class="pr" style="font-size:2rem">'+rs(p.price)+(p.was?'<span class="ws">'+rs(p.was)+'</span>':'')+'</div>'+
 '<p style="color:var(--mu);font-size:.88rem;margin:10px 0 18px">Book this service at Glow &amp; Grace, Gulgasht Colony, Multan. The final price depends on hair length, product choice and add-ons, and is confirmed before your service starts.</p>'+
 (p.variants.length?'<div class="fd"><span class="option-label" id="pOptionLabel">'+(hasOptions?'Choose an option':'Option')+'</span>'+
 '<div class="vars" id="pV" role="group" aria-labelledby="pOptionLabel" aria-describedby="pOptionError">'+p.variants.map(function(v){
  return '<button type="button" class="vr'+(hasOptions?'':' on')+'" aria-pressed="'+!hasOptions+'" data-v="'+esc(v)+'">'+v+'</button>';
 }).join('')+'</div><p class="option-error" id="pOptionError" role="alert"></p></div>':'')+
 '<div class="fd"><label>Quantity</label><div class="qty"><button id="qm" aria-label="Decrease">&minus;</button><span id="qn" aria-live="polite">1</span><button id="qp" aria-label="Increase">+</button></div></div>'+
 '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0">'+
 cartButton('data-pdp',p.slug,'','flex:1;min-width:160px')+
 '<a class="btn o" style="flex:1;min-width:160px" id="pBuy" href="#">Book on WhatsApp</a></div>'+
 acc(['What is included','<ul style="list-style:none">'+p.inc.map(function(x){return '<li style="padding:4px 0">&gt; '+x+'</li>'}).join('')+'</ul>'])+
 acc(['Before your appointment','Arrive 10 minutes early. Come with clean hair for colour and keratin services. Tell us about allergies, pregnancy or recent treatments so we can adjust the products we use.'])+
 acc(['Cancellation','Cancel or move your booking at least 24 hours ahead. Bridal bookings need a 30% advance that holds your date and can be moved once.'])+
 '</div></div></div></section>'+
 '<section class="sec t"><div class="w" style="max-width:900px"><div class="ctr"><span class="ey">Customer reviews</span><h2>'+p.rating+' out of 5</h2><p>Based on '+p.reviews+' reviews for '+plain(p.name)+'.</p></div>'+
 '<div class="g g2">'+TESTI.slice(0,4).map(tcard).join('')+'</div>'+
 '<p style="text-align:center;margin-top:22px"><a class="btn o" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, I would like to leave a review for '+plain(p.name)+'.')+'">Write a review on WhatsApp</a></p></div></section>'+
 '<section class="sec"><div class="w"><div class="rh"><h2 style="font-size:1.5rem">Recommended for you</h2><a class="lk" href="#/collections/'+p.col+'">More '+c[1]+'</a></div>'+
 '<div class="g g4">'+rel.map(pcard).join('')+'</div></div></section>';
};

/* ---------- DEALS / MONTHLY / VOUCHERS ---------- */
RT.deals=function(){
 var gs=[];DEALS.forEach(function(d){if(gs.indexOf(d.g)<0)gs.push(d.g)});
 return crumbs([['Home','#/'],['Special Deals']])+
 '<div class="w ph1"><span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">Grab the Best</span>'+
 '<h1>Latest Deals</h1><p>'+MONTH+' deals. Bundled services at bundled prices, with everything that is included listed on the card. Deals cannot be combined with vouchers.</p></div>'+
 '<section class="sec" style="padding-top:18px"><div class="w">'+
 '<div class="chips" id="dCh" style="justify-content:center;margin-bottom:28px"><button class="chip on" data-f="all">All deals</button>'+
 gs.map(function(g){return '<button class="chip" data-f="'+esc(g)+'">'+g+'</button>'}).join('')+'</div>'+
 '<div class="g g4">'+DEALS.map(function(d){return '<div id="deal-'+d.s+'" data-g="'+esc(d.g)+'">'+dcard(d)+'</div>'}).join('')+'</div>'+
 '<div class="g g3" style="margin-top:48px">'+[['1','Pick your deal','Add one or more deals to your cart.'],['2','Checkout on WhatsApp','Your cart opens as a ready message to the salon.'],['3','Confirm and visit','We confirm the price and time. Pay at the salon.']]
 .map(function(s){return '<div class="pnl rv" style="text-align:center"><span class="bm" style="margin:0 auto 10px">'+s[0]+'</span><h3 style="font-size:1.2rem">'+s[1]+'</h3><p style="color:var(--mu);font-size:.85rem;margin-top:5px">'+s[2]+'</p></div>'}).join('')+'</div>'+
 '</div></section>';
};
RT.monthly=function(){
 return crumbs([['Home','#/'],['Monthly Deals']])+
 '<div class="w ph1"><h1>Monthly Deals</h1><p>Three bundles that change at the start of every month. Valid until the last working day of '+MONTH+'.</p></div>'+
 '<section class="sec" style="padding-top:18px"><div class="w"><div class="g g3">'+MONTHLY.map(d=>'<div id="deal-'+d.s+'">'+dcard(d)+'</div>').join('')+'</div>'+
 '<div class="pnl rv" style="margin-top:34px;text-align:center"><h3 style="font-size:1.4rem">Want next month&rsquo;s deals first?</h3>'+
 '<p style="color:var(--mu);font-size:.87rem;margin:8px 0 14px">Send us a WhatsApp message and we will add you to the broadcast list. One message a month, no spam.</p>'+
 '<a class="btn" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, please add me to your monthly deals list.')+'">Join the list</a></div></div></section>';
};
RT.vouchers=function(){
 return crumbs([['Home','#/'],['Vouchers']])+
 '<div class="w ph1"><h1>Special Vouchers</h1><p>Pay once at a lower price and redeem within 60 days. Vouchers make easy gifts for birthdays, Eid and weddings.</p></div>'+
 '<section class="sec" style="padding-top:18px"><div class="w">'+
 VOUCH.map(function(v,i){
  const photo=v.s==='bridal-crown'?'makeup-nikah':v.i;
  return '<div id="'+v.s+'" class="vsp rv" style="margin-bottom:52px;scroll-margin-top:110px">'+
  '<div class="voucher-photo'+(v.s==='bridal-crown'?' voucher-photo-bridal':'')+'" style="order:'+(i%2?2:1)+'">'+saleBadge(v.p,v.w)+pic(photo,'',imageInfo(photo)?.alt||v.n)+'</div>'+
  '<div style="order:'+(i%2?1:2)+'">'+
  '<span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">'+v.t+'</span>'+
  '<h2 style="font-size:clamp(1.6rem,3.2vw,2.4rem);margin:6px 0">'+v.n+'</h2>'+
  '<div class="pr" style="font-size:2rem">'+rs(v.p)+'<span class="ws">'+rs(v.w)+'</span></div>'+
  '<p class="vn" style="margin-top:8px">Voucher services included:</p>'+
  '<ul class="vl">'+v.inc.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+
  '<p class="vn">Total time: almost '+v.mins+' mins. Share your payment slip, name and number on WhatsApp to confirm.</p>'+
  '<div style="display:flex;gap:10px;flex-wrap:wrap">'+cartButton('data-addx',[plain(v.n),v.p,v.i,v.w].join('|'))+
  '<a class="btn o" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, I want to buy the '+v.n+' voucher ('+rs(v.p)+').')+'">Ask about this voucher</a></div></div></div>'}).join('')+
 '<div style="max-width:860px;margin:0 auto"><div class="ctr"><h2>Voucher terms</h2></div>'+
 [['How long is a voucher valid?','60 days from the date of purchase.'],
  ['Can I gift a voucher?','Yes. Tell us the name of the person on WhatsApp and we send a gift message with the voucher code.'],
  ['Can I combine a voucher with a deal?','One voucher or one deal per visit, unless the salon says otherwise in writing.'],
  ['Are vouchers refundable?','Vouchers are not refundable, but you can transfer one to a friend before it expires.']].map(acc).join('')+
 '</div></div></section>';
};

/* ---------- PRICE PLAN ---------- */
RT.price=function(){
 var par=[];COLS.forEach(function(c){if(par.indexOf(c[2])<0)par.push(c[2])});
 var pkg=DEALS.map(function(d){return [d.n,d.g,d.p]}).concat(MONTHLY.map(function(d){return [d.n,'Monthly Deal',d.p]}),VOUCH.map(function(v){return [v.n,v.t,v.p]}));
 return crumbs([['Home','#/'],['Price Plan']])+
 '<div class="w ph1"><h1>Price Plan</h1><p>Glow &amp; Grace Salon price list for 2026. Type to filter. Prices are indicative; the salon confirms the final quote before your service starts.</p></div>'+
 '<section class="sec" style="padding-top:14px"><div class="w" style="max-width:940px">'+
 '<div class="fd"><label for="pf">Filter the price list</label><input id="pf" type="search" placeholder="e.g. keratin, hydra, wax, mehndi"></div>'+
 '<p class="nt" id="pfN" hidden>No service matches that search. Try a shorter word.</p>'+
 par.map(function(x){return '<table class="tb" data-t style="margin-top:22px"><caption>'+x+'</caption>'+
  '<thead><tr><th>Service</th><th>Collection</th><th>Price</th></tr></thead><tbody>'+
  COLS.filter(function(c){return c[2]===x}).map(function(c){return byCol(c[0]).map(function(p){
   return '<tr><td><a href="#/products/'+p.slug+'">'+p.name+'</a></td><td style="color:var(--mu)">'+c[1]+'</td><td>'+rs(p.price)+'</td></tr>'}).join('')}).join('')+
  '</tbody></table>'}).join('')+
 '<table class="tb" data-t style="margin-top:22px"><caption>Deals &amp; Vouchers</caption><thead><tr><th>Package</th><th>Type</th><th>Price</th></tr></thead><tbody>'+
 pkg.map(function(r){return '<tr><td>'+r[0]+'</td><td style="color:var(--mu)">'+r[1]+'</td><td>'+rs(r[2])+'</td></tr>'}).join('')+'</tbody></table>'+
 '<p class="nt" style="margin-top:18px">Last updated December 2026. Hair services vary with length: Short, Medium, Long and X-Long are quoted at the salon.</p>'+
 '</div></section>';
};

/* ---------- ABOUT / CONTACT / CAREER / POLICY ---------- */
RT.about=function(){
 return crumbs([['Home','#/'],['About us']])+
 '<div class="w ph1"><h1>About us</h1><p>A female-only beauty salon and studio in Gulgasht Colony, Multan.</p></div>'+
 '<section class="sec" style="padding-top:16px"><div class="w"><div class="vsp">'+pic('salon','rv','Inside Glow and Grace salon')+
 '<div class="rv"><span class="ey" style="display:block;font-size:.64rem;letter-spacing:.3em;text-transform:uppercase;color:var(--pk);font-weight:600">Our story</span>'+
 '<h2 style="font-size:clamp(1.7rem,3.4vw,2.6rem);margin:6px 0 12px">Beauty in your own light</h2>'+
 '<p style="color:var(--mu);font-size:.9rem;margin-bottom:12px">Glow &amp; Grace started with one chair and one idea: a woman in Multan should not have to travel to Lahore for salon-quality bridal makeup, colour correction or a proper hydra facial.</p>'+
 '<p style="color:var(--mu);font-size:.9rem;margin-bottom:12px">Today the team covers bridal and party makeup, hair colour and treatments, skin, nails, mehndi, waxing and body spa under one roof, with a separate bridal room for privacy on the big day.</p>'+
 '<p style="color:var(--mu);font-size:.9rem;margin-bottom:12px">We keep our full price list public, open sealed products in front of you, and sanitise every station between clients.</p>'+
 '<a class="lk" href="#/gallery">Tour the salon →</a></div></div></div></section>'+
 '<section class="sec t"><div class="w"><div class="ctr"><span class="ey">Why clients stay</span><h2>Our promise</h2></div><div class="g g4">'+
 [['Hygiene first','Fresh towels, single-use tools where possible, sanitised stations between every client.'],
  ['Clear prices','The full price plan is public. No surprise charges at the counter.'],
  ['Trained artists','Every artist is trained in-house on our bridal, colour and skin protocols.'],
  ['Female only','Female staff, female clients, curtained bridal and spa rooms.']]
 .map(function(v){return '<div class="pnl rv"><h3 style="font-size:1.2rem;margin-bottom:6px">'+v[0]+'</h3><p style="color:var(--mu);font-size:.85rem">'+v[1]+'</p></div>'}).join('')+'</div></div></section>'+
 '<section class="sec"><div class="w"><div class="ctr"><span class="ey">Reviews</span><h2>Our Happy Customers</h2></div><div class="tsc">'+TESTI.map(tcard).join('')+'</div></div></section>'+
 '<section class="bn bn--portrait">'+pic('bannerBridal','','Bride with a champagne veil and gold jewelry')+'<div class="bo"></div><div class="bw"><div class="bc">'+
 '<h2>Come and see the salon</h2><p>Walk in for threading and blow dry, or book ahead for bridal, colour and hydra facial.</p>'+
 '<a class="btn w" href="#/contact">Contact us</a></div></div></section>';
};

RT.contact=function(q){
 var today=new Date().toISOString().slice(0,10);
 var times='';for(var h=10;h<23;h++){for(var m=0;m<2;m++){var lbl=((h+11)%12+1)+':'+(m?'30':'00')+' '+(h<12?'AM':'PM');times+='<option>'+lbl+'</option>'}}
 return crumbs([['Home','#/'],['Contact']])+
 '<div class="w ph1"><h1>Contact</h1><p>Send an enquiry on WhatsApp, call the salon, or come and see us in Gulgasht Colony.</p></div>'+
 '<section class="sec" style="padding-top:16px"><div class="w"><div class="g g2" style="align-items:start">'+
 '<form class="pnl" id="cF" novalidate><h2 style="font-size:1.5rem;margin-bottom:14px">Book or ask a question</h2>'+
 '<div class="fd"><label for="f1">Name *</label><input id="f1" autocomplete="name"></div>'+
 '<div class="fd"><label for="f2">Phone *</label><input id="f2" inputmode="tel" placeholder="0300 1234567" autocomplete="tel"></div>'+
 '<div class="fd"><label for="f3">Email</label><input id="f3" type="email" autocomplete="email"></div>'+
 '<div class="fd"><label for="f4">Service</label><select id="f4"><option value="">General question</option>'+
 COLS.map(function(c){return '<optgroup label="'+plain(c[1])+'">'+byCol(c[0]).map(function(p){return '<option'+(q.s===p.slug?' selected':'')+'>'+plain(p.name)+'</option>'}).join('')+'</optgroup>'}).join('')+
 '<optgroup label="Deals">'+DEALS.map(function(d){return '<option>'+plain(d.n)+'</option>'}).join('')+'</optgroup>'+
 '<optgroup label="Vouchers">'+VOUCH.map(function(v){return '<option>'+v.n+'</option>'}).join('')+'</optgroup></select></div>'+
 '<div class="g g2" style="gap:0 14px"><div class="fd"><label for="f5">Preferred date</label><input id="f5" type="date" min="'+today+'"></div>'+
 '<div class="fd"><label for="f6">Preferred time</label><select id="f6"><option value="">Any time</option>'+times+'</select></div></div>'+
 '<div class="fd"><label for="f7">Question *</label><textarea id="f7" rows="4" maxlength="600">'+(q.offer?'I would like to ask about: '+esc(q.offer):'')+'</textarea></div>'+
 '<button class="btn f" type="submit">Prepare WhatsApp message</button><p class="nt" id="cE" role="alert"></p>'+
 '<div class="out" id="cO"><strong>Your message</strong><pre id="cP"></pre><a class="btn f" id="cG" target="_blank" rel="noopener">Continue to WhatsApp</a></div></form>'+
 '<div><div class="pnl" id="salon-location" style="margin-bottom:16px"><h2 style="font-size:1.5rem;margin-bottom:12px">Salon information</h2>'+
 '<p style="font-size:.88rem;margin-bottom:10px"><strong>Location</strong><br>House 12, Street 5, Gulgasht Colony, Multan, 60000</p>'+
 '<p style="font-size:.88rem;margin-bottom:10px"><strong>Salon timings</strong><br>10 AM &ndash; 11 PM<br>We are open from Monday to Saturday<br>Sunday is OFF day</p>'+
 '<p style="font-size:.88rem;margin-bottom:10px"><strong>Phone</strong><br><a href="tel:+'+PHONE+'" style="color:var(--pk)">0300 1234567</a></p>'+
 '<p style="font-size:.88rem"><strong>Email</strong><br><a href="mailto:'+EMAIL+'" style="color:var(--pk)">'+EMAIL+'</a></p>'+
 '<div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap"><a class="btn s" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, I have a question about your services.')+'">WhatsApp</a>'+
 '<a class="btn s o" href="tel:+'+PHONE+'">Call the salon</a></div></div>'+
 '<iframe title="Map to Glow and Grace, Gulgasht Colony Multan" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:330px;border:0;border-radius:var(--r)" src="https://www.google.com/maps?q=Gulgasht+Colony+Multan&output=embed"></iframe>'+
 '<p class="nt">We also serve clients from Cantt, Bosan Road, Shah Rukn-e-Alam, Model Town and WAPDA Town.</p></div></div></div></section>';
};

RT.career=function(){
 var J=[['Bridal Makeup Artist','Full time','Bridal and party makeup, 2+ years experience, portfolio required.'],
 ['Hair Stylist / Colourist','Full time','Cuts, colour, keratin and treatments. Colour certification preferred.'],
 ['Skin Therapist','Full time','Facials and hydra facial. Training provided on our protocols.'],
 ['Nail Technician','Part time','Manicure, pedicure, acrylics and nail art.'],
 ['Receptionist','Full time','Bookings, WhatsApp enquiries and client care. Urdu and English.'],
 ['Trainee Beautician','Paid training','No experience needed. Three-month paid training programme.']];
 return crumbs([['Home','#/'],['Career']])+
 '<div class="w ph1"><h1>Career</h1><p>We are a female-only team in Gulgasht, Multan. Send your details and portfolio on WhatsApp or by email.</p></div>'+
 '<section class="sec" style="padding-top:16px"><div class="w"><div class="g g2">'+
 J.map(function(j){return '<article class="pnl rv"><div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start">'+
 '<h3 style="font-size:1.25rem">'+j[0]+'</h3><span class="tg" style="position:static">'+j[1]+'</span></div>'+
 '<p style="color:var(--mu);font-size:.86rem;margin:8px 0 14px">'+j[2]+'</p>'+
 '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn s" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, I would like to apply for the '+j[0]+' role.')+'">Apply on WhatsApp</a>'+
 '<a class="btn s o" href="mailto:'+EMAIL+'?subject='+encodeURIComponent('Application: '+j[0])+'">Email CV</a></div></article>'}).join('')+'</div>'+
 '<div class="pnl rv" style="margin-top:30px"><h3 style="font-size:1.3rem;margin-bottom:8px">What we offer</h3>'+
 '<ul style="list-style:none;color:var(--mu);font-size:.86rem">'+
 ['Monthly salary plus service commission','Paid in-house training on bridal, colour and skin protocols','Female-only workplace with transport allowance for late shifts','Sunday off and one flexible weekday off a month']
 .map(function(x){return '<li style="padding:4px 0">&gt; '+x+'</li>'}).join('')+'</ul></div></div></section>';
};

var POLICY={
 privacy:['Privacy Policy',[
  ['What we collect','This website does not create accounts and does not send your data to a server. Your cart, your theme choice and your cookie answer are stored only in your own browser.'],
  ['WhatsApp and phone','When you submit a form, the site builds a WhatsApp message and shows it to you. Nothing is sent until you press Continue and send it yourself in WhatsApp. Once you message us, WhatsApp&rsquo;s own privacy terms apply to that chat.'],
  ['Third parties','Google Fonts serves our typefaces and Google Maps serves the location map. Both receive your IP address when those elements load.'],
  ['Your choices','Clear this site&rsquo;s data in your browser settings to remove your cart, theme and cookie preference at any time. To have a WhatsApp conversation deleted from our phone, ask us in that chat.'],
  ['Contact','Questions about privacy go to '+EMAIL+' or to our WhatsApp number.']]],
 refund:['Refund Policy',[
  ['Services already performed','A service that has been carried out cannot be refunded. If you are unhappy with the result, tell us within 48 hours and we will arrange a free correction where it is technically possible.'],
  ['Deposits and advances','Bridal bookings need a 30% advance. It holds your date and can be moved once to a new date with at least 14 days notice. Inside 14 days of the event the advance is not refundable.'],
  ['Vouchers and deals','Vouchers and deals are not refundable. A voucher can be transferred to another person before it expires at 60 days.'],
  ['Products','Retail products can be returned within 7 days if the seal is unbroken, with the receipt.'],
  ['How to claim','Message the salon on WhatsApp with your name, the date of the service and photos if relevant. We reply within one working day.']]],
 'terms-service':['Terms of Service',[
  ['Booking','A booking is confirmed only when the salon replies and confirms it. Requests sent through this website are enquiries, not confirmed appointments.'],
  ['Arrival and late policy','Please arrive 10 minutes early. If you are more than 20 minutes late we may need to shorten or move your service so the next client is not delayed.'],
  ['Pricing','All prices are in Pakistani Rupees and are indicative. The final price depends on hair length, product choice and add-ons, and is confirmed before your service starts.'],
  ['Health and safety','Tell us about allergies, pregnancy, skin conditions, recent peels or any medication that affects skin or hair. We may ask for a patch test before colour or chemical services.'],
  ['Children and guests','Children are welcome but must stay with an adult. Seating for guests is limited during busy hours.'],
  ['Payment','We accept cash, debit and credit cards, and bank transfer. There is no online payment on this website.']]],
 'terms-conditions':['Terms &amp; Conditions',[
  ['Use of this website','This site is for information and enquiries about Glow &amp; Grace Salon. Content may change at any time without notice.'],
  ['Intellectual property','Photos, text, prices and the design of this site belong to Glow &amp; Grace Salon. Do not copy or reuse them without written permission.'],
  ['Accuracy','We work hard to keep prices and service details correct, but errors happen. Where a listed price is wrong, the price confirmed by the salon applies.'],
  ['Reviews','Reviews shown on this site are from real clients and used with their permission. We do not pay for reviews.'],
  ['Liability','We are not liable for losses that follow from using this website, beyond the price of a service you paid for.'],
  ['Governing law','These terms are governed by the laws of Pakistan, and disputes fall under the courts of Multan.']]]};
RT.policy=function(k){
 var p=POLICY[k]; if(!p)return RT.notfound();
 return crumbs([['Home','#/'],[p[0]]])+
 '<div class="w ph1"><h1>'+p[0]+'</h1><p>Last updated December 2026.</p></div>'+
 '<section class="sec" style="padding-top:14px"><div class="w" style="max-width:840px">'+
 p[1].map(function(s){return '<details class="ac2" open><summary>'+s[0]+'</summary><div class="bd">'+s[1]+'</div></details>'}).join('')+
 '<div class="pnl" style="margin-top:22px;text-align:center"><p style="font-size:.87rem;color:var(--mu);margin-bottom:12px">Still have a question about this policy?</p>'+
 '<a class="btn" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, I have a question about your '+plain(p[0])+'.')+'">Ask on WhatsApp</a></div>'+
 '<div class="chips" style="justify-content:center;margin-top:26px">'+
 Object.keys(POLICY).map(function(x){return '<a class="chip'+(x===k?' on':'')+'" href="#/policy/'+x+'">'+POLICY[x][0]+'</a>'}).join('')+'</div></div></section>';
};

RT.search=function(q){
 var v=(q.q||'').trim(), lc=v.toLowerCase();
 var r=v?IDX.filter(function(x){return (plain(x.t)+' '+x.s).toLowerCase().indexOf(lc)>=0}):[];
 return crumbs([['Home','#/'],['Search']])+
 '<div class="w ph1"><h1>Search</h1><p>'+(v?r.length+' result'+(r.length===1?'':'s')+' for &ldquo;'+esc(v)+'&rdquo;':'Type a service, deal or voucher name.')+'</p></div>'+
 '<section class="sec" style="padding-top:16px"><div class="w">'+
 '<div class="fd" style="max-width:520px;margin:0 auto 28px"><input id="sPage" type="search" value="'+esc(v)+'" placeholder="Search services, deals and vouchers..."></div>'+
 (r.length?'<div class="g g4">'+r.map(function(x){return x.p?pcard(x.p):
  '<article class="pc rv">'+pic(x.i,'',plain(x.t))+'<div class="pcb"><span class="sb">'+x.s+'</span><h3>'+x.t+'</h3><div class="pr">'+rs(x.pr)+'</div><div class="pcf"><a class="btn s f" href="'+x.h+'">View</a></div></div></article>'}).join('')+'</div>'
 :(v?'<p style="text-align:center;color:var(--mu)">Nothing matched. Try &ldquo;facial&rdquo;, &ldquo;keratin&rdquo;, &ldquo;bridal&rdquo; or &ldquo;mehndi&rdquo;.</p>':''))+
 '</div></section>';
};

RT.notfound=function(){return '<section class="sec"><div class="w" style="text-align:center;padding:44px 0">'+
 '<h1 style="font-size:clamp(2rem,6vw,3.4rem)">404</h1><p style="color:var(--mu);margin:10px 0 20px">That page has moved or does not exist.</p>'+
 '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/">Back to home</a><a class="btn o" href="#/collections/all">All services</a></div></div></section>'};

/* ===== SEARCH INDEX ===== */
var IDX=PR.map(function(p){return{t:p.name,s:(colOf(p.col)||['','',''])[1],pr:p.price,h:'#/products/'+p.slug,i:p.img,p:p}})
 .concat(DEALS.map(function(d){return{t:d.n,s:'Deal',pr:d.p,h:'#/deals',i:d.i}}),
         MONTHLY.map(function(d){return{t:d.n,s:'Monthly deal',pr:d.p,h:'#/monthly-deals',i:d.i}}),
         VOUCH.map(function(v){return{t:v.n,s:'Voucher',pr:v.p,h:'#/vouchers#'+v.s,i:v.i}}));

/* ===== ROUTER ===== */
var TITLE={home:'Best Salon & Studio in Multan',deals:'Latest Deals',monthly:'Monthly Deals',vouchers:'Special Vouchers',price:'Price Plan',about:'About us',contact:'Contact',career:'Career',search:'Search',cart:'Shopping Cart',notfound:'Page not found'};
var hTimer=null;
var homeNodes=[];
var activeRoute=null;
const secondaryMarquee=$('#mq2').parentElement;
function parseHash(){
 var h=location.hash||'#/';
 if(h.indexOf('#/')!==0)return {seg:[],q:{},anchor:h.slice(1)};
 var parts=h.slice(2).split('?'), path=parts[0], qs=parts[1]||'';
 var anchor=''; if(path.indexOf('#')>=0){anchor=path.split('#')[1];path=path.split('#')[0]}
 var q={}; new URLSearchParams(qs).forEach(function(v,k){q[k]=v});
 return {seg:path.split('/').filter(Boolean),q:q,anchor:anchor};
}
function render(){
 const r=parseHash();
 if(!r.seg[0] && activeRoute==='home'){jumpToSection(r.anchor);return}
 finishCartFlights();
 const finishLoading=window.brandLoader?.startRoute();
 let mainImage;
 try {
  mainImage=renderPage(r);
 } finally {
  if(finishLoading){
   if(mainImage)mainImage.decode().then(finishLoading,finishLoading);
   else finishLoading();
  }
 }
}
function renderPage(r){
 var a=r.seg[0],b=r.seg[1],html,key='home';
 clearInterval(hTimer);
 if(!a){html=homeNodes.length?'':RT.home()}
 else if(a==='collections'){html=RT.collection(b||'all');key='col'}
 else if(a==='products'){html=RT.product(b);key='prod'}
 else if(a==='deals'){html=RT.deals();key='deals'}
 else if(a==='monthly-deals'){html=RT.monthly();key='monthly'}
 else if(a==='vouchers'){html=RT.vouchers();key='vouchers'}
 else if(a==='cart'){html=RT.cart();key='cart'}
 else if(a==='price-plan'){html=RT.price();key='price'}
 else if(a==='about'){html=RT.about();key='about'}
 else if(a==='gallery'){
  const previousCategory=r.q.category||r.anchor;
  if(Object.hasOwn(legacyPhotoCollections,previousCategory)){
   location.replace('#/collections/'+legacyPhotoCollections[previousCategory]);return;
  }
  html=galleryPage();key='gallery';
 }
 else if(a==='contact'){html=RT.contact(r.q);key='contact'}
 else if(a==='career'){html=RT.career();key='career'}
 else if(a==='policy'){html=RT.policy(b);key='policy'}
 else if(a==='search'){html=RT.search(r.q);key='search'}
 else {html=RT.notfound();key='notfound'}
 var mn=$('#mn');
 var firstHome=key==='home'&&!homeNodes.length;
 if(key==='home'&&!firstHome) mn.replaceChildren(...homeNodes);
 else mn.innerHTML=html;
 if(firstHome) homeNodes=[...mn.childNodes];
 if(key==='home') $('#storefront').after(secondaryMarquee);
 else if(secondaryMarquee.nextElementSibling!==mn) mn.before(secondaryMarquee);
 activeRoute=key;
 const cartTrigger=$('#bC');
 cartTrigger.setAttribute('aria-label',key==='cart'?'Go to shopping cart':'Your cart');
 cartTrigger.setAttribute('aria-controls',key==='cart'?'cart-page-title':'dC');
 if(key==='cart'){
  cartTrigger.removeAttribute('aria-haspopup');
  cartTrigger.removeAttribute('aria-expanded');
 }else cartTrigger.setAttribute('aria-haspopup','dialog');
 var t=key==='gallery'?'Inside the salon':TITLE[key];
 if(key==='col'){t=(b==='all'||!b)?'All Services':serviceGroups.find(group=>group.slug===b)?.title||plain((colOf(b)||['','Services'])[1])}
 if(key==='prod'){var p=prod(b);t=p?plain(p.name):'Service'}
 if(key==='policy'){t=plain((POLICY[b]||['Policy'])[0])}
 document.title=(key==='home'?'Glow & Grace salon | ':'')+t+(key==='home'?'':' | Glow & Grace salon');
 $$('#nv>a').forEach(function(x){x.classList.toggle('on',x.getAttribute('href')===location.hash)});
 $$('#dMB a').forEach(link=>{
  if(link.getAttribute('href')===(location.hash||'#/'))link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 closeAll(true);
 jumpToSection(r.anchor);
 mn.focus({preventScroll:true});
 reveal(mn);
 marquee('#mq3');
 hooks(key,b);
 if(firstHome) activateRestoredHomepage();
 else if(key==='home') window.dispatchEvent(new Event('home-return'));
 refreshRestoredNavigation(key);
 if(key==='home')return $('#hero-track .hs.on img');
 if(key==='prod')return $('#pImg');
}
function jumpToSection(anchor){
 if(!anchor){window.scrollTo({top:0,behavior:'instant'});return}
 const target=document.getElementById(anchor);
 if(target && !(target.matches('.offer-details > summary'))) {
  target.scrollIntoView({behavior:'instant'});
 }
}
addEventListener('hashchange',render);

/* ===== HOOKS ===== */
function hooks(key,b){
 if(key==='home')slider();
 if(key==='deals')chipFilter('#dCh','f','[data-g]','g');
 if(key==='price')priceFilter();
 if(key==='prod')pdp(b);
 if(key==='contact')contactForm();
 if(key==='cart')drawCart();
 if(key==='search'){var i=$('#sPage');if(i){i.focus();i.addEventListener('keydown',function(e){if(e.key==='Enter')location.hash='#/search?q='+encodeURIComponent(i.value)})}}
 $$('.rnav').forEach(function(n){var rail=$('#'+n.getAttribute('data-rail'));if(!rail)return;
  $$('button',n).forEach(function(btn){btn.addEventListener('click',function(){rail.scrollBy({left:(+btn.getAttribute('data-d'))*(rail.clientWidth*0.8),behavior:'smooth'})})})});
}
function slider(){
 const hero=$('#storefront'), track=$('#hero-track'), controls=$('#hD');
 const slides=$$('.hs',track);
 const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)');
 const finePointer=matchMedia('(hover:hover)');
 let current=-1, drag=null, lastInteraction=performance.now();

 controls.innerHTML=slides.map((slide,index)=>
  '<button type="button" aria-controls="hero-track" aria-label="Slide '+(index+1)+': '+esc($('h1',slide).textContent)+'"></button>'
 ).join('');
 const dots=$$('button',controls);

 function updateSelection(){
  const index=Math.round(track.scrollLeft / track.clientWidth);
  if(!slides[index] || index===current)return;
  current=index;
  slides.forEach((slide,i)=>{
   const active=i===current;
   slide.classList.toggle('on',active);
   slide.inert=!active;
   if(active)dots[i].setAttribute('aria-current','true');
   else dots[i].removeAttribute('aria-current');
  });
 }
 function goTo(index, immediate=false){
  const slide=Math.max(0,Math.min(slides.length-1,index));
  const behavior=immediate || reducedMotion.matches?'instant':'smooth';
  track.scrollTo({left:slide*track.clientWidth,behavior});
  if(behavior==='instant')updateSelection();
 }
 function play(){
  clearInterval(hTimer);
  hTimer=setInterval(()=>{
   if(reducedMotion.matches || drag || performance.now()-lastInteraction<900 || document.hidden ||
      hero.matches(':focus-within') || (finePointer.matches && hero.matches(':hover')) ||
      document.querySelector('dialog[open], .dr.on, .sbx.on'))return;
   const bounds=hero.getBoundingClientRect();
   if(bounds.bottom<=0 || bounds.top>=innerHeight)return;
   const atEnd=current===slides.length-1;
   goTo(atEnd?0:current+1,atEnd);
  },6500);
 }

 dots.forEach((dot,index)=>dot.addEventListener('click',()=>{goTo(index);play()}));
 controls.addEventListener('keydown',event=>{
  const index=dots.indexOf(event.target);
  if(index<0 || !['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  const next=(index+(event.key==='ArrowRight'?1:-1)+dots.length)%dots.length;
  dots[next].focus({preventScroll:true});
  goTo(next);
  play();
 });
 hero.addEventListener('mouseleave',play);
 track.addEventListener('scroll',()=>{
  lastInteraction=performance.now();
  updateSelection();
 },{passive:true});
 track.addEventListener('dragstart',event=>event.preventDefault());
 track.addEventListener('pointerdown',event=>{
  lastInteraction=performance.now();
  // Touch and trackpads use the browser's native scroll snap.
  if(event.pointerType!=='mouse' || event.button!==0 || event.target.closest('a,button'))return;
  drag={id:event.pointerId,x:event.clientX,left:track.scrollLeft,slide:current};
  track.setPointerCapture(event.pointerId);
 });
 track.addEventListener('pointermove',event=>{
  if(drag?.id!==event.pointerId)return;
  const dx=event.clientX-drag.x;
  if(!track.classList.contains('is-dragging') && Math.abs(dx)<8)return;
  track.classList.add('is-dragging');
  track.scrollLeft=drag.left-dx;
 });
 function finishDrag(event){
  if(drag?.id!==event.pointerId)return;
  if(track.classList.contains('is-dragging')){
   const distance=track.scrollLeft-drag.left;
   const moved=Math.abs(distance)>=Math.min(80,track.clientWidth*.18);
   track.classList.remove('is-dragging');
   goTo(drag.slide+(moved?Math.sign(distance):0));
  }
  drag=null;
  play();
 }
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>track.addEventListener(type,finishDrag));
 updateSelection();
 play();
}
function chipFilter(w,k,sel,dk){
 var c=$(w); if(!c)return;
 c.addEventListener('click',function(e){
  var b=e.target.closest('[data-'+k+']'); if(!b)return;
  $$('.chip',c).forEach(function(x){x.classList.toggle('on',x===b)});
  var v=b.getAttribute('data-'+k);
  $$(sel).forEach(function(el){el.hidden=!(v==='all'||el.getAttribute('data-'+dk)===v)})});
}
function priceFilter(){
 var i=$('#pf'),n=$('#pfN'); if(!i)return;
 i.addEventListener('input',function(){
  var v=i.value.trim().toLowerCase(),any=false;
  $$('table[data-t]').forEach(function(t){var c=0;
   $$('tbody tr',t).forEach(function(r){var m=r.textContent.toLowerCase().indexOf(v)>=0;r.hidden=!m;if(m)c++});
   t.hidden=!c; if(c)any=true});
  n.hidden=any});
}
function pdp(slug){
 var p=prod(slug); if(!p)return; var q=1,v=p.variants.length>1?null:(p.variants[0]||'');
 const options=$('#pV');
 const whatsApp=$('#pBuy');
 const optionError=$('#pOptionError');
 function buy(){
  if(v===null)return;
  const selection=v?' ('+plain(v)+')':'';
  whatsApp.href=wa('Hi Glow & Grace, I would like to book:\n\n'+plain(p.name)+selection+' x '+q+'\nPrice: '+rs(p.price*q)+'\n\nPlease confirm availability.');
 }
 function requireOption(){
  if(v!==null)return true;
  optionError.textContent='Choose an option to continue.';
  $('button',options).focus();
  return false;
 }
 options?.addEventListener('click',function(e){
  const button=e.target.closest('[data-v]');
  if(!button)return;
  v=button.dataset.v;
  $$('button',options).forEach(function(option){
   option.classList.toggle('on',option===button);
   option.setAttribute('aria-pressed',String(option===button));
  });
  optionError.textContent='';
  buy();
 });
 whatsApp.addEventListener('click',function(e){if(!requireOption())e.preventDefault()});
 $('#qp').onclick=function(){q=Math.min(q+1,9);$('#qn').textContent=q;buy()};
 $('#qm').onclick=function(){q=Math.max(q-1,1);$('#qn').textContent=q;buy()};
 $('#pTh').addEventListener('click',function(e){
  var thumbnail=e.target.closest('[data-th]');if(!thumbnail)return;
  var key=thumbnail.dataset.th;
  var image=$('#pImg');
  image.src=IM(key,'full');
  image.dataset.photo=key;
  image.alt=imageInfo(key)?.alt||plain(p.name);
  $$('#pTh button').forEach(function(item){item.setAttribute('aria-pressed',item===thumbnail)});
 });
 $('[data-pdp]').onclick=function(e){if(requireOption())add(p.name,p.price,p.img,v,q,e.currentTarget,p.was)};
 buy();
}
function contactForm(){
 var f=$('#cF'); if(!f)return;
 f.addEventListener('submit',function(e){
  e.preventDefault(); var err=$('#cE'),bad=null;
  ['f1','f2','f7'].forEach(function(id){var el=document.getElementById(id),em=!el.value.trim();el.setAttribute('aria-invalid',em);if(em&&!bad)bad=el});
  var ph=$('#f2').value.replace(/[\s-]/g,'');
  if(bad)err.textContent='Please fill in the required fields.';
  else if(!/^(03\d{9}|\+?923\d{9})$/.test(ph)){bad=$('#f2');err.textContent='Enter a valid Pakistani mobile number, for example 0300 1234567.'}
  else if($('#f5').value&&new Date($('#f5').value+'T00:00').getDay()===0){bad=$('#f5');err.textContent='Sunday is our off day. Please choose another date.'}
  else err.textContent='';
  if(bad){bad.focus();$('#cO').classList.remove('on');return}
  var msg='Hi Glow & Grace,\nName: '+$('#f1').value.trim()+'\nPhone: '+$('#f2').value.trim()+
   ($('#f3').value.trim()?'\nEmail: '+$('#f3').value.trim():'')+
   ($('#f4').value?'\nService: '+$('#f4').value:'')+
   ($('#f5').value?'\nPreferred date: '+new Date($('#f5').value+'T00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'')+
   ($('#f6').value?'\nPreferred time: '+$('#f6').value:'')+'\n\n'+$('#f7').value.trim();
  $('#cP').textContent=msg; $('#cG').href=wa(msg);
  $('#cO').classList.add('on'); $('#cO').scrollIntoView({behavior:'smooth',block:'nearest'})});
}

/* ===== CART ===== */
RT.cart=function(){
 return crumbs([['Home','#/'],['Shopping cart']])+
 '<section class="sec cart-page"><div class="w">'+
 '<header class="cart-page-header"><div><h1 id="cart-page-title" tabindex="-1">Shopping cart</h1><p id="cart-page-count" aria-live="polite"></p></div>'+
 '<a class="lk" id="cart-page-browse" href="#/collections/all" hidden>Continue browsing</a></header>'+
 '<div class="cart-page-layout"><section class="cart-page-items" id="cart-page-items" aria-label="Items in your cart" tabindex="-1"></section></div></div></section>';
};

function cartPageSummary(){
 return '<aside class="cart-page-summary" id="cart-page-summary" aria-labelledby="cart-summary-title" data-cart-totals>'+
 '<h2 id="cart-summary-title">Booking summary</h2><dl class="cart-totals">'+
 '<div data-cart-subtotal-row><dt>Items (<span data-cart-quantity></span>)</dt><dd id="cart-page-subtotal" data-cart-subtotal></dd></div>'+
 '<div id="cart-page-savings" class="cart-discount" data-cart-discount-row hidden><dt>Promo savings</dt><dd data-cart-discount></dd></div>'+
 '<div class="cart-page-total"><dt>Estimated total</dt><dd id="cart-page-total" data-cart-total></dd></div></dl>'+
 '<p class="cart-savings-note" data-cart-savings-note hidden></p>'+
 '<button class="btn f" id="cart-page-checkout" type="button" data-cart-checkout>Checkout on WhatsApp</button>'+
 '<p class="nt">The salon confirms your price and time on WhatsApp. No online payment.</p></aside>';
}

var CK='gg-cart', CART=[];
try{CART=JSON.parse(localStorage.getItem(CK))||[]}catch(e){CART=[]}
const cartCatalogue=[...PR.map(s=>({name:plain(s.name),price:s.price,original:s.was,image:s.img})),
 ...[...DEALS,...MONTHLY,...VOUCH].map(o=>({name:plain(o.n),price:o.p,original:o.w,image:o.i}))];
const pendingCartAdds=new Set();
let cartBadgePop;
const cartDrawerFooter=$('#cart-drawer-footer').content.firstElementChild.cloneNode(true);
function save(){try{localStorage.setItem(CK,JSON.stringify(CART))}catch(e){}drawCart()}
function animateCartAdd(source, imageKey) {
 if (routeMotion.matches || !source.animate) return;

 const primaryImage=source.matches('[data-pdp]')?$('#pImg'):source.closest('.pc,.vsp')?.querySelector('img');
 const imageUrl=primaryImage?.currentSrc||IM(imageKey,'small')||IM(imageKey);
 if(!imageUrl)return;

 const cartIcon = $('#bC svg');
 const header = $('#hd');
 const headerBounds=header.getBoundingClientRect();
 const photo=primaryImage?.getBoundingClientRect();
 const button=source.getBoundingClientRect();
 const to = cartIcon.getBoundingClientRect();
 // The cart can be offscreen while the homepage header is tucked away.
 const headerShift = Math.min(0, headerBounds.top);
 if (header.hasAttribute('data-nav-hidden')) updateNavigation();

 const top=Math.max(0,headerBounds.bottom,photo?.top??0);
 const bottom=Math.min(innerHeight,photo?.bottom??0);
 const left=Math.max(0,photo?.left??0);
 const right=Math.min(innerWidth,photo?.right??0);
 const visiblePhoto=bottom-top>=36&&right-left>=36;
 const width=Math.min(148,innerWidth*.3,photo?.width||96);
 const height=width*Math.max(.8,Math.min(1.16,photo?.height/photo?.width||1));
 // On narrow screens the service photo can be above the fold when the button is pressed.
 const originX=visiblePhoto?(left+right)/2:button.left+button.width/2;
 const originY=visiblePhoto?(top+bottom)/2:button.top-12;
 const startX=Math.max(width/2,Math.min(innerWidth-width/2,originX));
 const startY=Math.max(height/2,Math.min(innerHeight-height/2,originY));
 const endX = to.left + to.width / 2;
 const endY = to.top + to.height / 2 - headerShift;
 const travelX = endX - startX;
 const liftX = startX + travelX * .22;
 const dropX = startX + travelX * .85;
 const arcY = Math.max(12, Math.min(startY, endY) - 64);

 const tile = document.createElement('span');
 tile.className = 'cart-flight';
 tile.setAttribute('aria-hidden', 'true');
 tile.style.width=width+'px';
 tile.style.height=height+'px';
 const image = document.createElement('img');
 image.alt = '';
 image.style.objectPosition=primaryImage?getComputedStyle(primaryImage).objectPosition:'';
 image.src = imageUrl;
 tile.append(image);

 const frames = Array.from({length:13}, (_, index) => {
  const time = index / 12;
  const remaining = (1 - time) ** 1.45;
  const progress = 1 - remaining;
  const lift = 3 * remaining ** 2 * progress;
  const drop = 3 * remaining * progress ** 2;
  const x = remaining ** 3 * startX + lift * liftX + drop * dropX + progress ** 3 * endX;
  const y = remaining ** 3 * startY + (lift + drop) * arcY + progress ** 3 * endY;
  const scale = 1 - .9 * progress;
  return {
   transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`,
   opacity: Math.min(1, (1 - time) * 6)
  };
 });
 document.body.append(tile);
 const animation=tile.animate(frames,{duration:360});
 image.addEventListener('error',()=>{if(animation.playState==='running')animation.finish()},{once:true});
 return {tile,animation};
}

function finishCartFlights(){
 for(const pending of pendingCartAdds)pending.finish(false);
}
function drawCartBadge(){
 let count=CART.reduce((total,item)=>total+item.q,0);
 for(const pending of pendingCartAdds){
  if(CART.includes(pending.item))count-=pending.qty;
 }
 $('#cC').textContent=Math.max(0,count);
}
function add(name,price,img,variant,qty,source,original){
 if(source.dataset.cartState)return;
 const label=$('.cart-cta-label',source);
 const restoreFocus=source.matches(':focus-visible');
 source.dataset.cartState='adding';
 source.disabled=true;
 source.setAttribute('aria-busy','true');
 label.textContent='Adding…';

 qty=qty||1;
 const key=name+'|'+(variant||'');
 let item=CART.find(entry=>entry.k===key);
 if(item){
  item.q+=qty;
  if(item.w===undefined&&item.p===Number(price))item.w=Number(original)||0;
 }
 else{
  item={k:key,n:name,p:+price,i:img,v:variant||'',q:qty,w:Number(original)||0};
  CART.push(item);
 }
 const detail=[variant?plain(variant):'',qty>1?'Qty '+qty:''].filter(Boolean).join(' · ');
 const flight=animateCartAdd(source,img);
 const pending={item,qty,finish};
 if(flight)pendingCartAdds.add(pending);
 save();
 if(flight)flight.animation.finished.then(()=>finish(),()=>finish(false));
 else finish();

 function finish(pop=true){
  if(flight){
   if(!pendingCartAdds.delete(pending))return;
   flight.tile.remove();
   flight.animation.cancel();
  }
  drawCartBadge();
  if(pop&&!routeMotion.matches&&$('#cC').animate){
   cartBadgePop?.cancel();
   cartBadgePop=$('#cC').animate([{transform:'scale(1)'},{transform:'scale(1.2)',offset:.35},{transform:'scale(1)'}],{duration:300,easing:'ease-out'});
  }
  source.dataset.cartState='added';
  source.disabled=false;
  source.removeAttribute('aria-busy');
  source.setAttribute('aria-disabled','true');
  label.textContent='Added';
  if(restoreFocus&&document.activeElement===document.body&&source.isConnected)source.focus({preventScroll:true});
  popup('Added to your cart',name,img,2200,detail);
  $('#cart-status').textContent=plain(name)+(detail?', '+detail:'')+' added to cart.';
  setTimeout(()=>{
   delete source.dataset.cartState;
   source.removeAttribute('aria-disabled');
   label.textContent='Add to cart';
  },2000);
 }
}
function originalCartPrice(item){
 if(Number.isFinite(item.w))return Math.max(item.p,item.w);
 const matching=cartCatalogue.filter(entry=>entry.name===plain(item.n)&&entry.price===item.p);
 const entry=matching.find(candidate=>candidate.image===item.i)||(matching.length===1?matching[0]:null);
 return Math.max(item.p,entry?.original||0);
}

function cartRows(comparisonPrices){
 const rows=CART.map(function(item,i){
  const quantity='<div class="qty"><button data-q="'+i+'|-1" aria-label="Decrease">&minus;</button><span>'+item.q+'</span><button data-q="'+i+'|1" aria-label="Increase">+</button></div>';
  const previous=comparisonPrices?.[i];
  const details='<div class="ci-review">'+quantity+'<div class="ci-prices'+(previous>item.p?' is-sale':'')+'">'+
    (previous>item.p?'<del>'+rs(previous*item.q)+'</del>':'')+
    '<strong>'+rs(item.p*item.q)+'</strong>'+(item.q>1?'<small>'+rs(item.p)+' each</small>':'')+'</div></div>';
  return '<li class="ci"><div class="ci-photo">'+saleBadge(item.p,previous)+pic(item.i,'',esc(plain(item.n)))+'</div>'+
   '<div class="ci-details"><b>'+esc(plain(item.n))+'</b>'+
   (item.v?'<small>'+esc(plain(item.v))+'</small>':'')+details+'</div>'+
   '<button class="rm" type="button" data-remove="'+i+'" aria-label="'+esc('Remove '+cartItemName(item)+' from cart')+'">'+
   '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-15 0 1 13h12l1-13M9 7V4h6v3m-5 3v7m4-7v7"/></svg></button></li>';
 }).join('');
 return '<ul class="cart-items" aria-label="Cart items">'+rows+'</ul>';
}

function emptyCart(inDrawer){
 return '<div class="cart-empty"><span class="cart-empty-mark" aria-hidden="true">'+
  '<img src="images/glow-grace-mark.svg" alt="" width="48" height="48"></span>'+
  '<h2>Your cart is empty</h2><p>Explore salon services and offers, then add your picks when you’re ready to book.</p>'+
  '<div class="cart-empty-actions">'+(inDrawer?'<button class="btn" type="button" data-x>Continue shopping</button>':
  '<a class="btn" href="#/collections/all">Continue shopping</a><a class="btn o" href="#/deals">View deals</a>')+'</div></div>';
}

function drawCart(){
 const count=CART.reduce((total,item)=>total+item.q,0);
 const total=CART.reduce((sum,item)=>sum+item.p*item.q,0);
 const comparisonPrices=CART.map(originalCartPrice);
 const subtotal=CART.reduce((sum,item,index)=>sum+comparisonPrices[index]*item.q,0);
 const savings=subtotal-total;
 const rows=cartRows(comparisonPrices);
 const countLabel=count+' item'+(count===1?'':'s');
 drawCartBadge(); $('#cN').textContent=countLabel;
 $('#cN').hidden=!count;
 const drawer=$('#dCB');
 drawer.classList.toggle('is-empty',!count);
 drawer.innerHTML=rows+(count?'':emptyCart(true));
 if(count&&!cartDrawerFooter.isConnected)$('#dC').append(cartDrawerFooter);
 if(!count)cartDrawerFooter.remove();

 const page=$('#cart-page-items');
 if(page){
  const summary=$('#cart-page-summary');
  page.innerHTML=rows+(count?'':emptyCart(false));
  $('#cart-page-count').textContent=count?countLabel+' in your cart':'No items yet';
  $('#cart-page-browse').hidden=!count;
  if(count&&!summary)page.insertAdjacentHTML('afterend',cartPageSummary());
  if(!count)summary?.remove();
 }

 $$('[data-cart-totals]').forEach(summary=>{
  $('[data-cart-subtotal-row]',summary).hidden=!count;
  $('[data-cart-quantity]',summary).textContent=count;
  $('[data-cart-subtotal]',summary).textContent=rs(subtotal);
  $('[data-cart-discount-row]',summary).hidden=!savings;
  $('[data-cart-discount]',summary).textContent='− '+rs(savings);
  $('[data-cart-total]',summary).textContent=rs(total);
  const note=$('[data-cart-savings-note]',summary);
  note.hidden=!savings;
  note.textContent=savings?'You save '+rs(savings)+' ('+discountLabel(total,subtotal)+')':'';
 });

}

const cartRemoveDialog=$('#cart-remove-dialog');
let cartRemoval;

function cartItemName(item){
 return plain(item.n)+(item.v?' ('+plain(item.v)+')':'');
}

function askToRemoveCartItem(item,trigger){
 const container=trigger.closest('#dCB,#cart-page-items');
 if(!item||cartRemoval||!container||trigger.closest('[inert]'))return;
 cartRemoval={item,trigger,container,row:trigger.closest('.ci')};
 $('#cart-remove-name').textContent=cartItemName(item);
 cartRemoveDialog.returnValue='';
 cartRemoveDialog.showModal();
}

cartRemoveDialog.addEventListener('click',event=>{
 if(event.target!==cartRemoveDialog)return;
 const bounds=cartRemoveDialog.getBoundingClientRect();
 if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)cartRemoveDialog.close();
});

cartRemoveDialog.addEventListener('close',()=>{
 if(cartRemoveDialog.open)return;
 const request=cartRemoval;
 cartRemoval=null;
 if(request?.trigger.isConnected&&!request.trigger.closest('[inert]'))request.trigger.focus({preventScroll:true});
});

cartRemoveDialog.addEventListener('submit',event=>{
 if(event.submitter?.value!=='remove')return;
 event.preventDefault();
 const request=cartRemoval;
 cartRemoval=null;
 cartRemoveDialog.close('remove');
 if(!request)return;

 const index=CART.indexOf(request.item);
 if(index<0)return;
 const {row,container}=request;
 const height=row.getBoundingClientRect().height;
 CART.splice(index,1);
 save();
 $('#cart-status').textContent=cartItemName(request.item)+' removed from cart.'+(CART.length?'':' Your cart is empty.');
 const list=$('.cart-items',container);
 const next=list.children[index];
 const focusTarget=(next||list.lastElementChild)?.querySelector('.rm')||
  (container.id==='dCB'?$('#dC .drh button'):container);
 const empty=$('.cart-empty',container);
 const emptyAction=empty?.querySelector('.btn');
 if(!height||routeMotion.matches||!row.animate){
  (emptyAction||focusTarget).focus({preventScroll:true});
  return;
 }
 focusTarget.focus({preventScroll:true});
 if(empty)empty.hidden=true;
 row.inert=true;
 row.setAttribute('aria-hidden','true');
 row.classList.add('ci-exiting');
 list.insertBefore(row,next||null);
 const exit=row.animate([
  {height:height+'px',opacity:1},{height:'0px',paddingBlock:'0px',borderBottomWidth:'0px',opacity:0}
 ],{duration:150,easing:'ease-out',fill:'forwards'});
 const finish=()=>{
  row.remove();
  if(empty)empty.hidden=false;
  if(emptyAction?.isConnected&&document.activeElement===focusTarget)emptyAction.focus({preventScroll:true});
 };
 exit.finished.then(finish,finish);
});

function checkoutCart(){
 if(!CART.length)return;
 var lines=CART.map(function(x){return '- '+plain(x.n)+(x.v?' ('+plain(x.v)+')':'')+' x '+x.q+' = '+rs(x.p*x.q)}).join('\n');
 var t=CART.reduce(function(a,x){return a+x.q*x.p},0);
 window.open(wa('Hi Glow & Grace, I would like to book:\n\n'+lines+'\n\nEstimated total: '+rs(t)+'\nPlease confirm the price and an available time.'),'_blank','noopener');
}

/* ===== SHELL ===== */
function marquee(sel){
 var el=$(sel); if(!el)return;
 var m=['Special Vouchers','Monthly Deals','Party Makeup Packages','Special Deals','Bridal Packages','Student Deals'];
 el.innerHTML=m.concat(m).map(function(x){return '<b>'+x+'</b>'}).join('');
}
function renderSidebar(){
 const chevron='<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
 const arrow='<svg class="ui-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>';
 function link(label,href,{all=false,accessibleLabel=''}={}){
  return '<a class="sidebar-row'+(all?' sidebar-all':'')+'" href="'+href+'" data-x'+
   (accessibleLabel?' aria-label="'+esc(accessibleLabel)+'"':'')+'><span>'+label+'</span>'+arrow+'</a>';
 }
 function branch(label,content,{name='',image='',open=false}={}){
  const source=image&&(IM(image,'small')||IM(image));
  const thumbnail=source?'<img class="sidebar-thumb" src="'+source+'" alt="" width="36" height="36" loading="lazy" decoding="async">':'';
  return '<details'+(name?' name="'+name+'"':'')+(open?' open':'')+'><summary class="sidebar-row">'+thumbnail+
   '<span>'+label+'</span>'+chevron+'</summary><div class="sidebar-panel">'+content+'</div></details>';
 }
 const categories=serviceGroups.map(group=>{
  const collections=COLS.filter(collection=>collection[2]===group.category).map(([slug,title])=>{
   const products=byCol(slug).map(service=>link(service.name,'#/products/'+service.slug)).join('');
   const label=group.slug==='makeup'?'All '+title.toLowerCase():'View all services';
   const all=link(label,'#/collections/'+slug,{
    all:true,accessibleLabel:group.slug==='makeup'?'':'View all services in '+plain(title)
   });
   return branch(title,all+products,{name:'sidebar-'+group.slug+'-collections'});
  }).join('');
  return branch(esc(group.label),link('All '+esc(group.label.toLowerCase()),'#/collections/'+group.slug,{all:true})+collections,
   {name:'sidebar-service-groups',image:group.image});
 }).join('');
 const landingPages={Vouchers:'#/vouchers','Special Deals':'#/deals','Monthly Deals':'#/monthly-deals'};
 $('#dMB').innerHTML=NAV.map(item=>{
  if(item.h){
   const row=link(item.t,item.h);
   if(item.h==='#/about')return row+link('Inside the salon','#/gallery');
   if(item.h==='#/contact')return row+link('Appointment','#/contact#cF');
   return row;
  }
  if(item.cols)return branch(item.t,link('All services','#/collections/all',{all:true})+categories,{open:true});
  const landing=landingPages[item.t];
  const offers=item.t==='Vouchers'?item.c1:
   (item.t==='Special Deals'?DEALS:MONTHLY).map(deal=>[deal.n,landing+'#deal-'+deal.s]);
  return branch(item.t,link('All '+item.t.toLowerCase(),landing,{all:true})+offers.map(([label,url])=>link(label,url)).join(''),{name:'sidebar-offers'});
 }).join('')+
 link('Privacy Policy','#/policy/privacy')+link('Refund Policy','#/policy/refund')+
 link('Terms of Service','#/policy/terms-service')+link('Terms &amp; Conditions','#/policy/terms-conditions');
}
function shell(){
 marquee('#mq1'); marquee('#mq2');
 $('#nv').innerHTML=NAV.map(function(n){
  if(n.h)return '<a href="'+n.h+'">'+n.t+'</a>';
  var inner=n.cols?'<div class="dp c3" inert>'+n.cols.map(function(c){return '<div><h5>'+c.h+'</h5>'+c.l.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>'}).join('')+'</div>'}).join('')+'</div>'
   :'<div class="dp c1" inert>'+n.c1.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>'}).join('')+'</div>';
  return '<div class="dd"><button aria-expanded="false">'+n.t+' <svg class="i" style="width:12px;height:12px" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>'+inner+'</div>'}).join('');
 renderSidebar();
 $('#fS').innerHTML=['hair-care','bridal-makeup','regular-facials','eyelash','nails','mehndi','body-spa']
  .map(function(slug){return '<li><a href="#/collections/'+slug+'">'+colOf(slug)[1]+'</a></li>'}).join('');
 $('#fW').href=wa('Hi Glow & Grace, I would like to ask about your services.');
 $('#fT').href='tel:+'+PHONE;
 $('#dMW').href='#/contact#cF';
 $$('#nv .dd').forEach(function(dropdown){
  const trigger = $('button', dropdown);
  const panel = $('.dp', dropdown);
  let hoverTimer;

  function setOpen(open) {
   clearTimeout(hoverTimer);
   trigger.setAttribute('aria-expanded', String(open));
   panel.inert = !open;
  }

  dropdown.addEventListener('pointerenter', event => {
   if (event.pointerType === 'mouse' && panel.inert) hoverTimer = setTimeout(() => setOpen(true), 180);
  });
  dropdown.addEventListener('pointerleave', event => {
   if (event.pointerType !== 'mouse') return;
   clearTimeout(hoverTimer);
   if (!dropdown.querySelector(':focus-visible')) setOpen(false);
  });
  trigger.addEventListener('click', () => setOpen(true));
  trigger.addEventListener('focus', () => {
   if (trigger.matches(':focus-visible')) setOpen(true);
  });
  dropdown.addEventListener('focusout', event => {
   if (!dropdown.contains(event.relatedTarget)) setOpen(false);
  });
  dropdown.addEventListener('keydown', event => {
   if (event.key !== 'Escape' || panel.inert) return;
   trigger.focus();
   setOpen(false);
  });
 });
 chatTab('chat');
}

/* ===== DRAWERS / SEARCH ===== */
var lastF=null;
let cartDrawerScroll;
function openDr(id,trigger=document.activeElement){
 closeAll(true); lastF=trigger;
 if(id==='dC')cartDrawerScroll={left:scrollX,top:scrollY};
 var d=document.getElementById(id); d.inert=false; d.classList.add('on'); d.setAttribute('aria-hidden','false');
 $('#ov').classList.add('on'); document.body.style.overflow='hidden';
 if(id==='dM')$('#bM').setAttribute('aria-expanded','true');
 if(id==='dC')$('#bC').setAttribute('aria-expanded','true');
 setTimeout(function(){var f=d.querySelector('button,a,input');if(d.classList.contains('on')&&f)f.focus({preventScroll:true})},60);
}
function closeAll(keep){
 var was=$$('.dr.on,.sbx.on').length;
 const previousCartScroll=cartDrawerScroll;
 cartDrawerScroll=null;
 if(cartRemoveDialog.open)cartRemoveDialog.close('cancel');
 $$('.dr').forEach(function(d){d.inert=true;d.classList.remove('on');d.setAttribute('aria-hidden','true')});
 $('#sb').classList.remove('on'); $('#ov').classList.remove('on');
 document.body.style.overflow=''; $('#bM').setAttribute('aria-expanded','false');
 if(activeRoute!=='cart')$('#bC').setAttribute('aria-expanded','false');
 if(was&&!keep&&lastF&&document.contains(lastF))lastF.focus({preventScroll:true});
 if(previousCartScroll&&!keep)scrollTo({...previousCartScroll,behavior:'instant'});
}
function openSearch(){
 closeAll(true); lastF=document.activeElement;
 $('#sb').classList.add('on'); $('#ov').classList.add('on'); document.body.style.overflow='hidden';
 $('#sI').value=''; drawSearch(''); setTimeout(function(){$('#sI').focus()},30);
}
function drawSearch(v){
 v=v.trim().toLowerCase();
 var r=v?IDX.filter(function(x){return (plain(x.t)+' '+x.s).toLowerCase().indexOf(v)>=0}).slice(0,10)
        :IDX.filter(function(x){return x.s==='Deal'}).slice(0,5);
 $('#sR').innerHTML=(v?'':'<p class="nt" style="padding:10px 18px 2px">Popular deals</p>')+
  (r.length?r.map(function(x){return '<a href="'+x.h+'" data-x>'+pic(x.i)+
   '<span><strong style="font-size:.87rem">'+x.t+'</strong><br><small style="color:var(--mu)">'+x.s+'</small></span>'+
   '<span class="pr" style="margin-left:auto;font-size:1rem">'+rs(x.pr)+'</span></a>'}).join('')
  :'<p class="nt" style="padding:16px 18px">Nothing matched &ldquo;'+esc(v)+'&rdquo;. Try &ldquo;facial&rdquo;, &ldquo;keratin&rdquo;, &ldquo;bridal&rdquo; or &ldquo;mehndi&rdquo;.</p>');
}
$('#sI').addEventListener('input',function(e){drawSearch(e.target.value)});
$('#sI').addEventListener('keydown',function(e){
 if(e.key==='Enter'){var a=$('#sR a'); if(a)a.click(); else{location.hash='#/search?q='+encodeURIComponent(e.target.value);closeAll()}}});
$('#sb').addEventListener('click',function(e){if(e.target.id==='sb')closeAll()});

/* ===== OFFER POPUP (honest wording, not fake purchases) ===== */
var pT=null;
function popup(sub,title,img,ms,meta){
 var p=$('#sp'); $('#spS').textContent=sub; $('#spT').innerHTML=title; $('#spM').textContent=meta||'';
 $('#spI').innerHTML=img?'<img src="'+IM(img)+'" alt="" onerror="this.style.display=\'none\'">':'';
 $('#spI').style.display=img?'':'none';
 p.classList.add('on'); clearTimeout(pT); pT=setTimeout(function(){p.classList.remove('on')},ms||5200);
}
var promotionTimer;
$('#sp .x').onclick=function(){
 $('#sp').classList.remove('on');
 clearInterval(promotionTimer);
};
function startOfferToasts(){
 var reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 var nextDeal=0;
 promotionTimer=setInterval(function(){
  if(reducedMotion.matches || document.hidden || $('#sp').classList.contains('on') ||
     $('dialog[open], .dr.on, .sbx.on, .ck.on, .cwp.on, .page-scroller-toggle[aria-expanded="true"]')) return;
  var deal=DEALS[nextDeal++%DEALS.length];
  popup('Running this month in Gulgasht, Multan',deal.n,deal.i,5200,rs(deal.p)+' instead of '+rs(deal.w));
 },24000);
}

/* ===== CHAT WIDGET ===== */
function chatTab(t){
 var c=$('#cwc');
 if(t==='chat')c.innerHTML='<p style="font-size:.83rem;color:var(--mu);margin-bottom:10px">Start a WhatsApp chat with the salon. We reply within salon timings, 10 AM to 11 PM, Monday to Saturday.</p>'+
  [['Ayesha','Bookings &amp; prices','I would like to ask about prices and availability.'],
   ['Hira','Bridal &amp; events','I would like to ask about bridal packages.'],
   ['Sana','Deals &amp; vouchers','I would like to ask about your current deals and vouchers.']]
  .map(function(a){return '<a class="agent" target="_blank" rel="noopener" href="'+wa('Hi Glow & Grace, '+a[2])+'">'+
   '<span class="av">'+a[0][0]+'</span><span><b style="font-family:Jost;font-size:.87rem">'+a[0]+'</b><br>'+
   '<small style="color:var(--mu);font-size:.73rem">'+a[1]+'</small></span>'+
   '<svg class="i" style="margin-left:auto;stroke:var(--wa)" viewBox="0 0 24 24"><path d="M4 12h14m-6-6 6 6-6 6"/></svg></a>'}).join('');
 if(t==='ask')c.innerHTML='<p style="font-size:.83rem;color:var(--mu);margin-bottom:10px">What question do you have?</p>'+
  '<div class="fd"><label for="w1">Name *</label><input id="w1"></div>'+
  '<div class="fd"><label for="w2">Phone *</label><input id="w2" inputmode="tel" placeholder="0300 1234567"></div>'+
  '<div class="fd"><label for="w3">Question *</label><textarea id="w3" rows="3"></textarea></div>'+
  '<button class="btn f" id="wGo">Send on WhatsApp</button><p class="nt" id="wE" role="alert"></p>';
 if(t==='track')c.innerHTML='<p style="font-size:.83rem;color:var(--mu);margin-bottom:10px">Check a booking you already made. Enter the number you booked with and we will pull up your appointment on WhatsApp.</p>'+
  '<div class="fd"><label for="w4">Phone number *</label><input id="w4" inputmode="tel" placeholder="0300 1234567"></div>'+
  '<div class="fd"><label for="w5">Booking date</label><input id="w5" type="date"></div>'+
  '<button class="btn f" id="wTr">Check on WhatsApp</button><p class="nt" id="wE2" role="alert"></p>';
}
$('#cwb').onclick=function(){var p=$('#cwp'),o=p.classList.toggle('on');$('#cwb').setAttribute('aria-expanded',o)};
$('.cwt').addEventListener('click',function(e){
 var b=e.target.closest('[data-tab]'); if(!b)return;
 $$('.cwt button').forEach(function(x){x.classList.toggle('on',x===b)});
 chatTab(b.getAttribute('data-tab'))});
$('#cwc').addEventListener('click',function(e){
 if(e.target.id==='wGo'){
  var n=$('#w1').value.trim(),p=$('#w2').value.replace(/[\s-]/g,''),q=$('#w3').value.trim();
  if(!n||!q){$('#wE').textContent='Please add your name and question.';return}
  if(!/^(03\d{9}|\+?923\d{9})$/.test(p)){$('#wE').textContent='Enter a valid number, for example 0300 1234567.';return}
  $('#wE').textContent=''; window.open(wa('Hi Glow & Grace,\nName: '+n+'\nPhone: '+$('#w2').value.trim()+'\n\n'+q),'_blank','noopener');
 }
 if(e.target.id==='wTr'){
  var ph=$('#w4').value.replace(/[\s-]/g,'');
  if(!/^(03\d{9}|\+?923\d{9})$/.test(ph)){$('#wE2').textContent='Enter a valid number, for example 0300 1234567.';return}
  $('#wE2').textContent='';
  window.open(wa('Hi Glow & Grace, please check my booking.\nPhone: '+$('#w4').value.trim()+($('#w5').value?'\nDate: '+$('#w5').value:'')),'_blank','noopener');
 }});

/* ===== THEME / COOKIE / SCROLL / MOTION ===== */
function theme(t){
 document.documentElement.dataset.theme=t; $('#bT').setAttribute('aria-checked',t==='dark');
 document.querySelector('meta[name=theme-color]').content=t==='dark'?'#291d1d':'#fffaf3';
}
theme(document.documentElement.dataset.theme);
$('#bT').onclick=function(){var t=document.documentElement.dataset.theme==='dark'?'light':'dark';theme(t);try{localStorage.setItem('gg-theme',t)}catch(e){}};

var ckv=null; try{ckv=localStorage.getItem('gg-ck')}catch(e){}
if(!ckv)setTimeout(function(){$('#ck').classList.add('on')},1800);
function setCk(v){try{localStorage.setItem('gg-ck',v)}catch(e){}$('#ck').classList.remove('on')}
$('#ckY').onclick=function(){setCk('yes')}; $('#ckN').onclick=function(){setCk('no')};

var io=('IntersectionObserver'in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -40px'}):null;
function reveal(r){$$('.rv',r).forEach(function(el){io?io.observe(el):el.classList.add('in')})}

var tick=false;
addEventListener('scroll',function(){
 if(tick)return; tick=true;
 requestAnimationFrame(function(){var y=scrollY;$('#hd').classList.toggle('s',y>8);$('#tp').classList.toggle('on',y>620);tick=false})},{passive:true});
$('#tp').onclick=function(){scrollTo({top:0,behavior:'smooth'})};

/* ===== GLOBAL EVENTS ===== */
$('#bM').onclick=function(){openDr('dM')};
$('#bC').onclick=function(){
 const heading=$('#cart-page-title');
 if(heading){
  const bounds=heading.getBoundingClientRect();
  if(bounds.top<$('#hd').getBoundingClientRect().bottom||bounds.bottom>innerHeight){
   heading.scrollIntoView({behavior:'instant',block:'start'});
  }
  heading.focus({preventScroll:true});
  return;
 }
 finishCartFlights();
 openDr('dC',this);
};
addEventListener('resize',finishCartFlights);
routeMotion.addEventListener('change',event=>{if(event.matches)finishCartFlights()});
$('#bS').onclick=openSearch;
$('#ov').onclick=function(){closeAll()};
document.addEventListener('click',function(e){
 var a=e.target.closest('[data-add]');
 if(a){e.preventDefault();var p=prod(a.getAttribute('data-add'));if(p&&p.variants.length<=1)add(p.name,p.price,p.img,p.variants[0],1,a,p.was);return}
 var x=e.target.closest('[data-addx]');
 if(x){e.preventDefault();const [name,price,image,original]=x.dataset.addx.split('|');add(name,price,image,'',1,x,original);return}
 const remove=e.target.closest('[data-remove]');
 if(remove){askToRemoveCartItem(CART[remove.dataset.remove],remove);return}
 if(e.target.closest('[data-cart-checkout]')){checkoutCart();return}
 var q=e.target.closest('[data-q]');
 if(q){
  const [index,change]=q.dataset.q.split('|').map(Number);
  const item=CART[index];
  const container=q.closest('#dCB,#cart-page-items');
  if(!item||!container||q.closest('[inert]'))return;
  if(change<0&&item.q===1){askToRemoveCartItem(item,q);return}
  const wasFocused=document.activeElement===q;
  item.q+=change;
  save();
  if(wasFocused)$('[data-q="'+q.dataset.q+'"]',container)?.focus({preventScroll:true});
  return;
 }
 if(e.target.closest('[data-x]')){
  const link=e.target.closest('a[href^="#/"]');
  closeAll(!!link&&link.hash!==location.hash);
 }
});
document.addEventListener('keydown',function(e){
 if(cartRemoveDialog.open)return;
 if(e.key==='Escape'){closeAll();$('#cwp').classList.remove('on');$('#cwb').setAttribute('aria-expanded','false')}
 if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openSearch()}
 if(e.key==='Tab'){
  var d=$('.dr.on'); if(!d)return;
  var f=$$('a[href],button:not([disabled]),input,select,textarea,summary',d).filter(function(x){return x.offsetParent});
  if(!f.length)return;
  if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}
  else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}
});
matchMedia('(min-width:1201px)').addEventListener('change',function(e){if(e.matches)closeAll(true)});

/* ===== BOOT ===== */
shell(); drawCart(); initializeRestoredNavigation(); render(); startOfferToasts();
