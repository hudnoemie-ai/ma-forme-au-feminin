// ───────── Le voyage de Popi : un chemin, des villages, des saisons, un château de boss ─────────
const KM_REG=24,UNIT=40,VILLAGE_KM=10;
const REGIONS=[
 {id:'printemps',n:'La prairie du printemps',se:'Printemps',t:18,v:'Village des Pâquerettes',boss:'doute',castle:['#E8B8A6','#C98E7B','#F5D6C8'],sky:['#BFE9FB','#F4FBEF'],h1:'#BFE8B6',h2:'#A5DB9F',g:'#9AD68F',road:'#EBD9B4',
  ch:{t:'Fais 2 séances',f:()=>{const n=histSince().length;return{p:Math.min(1,n/2),x:`${Math.min(n,2)}/2 séances`}}}},
 {id:'ete',n:'Les dunes de l\'été',se:'Été',t:33,v:'Oasis des Voyageurs',boss:'grignoteur',castle:['#D7C3F2','#A28BDF','#F0E6FF'],sky:['#FFE3A8','#FFF6DC'],h1:'#F6DDA0',h2:'#EFCB82',g:'#F2D690',road:'#FFF0C8',
  ch:{t:'Atteins 10 000 pas en un jour',f:()=>{const m=Math.max(0,...Object.entries(S.steps||{}).filter(([d])=>d>=(S.trip.since||'')).map(([,v])=>v));return{p:Math.min(1,m/1e4),x:`${m.toLocaleString('fr-FR')} / 10 000 pas`}}}},
 {id:'automne',n:'La forêt d\'automne',se:'Automne',t:11,v:'Village des Champignons',boss:'paresse',castle:['#B9C6D8','#8091AB','#DDE5F0'],sky:['#FFD7B0','#FFF1E0'],h1:'#F0B987',h2:'#E3A06A',g:'#D8A06A',road:'#F2DDBB',
  ch:{t:'Fais une séance d\'au moins 35 min',f:()=>{const m=Math.max(0,...histSince().map(h=>h.min||0));return{p:Math.min(1,m/35),x:`${m} / 35 min`}}}},
 {id:'hiver',n:'Les cimes de l\'hiver',se:'Hiver',t:-3,v:'Hameau des Igloos',boss:'roi',castle:['#F5C1D8','#D98BB2','#FFE8F2'],sky:['#C9DDF5','#F2F8FF'],h1:'#F2F7FF',h2:'#DCE9F8',g:'#EAF2FB',road:'#D5E3F2',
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
 if(r===2){const s=.8+h*.5,c=['#F29A4B','#E8715A','#F6BC4E'][((i%3)+3)%3];return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-20" width="6" height="20" rx="2" fill="#A97A5A"/><circle cy="-34" r="17" fill="${c}"/><circle cx="-9" cy="-28" r="10" fill="${hexA(c,.2)}"/><circle cx="10" cy="-38" r="9" fill="${hexA(c,-.12)}"/></g>`}
 const s=.8+h*.6;return`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2.500" y="-8" width="5" height="8" fill="#A97A5A"/><path d="M0-52l16 20h-8l12 16h-10l10 16H-20l10-16h-10l12-16h-8z" fill="#6FB890"/><path d="M0-52l16 20h-8l12 16" fill="none"/><path d="M0-52l6 8-6 5-6-5zM-8-34l8 6 8-6M-16-18l16 8 16-8" fill="#fff" opacity=".9"/></g>`}
// ───────── terrain : montées, descentes, chemins de terre / sable / neige selon la saison ─────────
const KINDS={herbe:['#CDE9A6',"sentier d'herbe"],terre:['#C99C6E','chemin de terre'],pierre:['#D3CAD8','chemin de pierres'],sable:['#F7E1A6','sable'],feuilles:['#D9A060','tapis de feuilles'],neige:['#FFFFFF','neige'],glace:['#CFE4F6','verglas']};
const SURF=[['herbe','terre','herbe','pierre','terre'],['sable','sable','terre','sable','pierre'],['terre','feuilles','terre','feuilles','pierre'],['neige','neige','glace','neige','terre']];
const CH=80,GY=172,PX=120,SC=1.25;
const surfAt=(x,r)=>{const i=Math.floor(x/CH);if(i<=0)return r===3?'neige':'herbe';const a=SURF[r];return a[Math.floor(hsh(i,r+20)*a.length)%a.length]};
const flatK=x=>{const f=(c,w)=>{const d=Math.abs(x-c);return d>=w?1:(1-Math.cos(Math.PI*d/w))/2};return f(0,70)*f(VILLAGE_KM*UNIT+60,120)*f(KM_REG*UNIT,140)};
const elev=(x,r)=>-(Math.sin(x/92+r*1.9)*20+Math.sin(x/41+r*.7)*5+Math.sin(x/230+r)*12)*flatK(x);
const gnd=(x,r)=>GY+elev(x,r);
const slopeAt=(x,r)=>(gnd(x+5,r)-gnd(x-5,r))/10;
function terrLabel(p){if(p>=KM_REG-.05)return'Devant le château';const r=regIdx(),x=p*UNIT,sl=slopeAt(x,r);return(sl<-.09?'Montée':sl>.09?'Descente':'Sur le plat')+' · '+KINDS[surfAt(x,r)][1]}
const hillP=(y,amp,ph,col,x0,x1)=>{let d=`M${x0} 270L${x0} ${y}`;for(let x=x0;x<=x1;x+=30)d+=`L${x} ${(y+Math.sin((x+ph)/52)*amp+Math.sin((x+ph)/23)*amp*.4).toFixed(1)}`;return`<path d="${d}L${x1} 270z" fill="${col}"/>`};
function camT(p){const r=regIdx(),x=p*UNIT,cam=x-PX,y=gnd(x,r)+20,a=Math.max(-20,Math.min(20,Math.atan(slopeAt(x,r))*180/Math.PI)),dist=KM_REG-p,k=1-Math.min(dist,KM_REG)/KM_REG;
 return{cam:`translate(${(-cam).toFixed(1)} 0)`,h0:`translate(${(-cam*.3).toFixed(1)} 0)`,h1:`translate(${(-cam*.55).toFixed(1)} 0)`,h2:`translate(${(-cam*.8).toFixed(1)} 0)`,pop:`translate(${PX} ${y.toFixed(1)}) rotate(${a.toFixed(1)})`,fx:`translate(${PX} ${y.toFixed(1)})`,gh:`translate(318 150) scale(${(.16+.3*k).toFixed(3)})`,gho:Math.max(0,Math.min(1,(dist-6)/2))*.85}}
function heroVec(){const r=regIdx(),R=curReg(),nx=REGIONS[(r+1)%4],p=S.trip.pos,T=camT(p),h=new Date().getHours(),night=isNight(),dusk=!night&&((h>=18&&h<21)||(h>=6&&h<8)),sky=night?['#2C3A7C','#7571BD']:dusk?['#FFCBB8','#C9B6F2']:R.sky,f=fxOn(),m=petMood(),t=speedTier(),castleX=KM_REG*UNIT,vx=VILLAGE_KM*UNIT,x0=-160,x1=castleX+330;
 let s=`<svg id="wsvg" class="sc wsc ${t===2?'fast':''}" viewBox="0 0 360 270" role="img" aria-label="${R.n}"><defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="360" height="270" fill="url(#hsky)"/>`;
 if(night){for(let i=0;i<22;i++)s+=`<circle class="twinkle tw" style="animation-delay:-${(i*.6)%4}s" cx="${(i*53)%350+5}" cy="${(i*31)%110+8}" r="${i%4?1:1.7}" fill="#fff"/>`;s+=`<circle cx="300" cy="50" r="20" fill="#FFF3C4"/><circle cx="294" cy="44" r="3" fill="#F2DFA0" opacity=".7"/><circle cx="306" cy="57" r="4.4" fill="#F2DFA0" opacity=".6"/>`}
 else s+=r===3?`<circle cx="300" cy="50" r="17" fill="#fff" opacity=".9"/>`:`<circle cx="300" cy="50" r="${dusk?24:21}" fill="${dusk?'#FFE0C2':r===1?'#FFE88A':'#FFF0A6'}"/><circle class="glow" cx="300" cy="50" r="34" fill="#FFF6C8" opacity=".35"/>`;
 if(!night)[[40,64,1],[170,40,.8],[250,92,.7]].forEach(([x,y,k],i)=>{s+=`<g style="animation:drift ${26+i*8}s ease-in-out infinite alternate;animation-delay:-${i*7}s"><g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="24" ry="9" fill="#fff" opacity=".88"/><ellipse cx="12" cy="-6" rx="14" ry="9" fill="#fff" opacity=".88"/><ellipse cx="-10" cy="-4" rx="11" ry="7" fill="#fff" opacity=".88"/></g></g>`});
 s+=`<g id="wghost" transform="${T.gh}" opacity="${T.gho}">${castleSVG(0,0,1,R.castle,true)}</g>`;
 // montagnes lointaines
 let mt='';for(let i=-2;i<14;i++){const mx=i*92+hsh(i,r+40)*30,mh=46+hsh(i,r+41)*38;mt+=`<path d="M${mx-70} 130L${mx} ${130-mh}L${mx+70} 130z" fill="${hexA(R.h1,.28)}" opacity=".8"/>`;if(r===3)mt+=`<path d="M${mx-17} ${130-mh+22}L${mx} ${130-mh}L${mx+17} ${130-mh+22}l-8 5-9-5-9 5z" fill="#fff"/>`}
 s+=`<g id="wh0" transform="${T.h0}">${mt}</g>`;
 s+=`<g id="wh1" transform="${T.h1}">${hillP(128,13,0,R.h1,-140,1000)}</g><g id="wh2" transform="${T.h2}">${hillP(146,10,40,R.h2,-140,1200)}</g>`;
 // monde
 let w='',gp=`M${x0} 270L${x0} ${gnd(x0,r).toFixed(1)}`,top='',fg=`M${x0} 270L${x0} ${(gnd(x0,r)+34).toFixed(1)}`;
 for(let x=x0;x<=x1;x+=10){const y=gnd(x,r).toFixed(1);gp+=`L${x} ${y}`;top+=(x===x0?'M':'L')+x+' '+y;fg+=`L${x} ${(gnd(x,r)+34).toFixed(1)}`}
 w+=`<path d="${gp}L${x1} 270z" fill="${R.g}"/><path d="${top}" stroke="${hexA(R.g,.3)}" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="${fg}L${x1} 270z" fill="${hexA(R.g,-.07)}"/>`;
 // arbres (derrière la route)
 for(let i=-5;i<castleX/34+8;i++){const x=i*34+hsh(i,r+1)*22;if(x>vx-60&&x<vx+190)continue;if(x>castleX-120&&x<castleX+110)continue;const back=hsh(i,9)>.55;w+=`<g opacity="${back?.85:1}">${tree(x,gnd(x,r)+(back?-2:6),r,i)}</g>`}
 // route
 let ed='',mn='',hl='',dc='';
 for(let i=-3;i*CH<castleX+340;i++){const a=i*CH,k=surfAt(a+1,r),col=KINDS[k][0];let d='',d2='';for(let x=a;x<=a+CH+1;x+=10){const y=gnd(x,r);d+=(x===a?'M':'L')+x+' '+(y+18).toFixed(1);d2+=(x===a?'M':'L')+x+' '+(y+14).toFixed(1)}
  ed+=`<path d="${d}" stroke="${hexA(col,-.16)}" stroke-width="21" fill="none" stroke-linecap="round" transform="translate(0 1.5)"/>`;mn+=`<path d="${d}" stroke="${col}" stroke-width="17" fill="none" stroke-linecap="round"/>`;hl+=`<path d="${d2}" stroke="#fff" stroke-opacity=".38" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  for(let j=0;j<5;j++){const xx=a+hsh(i*7+j,r+30)*CH,yy=gnd(xx,r)+18+(hsh(i*7+j,r+31)-.5)*9;
   if(k==='terre')dc+=`<ellipse cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" rx="2.2" ry="1.3" fill="#A27650" opacity=".65"/>`;
   else if(k==='pierre')dc+=`<ellipse cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" rx="3.4" ry="2" fill="#B3A7BE" opacity=".8"/>`;
   else if(k==='sable')dc+=`<path d="M${(xx-5).toFixed(1)} ${yy.toFixed(1)}q5-3 10 0" stroke="#E2C27E" fill="none" stroke-width="1.3" stroke-linecap="round"/>`;
   else if(k==='feuilles')dc+=`<ellipse cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" rx="3.2" ry="1.7" fill="${['#E8715A','#F29A4B','#F6BC4E'][j%3]}" transform="rotate(${j*37} ${xx.toFixed(1)} ${yy.toFixed(1)})"/>`;
   else if(k==='neige'||k==='glace')dc+=`<circle cx="${xx.toFixed(1)}" cy="${yy.toFixed(1)}" r="1.3" fill="#A9CBEA" opacity=".8"/>`;
   else dc+=`<path d="M${xx.toFixed(1)} ${yy.toFixed(1)}v-4M${(xx+2).toFixed(1)} ${yy.toFixed(1)}v-3" stroke="#82C27A" stroke-width="1.3" stroke-linecap="round"/>`}}
 w+=ed+mn+hl+dc;
 // premier plan
 for(let i=-6;i<castleX/24+10;i++){const x=i*24+hsh(i,r+50)*16,y=gnd(x,r)+44+hsh(i,r+51)*20;
  if(r===0)w+=`<g class="sway" style="animation-delay:-${(i%7)*.4}s;transform-box:fill-box;transform-origin:50% 100%"><path d="M${x} ${y}v-9" stroke="#5FB985" stroke-width="2" stroke-linecap="round"/>${flower(x,y-11,.75+hsh(i,r+52)*.35,['#FFB3C6','#fff','#FFE27A','#C3B1F2'][i&3])}</g>`;
  else if(r===1)w+=i%3?`<ellipse cx="${x}" cy="${y}" rx="${10+hsh(i,r+53)*8}" ry="3" fill="#E6C478" opacity=".55"/>`:`<g transform="translate(${x} ${y}) scale(.5)">${tree(0,0,1,i*2)}</g>`;
  else if(r===2)w+=i%3?`<ellipse cx="${x}" cy="${y}" rx="4.2" ry="2.2" fill="${['#F29A4B','#E8715A','#F6BC4E'][i&1?1:2]}" transform="rotate(${i*31} ${x} ${y})"/>`:`<g transform="translate(${x} ${y})"><rect x="-1.600" y="-6" width="3.200" height="6" rx="1.500" fill="#FFF3E0"/><path d="M-7 -5a7 6 0 0 1 14 0z" fill="#E8556A"/><circle cx="-2.500" cy="-7.500" r="1.200" fill="#fff"/></g>`;
  else w+=`<ellipse cx="${x}" cy="${y}" rx="${9+hsh(i,r+53)*9}" ry="3.600" fill="#fff"/><ellipse cx="${x}" cy="${y+2}" rx="${9+hsh(i,r+53)*9}" ry="2" fill="#D3E4F5" opacity=".7"/>`}
 // départ, village, château
 w+=`<g transform="translate(-48 ${gnd(-48,r)+10})"><rect x="-2" y="-34" width="4" height="34" rx="2" fill="#B98A68"/><path d="M-26 -34h40l8 7-8 7h-40z" fill="#FFE9B8" stroke="#E2C27E" stroke-width="1.500"/><text x="-4" y="-28.500" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="8.500" font-weight="600" fill="#8A6A4A">Départ</text></g>`;
 w+=[0,1,2].map(j=>houseS(vx+j*58-10,GY+10,r,j+r)).join('');
 if(r===1)w+=`<g transform="translate(${vx+170} ${GY+10})"><path d="M0 0q-6-14 0-26M0-12q-12-6-22-2M0-14q12-6 22-2" stroke="#6CC27F" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="3" rx="20" ry="6" fill="#8CD3F5"/></g>`;
 w+=`<g transform="translate(${vx+48} ${GY-52})"><rect x="-58" y="-12" width="116" height="20" rx="10" fill="#fff" opacity=".92"/><text x="0" y="2" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10.500" font-weight="600" fill="#41607A">${R.v}</text></g>`;
 w+=castleSVG(castleX,GY+14,.95,R.castle,false);
 s+=`<g id="wcam" transform="${T.cam}">${w}</g>`;
 if(night)s+=`<rect width="360" height="270" fill="#1B2A5E" opacity=".3" pointer-events="none"/>`;else if(dusk)s+=`<rect width="360" height="270" fill="#FF9F7A" opacity=".1" pointer-events="none"/>`;
 // météo de la région
 if(r===3)for(let i=0;i<46;i++)s+=`<circle class="snow" style="animation-delay:-${(i*.37)%5}s" cx="${(i*47)%360}" cy="${(i*41)%270}" r="${1.4+hsh(i,7)*1.6}" fill="#fff"/>`;
 if(r===2)for(let i=0;i<22;i++)s+=`<ellipse class="leaf" style="animation-delay:-${(i*.7)%6}s" cx="${(i*53)%360}" cy="${(i*29)%80}" rx="4" ry="2.400" fill="${['#F29A4B','#E8715A','#F6BC4E'][i%3]}"/>`;
 // Popi : un seul, celui qu'on câline et celui qui marche
 const cls=f?'hop':'';
 s+=`<g id="wpopi" transform="${T.pop}"><g class="dust">${[0,1,2].map(i=>`<circle class="puff" style="animation-delay:-${i*.2}s" cx="${-34-i*7}" cy="${-4-i*3}" r="${5-i}" fill="#fff" opacity=".7"/>`).join('')}</g><g class="spds">${[0,1,2].map(i=>`<path class="spd" style="animation-delay:-${i*.15}s" d="M-50 ${-18-i*16}h-24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}</g><g data-act="petPopi" style="cursor:pointer"><g transform="scale(${SC})"><g id="wbody" class="${cls}">${popi({mood:m,st:S.stage})}</g></g></g></g>`;
 s+=`<g id="wfx" transform="${T.fx}">`;
 if(f){if(f.k==='love')s+=`<g transform="translate(0 -62) scale(1.3)">${hearts(5)}</g>`;
  if(f.k==='food')s+=`<g transform="translate(0 -70)"><g class="fall">${spBerry(0,0,1.5)}</g></g>`;
  if(f.k==='water')s+=[-16,0,16].map((x,i)=>`<g transform="translate(${x} -70)"><g class="fall" style="animation-delay:${i*.28}s">${spDrop(0,0,1.15)}</g></g>`).join('');
  if(f.k==='toy')s+=`<g transform="translate(92 0)"><g class="ballb">${spBall(0,0,1.8)}</g></g>`+sparkle(-40,-90,1.6,0)+sparkle(50,-100,1.4,.6)}
 return s+'</g></svg>'}
function heroFoot(){const arr=atCastle(),left=+(KM_REG-S.trip.pos).toFixed(1);
 return`<div class="vfoot2"><div class="bar" style="background:#E4EEF0"><i id="wprog" style="width:${S.trip.pos/KM_REG*100}%"></i></div><div class="row between small muted" style="margin-top:6px"><span id="wlab">${locLabel(S.trip.pos)}</span><span id="wkm">${arr?'Au château !':f1(left)+' km du château'}</span></div></div>`}
const heroChip=()=>{const R=curReg();return`<span class="chip vs">${R.se} · ${R.t}°</span>`};

// ── animation : Popi avance vraiment quand on gagne des kilomètres ──
let WALK=null;const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function setCam(p){const g=id=>document.getElementById(id);let ok=false;
 if(g('wimg')){setCamImg(p);ok=true}
 else if(g('wcam')){const T=camT(p);g('wcam').setAttribute('transform',T.cam);g('wh0').setAttribute('transform',T.h0);g('wh1').setAttribute('transform',T.h1);g('wh2').setAttribute('transform',T.h2);g('wpopi').setAttribute('transform',T.pop);g('wfx').setAttribute('transform',T.fx);g('wghost').setAttribute('transform',T.gh);g('wghost').setAttribute('opacity',T.gho);ok=true}
 if(!ok)return false;
 const l=g('wlab'),k=g('wkm'),b=g('wprog');if(l)l.textContent=locLabel(p);if(k)k.textContent=p>=KM_REG-.05?'Au château !':f1(+(KM_REG-p).toFixed(1))+' km du château';if(b)b.style.width=(p/KM_REG*100)+'%';return true}
let LOOP=0;
const walkP=(w,now)=>w.from+(w.to-w.from)*ease(Math.min(1,(now-w.t0)/w.dur));
function walkLoop(tok){const sv=document.getElementById('wsvg');if(tok!==LOOP||!WALK||!sv)return;const w=WALK,now=performance.now();
 if(!setCam(walkP(w,now)))return;
 if(now-w.t0<w.dur){requestAnimationFrame(()=>walkLoop(tok))}else{sv.classList.remove('walking');WALK=null}}
function afterHome(){const sv=document.getElementById('wsvg');if(!sv)return;try{meetCheck()}catch(e){}const pos=S.trip.pos,now=performance.now();
 if(WALK&&now-WALK.t0>=WALK.dur)WALK=null;
 if(!WALK||Math.abs(WALK.to-pos)>.01){
  let from=WALK?walkP(WALK,now):(typeof S.trip.shown==='number'?S.trip.shown:Math.max(0,pos-.5));WALK=null;
  if(from>pos)from=pos;
  if(pos-from<.02&&!UI.introDone&&pos>0)from=Math.max(0,pos-.4);
  UI.introDone=true;
  if(pos-from>=.02)WALK={from,to:pos,t0:now,dur:Math.min(5200,1500+(pos-from)*1200)}}
 S.trip.shown=pos;
 if(WALK){const t=speedTier();sv.style.setProperty('--d',(t===2?.34:t===1?.46:.62)+'s');sv.classList.add('walking');setCam(walkP(WALK,now));const tok=++LOOP;requestAnimationFrame(()=>walkLoop(tok))}}
function voyageHTML(){const R=curReg(),b=BOSSES.find(x=>x.id===R.boss),arr=atCastle(),c=challenge(),left=+(KM_REG-S.trip.pos).toFixed(1),st=stepsToday(),t=speedTier(),won=arr&&c.p>=1,hit=UI.hit&&UI.hit>Date.now();
 const tl=['se promène','trottine','court !'][t];
 return`<div class="card soft" style="margin-top:12px"><div class="row between"><div><b style="font-family:var(--fk)">Pas du jour</b><div class="muted small">${st.toLocaleString('fr-FR')} pas · +${f1((Math.min(st,15000)/1000).toFixed(1))} km · ${PN()} ${tl}</div></div><div class="row" style="gap:6px"><input class="stepin" id="stepsin" type="number" inputmode="numeric" placeholder="pas" aria-label="Pas du jour"><button class="btn" style="padding:10px 14px" data-act="saveSteps">OK</button></div></div><div class="muted small" style="margin-top:6px">Moins de 3 000 pas : on se promène. Dès 3 000 on trottine, dès 8 000 on court. Tu peux aussi les faire lire sur la capture de ta montre.</div></div>
 ${arr?`<div class="bosscard" style="margin-top:12px"><div class="row between"><div><h3 style="font-size:17px">${b.n}</h3><div class="muted small">Défi du château : <b>${R.ch.t}</b></div></div><span class="pill" style="background:#fff;color:#C2527A">${won?'Vaincu !':c.x}</span></div>${bossScene(b,Math.max(0,1-c.p),hit)}<div class="hp"><i style="width:${(1-c.p)*100}%"></i></div>${won?`<button class="btn pink block" style="margin-top:12px" data-act="beatBoss">${ic('trophy',18)} Récupérer le butin et repartir</button>`:`<div class="small muted" style="margin-top:8px;text-align:center">Le boss s'abîme à mesure que tu avances dans le défi.</div>`}</div>`:`<div class="tip" style="--c2:var(--butter);margin-top:10px">${ic('info',22)}<div class="small"><b>Prochaine étape : le château de ${b.n.replace(/^(Le |La )/,'')}</b><br>Chaque séance (+3 km), chaque défi du jour (+0,5 km) et chaque millier de pas (+1 km) le rapprochent.</div></div>`}`}
