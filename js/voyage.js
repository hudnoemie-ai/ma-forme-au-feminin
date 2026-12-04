// ───────── Le voyage de Popi : un chemin, des villages, des saisons, un château de boss ─────────
const KM_REG=24,UNIT=40,VILLAGE_KM=10;
const REGIONS=[
 {id:'printemps',n:'La prairie du printemps',se:'Printemps',t:18,v:'Village des Pâquerettes',boss:'mur',castle:['#E8B8A6','#C98E7B','#F5D6C8'],sky:['#BFE9FB','#F4FBEF'],h1:'#BFE8B6',h2:'#A5DB9F',g:'#9AD68F',road:'#EBD9B4',
  ch:{t:'Fais 2 séances',f:()=>{const n=histSince().length;return{p:Math.min(1,n/2),x:`${Math.min(n,2)}/2 séances`}}}},
 {id:'ete',n:'Les dunes de l\'été',se:'Été',t:33,v:'Oasis des Voyageurs',boss:'dragon',castle:['#D7C3F2','#A28BDF','#F0E6FF'],sky:['#FFE3A8','#FFF6DC'],h1:'#F6DDA0',h2:'#EFCB82',g:'#F2D690',road:'#FFF0C8',
  ch:{t:'Atteins 10 000 pas en un jour',f:()=>{const m=Math.max(0,...Object.entries(S.steps||{}).filter(([d])=>d>=(S.trip.since||'')).map(([,v])=>v));return{p:Math.min(1,m/1e4),x:`${m.toLocaleString('fr-FR')} / 10 000 pas`}}}},
 {id:'automne',n:'La forêt d\'automne',se:'Automne',t:11,v:'Village des Champignons',boss:'colosse',castle:['#B9C6D8','#8091AB','#DDE5F0'],sky:['#FFD7B0','#FFF1E0'],h1:'#F0B987',h2:'#E3A06A',g:'#D8A06A',road:'#F2DDBB',
  ch:{t:'Fais une séance d\'au moins 35 min',f:()=>{const m=Math.max(0,...histSince().map(h=>h.min||0));return{p:Math.min(1,m/35),x:`${m} / 35 min`}}}},
 {id:'hiver',n:'Les cimes de l\'hiver',se:'Hiver',t:-3,v:'Hameau des Igloos',boss:'reine',castle:['#F5C1D8','#D98BB2','#FFE8F2'],sky:['#C9DDF5','#F2F8FF'],h1:'#F2F7FF',h2:'#DCE9F8',g:'#EAF2FB',road:'#D5E3F2',
  ch:{t:'Fais 3 séances',f:()=>{const n=histSince().length;return{p:Math.min(1,n/3),x:`${Math.min(n,3)}/3 séances`}}}}];
const histSince=()=>S.history.filter(h=>h.d.slice(0,10)>=(S.trip.since||'0'));
const regIdx=()=>S.trip.beaten.length%REGIONS.length;
const curReg=()=>REGIONS[regIdx()];
const atCastle=()=>S.trip.pos>=KM_REG-1e-6;
const challenge=()=>curReg().ch.f();
function addKm(k,why){if(!S.trip||k<=0)return;const was=atCastle();S.trip.pos=Math.min(KM_REG,+(S.trip.pos+k).toFixed(2));if(!was&&atCastle()){S.trip.since=todayK();UI.arrive=true}save()}
function setSteps(n){const d=todayK(),old=(S.steps[d]||0);n=Math.max(0,Math.min(60000,Math.round(n)));S.steps[d]=n;const cr=Math.min(old,15000),nw=Math.min(n,15000);S.trip.stepKm=S.trip.stepKm||{};const prevKm=S.trip.stepKm[d]||0,newKm=nw/1000;S.trip.stepKm[d]=newKm;addKm(newKm-prevKm);save()}
const stepsToday=()=>(S.steps&&S.steps[todayK()])||0;
const speedTier=()=>{const s=stepsToday();return s>=8000?2:s>=3000?1:0};
const hsh=(i,k=1)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const wob=(r,i)=>20+hsh(i,r)*20;
function castleSVG(x,y,s,c,ghost){const[a,b,l]=c;return`<g transform="translate(${x} ${y}) scale(${s})" ${ghost?'opacity=".85"':''}><rect x="-44" y="-70" width="88" height="70" fill="${a}"/><rect x="-44" y="-30" width="88" height="30" fill="${b}" opacity=".25"/>${[-44,-26,-8,10,28].map(px=>`<rect x="${px}" y="-80" width="14" height="12" fill="${a}"/>`).join('')}<rect x="-70" y="-100" width="30" height="100" fill="${b}"/><rect x="40" y="-100" width="30" height="100" fill="${b}"/><path d="M-76 -100l21 -34 21 34z" fill="#F08BA8"/><path d="M34 -100l21 -34 21 34z" fill="#F08BA8"/><path d="M-55 -134v-14M55 -134v-14" stroke="#7A6A5E" stroke-width="2"/><path d="M-55 -148h16l-4 5 4 5h-16zM55 -148h16l-4 5 4 5h-16z" fill="#fff"/><path d="M-12 0v-26a12 12 0 0 1 24 0V0z" fill="#6E5A52"/><rect x="-62" y="-72" width="9" height="14" rx="4" fill="${l}"/><rect x="53" y="-72" width="9" height="14" rx="4" fill="${l}"/><rect x="-26" y="-54" width="8" height="12" rx="4" fill="${l}"/><rect x="18" y="-54" width="8" height="12" rx="4" fill="${l}"/><ellipse cx="-3" cy="-84" rx="0" ry="0"/></g>`}
const houseS=(x,y,r,i)=>{const C=[['#FFE4EC','#F08BA8'],['#FFF6D8','#8FCB9B'],['#E6F2FF','#F0B070']][i%3];
 if(r===0)return`<g transform="translate(${x} ${y})"><rect x="-17" y="-24" width="34" height="24" rx="3" fill="${C[0]}"/><path d="M-22 -22l22-18 22 18z" fill="${C[1]}"/><rect x="-5" y="-14" width="10" height="14" rx="3" fill="#B98A68"/><rect x="9" y="-19" width="6" height="6" rx="1.500" fill="#BDE6FF"/><rect x="9" y="-44" width="6" height="12" fill="#C9A388"/><g class="steam"><circle cx="12" cy="-50" r="3" fill="#fff" opacity=".8"/></g></g>`;
 if(r===1)return`<g transform="translate(${x} ${y})"><path d="M-22 0V-18a22 22 0 0 1 44 0V0z" fill="#F4E2B8"/><path d="M-22 -18a22 22 0 0 1 44 0z" fill="#E9967A" opacity=".0"/><path d="M-10 0v-12a10 10 0 0 1 20 0V0z" fill="#B98A68"/><path d="M-26 -26l26 -18 26 18z" fill="#F08BA8" opacity=".0"/><path d="M-24 -34l24-10 24 10-6 6h-36z" fill="#F4A9B8"/></g>`;
 if(r===2)return`<g transform="translate(${x} ${y})"><rect x="-5" y="-18" width="10" height="18" rx="4" fill="#FFF3E0"/><path d="M-24 -16a24 20 0 0 1 48 0z" fill="#E8556A"/><circle cx="-10" cy="-24" r="3.2" fill="#fff"/><circle cx="8" cy="-28" r="3.5" fill="#fff"/><circle cx="14" cy="-20" r="2.5" fill="#fff"/><rect x="-3" y="-10" width="6" height="10" rx="3" fill="#B98A68"/></g>`;
 return`<g transform="translate(${x} ${y})"><path d="M-26 0a26 24 0 0 1 52 0z" fill="#fff" stroke="#C8DAEE" stroke-width="2"/><path d="M-9 0v-8a9 9 0 0 1 18 0V0z" fill="#9CB6D4"/><path d="M-18 -10h36M-12 -18h24" stroke="#C8DAEE" stroke-width="1.5"/></g>`};
function tree(x,y,r,i){const h=hsh(i,3);
 if(r===0){const s=.8+h*.5;return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-20" width="6" height="20" rx="2" fill="#B98A68"/><circle cy="-34" r="17" fill="#7FCB8D"/><circle cx="-8" cy="-30" r="11" fill="#92D99B"/><circle cx="10" cy="-38" r="10" fill="#6CC27F"/>${h>.5?`<circle cx="-6" cy="-40" r="2.500" fill="#FFB3C6"/><circle cx="9" cy="-30" r="2.500" fill="#FFB3C6"/>`:''}</g>`}
 if(r===1){const s=.75+h*.5;return h>.45?`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-40" width="10" height="40" rx="5" fill="#7FC58B"/><path d="M-5 -22h-9v-13a4.500 4.500 0 0 1 9 0M5 -28h9v-12a4.500 4.500 0 0 0-9 0" fill="none" stroke="#7FC58B" stroke-width="7" stroke-linecap="round"/></g>`:`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q-2-22 3-38" stroke="#B98A68" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3-38q-16-2-22 8M3-38q14-8 24 0M3-38q-6-14-18-12M3-38q8-12 20-8" stroke="#6CC27F" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
 if(r===2){const s=.8+h*.5,c=['#F29A4B','#E8715A','#F6BC4E'][i%3];return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-20" width="6" height="20" rx="2" fill="#A97A5A"/><circle cy="-34" r="17" fill="${c}"/><circle cx="-9" cy="-28" r="10" fill="${hexA(c,.2)}"/><circle cx="10" cy="-38" r="9" fill="${hexA(c,-.12)}"/></g>`}
 const s=.8+h*.6;return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.500" y="-8" width="5" height="8" fill="#A97A5A"/><path d="M0-52l16 20h-8l12 16h-10l10 16H-20l10-16h-10l12-16h-8z" fill="#6FB890"/><path d="M0-52l16 20h-8l12 16" fill="none"/><path d="M0-52l6 8-6 5-6-5zM-8-34l8 6 8-6M-16-18l16 8 16-8" fill="#fff" opacity=".9"/></g>`}
function worldSVG(){const r=regIdx(),R=REGIONS[r],nx=REGIONS[(r+1)%4],cam=S.trip.pos*UNIT-110,W=360,H=190,gy=150,left=cam-60,right=cam+W+60,castleX=KM_REG*UNIT;
 let s=`<svg viewBox="${cam.toFixed(1)} 0 ${W} ${H}" class="vstrip" role="img" aria-label="${R.n}"><defs><linearGradient id="vsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${R.sky[0]}"/><stop offset="1" stop-color="${R.sky[1]}"/></linearGradient><linearGradient id="vsk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nx.sky[0]}"/><stop offset="1" stop-color="${nx.sky[1]}"/></linearGradient></defs>`;
 s+=`<rect x="${left}" y="0" width="${W+120}" height="${H}" fill="url(#vsk)"/><rect x="${castleX+60}" y="0" width="900" height="${H}" fill="url(#vsk2)"/>`;
 // soleil / lune / météo
 s+=r===1?`<circle cx="${cam+290}" cy="34" r="22" fill="#FFE88A"/><circle class="glow" cx="${cam+290}" cy="34" r="36" fill="#FFF3B0" opacity=".4"/>`:r===3?`<circle cx="${cam+290}" cy="36" r="18" fill="#fff" opacity=".9"/>`:`<circle cx="${cam+290}" cy="34" r="20" fill="#FFF0A6"/><circle class="glow" cx="${cam+290}" cy="34" r="32" fill="#FFF6C8" opacity=".35"/>`;
 // nuages (parallaxe lente)
 for(let i=0;i<5;i++){const cx=cam*.7+i*150-40+((i*37)%30),cy=26+(i*23)%40;s+=`<g style="animation:drift ${24+i*6}s ease-in-out infinite alternate;animation-delay:-${i*5}s"><ellipse cx="${cx}" cy="${cy}" rx="24" ry="8" fill="#fff" opacity=".85"/><ellipse cx="${cx+12}" cy="${cy-6}" rx="14" ry="8" fill="#fff" opacity=".85"/></g>`}
 // château lointain qui grandit
 const dist=KM_REG-S.trip.pos;if(dist>7){const k=Math.max(0,1-Math.min(dist,KM_REG)/KM_REG),sc=.16+.3*k;s+=castleSVG(cam+322,gy-26,sc,R.castle,true)}
 // collines (parallaxe)
 const par=(f,col,y,amp,ph)=>{let d=`M${left-50} ${H}L${left-50} ${y}`;for(let x=left-50;x<=right+50;x+=40){const xx=x+cam*(1-f)*0;d+=`L${x} ${(y+Math.sin((x*f+ph)/58)*amp).toFixed(1)}`}return`<path d="${d}L${right+50} ${H}z" fill="${col}"/>`};
 s+=par(.55,R.h1,114,12,0)+par(.8,R.h2,128,9,40);
 // sol + route
 s+=`<rect x="${left-50}" y="${gy-6}" width="${W+220}" height="${H-gy+6}" fill="${R.g}"/><path d="M${left-50} ${gy+22}Q${cam+110} ${gy+10} ${right+50} ${gy+22}" stroke="${R.road}" stroke-width="20" fill="none" stroke-linecap="round" opacity=".0"/><rect x="${left-50}" y="${gy+4}" width="${W+220}" height="18" fill="${R.road}"/><rect x="${left-50}" y="${gy+4}" width="${W+220}" height="3" fill="#fff" opacity=".5"/>`;
 for(let x=Math.floor(left/46)*46;x<right;x+=46)s+=`<rect x="${x+8}" y="${gy+13}" width="14" height="3" rx="1.500" fill="#fff" opacity=".6"/>`;
 // décor : arbres et petites choses (hors village / château)
 const vx=VILLAGE_KM*UNIT;
 for(let i=-3;i<(KM_REG*UNIT)/34+4;i++){const x=i*34+hsh(i,r+1)*22;if(x<left-30||x>right+30)continue;if(x>vx-70&&x<vx+190)continue;if(x>castleX-110&&x<castleX+90)continue;
  const back=hsh(i,9)>.55;s+=`<g opacity="${back?.85:1}">${tree(x,gy+(back?-4:2)+ (hsh(i,5)>.5?0:0),r,i)}</g>`}
 if(r===0)for(let i=0;i<40;i++){const x=i*26+hsh(i,2)*20;if(x<left||x>right)continue;s+=`<g transform="translate(${x} ${gy+30+hsh(i,4)*12})"><path d="M0 0v-8" stroke="#5FB985" stroke-width="2"/><circle cy="-10" r="3.2" fill="${['#FFB3C6','#fff','#FFE27A'][i%3]}"/></g>`}
 if(r===1)for(let i=0;i<26;i++){const x=i*40+hsh(i,2)*30;if(x<left||x>right)continue;s+=`<ellipse cx="${x}" cy="${gy+34+hsh(i,4)*10}" rx="12" ry="3" fill="#E6C478" opacity=".5"/>`}
 if(r===2)for(let i=0;i<60;i++){const x=i*22+hsh(i,2)*30,xx=x;if(xx<left||xx>right)continue;s+=`<ellipse class="leaf" style="animation-delay:-${(i*.7)%6}s;--lx:${xx}px" cx="${xx}" cy="${10+(i*29)%60}" rx="4" ry="2.400" fill="${['#F29A4B','#E8715A','#F6BC4E'][i%3]}"/>`}
 if(r===3)for(let i=0;i<60;i++){const x=cam+(i*17)%380;s+=`<circle class="snow" style="animation-delay:-${(i*.37)%5}s" cx="${x}" cy="${(i*41)%170}" r="${1.4+hsh(i,7)*1.6}" fill="#fff"/>`}
 // village
 const vi=[0,1,2].map(j=>houseS(vx+j*58-10,gy+3,r,j+r));s+=`<g>${vi.join('')}</g>`;
 if(r===1)s+=`<g transform="translate(${vx+170} ${gy+3})"><path d="M0 0q-6-14 0-26M0-12q-12-6-22-2M0-14q12-6 22-2" stroke="#6CC27F" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="3" rx="20" ry="6" fill="#8CD3F5"/></g>`;
 s+=`<g transform="translate(${Math.max(cam+66,Math.min(cam+W-66,vx+60))} ${gy-62})"><rect x="-58" y="-12" width="116" height="20" rx="10" fill="#fff" opacity=".92"/><text x="0" y="2" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10.500" font-weight="600" fill="#41607A">${R.v}</text></g>`;
 // château du boss + drapeau d'arrivée
 s+=castleSVG(castleX,gy+4,1.15,R.castle,false);
 // Popi : marche, trottine ou court selon les pas
 const t=speedTier(),dur=t===2?.28:t===1?.42:.6,px=cam+110;
 s+=`<g transform="translate(${px} ${gy+14})">`;
 if(t===2)s+=[0,1,2].map(i=>`<path class="spd" style="animation-delay:-${i*.15}s" d="M-34 ${-14-i*12}h-22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('');
 s+=`<g style="animation:walkb ${dur}s ease-in-out infinite"><g transform="scale(.58)${t===2?' rotate(6)':''}">${popi({mood:atCastle()?'attend':(t?'content':'attend'),st:S.stage})}</g></g></g>`;
 return s+'</svg>'}
function voyageHTML(){const R=curReg(),b=BOSSES.find(x=>x.id===R.boss),arr=atCastle(),c=challenge(),left=+(KM_REG-S.trip.pos).toFixed(1),st=stepsToday(),t=speedTier(),won=arr&&c.p>=1,hit=UI.hit&&UI.hit>Date.now();
 const tl=['Popi se promène','Popi trottine','Popi court !'][t];
 return`<div class="vwrap"><div class="vhead"><span class="chip">${R.se} · ${R.t}°</span><span class="chip ${t?'mint':''}">${tl}</span></div>${worldSVG()}<div class="vfoot"><div class="bar" style="background:#E4EEF0"><i style="width:${S.trip.pos/KM_REG*100}%"></i></div><div class="row between small muted" style="margin-top:6px"><span>${R.n}</span><span>${arr?'Au château !':left.toString().replace('.',',')+' km du château'}</span></div></div></div>
 <div class="card soft" style="margin-top:10px"><div class="row between"><div><b style="font-family:var(--fk)">Pas du jour</b><div class="muted small">${st.toLocaleString('fr-FR')} pas · +${(Math.min(st,15000)/1000).toFixed(1).replace('.',',')} km pour Popi</div></div><div class="row" style="gap:6px"><input class="stepin" id="stepsin" type="number" inputmode="numeric" placeholder="pas" aria-label="Pas du jour"><button class="btn" style="padding:10px 14px" data-act="saveSteps">OK</button></div></div><div class="muted small" style="margin-top:6px">Moins de 3 000 pas : il se promène. Dès 3 000 il trottine, dès 8 000 il court. Tu peux aussi les faire lire sur la capture de ta montre.</div></div>
 ${arr?`<div class="bosscard" style="margin-top:12px"><div class="row between"><div><h3 style="font-size:17px">${b.n}</h3><div class="muted small">Défi du château : <b>${R.ch.t}</b></div></div><span class="pill" style="background:#fff;color:#C2527A">${won?'Vaincu !':c.x}</span></div>${bossScene(b,Math.max(0,1-c.p),hit)}<div class="hp"><i style="width:${(1-c.p)*100}%"></i></div>${won?`<button class="btn pink block" style="margin-top:12px" data-act="beatBoss">${ic('trophy',18)} Récupérer le butin et repartir</button>`:`<div class="small muted" style="margin-top:8px;text-align:center">Le boss s'abîme à mesure que tu avances dans le défi.</div>`}</div>`:`<div class="tip" style="--c2:var(--butter);margin-top:10px">${ic('info',22)}<div class="small"><b>Prochaine étape : le château de ${b.n.replace(/^(Le |La )/,'')}</b><br>Chaque séance (+3 km), chaque défi du jour (+0,5 km) et chaque millier de pas (+1 km) le rapprochent.</div></div>`}`}
