// Photos of the cars: now, from the ads on myauto.ge, and at the US auction.
// They load straight from those sites, so there are no copies here. If an ad is deleted, its photos are gone too.
const Photos=(()=>{
const AH='https://autoauctionhistory.com/uploads/',CP='https://cs.copart.com/v1/AUTH_svc.pdoc00001/',ASK='The ad has no VIN. Ask the seller for it.';
// n: photos in the ad. q: their version. c: the one to show. y: which height of it to keep. in: the inside. no: why there is no US photo. k: a caption of its own
// us: [auction, month, damage, the rest, photo, how many more on myauto after you sign in]
const P={
 123472188:{n:10,q:10,c:1,in:4,no:'I found no US record for its VIN.'},
 123008303:{n:14,q:20,c:1,in:9,no:ASK},
 122480237:{n:9,q:17,c:2,in:4,no:ASK},
 124497717:{n:15,q:1,c:10,us:['Copart','Sep 2022','Front crushed.','Salvage papers. 40,436 km then.',CP+'LPP364/e6d9da3ff5f1432a951b22fb8bb1e467_ful.jpg',10]},
 124327545:{n:15,q:2,c:1,us:['Copart','Sep 2024','Hail damage.','Normal papers. 101,948 km then.',AH+'8XI5jTWOSQQ4OVyImmpkVBDFND/bmw-x5-xdrive35i-5UXKR0C57J0X89463.jpg',15]},
 124544946:{n:7,q:2,c:1,in:2,no:ASK},
 124530585:{n:12,q:1,c:8,y:84,in:10,no:ASK},
 123667446:{n:15,q:1,c:9,us:['IAAI','Feb 2026','Front damage.','Salvage papers. 126,079 km then.',AH+'92w7CSXMF2W4uYYRedAWJp1r/bmw-x4-m40i-5UXXW7C59J0W63824.jpg',16]},
 124301325:{n:10,q:0,c:2,y:80,in:10,no:'The ad hides most of the VIN. But this inside photo looks like a US auction: see the key tag and the notes on the window.'},
 123902555:{n:11,q:4,c:1,us:['Copart','Feb 2026','Front crash.',"83,861 km then. Its US paper isn't clear: code RR.",CP+'ids-c-prod-lpp/0126/abd588cf5d93419f93fcadf4b88d861e_hrs.jpg',13]},
 124409577:{n:15,q:6,c:6,k:'Year 2019. 130,000 km in the ad',us:['IAAI','Oct 2023','Front crash, little to see here.','Salvage papers. 140,082 km then, more than the ad says now.',AH+'92w7CSXLyFt48feYEbhJLJ1r/toyota-tacoma-4wd-trd-pro-5TFCZ5AN6KX193016.jpg']},
 124540869:{n:15,q:1,c:3,in:8,no:ASK},
 124441197:{n:12,q:0,c:1,us:['Copart','Dec 2025','Vandalised.','Salvage papers. Km not recorded.',AH+'8XI5jTWOSQP4Z7T3WsRytZDFND/bmw-x5-xdrive35i-5UXKR0C50F0P03904.jpg']},
 124210545:{n:5,q:2,c:3,in:1,no:'The ad hides most of the VIN. Ask the seller for it.'},
 124533951:{n:10,q:4,c:3,in:6,no:ASK},
 124253826:{n:12,q:4,c:4,us:['IAAI','May 2025','Front bumper gone.','The record says it was hit from behind too. 110,504 km then.','https://vis.iaai.com/resizer?imageKeys=42333182~SID~B111~S0~I1~RW2576~H1932~TH0&width=845&height=633',17]},
 124530624:{n:11,q:1,c:3,y:88,us:['Copart','Oct 2025','Small dents.','Clean papers. 179,575 km then.',CP+'ids-c-prod-lpp/0925/777d7cee1f8043ad93fca1c7b5a1cc31_ful.jpg',14]},
 124224624:{n:11,q:2,c:2,us:['IAAI','Aug 2025','Front crash.','Salvage papers.',AH+'92w7CSXMEyO4OUhvtijhPx1r/bmw-x5-sdrive35i-5UXKR2C57J0Z15543.jpg']},
 122796890:{n:11,q:7,c:3,us:['Copart','Nov 2024','Back bumper loose.','Papers: parts only.',AH+'8XI5jTWOSQP4jqdcNT8jNtDFND/volvo-xc60-t5-momentum-YV4102RK0L1558852.jpg']},
 124535208:{n:15,q:0,c:1,in:15,no:ASK},
 124483317:{n:9,q:0,c:6,us:['Copart','July 2026','Front crash.','Papers: parts or scrap only.',AH+'8XI5jTWOSQP4uTOjvzaOvlDFND/bmw-x4-xdrive30i-5UX2V1C02L9D00314.jpg']},
 124277658:{n:10,q:6,c:1,us:['Copart','Jan 2020','Flooded.','Salvage papers. Km not recorded.',AH+'8XI5jTWOSQP4uUgM1erCBRDFND/2019-bmw-x4-xdrive3-xdrive30i-5UXUJ3C50KLG57455.jpg']}};

const page=a=>`https://www.myauto.ge/ka/pr/${a.ad}`;
const now=(a,i,size='large')=>`https://static.tnet.ge/myauto/photos/${[...String(a.ad)].reverse().slice(1,6).join('/')}/${size}/${a.ad}_${i}.webp?v=${P[a.ad].q}`;
const img=(src,alt,x='')=>`<img src="${src}" alt="${alt}" referrerpolicy="no-referrer" ${x}>`,soon='loading="lazy"';
// every photo of a car in one row: the auction first, then the ad
const all=a=>{const{n,us}=P[a.ad];return[...(us?[{src:us[4],sm:us[4],us:1,t:`${us[0]}, ${us[1]}. ${us[2]}`}]:[]),...Array.from({length:n},(_,i)=>({src:now(a,i+1),sm:now(a,i+1,'thumbs'),t:`Now, photo ${i+1} of ${n}`}))]};
const nth=(a,i)=>i-1+(P[a.ad].us?1:0);
const fig=(a,i,plate,src,alt,x,cap,us='')=>`<figure${us}><button type="button" class="ph" data-ad="${a.ad}" data-i="${i}" aria-label="${alt}. Make it bigger"><span class="plate">${plate}</span>${img(src,alt,soon+x)}</button><figcaption>${cap}</figcaption></figure>`;

// a small one for the lists. The drawing under it stays if the photo is gone. myauto cuts its small photos in the middle, so a tall photo uses the big one
const thumb=(a,drawing='')=>{const{c,y}=P[a.ad];return`<span class="shot">${drawing}${img(now(a,c,y?'large':'thumbs'),'',soon+(y?` style="object-position:50% ${y}%"`:''))}</span>`};
// the pair: now, and at the auction, or the inside when there is no US photo
const pair=a=>{const p=P[a.ad],u=p.us,km=p.k||`${a.s.includes('20'+a.y)?'':`Year 20${a.y}. `}${a.k.toLocaleString('en-US')} km${a.km?' in the ad':''}`;
 return`<div class="shots">${fig(a,nth(a,p.c),'Now',now(a,p.c),`${a.s} now`,` style="object-position:50% ${p.y||60}%"`,km)}${u?fig(a,0,`${u[0]}, ${u[1]}`,u[4],`${a.s} at ${u[0]} in ${u[1]}`,'',`<b>${u[2]}</b> ${u[3]}`,' class="us"'):fig(a,nth(a,p.in),'Inside',now(a,p.in),`${a.s} inside`,'',`<b>No US photo.</b> ${p.no}`)}</div>`};
const links=a=>{const{n,us}=P[a.ad];return`<div class="sl"><button type="button" data-ad="${a.ad}" data-i="${nth(a,1)}">All ${n} photos</button><a href="${page(a)}">Open the ad</a>${a.rec?`<a href="${a.rec}">${a.rl||'US record'}</a>`:''}${us&&us[5]?`<a href="${page(a)}">All ${us[5]} auction photos: sign in to myauto</a>`:''}</div>`};

// a photo that can't load says so
let good=0,bad=0;const warn=()=>document.getElementById('warn');
document.addEventListener('load',e=>{if(e.target.tagName=='IMG'){good++;if(warn())warn().hidden=true}},true);
document.addEventListener('error',e=>{const m=e.target;if(m.tagName!='IMG')return;const b=m.closest('.ph');m.remove();if(b)b.insertAdjacentHTML('beforeend',"<span class=\"oops\">This photo didn't load.</span>");if(++bad>2&&!good&&warn())warn().hidden=false},true);

// the big view: arrows, keys and swipes
document.body.insertAdjacentHTML('beforeend','<dialog id="pv" aria-label="Photo"><div class="bar"><p></p><button type="button" class="nb back" aria-label="Photo before"></button><button type="button" class="nb next" aria-label="Next photo"></button><button type="button" class="nb shut" aria-label="Close"></button></div><div class="big"></div><div class="film"></div></dialog>');
const V=document.getElementById('pv'),[T,B,S,back,next,shut]=['p','.big','.film','.back','.next','.shut'].map(s=>V.querySelector(s));let L=[],at=0,who='';
const show=i=>{at=(i+L.length)%L.length;const p=L[at];T.innerHTML=`<b>${who}</b><br>${p.t}`;B.innerHTML=img(p.src,`${who}. ${p.t}`,'draggable="false"');
 [...S.children].forEach((e,j)=>{if(j==at){e.setAttribute('aria-current','true');S.scrollTo({left:e.offsetLeft-S.clientWidth/2+e.offsetWidth/2})}else e.removeAttribute('aria-current')});
 for(const d of[1,-1]){const m=new Image;m.referrerPolicy='no-referrer';m.src=L[(at+d+L.length)%L.length].src}};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-ad]');if(!b)return;const a=CARS.find(c=>c.ad==b.dataset.ad);L=all(a);who=a.s;S.innerHTML=L.map((p,j)=>`<button type="button" class="th${p.us?' us':''}" data-j="${j}" aria-label="${p.t}">${img(p.sm,'')}</button>`).join('');V.showModal();show(+b.dataset.i);next.focus()});
S.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(b)show(+b.dataset.j)});
next.onclick=()=>show(at+1);back.onclick=()=>show(at-1);shut.onclick=()=>V.close();
V.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show(at+d)}});V.addEventListener('close',()=>{B.innerHTML='';S.innerHTML=''});
let x0=null;B.addEventListener('pointerdown',e=>x0=e.clientX);B.addEventListener('pointerup',e=>{const d=e.clientX-x0;if(x0!==null&&Math.abs(d)>50)show(at+(d<0?1:-1));x0=null});

return{thumb,pair,links,us:a=>!!P[a.ad].us};
})();
