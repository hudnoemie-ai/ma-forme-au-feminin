// ───────── Actions ─────────
const lvUp=(xp,coins,up,title2)=>{if(up)UI.modal={t:'reward',xp,coins,up,title:title2||'Nouveau niveau !'}};
const setKind=k=>{const old=SP[petKind()].n.split(' ')[0];if(!S.pet.name||S.pet.name===old)S.pet.name=SP[k].n.split(' ')[0];S.pet.kind=k};
const A={
 refresh:()=>render(),
 setInten:t=>{S.inten=t.dataset.v;save();toast('Intensité : '+({douce:'Douce',tonique:'Tonique',intense:'Intense'})[S.inten]);render()},
 analyse:async t=>{const e=S.history.find(x=>x.id===t.dataset.v);if(!e||!(e.imgs||[]).length)return;const st=$('#ocrst'),set=x=>{const el=$('#ocrst');if(el)el.textContent=x};
  set('Chargement du lecteur… (la première fois, ça peut prendre un moment)');
  try{const txt=await ocrImages(e.imgs,p=>set('Lecture en cours… '+Math.round(p*100)+' %'));const r=parseWatch(txt),got=[];
   for(const k of['hr','hrmax','kcal','min']){if(r[k]&&(e[k]===''||e[k]==null||k==='min'&&false)){e[k]=r[k];got.push(k)}}
   if(r.steps&&e.d.slice(0,10)===todayK()&&r.steps>stepsToday()){setSteps(r.steps);got.push('steps')}save();toast(got.length?'Chiffres lus : '+got.map(k=>({hr:'FC',hrmax:'FC max',kcal:'kcal',min:'durée',steps:'pas'})[k]).join(', ')+'. Vérifie-les.':'Je n\'ai rien trouvé de net : saisis les chiffres à la main.');render()}
  catch(err){set('');toast(String(err&&err.message)==='offline'?'Pas de connexion : saisis les chiffres à la main.':'Lecture impossible sur cette image.')}},
 saveSteps:()=>{const v=parseInt(($('#stepsin')||{}).value,10);if(!(v>=0)){toast('Entre ton nombre de pas');return}const before=stepsToday();setSteps(v);UI.top=1;toast(`${v.toLocaleString('fr-FR')} pas : Popi ${speedTier()===2?'court':speedTier()===1?'trottine':'se promène'} !`);render()},
 beatBoss:()=>{if(!atCastle()||challenge().p<1)return;const reg=curReg();S.trip.beaten.push(regIdx());S.trip.pos=0;S.trip.shown=0;S.trip.since='';S.coins+=80;giveItems({food:3,water:3,toy:2});const up=gain(60,0,'boss vaincu');UI.modal={t:'reward',xp:60,coins:80,up,title:'Boss vaincu !',feel:'Popi repart vers '+curReg().n.toLowerCase()+'.'};save();render()},
 tab:t=>{S.tab=t.dataset.v;save();UI.top=1;render()},
 seg:t=>{S.seg=t.dataset.v;save();render()},
 pseg:t=>{S.pseg=t.dataset.v;save();render()},
 shift:t=>{S.shift=t.dataset.v;save();render()},
 quest:t=>{const id=t.dataset.v;if(S.quests.done.includes(id))return;const q=QUESTS.find(x=>x.id===id);S.quests.done.push(id);addKm(.5);giveItems({[q.r]:q.n});commitNeeds();const up=gain(q.xp,q.c,'+'+q.n+' '+RW[q.r].l+(q.n>1?'s':''));lvUp(q.xp,q.c,up,'Défi relevé !');render()},
 care:t=>{const k=t.dataset.v;commitNeeds();const n=S.needs;
  if(S.inv[k]<1){toast({food:'Plus de baies ! Fais un défi pour en gagner.',water:'Plus de gouttes ! Un défi, et c\'est reparti.',toy:'Plus de balles ! Fais un défi pour en gagner.'}[k]);return}
  S.inv[k]--;
  if(k==='food'){n.food=Math.min(100,n.food+34);n.joy=Math.min(100,n.joy+6);fx('food','mange','Miam miam, merci !')}
  else if(k==='water'){n.water=Math.min(100,n.water+40);fx('water','mange','Glou glou… ça fait du bien !')}
  else{n.joy=Math.min(100,n.joy+36);n.food=Math.max(0,n.food-4);fx('toy','content','Youpi, on joue !')}
  save();render()},
 petPopi:()=>{commitNeeds();if(Date.now()-(UI.lastPet||0)>20000){S.needs.joy=Math.min(100,S.needs.joy+2);UI.lastPet=Date.now();save()}
  fx('love','content',['Hihi, ça chatouille !','Câlin !','Je t\'aime bien, toi.'][Date.now()%3]);render()},
 rest:()=>{S.rest=S.rest===todayK()?'':todayK();save();render()},
 openEx:t=>{UI.sheet={t:'ex',id:t.dataset.v};render();const s=$('#sheet');if(s)s.scrollTop=0},
 openProg:t=>{UI.sheet={t:'prog',id:t.dataset.v};render()},
 closeSheet:()=>{UI.sheet=null;render()},
 startProg:t=>{const p=PROGS.find(x=>x.id===t.dataset.p),s=p.s[+t.dataset.s];startRun(s.n,s.i.map(([id,sets,reps])=>({id,sets,reps})))},
 editProg:t=>{const p=PROGS.find(x=>x.id===t.dataset.p),s=p.s[+t.dataset.s];S.draft={name:s.n,items:s.i.map(([id,sets,reps])=>({id,sets,reps}))};S.tab='seances';S.seg='comp';UI.sheet=null;save();UI.top=1;render()},
 pack:t=>{UI.packs=UI.packs||[];tgl(UI.packs,t.dataset.v);render()},
 fill:()=>{fillZones(UI.packs||[]);UI.packs=[];render();toast('Séance remplie')},
 add:t=>{const e=EX[t.dataset.v];if(!inDraft(e.id))S.draft.items.push({id:e.id,sets:e.sets,reps:e.reps});save();if(!t.dataset.keep){UI.sheet=null;toast('Ajouté à ta séance')}render()},
 addSheet:()=>{UI.sheet={t:'add'};render()},
 rm:t=>{S.draft.items.splice(+t.dataset.i,1);save();render()},
 mv:t=>{const i=+t.dataset.i;if(i>0){const a=S.draft.items;[a[i-1],a[i]]=[a[i],a[i-1]]}save();render()},
 sets:t=>{const it=S.draft.items[+t.dataset.i];it.sets=Math.max(1,Math.min(6,it.sets+ +t.dataset.d));save();render()},
 reps:t=>{const it=S.draft.items[+t.dataset.i];it.reps=Math.max(1,Math.min(1800,it.reps+ +t.dataset.d));save();render()},
 startDraft:()=>startRun(S.draft.name||'Ma séance',S.draft.items.map(i=>({...i})),S.draft.target),
 saveDraft:()=>{S.saved=S.saved.filter(x=>x.name!==S.draft.name);S.saved.push({name:S.draft.name,items:S.draft.items.map(i=>({...i}))});save();toast('Séance sauvegardée');render()},
 savedSheet:()=>{UI.sheet={t:'saved'};render()},
 loadSaved:t=>{const x=S.saved[+t.dataset.i];S.draft={name:x.name,items:x.items.map(i=>({...i}))};UI.sheet=null;save();render()},
 delSaved:t=>{S.saved.splice(+t.dataset.i,1);save();render()},
 filterSheet:()=>{UI.sheet={t:'filters'};render()},
 setF:t=>{const k=t.dataset.k,v=t.dataset.v;S.f[k]=(k==='niv'||k==='sore')?+v:v;save();render()},
 noEq:()=>{S.f.noEq=!S.f.noEq;save();render()},
 eqSel:t=>{tgl(S.f.eqSel,t.dataset.v);save();render()},
 hideCare:()=>{S.f.hideCare=!S.f.hideCare;save();render()},
 resetF:()=>{S.f={q:'',zone:'all',coll:'all',lieu:'any',eqSel:[],noEq:false,mine:false,goal:'any',niv:0,sore:0,hideCare:false};save();render()},
 zone:t=>{S.f.zone=t.dataset.v;save();render()},
 coll:t=>{S.f.coll=t.dataset.v;save();render()},
 mine:()=>{S.f.mine=!S.f.mine;save();render()},
 pcat:t=>{S.pcat=t.dataset.v;save();render()},
 pg:t=>{tgl(S.goalsel,t.dataset.v);save();render()},
 pe:t=>{tgl(S.eq,t.dataset.v);save();render()},
 pc:t=>{tgl(S.care,t.dataset.v);save();render()},
 lieu:t=>{S.lieu=t.dataset.v;save();render()},
 pw:t=>{S.perWeek=Math.max(1,Math.min(6,S.perWeek+ +t.dataset.d));save();render()},
 inten:t=>{S.inten=t.dataset.v;save();render()},
 eqAll:()=>{S.eq=[...EQUIP];save();render()},
 eqNone:()=>{S.eq=[];save();render()},
 onb:()=>{UI.onb=true;render()},
 onbDone:()=>{UI.onb=false;save();render()},
 calm:()=>{S.calm=!S.calm;save();render()},
 // pièces
 roomTab:t=>{UI.rv=t.dataset.v==='fete'?'fete':+t.dataset.v;render()},
 petSheet:()=>{UI.sheet={t:'pets'};render()},
 pickPet:t=>{setKind(t.dataset.v);save();render()},
 buyPet:t=>{const k=t.dataset.v,sp=SP[k];if(!sp||S.pet.have.includes(k)||S.coins<sp.p)return;S.coins-=sp.p;S.pet.have.push(k);setKind(k);save();toast(sp.n+' rejoint ton aventure !');render()},
 wear:t=>{S.pet.outfit=t.dataset.v;save();render()},
 buyOut:t=>{const k=t.dataset.v,o=OUTSE[k];if(!o||!inSeason(SEAS.find(x=>x.id===o.se))||S.pet.outs.includes(k)||S.coins<o.p)return;S.coins-=o.p;S.pet.outs.push(k);S.pet.outfit=k;save();toast(OUTFITS[k].n+' : adopté !');render()},
 buyItem:t=>{const it=IT[t.dataset.v];if(!it||S.owned.includes(it.id)||S.coins<it.p||lvl(S.xp).l<it.l)return;if(it.se&&!inSeason(SEAS.find(x=>x.id===it.se)))return;S.coins-=it.p;S.owned.push(it.id);commitNeeds();S.needs.joy=Math.min(100,S.needs.joy+5);save();toast(it.n+' posé dans la pièce');render()},
 pickVar:t=>{S.var[t.dataset.v]=+t.dataset.i;save();render()},
 nextRoom:()=>{if(evolve()){UI.rv=S.room.cur;UI.modal={t:'evolve'};render()}},
 claimBoss:()=>{if(bossHp()<=0&&!S.week.claimed){S.week.claimed=true;S.coins+=80;giveItems({food:3,water:3,toy:2});save();toast('Butin récupéré : +80 étoiles et des cadeaux pour Popi');render()}},
 // mesures
 measureSheet:()=>{UI.sheet={t:'measure'};render()},
 howSheet:()=>{UI.sheet={t:'how'};render()},
 saveMeasure:()=>{const last=S.measures.at(-1)||{},m={d:iso(new Date())};let any=false;for(const k of['taille','hanches','poitrine','bras','cuisse']){const v=parseFloat($('#m_'+k).value);m[k]=isNaN(v)?(last[k]??null):v;if(!isNaN(v))any=true}
  if(!any){toast('Entre au moins une mesure');return}S.measures.push(m);UI.sheet=null;const up=gain(15,6,'relevé enregistré');lvUp(15,6,up);render()},
 // séance
 prepChk:t=>{const r=UI.run,k=t.dataset.v;r.chk[k]=!r.chk[k];render()},
 prepGo:()=>{UI.run.ph='warm';UI.run.t0=Date.now();try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission()}catch(e){}render()},
 warmGo:()=>{UI.run.ph='work';if(!UI.run.items.length)UI.sheet={t:'runpick',mode:'end'};render()},
 setTarget:t=>{UI.run.target=+t.dataset.v;render()},
 runOpen:t=>{UI.sheet={t:'runpick',mode:t.dataset.m};render();const s=$('#sheet');if(s)s.scrollTop=0},
 runZone:t=>{UI.rz=t.dataset.v;render()},
 runPick:t=>{const r=UI.run,e=EX[t.dataset.v],it={id:e.id,sets:e.sets,reps:e.reps},mo=UI.sheet.mode;UI.sheet=null;clearTm();
  if(mo==='swap'&&r.items[r.i]){r.items[r.i]=it;r.s=1;r.timing=false;r.ph='work'}
  else if(mo==='now'&&r.items[r.i]){r.items.splice(r.i+1,0,it);goIdx(r.i+1)}
  else if(mo==='add'&&r.items.length&&r.ph!=='end'){r.items.push(it);toast('Ajouté à la suite')}
  else{r.items.push(it);goIdx(r.items.length-1)}
  render()},
 skipEx:()=>{const r=UI.run;clearTm();r.timing=false;if(r.i>=r.items.length-1){r.ph='end'}else goIdx(r.i+1);render()},
 jumpTo:t=>{goIdx(+t.dataset.i);render()},
 runRm:t=>{const r=UI.run,i=+t.dataset.i;if(i>r.i)r.items.splice(i,1);render()},
 runSets:t=>{const r=UI.run,it=r.items[r.i];it.sets=Math.max(r.s,Math.min(8,it.sets+ +t.dataset.d));render()},
 endRun:()=>finishRun(false),
 startFree:()=>startRun('Séance libre',[],0),
 fitDraft:()=>{fitDraft(S.draft.target||30);render();toast('Séance adaptée à '+(S.draft.target||30)+' min')},
 setDTarget:t=>{S.draft.target=+t.dataset.v;save();render()},
 setDone:()=>setDone(),
 tstart:()=>startTimed(),
 skipRest:()=>afterRest(),
 demoFinish:()=>finishRun(true),
 quitRun:()=>{clearTm();clearInterval(UI.ck);UI.run=null;render()},
 wstep:t=>{const id=t.dataset.id,w=Math.max(0,(S.weights[id]??5)+ +t.dataset.d);S.weights[id]=w;save();render()},
 // rapports
 openRep:t=>{UI.report={id:t.dataset.v,fresh:false};render();const m=$('.repscr main');if(m)m.scrollTop=0},
 feelRep:t=>{const e=S.history.find(x=>x.id===UI.report.id);if(e){e.feel=t.dataset.v;save();render()}},
 repDone:()=>{const f=UI.report&&UI.report.fresh;UI.report=null;if(f)S.tab='home';save();UI.top=1;render()},
 delRep:t=>{const i=S.history.findIndex(x=>x.id===t.dataset.v);if(i>=0){(S.history[i].imgs||[]).forEach(id=>IDB.del(id));S.history.splice(i,1);save()}UI.report=null;render()},
 viewImg:t=>{UI.view=t.dataset.v;render()},
 closeImg:()=>{UI.view=null;render()},
 delImg:(t,ev)=>{ev.stopPropagation();const e=S.history.find(x=>x.id===t.dataset.r);if(e){e.imgs=(e.imgs||[]).filter(i=>i!==t.dataset.v);IDB.del(t.dataset.v);save();render()}},
 wex:t=>{UI.wex=t.dataset.v;render()},
 // création du profil
 wizNext:()=>{const st=S.obs||0;
  if(st===1&&!(S.name||'').trim()){toast('Dis-moi d\'abord ton prénom');return}
  if(st>=WZ-1){S.onboarded=true;S.obs=0;S.needs.t=Date.now();S.gift=todayK();if(S.waist0){S.measures.push({d:iso(new Date()),taille:S.waist0})}delete S.waist0;if(!(S.pet.name||'').trim())S.pet.name='Popi';save();render();return}
  S.obs=st+1;save();render()},
 wizBack:()=>{S.obs=Math.max(0,(S.obs||0)-1);save();render()},
 // sauvegarde
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='popi-sauvegarde-'+todayK()+'.json';document.body.appendChild(a);a.click();a.remove();toast('Sauvegarde téléchargée')},
 askReset:()=>{UI.confirmReset=true;render()},
 noReset:()=>{UI.confirmReset=false;render()},
 resetAll:()=>{try{localStorage.removeItem(KEY)}catch(e){}S=defaults();UI.confirmReset=false;UI.report=null;UI.rv=null;save();render()},
 // fenêtres
 feel:t=>{},
 closeModal:()=>{const ev=UI.modal&&UI.modal.t==='evolve';UI.modal=null;if(ev){S.tab='piece'}render()},
 ovClose:(t,ev)=>{if(ev.target===t){UI.sheet=null;render()}}
};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-act]');if(!t)return;const f=A[t.dataset.act];if(f)f(t,ev)});
document.addEventListener('input',ev=>{const t=ev.target,d=t.dataset||{};
 if(d.live){const num=t.type==='number',v=num?(t.value===''?'':parseFloat(t.value)):t.value;
  if(d.live==='rep'){const e=S.history.find(x=>x.id===d.id);if(e){e[d.f]=v;save()}}
  else if(d.live==='pname'){S.pet.name=v;save()}
  else{S[d.live]=v;save()}return}
 const k=d.bind;if(!k)return;const v=t.value;
 if(k==='pname'){S.pet.name=v;save();return}
 if(k==='q'){S.f.q=v;render();const el=$('#q');if(el){el.focus();el.setSelectionRange(v.length,v.length)}}else if(k==='dname'){S.draft.name=v;save()}});
document.addEventListener('change',async ev=>{const t=ev.target,d=t.dataset||{};
 if(d.imgadd){const e=S.history.find(x=>x.id===d.imgadd);if(!e)return;e.imgs=e.imgs||[];for(const f of t.files){try{const url=await shrinkImg(f),id=uid();await IDB.put(id,url);IMC[id]=url;e.imgs.push(id)}catch(err){toast('Image impossible à lire')}}save();render();return}
 if(d.import){const f=t.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!j||j.v!==1)throw 0;S=merge(defaults(),j);save();toast('Sauvegarde restaurée');render()}catch(e){toast('Fichier non reconnu')}return}
 const k=d.bind;if(!k||['q','dname','pname'].includes(k))return;S[k]=k==='name'?t.value:(t.value===''?'':parseFloat(t.value));save();render()});

// ───────── Rendu ─────────
const SCR=['#main','#sheet','.repscr main','.run main','.wiz'];
function render(){const app=$('#app'),st=$('#main')?$('#main').scrollTop:0,sv=SCR.map(q=>{const e=$(q);return e?e.scrollTop:0}),wy=window.scrollY;newDay();
 const body=({home,seances,exos,piece,profil}[S.tab]||home)();
 app.classList.toggle('calm',!!S.calm);
 app.innerHTML=`<main id="main">${body}</main>${nav()}${UI.sheet?sheetHTML():''}${UI.run?runHTML():''}${UI.report?reportHTML():''}${!S.onboarded?wizHTML():(UI.onb?equipHTML():'')}${UI.modal?modalHTML():''}${UI.view?`<div class="imgview" data-act="closeImg"><img data-img="${UI.view}" alt="Capture d'écran"></div>`:''}`;
 const top=UI.top;UI.top=0;const back=()=>{SCR.forEach((q,i)=>{const e=$(q);if(e&&!(top&&i===0))e.scrollTop=sv[i]});const m=$('#main');if(m)m.scrollTop=top?0:st;if(!top&&wy)window.scrollTo(0,wy)};back();requestAnimationFrame(back);startAnims();hydrateImgs();if(S.tab==='home')afterHome();try{syncWake()}catch(e){}
 if(UI.giftToast){UI.giftToast=false;toast(`Cadeau du jour : 1 baie et 1 goutte pour ${PN()}`)}}
document.addEventListener('visibilitychange',()=>{if(UI.run){if(!document.hidden){if(UI.tmTick)UI.tmTick();try{tickClock()}catch(e){}}syncWake();return}if(!document.hidden&&!UI.run&&!document.querySelector('input:focus,textarea:focus'))render()});
render();
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}

// expressions aléatoires : Popi change de tête de temps en temps (sans tout redessiner)
function randomFace(){const els=document.querySelectorAll('[data-face]');if(!els.length||UI.modal||UI.run||UI.report)return;
 const base=petMood();if(base!=='attend'&&base!=='content')return;if(UI.fx&&UI.fx.until>Date.now())return;
 const m=EXPR[Math.floor(Math.random()*EXPR.length)],look=m==='regard'?(Math.random()<.5?-4:4):0,mm=m==='regard'?'attend':m;
 els.forEach(el=>{el.innerHTML=faceInner(mm,look)});
 setTimeout(()=>{document.querySelectorAll('[data-face]').forEach(el=>{el.innerHTML=faceInner(petMood(),0)})},1800+Math.random()*600)}
(function loop(){setTimeout(()=>{randomFace();loop()},3500+Math.random()*3500)})();
