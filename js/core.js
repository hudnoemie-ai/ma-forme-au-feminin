const VERSION='0.18';
// ───────── Popi : état, niveaux, soins, boss ─────────
const LV=['Débutante','Motivée','Régulière','Tonique','Solide','Déterminée','Athlète','Reine de la salle','Légende'];
const QUESTS=[
 {id:'q1',t:'Boire un grand verre d’eau',xp:5,c:2,r:'water',n:1},
 {id:'q2',t:'Échauffement de 3 minutes',xp:15,c:5,r:'toy',n:1},
 {id:'q3',t:'Marcher 20 minutes',xp:20,c:8,r:'food',n:2},
 {id:'q4',t:'Étirer les avant-bras 1 minute',xp:10,c:4,r:'water',n:1},
 {id:'q5',t:'Boire 1,5 L d’eau dans la journée',xp:10,c:4,r:'water',n:2},
 {id:'q6',t:'10 squats ou 10 montées de chaise',xp:15,c:5,r:'food',n:1},
 {id:'q7',t:'5 minutes d’étirements',xp:15,c:5,r:'toy',n:1},
 {id:'q8',t:'Prendre les escaliers aujourd’hui',xp:10,c:4,r:'food',n:1}];
const RW={food:{l:'baie',ic:'berry'},water:{l:'goutte',ic:'drop'},toy:{l:'balle',ic:'ball'}};
const TIPS=["L'intensité, c'est toi qui la choisis : douce pour reprendre, intense quand tu es prête. Les courbatures ne prouvent pas qu'une séance était bonne.","Le ventre part avec la perte de gras globale : marche, sommeil et régularité comptent plus que les abdos.","Avant de soulever 30 kg : charge collée au corps, dos plat, pivote avec les pieds.","Étire tes avant-bras quelques fois par jour : c'est la meilleure prévention de la tendinite quand on visse.","Garde 2 à 3 répétitions en réserve : c'est suffisant pour progresser."];
const BOSS_HP=150;
const KEY='popi_v1';
const iso=d=>d.toISOString();
const daysAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
const todayK=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const weekKey=()=>{const d=weekStart();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// Départ à zéro : aucun niveau, aucune donnée d'exemple
function defaults(){return{v:1,name:'',height:'',weight:'',goalsel:['force','ventre','posture'],lieu:'both',eq:[],care:[],perWeek:2,shift:'matin',inten:'tonique',onboarded:false,obs:0,
 birth:'',trip:{pos:0,beaten:[],since:'',stepKm:{},mk:'',mp:0},steps:{},pet:{name:'Popi',kind:'popi',have:['popi','blob'],outfit:'',outs:[]},xp:0,coins:0,inv:{food:2,water:2,toy:1},needs:{food:75,water:75,joy:75,t:Date.now()},stage:1,
 room:{cur:1,done:[]},owned:[],var:{},quests:{d:todayK(),done:[]},rest:'',gift:'',week:{k:weekKey(),xp:0,claimed:false},
 measures:[],history:[],weights:{},wlog:{},draft:{name:'Ma séance',items:[]},saved:[],tab:'home',seg:'prog',pcat:'all',pseg:'rap',
 f:{q:'',zone:'all',coll:'all',lieu:'any',eqSel:[],noEq:false,mine:false,goal:'any',niv:0,sore:0,hideCare:false},calm:false}}
const merge=(d,s)=>{if(!s||typeof s!=='object')return d;for(const k of Object.keys(d)){if(!(k in s))continue;const a=d[k],b=s[k];d[k]=(a&&typeof a==='object'&&!Array.isArray(a)&&b&&typeof b==='object'&&!Array.isArray(b))?merge(a,b):b}for(const k of Object.keys(s))if(!(k in d))d[k]=s[k];return d};
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
S=merge(defaults(),S);
// v10 : deux héros au choix (Popi le chat rose, Bibou le blob), gratuits
if(!S.pet.v2){S.pet.v2=1;if(!S.pet.have.includes('popi'))S.pet.have.unshift('popi');if(!S.pet.have.includes('blob'))S.pet.have.push('blob');if(S.pet.kind==='blob'&&(S.pet.name||'Popi')==='Popi'&&S.onboarded)S.pet.name='Bibou'}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let UI={sheet:null,run:null,modal:null,report:null,fx:null};
const need=l=>100+60*(l-1);
function lvl(xp){let l=1;while(xp>=need(l)){xp-=need(l);l++}return{l,cur:xp,max:need(l)}}
const title=l=>LV[Math.min(l,LV.length)-1];
// jours / semaines qui changent + cadeau quotidien
function newDay(){let ch=false;if(S.quests.d!==todayK()){S.quests={d:todayK(),done:[]};ch=true}
 if(S.week.k!==weekKey()){S.week={k:weekKey(),xp:0,claimed:false};ch=true}
 if(S.onboarded&&S.gift!==todayK()){S.gift=todayK();S.inv.food=Math.min(9,S.inv.food+1);S.inv.water=Math.min(9,S.inv.water+1);ch=true;UI.giftToast=true}
 if(ch)save()}
// besoins : ils baissent doucement avec le temps, jamais de punition
const RATE={food:3.2,water:4.2,joy:2.6};
function needsNow(){const h=Math.max(0,(Date.now()-(S.needs.t||Date.now()))/36e5),o={};for(const k of['food','water','joy'])o[k]=Math.max(0,Math.min(100,S.needs[k]-RATE[k]*h));return o}
function commitNeeds(){const n=needsNow();S.needs={food:n.food,water:n.water,joy:n.joy,t:Date.now()}}
const isNight=()=>{const h=new Date().getHours();return h>=22||h<5};
function petMood(){if(UI.fx&&UI.fx.until>Date.now())return UI.fx.mood;if(S.rest===todayK()||isNight())return'dort';const n=needsNow();if(Math.min(n.food,n.water,n.joy)<22)return'triste';if(S.quests.done.length>=2||doneToday())return'content';return'attend'}
const doneToday=()=>S.history.some(x=>x.d.slice(0,10)===todayK());
function say(){const n=needsNow(),m=petMood(),nm=S.name||'toi';
 if(m==='dort')return S.rest===todayK()?'Zzz… jour de repos, on souffle.':'Zzz… bonne nuit.';
 if(n.food<22)return'J’ai un petit creux… une baie ?';if(n.water<22)return'Glou glou ? J’ai soif !';if(n.joy<22)return'On joue un peu ensemble ?';
 if(UI.fx&&UI.fx.until>Date.now()&&UI.fx.say)return UI.fx.say;
 if(doneToday())return`Bravo ${nm}, je suis fier de toi !`;
 if(weekCount()>=S.perWeek)return'Objectif de la semaine atteint, quelle championne !';
 return['On bouge un peu aujourd’hui ?',`Coucou ${nm} !`,'Je suis prêt quand tu l’es.','Une petite séance ?'][new Date().getHours()%4]}
// ───────── Outils ─────────
const $=s=>document.querySelector(s);
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;$('#app').appendChild(t);setTimeout(()=>t.remove(),2600)}
const weekCount=()=>S.history.filter(h=>new Date(h.d)>=weekStart()).length;
const fmtD=s=>new Date(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const minutes=items=>{let s=180;for(const[id,sets,reps]of items.map(i=>Array.isArray(i)?i:[i.id,i.sets,i.reps])){const e=EX[id];if(!e)continue;const w=e.timed?reps:reps*3+10;s+=sets*(w*(e.side&&!e.timed?2:1)+e.rest)}return Math.ceil(s/60)};
const avgSore=items=>{const a=items.map(i=>EX[Array.isArray(i)?i[0]:i.id]).filter(Boolean);if(!a.length)return 1;const m=a.reduce((x,e)=>x+e.sore,0)/a.length;return m<1.5?1:m<2.4?2:3};
const zChip=z=>`<span class="zic" style="--c:${ZONES[z].c}">${ic(ZONES[z].ic,26)}</span>`;
const doable=e=>e.eq.every(x=>S.eq.includes(x))&&(e.lieu==='both'||S.lieu==='both'||e.lieu===(S.lieu==='salle'?'salle':'maison'));
const progDoable=p=>p.s.every(se=>se.i.every(([id])=>EX[id]&&doable(EX[id])));
const progItems=p=>p.s.flatMap(s=>s.i);
const SINS=BOSSES.filter(x=>x.k==='sin');
const bossNow=()=>SINS[Math.abs(Math.floor((weekStart()-new Date('2026-01-05'))/6048e5))%SINS.length];
const bossHp=()=>Math.max(0,1-S.week.xp/BOSS_HP);
function gain(xp,coins,msg){const before=lvl(S.xp).l,bhp=bossHp();S.xp+=xp;S.coins+=coins;S.week.xp+=xp;const after=lvl(S.xp).l;if(bossHp()<bhp)UI.hit=Date.now()+700;save();toast(`+${xp} XP · +${coins} étoiles`+(msg?` · ${msg}`:''));return after>before?after:0}
const giveItems=(o)=>{for(const k of Object.keys(o))S.inv[k]=Math.min(99,(S.inv[k]||0)+o[k])};

// ───────── Pièces : progression ─────────
const roomOwned=id=>roomOf(id).items.filter(i=>S.owned.includes(i.id)).length;
const roomFull=id=>roomOwned(id)===roomOf(id).items.length;
const roomsOpen=()=>ROOMS.filter(r=>r.id===1||S.room.done.includes(r.id-1));
function evolve(){const cur=S.room.cur;if(!roomFull(cur)||S.room.done.includes(cur))return false;S.room.done.push(cur);S.stage=Math.min(4,1+S.room.done.length);const nx=ROOMS.find(r=>r.id===cur+1);if(nx)S.room.cur=nx.id;save();return true}

// ───────── Images (captures d'écran de la montre) : stockées dans IndexedDB ─────────
const IDB={db:null,open(){return this.db||(this.db=new Promise((ok,ko)=>{try{const r=indexedDB.open('popi-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('i');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}}))},
 async put(id,v){const d=await this.open();return new Promise((ok,ko)=>{const t=d.transaction('i','readwrite');t.objectStore('i').put(v,id);t.oncomplete=ok;t.onerror=()=>ko(t.error)})},
 async get(id){const d=await this.open();return new Promise((ok,ko)=>{const r=d.transaction('i').objectStore('i').get(id);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})},
 async del(id){const d=await this.open();return new Promise(ok=>{const t=d.transaction('i','readwrite');t.objectStore('i').delete(id);t.oncomplete=ok})}};
function shrinkImg(file,max=1100,q=.75){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q))};im.onerror=()=>ko(new Error('image'));im.src=u})}
const IMC={};
async function hydrateImgs(){for(const el of document.querySelectorAll('[data-img]')){const id=el.dataset.img;try{if(!IMC[id])IMC[id]=await IDB.get(id);if(IMC[id]){if(el.tagName==='IMG')el.src=IMC[id];else el.style.backgroundImage=`url(${IMC[id]})`}}catch(e){}}}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

// ───────── Statistiques ─────────
const histSets=h=>h.sets||0;
function weekBuckets(n=8){const out=[],w0=weekStart();for(let i=n-1;i>=0;i--){const a=new Date(w0);a.setDate(a.getDate()-7*i);const b=new Date(a);b.setDate(b.getDate()+7);const hs=S.history.filter(h=>{const d=new Date(h.d);return d>=a&&d<b});out.push({a,n:hs.length,min:hs.reduce((t,h)=>t+(h.min||0),0),kcal:hs.reduce((t,h)=>t+(+h.kcal||0),0)})}return out}
function streakWeeks(){const b=weekBuckets(26).reverse();let n=0;for(let i=0;i<b.length;i++){if(b[i].n>=S.perWeek)n++;else if(i>0)break;else if(b[i].n===0)continue;else break}return n}
