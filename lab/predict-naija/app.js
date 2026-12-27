import{initializeApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{initializeAppCheck,ReCaptchaV3Provider}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check.js";
import{getAuth,onAuthStateChanged,signOut,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFunctions,httpsCallable}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js";
import{getFirestore,doc,collection,getDoc,query,orderBy,limit,onSnapshot,getCountFromServer,where,getDocs}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

/* ===== 1. FILL THESE IN (Firebase console > Project settings > Your apps > Web app) ===== */
const CFG={firebase:{apiKey:"AIzaSyB8nYJhbGdiV0meg0VcqUE6WivLFYy1SBE",authDomain:"versecity-general-tech-sector.firebaseapp.com",projectId:"versecity-general-tech-sector",appId:"1:144208647664:web:e8609c5e3de8facf16f935"},
 appCheckKey:"",                             // reCAPTCHA v3 site key for App Check (add after the app works, see SECURITY.md)
 play:"",                                   // your Play Store link
 bank:{name:"",account:"",number:""},      // your account for the WhatsApp/transfer option (leave number empty to hide it)
 email:"versecityadmin@gmail.com",whatsapp:"2349046865170",
 lockAt:1799971200000};                     // fallback closing time (same as the app)
/* ========================================================================================= */

const P="PredictNaijaLife",PID="ng-presidential-2027",$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const REGION="europe-west4";   // must match REGION in functions/index.js
const app=initializeApp(CFG.firebase);
if(CFG.appCheckKey)initializeAppCheck(app,{provider:new ReCaptchaV3Provider(CFG.appCheckKey),isTokenAutoRefreshEnabled:true});
const auth=getAuth(app),db=getFirestore(app),fns=getFunctions(app,REGION),call=(n,d)=>httpsCallable(fns,n)(d||{}).then(r=>r.data);
const statsDoc=async()=>{try{const d=await getDoc(doc(db,P,"Stats","Items",PID));if(d.exists())return d.data();
 return{total:(await getCountFromServer(collection(db,P,"Wall",PID))).data().count,byWinner:null}}catch(_){return null}};
const C=[["tinubu","Bola Ahmed Tinubu","APC",1],["obi","Peter Obi","NDC",1],["atiku","Atiku Abubakar","ADC",1],["makinde","Oluseyi Makinde","APM"],["onor","Sandy Onor","PDP"],["duke","Donald Duke","PRP"],["adebayo","Adewole Adebayo","SDP"],["sowore","Omoyele Sowore","AAC"],["omoaje","Rufai Omo-Aje","AA"],["aliyu","Abbas-Bin Aliyu","ADP"],["kabiru","Yusuf Kabiru","APP"],["adenuga","Sunday Adenuga","BP"],["adebisi","Moses Adebisi","DLA"],["sokereke","Sunday Okereke","LP"],["okwori","Ada Okwori","NDP"],["nokereke","Nkem Okereke","NRM"],["agada","Peter Agada","YPP"],["nwanyanwu","Daniel Nwanyanwu","ZLP"]];
const cn=id=>(C.find(c=>c[0]==id)||[,id,""])[1],cp=id=>(C.find(c=>c[0]==id)||[,,id])[2];
const Z=["North Central","North East","North West","South East","South South","South West","Federal Capital Territory"];
const S=[["Benue",0,7014422],["Kogi",0,4466800],["Kwara",0,3652200],["Nasarawa",0,2886000],["Niger",0,6970623],["Plateau",0,5e6],["Adamawa",1,4902100],["Bauchi",1,8.3e6],["Borno",1,7843225],["Gombe",1,4.5e6],["Taraba",1,3609800],["Yobe",1,4.4e6],["Jigawa",2,7499100],["Kaduna",2,11.3e6],["Kano",2,17.3e6],["Katsina",2,11.1e6],["Kebbi",2,5563900],["Sokoto",2,6391000],["Zamfara",2,5833500],["Abia",3,4.9e6],["Anambra",3,6.35e6],["Ebonyi",3,3242500],["Enugu",3,4690100],["Imo",3,5459300],["Akwa Ibom",4,4979400],["Bayelsa",4,2873671],["Cross River",4,4406200],["Delta",4,6e6],["Edo",4,5e6],["Rivers",4,9526892],["Ekiti",5,3592200],["Lagos",5,17.6e6],["Ogun",5,11065443],["Ondo",5,5316600],["Osun",5,4435800],["Oyo",5,10009651],["FCT Abuja",6,4.5e6]].map(([n,z,p])=>({n,z,p,s:n.toLowerCase().replace(/ /g,"-")}));
const num=n=>Number(n).toLocaleString("en-NG"),ser=n=>"#"+String(n).padStart(8,"0"),pt=d=>(Math.round(d*10)/10).toFixed(1);
const cleanLink=r=>{const t=r.trim();if(!t||/\s/.test(t))return null;const u=/^https?:\/\//i.test(t)?t:"https://"+t,h=u.split("://")[1];return h.length>=4&&h.includes(".")&&!h.startsWith(".")&&!h.endsWith(".")?u:null};

let payMsg="",payRef=(()=>{const q=new URLSearchParams(location.search);return q.get("reference")||q.get("trxref")||""})(),mineE=null,want=sessionStorage.getItem("pn_want")==="1",tab="home",user=null,prof=undefined,pred=null,picks={},winner=null,step=0,authMode="up",unsub=[],flash="";
if(payRef){tab="sponsors";history.replaceState(null,"",location.pathname)}   // back from Paystack
const dk=()=>"pn_draft_"+(user?.uid||"x");
const save=()=>localStorage.setItem(dk(),JSON.stringify({winner,picks}));
const A={};
const ended=()=>pred&&(pred.status!=="active"||Date.now()>=pred.lockAt);
const err=e=>String(e.message||e).replace("Firebase: ","").replace(/\(auth\/[^)]*\)\.?/,"").trim()||"Something went wrong.";
function tally(){let tot=0,v={};for(const s of S){const k=picks[s.s];if(!k)continue;tot+=s.p;for(const[i,p]of Object.entries(k.pct))v[i]=(v[i]||0)+p/100*s.p}
 const r=Object.entries(v).map(([i,x])=>[i,x/tot*100]).sort((a,b)=>b[1]-a[1]);return{r,w:r[0]?.[0],margin:r.length>1?r[0][1]-r[1][1]:(r[0]?.[1]||0)}}
const rank=k=>Object.entries(k.pct).sort((a,b)=>b[1]-a[1]);

/* ---------- data: prediction status ---------- */
onSnapshot(doc(db,P,"Predictions","Items",PID),d=>{pred=d.exists()?{status:d.data().status,lockAt:d.data().lockAt?.toMillis?.()||CFG.lockAt,published:!!d.data().resultsPublished}:{status:"active",lockAt:CFG.lockAt};draw()},()=>{pred={status:"active",lockAt:CFG.lockAt};draw()});
onAuthStateChanged(auth,async u=>{user=u;prof=undefined;mineE=null;picks={};winner=null;
 if(u){try{const d=await getDoc(doc(db,P,"Users","Profiles",u.uid));prof=d.exists()?d.data():null}catch(e){prof=null}
  try{const e=await getDoc(doc(db,P,"Entries",PID,u.uid));if(e.exists()){mineE=e.data();winner=mineE.winnerId;picks=mineE.states||{}}}catch(_){}
  const dr=JSON.parse(localStorage.getItem(dk())||"null");if(dr){winner=dr.winner;picks=dr.picks||{}}}
 step=u&&want?(prof?0:-2):-1;if(u)sessionStorage.removeItem("pn_want");draw();
 if(payRef){const r=payRef;payRef=null;
  if(!u){payMsg="We're confirming your payment. Sign in with Google to see the result. Your sponsorship is recorded automatically once Paystack confirms it.";draw()}
  else{payMsg="Confirming your payment…";draw();call("verifySponsorship",{reference:r}).then(x=>{payMsg=x.status==="paid"?`Thank you, ${x.name}! Your ₦${num(x.amountNaira)} sponsorship was received. ${x.active?"It is showing below.":"It will appear on this page once we have reviewed it."}`:`Your payment is not complete yet (${x.status}). If you were charged it updates by itself. Questions? WhatsApp us with this reference: ${r}`;draw()}).catch(e=>{payMsg=err(e)+" Reference: "+r;draw()})}}});

/* ---------- shell ---------- */
const TABS=[["home","Home"],["predict","Predict"],["wall","Wall"],["board","Leaderboard"],["sponsors","Sponsors"],["me","Profile"]];
function draw(){unsub.forEach(f=>f());unsub=[];
 $("nav").innerHTML=TABS.map(([k,l])=>`<button data-a="tab" data-k="${k}" class="${tab==k?"on":""}">${l}</button>`).join("")+"" ;
 ({home:vHome,predict:vPredict,wall:vWall,board:vBoard,sponsors:vSponsors,me:vMe,rules:vRules})[tab]()}
document.body.onchange=e=>{const t=e.target,k=t.dataset&&t.dataset.ch;
 if(k=="nat"){$("so").hidden=t.value=="foreign";$("co").hidden=t.value!="foreign"}
 if(k=="oth"&&t.value){winner=t.value;save();draw()}};
document.body.onclick=e=>{if(e.target.closest("a[href]"))return;const b=e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset,b)};
A.tab=d=>{tab=d.k;flash="";if(tab=="predict"&&step!=0)step=-1;draw();scrollTo(0,0)};A.out=()=>{want=false;signOut(auth)};
A.hub=()=>{step=-1;draw()};A.start=()=>{want=true;step=!user||prof===null?-2:0;draw();scrollTo(0,0)};A.signin=()=>{tab="predict";A.start()};
A.soon=()=>{$("dlg").innerHTML=`<h3>Coming soon</h3><p>Sports, economy and more are being built. They will be in the Predict Nigeria app.</p><button class="btn" data-a="close">OK</button>`;$("dlg").showModal()};
const GERR={"auth/operation-not-allowed":"Google sign-in is switched off. Firebase console > Authentication > Sign-in method > enable Google.",
 "auth/unauthorized-domain":"This website address is not authorised. Firebase console > Authentication > Settings > Authorized domains > add: "+location.hostname,
 "auth/invalid-api-key":"The apiKey in app.js is wrong.","auth/api-key-not-valid.-please-pass-a-valid-api-key.":"The apiKey in app.js is wrong.",
 "auth/network-request-failed":"No connection. Check your internet and try again.","auth/too-many-requests":"Too many attempts. Wait a few minutes and try again.",
 "auth/web-storage-unsupported":"Your browser is blocking the storage sign-in needs. Open this page in Chrome or Safari (not inside another app) and allow cookies.",
 "auth/operation-not-supported-in-this-environment":"This browser can't run Google sign-in here. Open the page in Chrome or Safari.",
 "auth/internal-error":"Google sign-in could not start. Check: Google is enabled in Firebase, your domain is authorised, and the API key allows the Identity Toolkit API."};
const gerr=x=>{const c=x&&x.code||"";if(/referer/i.test(c))return"The API key is restricted and does not allow this website. Google Cloud > APIs & Services > Credentials > the web key > add "+location.origin+"/* (code: "+c+")";
 return(GERR[c]||err(x))+(c?" ["+c+"]":"")};
A.google=async()=>{const er=$("er");if(er)er.textContent="";sessionStorage.setItem("pn_want","1");const prov=new GoogleAuthProvider();prov.setCustomParameters({prompt:"select_account"});
 try{await signInWithPopup(auth,prov)}catch(x){
  if(["auth/popup-blocked","auth/operation-not-supported-in-this-environment","auth/web-storage-unsupported"].includes(x.code)){try{return await signInWithRedirect(auth,prov)}catch(y){x=y}}
  if(x.code==="auth/popup-closed-by-user"||x.code==="auth/cancelled-popup-request")return;
  sessionStorage.removeItem("pn_want");flash=gerr(x);if($("er"))$("er").textContent=flash}};
getRedirectResult(auth).catch(x=>{sessionStorage.removeItem("pn_want");flash=gerr(x);tab="predict";step=-2;want=true;draw()});
const appBanner=`<div class="app">Want to predict <b>sports, the economy and more</b>? Those predictions are in the <b>Predict Nigeria app</b>. ${CFG.play?`<a href="${esc(CFG.play)}" target="_blank" rel="noopener">Get the app</a>`:"Coming soon on Google Play."}</div>`;
const status=()=>pred?`<span class="tag">${pred.published?"Results are in":ended()?"Predictions closed":"Closes "+new Date(pred.lockAt).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"})}</span>`:"";

/* ---------- predict ---------- */
function hub(){return appBanner+`<div class="card"><span class="tag">ELECTION · 2027</span><h2>Nigeria Presidential General Election 2027</h2><p class="mu">Pick the winner and call every state and the FCT.</p>${status()}</div><div class="card"><div class="mu">Your prediction</div><b>${mineE?`${ser(mineE.serial)} · ${esc(cn(mineE.winnerId))}`:user?"You have not submitted yet.":"You are browsing without an account."}</b><button class="btn" data-a="start" ${ended()?"disabled":""}>${pred?.published?"Results are in. See the Leaderboard":ended()?"Predictions are closed":mineE?"Update my prediction":user?"Predict now":"Sign in to predict"}</button></div><div class="card"><b>Who players are picking</b><div id="st" class="mu">Loading…</div></div><button class="btn alt" data-a="tab" data-k="rules">How it works</button>`}
function hubStats(){const mn=C.filter(c=>c[3]);statsDoc().then(d=>{if(!d)throw 0;const t=Math.max(0,d.total||0),n=d.byWinner?mn.map(c=>Math.max(0,d.byWinner[c[0]]||0)):null,bar=(l,x)=>`<div style="margin-top:10px;display:flex;justify-content:space-between"><span>${l}</span><b>${t?Math.floor(x*100/t):0}%  (${x})</b></div><div style="height:8px;border-radius:4px;background:var(--ol)"><div style="height:8px;border-radius:4px;background:var(--g);width:${t?x*100/t:0}%"></div></div>`;if($("st"))$("st").innerHTML=!t?"No picks on the wall yet. Be the first.":n?mn.map((c,i)=>bar(c[1],n[i])).join("")+bar("Other candidates",t-n.reduce((a,b)=>a+b,0)):`${num(t)} predictions made. The breakdown appears once the admin runs "Rebuild search keys".`}).catch(()=>{if($("st"))$("st").textContent="Couldn't load."})}
function vPredict(){const m=$("m");
 if(step==-1){m.innerHTML=hub();return hubStats()}
 if(!user)return m.innerHTML=appBanner+`<div class="card"><h2>Sign in to predict</h2><p class="mu">Sign in with your Google account. There is no password to remember. Browsing the Wall needs no account.</p>
 <div class="err" id="er">${esc(flash)}</div><button class="btn" data-a="google">Continue with Google</button><button class="btn alt" data-a="hub">Back</button></div>`;
 if(prof===undefined)return m.innerHTML="Loading…";
 if(!prof)return vProfile();
 if(!prof.socialLink)return m.innerHTML=appBanner+`<div class="card"><h2>Finish your profile in the app</h2><p>Your profile is missing your social media link. Open the Predict Nigeria app, complete your profile, then come back.</p></div>`;
 if(prof.suspended)return m.innerHTML=`<div class="card"><h2>Account suspended</h2><p>Contact the Predict Nigeria team if you think this is a mistake.</p></div>`;
 if(!pred)return m.innerHTML="Loading…";
 if(step<0)step=0;const t=tally(),done=Object.keys(picks).length;
 let h=appBanner+`<div class="card"><h2>Nigeria Presidential Election 2027</h2>${status()}<p class="mu">Signed in as ${esc(prof.alias)}. Pick the winner, then call all 37 states and the FCT, by percentages or by votes.</p></div>`+(flash?`<div class="card ok">${esc(flash)}</div>`:"");
 if(ended())return m.innerHTML=h+`<div class="card"><b>Predictions are closed.</b> Check the Wall and the Leaderboard.</div>`;
 if(step==0){h+=`<h2>1. Who wins?</h2>`+C.filter(c=>c[3]).map(c=>`<div class="opt ${winner==c[0]?"on":""}" data-a="win" data-id="${c[0]}"><input type="radio" ${winner==c[0]?"checked":""}><div><b>${c[1]}</b><div class="mu">${c[2]}</div></div></div>`).join("")+
  `<label>Or another candidate on INEC's list</label><select id="oth" data-ch="oth"><option value="">Choose…</option>${C.filter(c=>!c[3]).map(c=>`<option value="${c[0]}" ${winner==c[0]?"selected":""}>${c[1]} (${c[2]})</option>`).join("")}</select>
  <button class="btn" data-a="next">Next: call the states</button><button class="btn alt" data-a="hub">Back</button>`}
 else{h+=`<div class="card"><b>${done} of 37 called</b>${t.w?`<div class="mu">So far: ${cn(t.w)} leads with ${pt(t.r[0][1])}% of the population, ahead by ${pt(t.margin)} points.</div>`:""}</div>`;
  Z.forEach((z,zi)=>{h+=`<div class="zone">${z}</div>`+S.filter(s=>s.z==zi).map(s=>{const k=picks[s.s],r=k&&rank(k);return`<div class="row" data-a="edit" data-s="${s.s}"><div><b>${s.n}</b><div class="mu">Population ${num(s.p)}</div></div><div style="text-align:right;color:${k?"var(--g)":"var(--mu)"};font-weight:700">${k?cp(r[0][0])+" "+pt(r[0][1])+"%":"Tap to predict"}</div></div>`}).join("")});
  h+=`<div class="err" id="er"></div><button class="btn" data-a="review">Submit my prediction</button><button class="btn alt" data-a="back">Back to winner</button>`}
 m.innerHTML=h}
A.win=d=>{winner=d.id;save();draw()};A.back=()=>{step=0;draw()};
A.next=()=>{if(!winner){flash="Pick the overall winner first.";return draw()}flash="";step=1;draw();scrollTo(0,0)};

/* ---------- profile ---------- */
function vProfile(){$("m").innerHTML=appBanner+`<div class="card"><h2>Finish your profile</h2><p class="mu">Your alias, state of origin and prediction appear publicly on the Prediction Wall. Your email and phone are never shown.</p>
 <label>Alias * (3-20 letters, numbers, . or _)</label><input id="al" maxlength="20"><label>Full name (optional)</label><input id="fn"><label>Phone (optional, for prizes, never shown)</label><input id="ph" type="tel">
 <label>Are you Nigerian or foreign? *</label><select id="nat" data-ch="nat"><option value="nigerian">Nigerian</option><option value="foreign">Foreign</option></select>
 <select id="so" style="margin-top:6px"><option value="">State of origin…</option>${S.map(s=>`<option>${s.n}</option>`).join("")}</select><input id="co" placeholder="Your country" hidden style="margin-top:6px">
 <label>Where are you based now? * (not shown publicly)</label><input id="bi" placeholder="e.g. Abuja or London, UK">
 <label>Link to your social media page *</label><input id="sl" placeholder="instagram.com/yourname">
 <label style="display:flex;gap:8px;align-items:flex-start;color:var(--ink)"><input type="checkbox" id="cb" style="margin-top:4px"><span>I have read the <a href="https://www.versecitytech.city/privacy/privacy-naijalife.html" target="_blank" rel="noopener">Privacy Policy</a> and agree that Predict Nigeria uses my details as it describes. One account per person.</span></label>
 <div class="err" id="er"></div><button class="btn" data-a="saveprof">Save and continue</button></div>`}
A.saveprof=async()=>{const v=id=>$(id).value.trim(),f={alias:v("al"),fullName:v("fn"),phone:v("ph"),nat:v("nat"),state:v("so"),country:v("co"),based:v("bi"),link:cleanLink(v("sl"))};
 const bad=m=>{$("er").textContent=m};
 if(!/^[A-Za-z0-9_.]{3,20}$/.test(f.alias))return bad("Alias must be 3 to 20 letters, numbers, dots or underscores.");
 if(f.phone&&f.phone.replace(/\D/g,"").length<10)return bad("That phone number looks too short.");
 if(f.nat=="nigerian"&&!f.state)return bad("Choose your state of origin.");if(f.nat=="foreign"&&f.country.length<2)return bad("Type your country.");
 if(f.nat=="foreign"&&/^nigeria$/i.test(f.country))return bad("Choose Nigerian if you are Nigerian.");
 if(f.based.length<2)return bad("Tell us where you are based now.");if(!f.link)return bad("Paste the link to your social media page.");if(!$("cb").checked)return bad("Please accept the Privacy Policy to continue.");
 try{const d={alias:f.alias,fullName:f.fullName,phone:f.phone,nationality:f.nat,originState:f.nat=="foreign"?"":f.state,country:f.nat=="foreign"?f.country:"",basedIn:f.based,socialLink:f.link,consent:true};
  await call("createProfile",d);const p=await getDoc(doc(db,P,"Users","Profiles",user.uid));prof=p.exists()?p.data():d;step=0;draw()}catch(x){bad(err(x))}};

/* ---------- state editor + submit ---------- */
let emode="pct";
const mkVotes=(v,s)=>({mode:"votes",pct:Object.fromEntries(Object.entries(v).map(([i,x])=>[i,x/s.p*100])),votes:v});
A.edit=d=>{const s=S.find(x=>x.s==d.s),k=picks[s.s];emode=k?k.mode:"pct";openEd(s,k)};
A.emode=d=>{emode=d.m;openEd(S.find(x=>x.s==d.s),null)};   // switching method clears the numbers, like the app
function openEd(s,k){const r=k?rank(k):[],main=C.filter(c=>c[3]).map(c=>c[0]),V=emode=="votes",vals=k&&k.mode==emode?(V?k.votes:k.pct):{};
 const rows=[0,1,2].map(i=>{const x=r[i];return[x?x[0]:(i==0?winner:main.filter(y=>y!=winner)[i-1]),x&&vals[x[0]]!=null?vals[x[0]]:""]});
 $("dlg").innerHTML=`<h3>${s.n}</h3><p class="mu">Population ${num(s.p)}. Choose how to call it. Either way every percentage is a share of the whole population. Your overall winner goes first and must be highest.</p>
 <div style="display:flex;gap:6px"><button class="btn ${V?"alt":""}" style="margin:0" data-a="emode" data-m="pct" data-s="${s.s}">Percentages</button><button class="btn ${V?"":"alt"}" style="margin:0" data-a="emode" data-m="votes" data-s="${s.s}">Votes</button></div>
 <p class="mu">${V?`Type how many votes each candidate gets. The total can't pass ${num(s.p)}.`:"Type the percentage each candidate gets. The total can be 100% or less."}</p>`+
 rows.map((x,i)=>`<div style="display:flex;gap:6px;margin-top:6px"><select id="c${i}" style="flex:2">${C.map(c=>`<option value="${c[0]}" ${c[0]==x[0]?"selected":""}>${c[1]}</option>`).join("")}</select><input id="p${i}" type="number" min="0" ${V?`max="${s.p}" step="1" placeholder="votes"`:`max="100" step="0.1" placeholder="%"`} value="${x[1]}" style="flex:1"></div>`).join("")+
 `<div class="mu" id="lv"></div><div class="err" id="de"></div><button class="btn" data-a="savest" data-s="${s.s}">Save state</button><button class="btn alt" data-a="saveall" data-s="${s.s}">Save and use for all uncalled states</button><button class="btn alt" data-a="close">Cancel</button>`;
 if(!$("dlg").open)$("dlg").showModal()}
A.close=()=>$("dlg").close();
function readState(s){const V=emode=="votes",v={};for(let i=0;i<3;i++){const id=$("c"+i).value,x=parseFloat($("p"+i).value),n=V?Math.floor(x):Math.round(x*100)/100;if(!(n>0))continue;if(v[id])throw Error("A candidate is listed twice.");v[id]=n}
 const r=Object.entries(v).sort((a,b)=>b[1]-a[1]),tot=r.reduce((a,x)=>a+x[1],0);if(!r.length)throw Error("Enter a number for at least one candidate.");
 if(V?tot>s.p:tot>100.0001)throw Error(V?`The total (${num(tot)}) is more than the most votes possible in ${s.n} (${num(s.p)}).`:"Percentages can't add up to more than 100%.");
 if(r.length>1&&r[0][1]==r[1][1])throw Error("Two candidates tie for first. Change a number.");
 if(r[0][0]!==winner)throw Error(cn(winner)+" must have the highest number, because you picked them to win.");
 return V?mkVotes(v,s):{mode:"pct",pct:v}}
A.savest=d=>{try{picks[d.s]=readState(S.find(x=>x.s==d.s));save();A.close();draw()}catch(x){$("de").textContent=err(x)}};
A.saveall=d=>{try{const s0=S.find(x=>x.s==d.s),k=readState(s0);S.forEach(s=>{if(s.s==s0.s)picks[s.s]=k;else if(!picks[s.s])picks[s.s]=k.mode=="votes"?mkVotes(Object.fromEntries(Object.entries(k.votes).map(([i,x])=>[i,Math.floor(x/s0.p*s.p)])),s):JSON.parse(JSON.stringify(k))});save();A.close();draw()}catch(x){$("de").textContent=err(x)}};
A.review=()=>{const miss=S.filter(s=>!picks[s.s]);if(miss.length)return $("er").textContent=`You have called ${37-miss.length} of 37. Still to call: ${miss.map(s=>s.n).join(", ")}.`;
 const t=tally(),pre=t.w&&t.w!==winner?`<p class="err">Your state numbers make ${cn(t.w)} the national winner, but you picked ${cn(winner)} overall.</p>`:"";
 $("dlg").innerHTML=`<h3>Post your prediction publicly?</h3>${pre}<p>Shown on the Prediction Wall: your alias (${esc(prof.alias)}), your state of origin, your overall winner and, for each state, how many people the winner gets and the lead. Your email and phone are never shown. You can update until predictions close.</p>
 <label>Outside this election, who would you really have wanted to win? (optional, private, earns no points)</label><input id="hp" list="cl" maxlength="60" value="${esc(mineE?.heartPick||"")}"><datalist id="cl">${C.map(c=>`<option value="${c[1]}">`).join("")}</datalist>
 <label style="display:flex;gap:8px;color:var(--ink)"><input type="checkbox" id="sh" ${prof.shareSocial?"checked":""}> Show my social media link on the Prediction Wall</label>
 <div class="err" id="de"></div><button class="btn" data-a="send">I agree, submit</button><button class="btn alt" data-a="close">Cancel</button>`;$("dlg").showModal()};
A.send=async b=>{const hp=$("hp").value.trim(),share=$("sh").checked;
 try{const r=await call("submitPrediction",{winnerId:winner,states:picks,heartPick:hp,share}),serial=r.serial;prof.shareSocial=share;
  localStorage.removeItem(dk());A.close();mineE={serial,winnerId:winner,heartPick:hp};step=-1;want=false;flash=`Submitted! Your prediction number is ${ser(serial)} and it is now on the Prediction Wall. You can update it until predictions close.`;tab="wall";draw()}
 catch(x){$("de").textContent=x.code==="functions/failed-precondition"?"Predictions are closed, so your entry was not saved.":err(x)}};

/* ---------- wall ---------- */
function vWall(){$("m").innerHTML=(flash?`<div class="card ok"><b>${esc(flash)}</b></div>`:"")+appBanner+`<div class="card"><div class="big" id="tn">…</div><span id="tt" class="mu">predictions made in total</span></div><p class="mu">100 predictions picked at random, the same 100 for everyone. Tap one to see its state-by-state calls.</p><div id="wl"></div>`;flash="";
 statsDoc().then(d=>{$("tn").textContent=num(Math.max(0,d?.total||0))});
 unsub.push(onSnapshot(query(collection(db,P,"Wall",PID),orderBy("bucket"),limit(100)),s=>{const mine=user?.uid;$("wl").innerHTML=s.docs.length?s.docs.map(d=>{const r=d.data();return`<div class="card" data-a="calls" data-u="${d.id}" style="cursor:pointer"><span class="tag">${r.serial?ser(r.serial):""}${d.id==mine?" · you":""}</span><div style="display:flex;justify-content:space-between"><b>${esc(r.alias)}</b><span class="mu">${esc(r.originState)}</span></div><div style="color:var(--g);font-weight:700">Picks ${esc(cn(r.winnerId))}${r.natMargin>0?" · margin "+pt(r.natMargin)+" pts":""}</div>${r.social?`<a href="${esc(r.social)}" target="_blank" rel="noopener nofollow">View social profile</a>`:""}<div class="mu">Tap to see the state-by-state calls</div><pre hidden></pre></div>`}).join(""):`<div class="card">Nobody has shared a prediction yet. Be the first.</div>`},e=>{$("wl").innerHTML=`<div class="card err">Couldn't load the wall. ${esc(err(e))}</div>`}))}
A.calls=async(d,el)=>{const pre=el.querySelector("pre");if(!pre.hidden){pre.hidden=true;return}pre.hidden=false;if(pre.textContent)return;pre.textContent="Loading…";
 try{const c=(await getDoc(doc(db,P,"Wall",PID,d.u,"Calls","all"))).data()?.calls||{};pre.textContent=Z.map((z,zi)=>z.toUpperCase()+"\n"+S.filter(s=>s.z==zi).map(s=>{const x=c[s.s];return x?`${s.n}: ${cp(x.w)} ${num(x.v)} of ${num(s.p)} people, ahead by ${num(x.mv)}`:`${s.n}: not called`}).join("\n")).join("\n\n")}catch(e){pre.textContent="Couldn't load the calls."}};

/* ---------- home / sponsors / profile ---------- */
function vHome(){const t=[["Elections","🗳️","tab"],["Sports","⚽","soon"],["Economy","📈","soon"],["More","➕","soon"]];
 $("m").innerHTML=`<div style="background:var(--gd);color:#fff;border-radius:16px;padding:22px 18px;margin-bottom:12px"><div style="font:800 1.7rem/1.2 system-ui">Predict, Play<br>and Win</div><p style="opacity:.9;margin:8px 0 0">Make your predictions on elections, sports, economy and more.</p></div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">${t.map(([l,i,a])=>`<div class="card" style="text-align:center;margin:0;padding:12px 4px;cursor:pointer" data-a="${a}" data-k="predict"><div style="font-size:1.6rem">${i}</div><div class="mu">${l}</div></div>`).join("")}</div>
 <h2>${ended()?"Ended":"Active"} Predictions</h2><div class="card" style="cursor:pointer" data-a="tab" data-k="predict"><span class="tag">Election</span><h3 style="margin:.3em 0">Nigeria Presidential General Election 2027</h3><div class="mu">Pick the winner and call every state and the FCT.</div><div style="margin-top:8px">${status()} <span class="tag" id="ht"></span></div></div>
 <h2>Upcoming Predictions</h2><div class="card"><b>AFCON 2027</b><div class="mu">Pick the winner, runner-up and top scorer. Coming soon in the Predict Nigeria app.</div></div>`;
 statsDoc().then(d=>{if($("ht")&&d)$("ht").textContent=num(Math.max(0,d.total||0))+" predictions made"})}
async function vSponsors(){const lk=u=>/^https?:\/\//.test(u||"")?esc(u):"",btn="display:block;text-align:center;text-decoration:none";
 const bank=CFG.bank&&CFG.bank.number?`<div class="card" style="margin:8px 0;background:var(--bg)"><div class="mu">Bank</div><b>${esc(CFG.bank.name)}</b><div>${esc(CFG.bank.account)}</div><div style="font:800 1.4rem system-ui">${esc(CFG.bank.number)}</div></div>`:"";
 const pay=user?`<label>Sponsor name *</label><input id="sn" maxlength="60" placeholder="Your name or company"><label>What is the sponsorship about? *</label><input id="sa" maxlength="200"><label>What is the cash for? (optional, e.g. 1st place)</label><input id="sz" maxlength="80">
  <label>Amount in naira * (minimum ₦1,000)</label><input id="sm" type="number" min="1000" step="500" inputmode="numeric" placeholder="e.g. 50000"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${[5000,10000,50000,100000].map(n=>`<button class="tag" data-a="amt" data-n="${n}" style="border:0;cursor:pointer">₦${num(n)}</button>`).join("")}</div>
  <label>Link to your social media page (optional)</label><input id="ss"><label>Link about your company (optional)</label><input id="sc"><div class="err" id="er"></div><button class="btn" data-a="pay">Pay with Paystack</button><p class="mu">You will be taken to Paystack's secure page. We never see your card details.</p>`
  :`<p>Sign in with Google to pay online.</p><div class="err" id="er"></div><button class="btn" data-a="google">Continue with Google</button>`;
 $("m").innerHTML=(payMsg?`<div class="card ok"><b>${esc(payMsg)}</b></div>`:"")+`<div class="card"><h2>Sponsor a prize</h2><p class="mu">Predict Nigeria is free to enter. Prizes come from sponsors, as cash or as products. Choose how you want to back a prize.</p></div>
 <div class="card"><b>Option 1 · Pay online with Paystack</b><p class="mu">Card, bank transfer or USSD. Your sponsorship is recorded as soon as the payment succeeds, then appears on this page after a quick review.</p>${pay}</div>
 <div class="card"><b>Option 2 · Pay by bank transfer through WhatsApp</b><p class="mu">Message us and we send you our account details${CFG.bank&&CFG.bank.number?" (also below)":""}. Then send us your proof of payment. Giving products instead of cash? Use this option too.</p>${bank}<a class="btn alt" style="${btn}" target="_blank" rel="noopener" href="https://wa.me/${CFG.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20sponsor%20a%20prize%20on%20Predict%20Nigeria.">WhatsApp us</a><a class="btn alt" style="${btn}" href="mailto:${CFG.email}?subject=Sponsorship%20enquiry%3A%20Predict%20Nigeria">Email us</a></div><div id="sp">Loading…</div>`;
 try{const L=(await getDocs(query(collection(db,P,"Sponsors",PID),where("active","==",true)))).docs.map(d=>d.data()).sort((a,b)=>(a.order||0)-(b.order||0)),isC=x=>(x.type||(x.amountNaira>0?"cash":"product"))=="cash",cash=L.filter(isC),prod=L.filter(x=>!isC(x));
  const card=x=>`<div class="card"><div style="display:flex;gap:10px"><div style="width:48px;height:48px;border-radius:50%;background:${isC(x)?"var(--g)":"var(--pu)"};color:#fff;display:grid;place-items:center;font:800 1.3rem system-ui">${esc((x.name||"?")[0].toUpperCase())}</div><div style="flex:1"><span class="tag">${isC(x)?"CASH":"PRODUCT"}</span><div><b>${esc(x.name)}</b></div><div>${esc(x.about||"")}</div>${x.prize?`<b>${isC(x)?"For":"Gives"}: ${esc(x.prize)}</b>`:""}</div>${isC(x)&&x.amountNaira?`<b style="color:var(--g)">₦${num(x.amountNaira)}</b>`:""}</div>${lk(x.socialLink)?`<a href="${lk(x.socialLink)}" target="_blank" rel="noopener nofollow">Social page</a> `:""}${lk(x.companyLink)?`<a href="${lk(x.companyLink)}" target="_blank" rel="noopener nofollow">About the company</a>`:""}</div>`;
  $("sp").innerHTML=L.length?`<div class="card" style="display:flex;gap:16px"><div><div class="mu">Total cash sponsored</div><div class="big" style="font-size:1.6rem">₦${num(cash.reduce((a,x)=>a+(x.amountNaira||0),0))}</div><div class="mu">from ${cash.length} sponsor${cash.length==1?"":"s"}</div></div><div><div class="mu">Product sponsors</div><div class="big" style="font-size:1.6rem;color:var(--pu)">${prod.length}</div></div></div>`+(cash.length?`<div class="zone">Cash sponsors</div>${cash.map(card).join("")}`:"")+(prod.length?`<div class="zone">Product sponsors</div>${prod.map(card).join("")}`:""):`<div class="card">No sponsors yet. Be the first name here.</div>`}catch(e){$("sp").innerHTML=`<div class="card err">Couldn't load the sponsors.</div>`}}
function vMe(){if(!user)return $("m").innerHTML=`<div class="card"><h2>Your profile</h2><p>You are not signed in.</p><button class="btn" data-a="signin">Sign in with Google</button></div>`;
 if(!prof)return $("m").innerHTML=`<div class="card"><h2>Your profile</h2><p>Signed in as ${esc(user.email)}. Your profile is not complete.</p><button class="btn" data-a="signin">Complete my profile</button><button class="btn alt" data-a="out">Sign out</button></div>`;
 const f=prof.nationality=="foreign";$("m").innerHTML=`<div class="card"><h2>${esc(prof.alias)}</h2><div class="mu">${esc(user.email)}${prof.originState?" · "+esc(prof.originState):""}${f?" · Foreign · "+esc(prof.country):""}</div></div>
 <div class="card"><b>Your details</b><label>Nigerian or foreign?</label><select id="nat" data-ch="nat"><option value="nigerian" ${f?"":"selected"}>Nigerian</option><option value="foreign" ${f?"selected":""}>Foreign</option></select>
 <select id="so" style="margin-top:6px" ${f?"hidden":""}><option value="">State of origin…</option>${S.map(x=>`<option ${x.n==prof.originState?"selected":""}>${x.n}</option>`).join("")}</select><input id="co" placeholder="Your country" value="${esc(prof.country||"")}" ${f?"":"hidden"} style="margin-top:6px">
 <label>Where are you based now? (not shown publicly)</label><input id="bi" value="${esc(prof.basedIn||"")}"><label>Social media link</label><input id="sl" value="${esc(prof.socialLink||"")}">
 <p class="mu">Whether your link shows on the Wall is asked each time you submit.</p><div class="err" id="er"></div><button class="btn" data-a="savedet">Save my details</button></div>
 <div class="card"><b>Prediction history</b><p>${mineE?`${ser(mineE.serial)} · you picked ${esc(cn(mineE.winnerId))}`:"No prediction yet."}</p><button class="btn alt" data-a="tab" data-k="predict">View prediction</button></div>
 <a class="btn alt" style="display:block;text-align:center;text-decoration:none" href="https://www.versecitytech.city/privacy/privacy-naijalife.html" target="_blank" rel="noopener">Privacy Policy</a><button class="btn alt" data-a="out">Sign out</button>`}
A.amt=d=>{$("sm").value=d.n};
A.pay=async(d,b)=>{const er=$("er"),v=id=>$(id).value.trim(),amt=Math.floor(Number(v("sm")));er.textContent="";
 if(v("sn").length<2)return er.textContent="Enter the sponsor name.";if(v("sa").length<3)return er.textContent="Say what the sponsorship is about.";if(!(amt>=1000))return er.textContent="The minimum is ₦1,000.";
 b.disabled=true;b.textContent="Opening Paystack…";
 try{const r=await call("startSponsorship",{name:v("sn"),about:v("sa"),prize:v("sz"),amountNaira:amt,socialLink:v("ss"),companyLink:v("sc")});location.href=r.authorizationUrl}
 catch(x){er.textContent=err(x);b.disabled=false;b.textContent="Pay with Paystack"}};
A.savedet=async()=>{const v=id=>$(id).value.trim(),nat=v("nat"),st=v("so"),co=v("co"),bi=v("bi"),link=cleanLink(v("sl")),bad=m=>{$("er").textContent=m};
 if(nat=="nigerian"&&!st)return bad("Choose your state of origin.");if(nat=="foreign"&&(co.length<2||/^nigeria$/i.test(co)))return bad("Type the country you are from.");
 if(bi.length<2)return bad("Tell us where you are based now.");if(!link)return bad("Paste the link to your social media page.");
 try{await call("updateDetails",{alias:prof.alias,fullName:prof.fullName||"",phone:prof.phone||"",nationality:nat,originState:nat=="foreign"?"":st,country:nat=="foreign"?co:"",basedIn:bi,socialLink:link});
  const p=await getDoc(doc(db,P,"Users","Profiles",user.uid));if(p.exists())prof=p.data();flash="";$("er").className="ok";$("er").textContent="Details saved."}catch(x){bad(err(x))}};

/* ---------- leaderboard / rules ---------- */
function vBoard(){$("m").innerHTML=appBanner+`<h2>Leaderboard</h2><p class="mu">The top 50. It opens after the official result is declared and scored.</p><div id="lb"></div>`;
 unsub.push(onSnapshot(query(collection(db,P,"Leaderboard",PID),orderBy("rankKey","desc"),limit(50)),s=>{$("lb").innerHTML=pred?.published&&s.docs.length?s.docs.map((d,i)=>{const r=d.data();return`<div class="row" style="cursor:default"><div><b>${i+1}. ${esc(r.alias)}</b><div class="mu">${r.serial?ser(r.serial)+" · ":""}${esc(r.originState)} · ${r.statesCorrect} states right</div></div><b style="color:var(--g)">${r.points} pts</b></div>`}).join(""):`<div class="card">The leaderboard opens after the official result is declared and scored.</div>`},()=>{$("lb").innerHTML=`<div class="card err">Couldn't load the leaderboard.</div>`}))}
function vRules(){$("m").innerHTML=appBanner+[["How it works","Sign in with your Google account, pick the overall winner, then call every state and the FCT. A call is never just a name: you also say by how much. After INEC declares the result, the app scores you. It is free to play and prizes come from sponsors."],
 ["Points (maximum 10,000)","1,000 for the right overall winner, plus up to 1,600 for how close your national margin is. For every state: 60 for the right winner, up to 100 for how close your number of people is, and up to 40 for how close your lead is. Closeness counts only when you picked the state's winner. Ties go to the earlier submission."],
 ["What is public","Your prediction number, alias, state of origin and prediction. Your social media link is shown only if you say yes when you submit. Email and phone are never shown."],
 ["One account per person","Anyone predicting with more than one account can lose the sponsors' reward, even if they win. Phone numbers and social links can be used by one account only."],
 ["Who wins the real election","The candidate with the most votes who also has 25% of the votes cast in at least 24 of the 36 states (the FCT is not counted for the 25% test). Otherwise a run-off follows."],
 ["Other predictions","Sports, the economy and more are in the Predict Nigeria app. Sponsors and prize details are in the app too."]].map(([t,b])=>`<div class="card"><b style="color:var(--g)">${t}</b><p>${b}</p></div>`).join("")}
draw();

/* ---------- installable web app (PWA) ---------- */
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
{const box=$("instBox"),txt=$("instTxt"),btn=$("instBtn"),standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;let ev=null;
 if(!standalone){
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();ev=e;txt.textContent="Install Predict Nigeria on your phone for quick access.";btn.hidden=false;box.hidden=false});
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)){txt.textContent="To install: tap the Share button, then \"Add to Home Screen\".";box.hidden=false}
  btn.addEventListener("click",async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;box.hidden=true});
  addEventListener("appinstalled",()=>{box.hidden=true})}}
