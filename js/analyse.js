// ───────── Lecture des captures de montre + conseils de progression ─────────
function loadTess(){return new Promise((ok,ko)=>{if(window.Tesseract)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>ko(new Error('offline'));document.head.appendChild(s)})}
async function ocrImages(ids,onP){await loadTess();const w=await Tesseract.createWorker('fra+eng',1,{logger:m=>{if(m.status==='recognizing text'&&onP)onP(m.progress)}});let t='';
 try{for(const id of ids){const url=IMC[id]||(IMC[id]=await IDB.get(id));if(!url)continue;t+='\n'+(await w.recognize(url)).data.text}}finally{await w.terminate()}return t}
// extrait FC moyenne / max, calories, durée d'un texte brut de montre
function parseWatch(raw){const t=(raw||'').replace(/\r/g,'').replace(/[Oo](?=\d)/g,'0'),L=t.toLowerCase(),out={};
 const num=(s,a,b)=>{const n=parseInt(s,10);return n>=a&&n<=b?n:null};
 let m=L.match(/(?:fc|fréq\w*|freq\w*|cardiaque|moy\w*|avg|average)[^\d\n]{0,28}(\d{2,3})(?=\s*(?:bpm|ppm|bat|$|\n|\s))/);
 const bpms=[...L.matchAll(/(\d{2,3})\s*(?:bpm|ppm|bat\/min)/g)].map(x=>+x[1]).filter(n=>n>=40&&n<=220);
 const mx=L.match(/max\w*[^\d:]{0,24}(\d{2,3})(?![:\d])/);
 if(mx&&num(mx[1],80,230))out.hrmax=+mx[1];
 const av=L.match(/(?:moy\w*|avg|average)[^\d:]{0,28}(\d{2,3})(?![:\d])/);
 if(av&&num(av[1],40,200))out.hr=+av[1];else if(m&&num(m[1],40,200))out.hr=+m[1];else if(bpms.length)out.hr=bpms[0];
 if(out.hrmax&&out.hr&&out.hrmax<out.hr)delete out.hrmax;
 if(!out.hrmax&&bpms.length>1){const mxv=Math.max(...bpms);if(mxv>(out.hr||0))out.hrmax=mxv}
 const k=L.match(/(?<![:\d])(\d{2,4})[ \t]*(?:kcal|cal\b)/)||L.match(/(?:calories|kcal|énergie)[^\d:]{0,20}(?<![:\d])(\d{2,4})(?![:\d])/);
 if(k&&num(k[1],10,2500))out.kcal=+k[1];
 const pm=L.match(/(?<![:\d])(\d{1,3}(?:[ \u00a0.,]\d{3})|\d{3,5})[ \t]*(?:pas|steps)\b/)||L.match(/(?:pas|steps)[ \t]*[:\n ]{1,3}(\d{1,3}(?:[ \u00a0.,]\d{3})|\d{3,5})(?![:\d])/);if(pm){const n=parseInt(pm[1].replace(/\D/g,''),10);if(n>=100&&n<=60000)out.steps=n}
 const d=L.match(/\b(\d{1,2}):(\d{2}):(\d{2})\b/);
 if(d)out.min=Math.max(1,Math.round(+d[1]*60+ +d[2]+ +d[3]/60));
 else{const d2=L.match(/(\d{1,3})\s*(?:min|minutes)\b/);if(d2&&num(d2[1],5,300))out.min=+d2[1]}
 return out}
const ageNow=()=>{const b=parseInt(S.birth,10);return b>1920&&b<=new Date().getFullYear()-10?new Date().getFullYear()-b:null};
const hrMaxEst=()=>{const a=ageNow();return a?Math.round(208-.7*a):190};
const avgN=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
// conseils pour UNE séance
function coach(e){const R={read:[],adjust:[],follow:[]},est=hrMaxEst(),hr=+e.hr||0,hist=S.history.filter(x=>x.id!==e.id&&x.d<=e.d).slice(0,3),pct=hr?hr/est:0;
 if(hr){const p=Math.round(pct*100);
  if(pct<.55)R.read.push(['Séance légère',`FC moyenne ${hr} bpm, soit environ ${p} % de ta FC max estimée (${est}). C'est doux : bien pour récupérer, un peu juste pour progresser.`]);
  else if(pct<.72)R.read.push(['Zone d\'endurance',`FC moyenne ${hr} bpm (≈ ${p} % de ta FC max estimée). C'est la zone où tu peux tenir longtemps et te sentir bien : très bon pour la régularité.`]);
  else if(pct<.85)R.read.push(['Zone soutenue',`FC moyenne ${hr} bpm (≈ ${p} % de ta FC max estimée). Tu as travaillé sérieusement : c'est efficace, mais pas à répéter tous les jours.`]);
  else R.read.push(['Très intense',`FC moyenne ${hr} bpm (≈ ${p} % de ta FC max estimée). C'est haut : prévois de la récupération.`]);
  if(!ageNow())R.read.push(['Précision',`Ta FC max est estimée à ${est} bpm. Ajoute ton année de naissance dans Progrès > Réglages pour un calcul plus juste.`])}
 else R.read.push(['Pas encore de chiffres','Ajoute ta fréquence cardiaque (ou une capture de ta montre, puis « Analyser ») pour avoir des conseils précis.']);
 if(e.kcal&&e.min)R.read.push(['Calories',`${e.kcal} kcal en ${e.min} min, soit environ ${Math.round(e.kcal/e.min)} kcal par minute. Les montres se trompent facilement de 20 %: compare tes séances entre elles, pas le chiffre brut.`]);
 // ajustements
 if(e.feel==='facile'||(hr&&pct<.55&&e.feel!=='dur')){R.adjust.push(['Monte d\'un cran',`Prochaine séance : +1 répétition ou +1 à 2 kg sur ce qui paraissait facile, ou repos réduit à 45 s entre les séries.`]);if(S.inten==='douce')R.adjust.push(['Intensité',`Passe en « Tonique » pour que les séances proposées montent un peu.`,{label:'Passer en Tonique',a:'setInten',v:'tonique'}])}
 else if(e.feel==='dur'||pct>=.85){R.adjust.push(['Allège un peu',`Garde la même charge, ou baisse de 10 %. Dors bien, bois, et fais une séance douce ou une marche le prochain jour.`]);if(S.inten==='intense')R.adjust.push(['Intensité',`Repasse en « Tonique » quelques séances.`,{label:'Passer en Tonique',a:'setInten',v:'tonique'}])}
 else R.adjust.push(['Garde le cap',`Même charges, vise 1 répétition de plus sur chaque série quand tu y arrives facilement.`]);
 // suivi
 const hh=hist.filter(x=>+x.hr);
 if(hr&&hh.length){const d=Math.round(hr-avgN(hh.map(x=>+x.hr)));R.follow.push(['Fréquence cardiaque',d<=-3?`${-d} bpm de moins que tes dernières séances pour un effort comparable : c'est bon signe, ton cœur s'adapte.`:d>=4?`${d} bpm de plus que d'habitude : fatigue, chaleur ou séance plus dure ? Écoute ton corps avant de monter.`:`Stable par rapport à tes dernières séances.`])}
 const vv=hist.filter(x=>x.vol);if(e.vol&&vv.length){const p=Math.round((e.vol/avgN(vv.map(x=>x.vol))-1)*100);R.follow.push(['Volume soulevé',p>=5?`+${p} % par rapport à tes dernières séances : tu progresses.`:p<=-10?`${p} % : normal si tu as raccourci ou allégé, pas un souci isolé.`:`Stable : c'est le bon moment pour ajouter une rep ou un kilo.`])}
 const wk=weekCount();R.follow.push(['Régularité',wk>=S.perWeek?`Objectif de la semaine atteint (${wk}/${S.perWeek}). Le plus important, c'est de tenir ça semaine après semaine.`:`${wk}/${S.perWeek} cette semaine. Il en reste ${S.perWeek-wk} : mieux vaut deux séances tenables qu'une grosse suivie de rien.`]);
 return R}
// bilan global (écran Progrès)
function bilan(){const hs=S.history.slice(0,6),hr=hs.filter(x=>+x.hr),L=[];
 if(!hs.length)return[];
 if(hr.length>=3){const a=avgN(hr.slice(0,2).map(x=>+x.hr)),b=avgN(hr.slice(2).map(x=>+x.hr)),d=Math.round(a-b);L.push(['Cœur',d<=-3?`FC moyenne en baisse de ${-d} bpm sur tes dernières séances : ton endurance progresse.`:d>=4?`FC moyenne en hausse de ${d} bpm : surveille sommeil et récupération.`:`FC moyenne stable : tu peux monter un peu les charges.`])}
 const vol=hs.filter(x=>x.vol);if(vol.length>=3){const a=avgN(vol.slice(0,2).map(x=>x.vol)),b=avgN(vol.slice(2).map(x=>x.vol)),p=Math.round((a/b-1)*100);L.push(['Force',p>=5?`Volume soulevé +${p} % : la force monte.`:p<=-10?`Volume en baisse de ${-p} % : charges ou séries ont diminué, voulu ?`:`Volume stable : ajoute 1 rep ou 1 kg là où c'est facile.`])}
 const sw=streakWeeks();L.push(['Régularité',sw>=2?`${sw} semaines d'affilée avec ton objectif : c'est ça qui change vraiment les choses.`:`Vise ${S.perWeek} séance${S.perWeek>1?'s':''} par semaine, même courtes.`]);
 if(S.measures.length>=2){const a=S.measures.at(-1).taille,b=S.measures[0].taille;if(a&&b){const d=+(a-b).toFixed(1);L.push(['Tour de taille',d<0?`${String(-d).replace('.',',')} cm de moins depuis ton premier relevé. Le ventre ne se cible pas : c'est l'ensemble (force, marche, sommeil, alimentation) qui le fait baisser.`:`Pas de baisse pour l'instant. Rien d'alarmant : compare sur 4 à 6 semaines, pas d'une semaine à l'autre.`])}}
 return L}
