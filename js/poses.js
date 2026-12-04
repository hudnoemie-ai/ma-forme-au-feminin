const LEN={t:.28,h:.12,u:.15,f:.15,th:.22,sh:.21};
const stp=(p,d,l)=>{const r=d*Math.PI/180;return[p[0]+l*Math.cos(r),p[1]+l*Math.sin(r)]};
function bp(a){const hip=a.hip,sho=stp(hip,a.torso,LEN.t),head=stp(sho,a.head??a.torso,LEN.h),el=stp(sho,a.ua,LEN.u),wr=stp(el,a.fa,LEN.f),kn=stp(hip,a.th,LEN.th),an=stp(kn,a.sh,LEN.sh);let arm2=null,leg2=null;if(a.arm2){const e=stp(sho,a.arm2[0],LEN.u);arm2=[e,stp(e,a.arm2[1],LEN.f)]}if(a.leg2){const k=stp(hip,a.leg2[0],LEN.th);leg2=[k,stp(k,a.leg2[1],LEN.sh)]}return{head,sho,el,wr,hip,kn,an,arm2,leg2}}
const lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function lerpPose(a,b,t){const o={};for(const k of['head','sho','el','wr','hip','kn','an'])o[k]=lp(a[k],b[k],t);o.arm2=a.arm2&&b.arm2?a.arm2.map((p,i)=>lp(p,b.arm2[i],t)):(t<.5?a.arm2:b.arm2);o.leg2=a.leg2&&b.leg2?a.leg2.map((p,i)=>lp(p,b.leg2[i],t)):(t<.5?a.leg2:b.leg2);return o}
const FL=.9,SK='#F9D5BC',HAIR='#8A6E5A';
const TOP={dos:'#8FC4EA',epaules:'#9ADBB9',bras:'#FFE08A',grip:'#B9E39A',taille:'#8FD0F0',levage:'#8EDACB',cardio:'#CBE88F',mobilite:'#9BDCE6'};
const seg=(a,b,c,w)=>`<path d="M${a[0].toFixed(3)} ${a[1].toFixed(3)}L${b[0].toFixed(3)} ${b[1].toFixed(3)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const stk=(a,b,c,w)=>seg(a,b,'#fff',w+.018)+seg(a,b,c,w);
const f3=n=>n.toFixed(3);
function figure(P,z,ghost){
 const top=ghost?'#C9D6DE':(TOP[z]||'#9CCBEE'),sk=ghost?'#DCE5EA':SK,lg=ghost?'#B7C6D1':'#4F7CA8',lg2=ghost?'#B7C6D1':'#3E6590';let s='';
 if(P.leg2)s+=stk(P.hip,P.leg2[0],lg2,.064)+stk(P.leg2[0],P.leg2[1],lg2,.05);
 if(P.arm2)s+=stk(P.sho,P.arm2[0],sk,.04)+stk(P.arm2[0],P.arm2[1],sk,.034);
 s+=stk(P.hip,P.kn,lg,.068)+stk(P.kn,P.an,lg,.052)+stk(P.an,[P.an[0]+.045,P.an[1]+.008],ghost?'#DCE5EA':'#FFFFFF',.034);
 s+=seg(P.sho,P.head,'#fff',.054)+seg(P.sho,P.head,sk,.036);
 s+=stk(P.hip,P.sho,top,.09);
 s+=stk(P.sho,P.el,sk,.042)+stk(P.el,P.wr,sk,.036);
 const[hx,hy]=P.head,r=.056,ux0=P.head[0]-P.sho[0],uy0=P.head[1]-P.sho[1],n=Math.hypot(ux0,uy0)||1,ux=ux0/n,uy=uy0/n,vx=-uy,vy=ux;
 s+=`<circle cx="${f3(hx)}" cy="${f3(hy)}" r="${r+.01}" fill="#fff"/>`;
 if(ghost)return s+`<circle cx="${f3(hx)}" cy="${f3(hy)}" r="${r}" fill="${sk}"/>`;
 s+=`<circle cx="${f3(hx+ux*.058-vx*.052)}" cy="${f3(hy+uy*.058-vy*.052)}" r=".03" fill="${HAIR}" stroke="#fff" stroke-width=".008"/>`;
 s+=`<circle cx="${f3(hx-vx*.01)}" cy="${f3(hy-vy*.01)}" r="${r+.004}" fill="${HAIR}"/><circle cx="${f3(hx+vx*.008)}" cy="${f3(hy+vy*.008)}" r="${r-.004}" fill="${sk}"/>`;
 s+=`<path d="M${f3(hx-vx*.045+ux*.02)} ${f3(hy-vy*.045+uy*.02)}Q${f3(hx+ux*.075)} ${f3(hy+uy*.075)} ${f3(hx+vx*.05+ux*.02)} ${f3(hy+vy*.05+uy*.02)}" stroke="${HAIR}" stroke-width=".022" fill="none" stroke-linecap="round"/>`;
 s+=`<circle cx="${f3(hx+vx*.03+ux*.004)}" cy="${f3(hy+vy*.03+uy*.004)}" r=".0072" fill="#2E4054"/><ellipse cx="${f3(hx+vx*.034-ux*.016)}" cy="${f3(hy+vy*.034-uy*.016)}" rx=".011" ry=".007" fill="#FFAF9C" opacity=".9" transform="rotate(${(Math.atan2(vy,vx)*180/Math.PI).toFixed(0)} ${f3(hx+vx*.034-ux*.016)} ${f3(hy+vy*.034-uy*.016)})"/>`;
 return s}

// ── construction normalisée d'une pose : ancrage x=0, sol à FL, bras guidés (iw) ──
function ik(sho,T,bend){const u=.15,f=.15;let dx=T[0]-sho[0],dy=T[1]-sho[1],d=Math.min(Math.hypot(dx,dy),.298),th=Math.atan2(dy,dx),a=Math.acos(Math.min(1,d/(2*u))),ua=th+bend*a,el=[sho[0]+u*Math.cos(ua),sho[1]+u*Math.sin(ua)];return[el,[el[0]+f*Math.cos(Math.atan2(T[1]-el[1],T[0]-el[0])),el[1]+f*Math.sin(Math.atan2(T[1]-el[1],T[0]-el[0]))]]}
function buildPose(e){const d=e.pose;if(d._pb)return d._pb;
 const mk=o=>Object.assign({hip:[0,0],torso:-90,head:null,ua:90,fa:90,th:90,sh:90},o);
 const ra=bp(mk(d.s)),re=bp(mk(d.e||d.s)),an=d.an||'an',dx=-ra[an][0];
 const low=(R,noArm)=>Math.max(...Object.entries(R).filter(([k])=>!(noArm&&(k==='el'||k==='wr'||k==='arm2'))).flatMap(([k,v])=>v?(typeof v[0]==='number'?[v[1]]:v.map(p=>p[1])):[]));
 const mv=(R,dy)=>{const o={},sh=p=>[p[0]+dx,p[1]+dy];for(const k in R){const v=R[k];o[k]=v?(typeof v[0]==='number'?sh(v):v.map(sh)):v}return o};
 const lf=d.lifts||[d.lift||0,d.lift||0],sd=d.s,ed=d.e||d.s;
 const A=mv(ra,FL-lf[0]-low(ra,!!sd.iw)),E=mv(re,FL-lf[1]-low(re,!!ed.iw));
 for(const[R,q]of[[A,sd],[E,ed]])if(q.iw){const[el,wr]=ik(R.sho,[q.iw[0],FL-q.iw[1]],q.ib||1);R.el=el;R.wr=wr;R.arm2=null}
 const base=FL-low(ra,!!sd.iw)-lf[0];
 const props=(d.props||[]).map(p=>p.k?{k:p.k,x:p.x,w:p.w,y:FL-p.h,h:p.h,label:p.label}:{k:'box',x:p.l+dx,w:p.w,y:p.t+base,h:FL-(p.t+base),label:p.label});
 let band=d.band?(d.bandNew?[d.band[0],FL-d.band[1]]:[d.band[0]+dx,d.band[1]+base]):null;
 const pts=[];for(const P of[A,E])for(const k in P){const v=P[k];if(v)typeof v[0]==='number'?pts.push(v):v.forEach(x=>pts.push(x))}
 if(band){const top=Math.min(...pts.map(p=>p[1]));if(band[1]<top-.22)band=[band[0],top-.22]}
 let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1]));
 for(const p of props){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x+p.w);y0=Math.min(y0,p.y)}if(band){x0=Math.min(x0,band[0]);x1=Math.max(x1,band[0]);y0=Math.min(y0,band[1])}
 let w=x1-x0+.34,h=FL+.07-y0+.16;const asp=1.35;if(w/h<asp){const nw=h*asp;x0-=(nw-w)/2;w=nw}
 return d._pb={A,E,props,band,x:x0-.17,y:y0-.16,w,h}}

function propSVG(p){const x=p.x,y=p.y,w=p.w,h=p.h,fl='#EAF3F6',st='#BFD2DC',tx=p.label?`<text x="${f3(x+.012)}" y="${f3(y+.04)}" font-size=".032" fill="#6F8798" font-family="Quicksand,sans-serif" font-weight="700">${p.label}</text>`:'';
 const rr=(a,b,c,d,r,f,s)=>`<rect x="${f3(a)}" y="${f3(b)}" width="${f3(c)}" height="${f3(d)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width=".008"/>`;
 switch(p.k){
  case'bench':return rr(x,y,w,.05,.022,'#FFE594','#F0C54E')+`<path d="M${f3(x+.06)} ${f3(y+.05)}V${FL}M${f3(x+w-.06)} ${f3(y+.05)}V${FL}" stroke="${st}" stroke-width=".022" stroke-linecap="round"/>`+tx;
  case'mat':return rr(x,FL-.02,w,.02,.01,'#BDE5C8','#8FCBA2');
  case'bar':return `<path d="M${f3(x)} ${f3(y)}V${FL}M${f3(x+w)} ${f3(y)}V${FL}" stroke="${st}" stroke-width=".02" stroke-linecap="round"/><path d="M${f3(x-.02)} ${f3(y)}H${f3(x+w+.02)}" stroke="#8FA6B5" stroke-width=".026" stroke-linecap="round"/>`+tx;
  case'post':return rr(x,y,w,h,.014,'#D8E8EF',st)+tx;
  case'ball':return `<circle cx="${f3(x+w/2)}" cy="${f3(FL-w/2)}" r="${f3(w/2)}" fill="#BFE3F6" stroke="#8FC4EA" stroke-width=".01"/>`+tx;
  case'chair':return rr(x,y,w,.045,.02,'#D8EEFA','#9CCBEE')+`<rect x="${f3(x)}" y="${f3(y-.2)}" width=".045" height=".245" rx=".02" fill="#D8EEFA" stroke="#9CCBEE" stroke-width=".008"/><path d="M${f3(x+w-.05)} ${f3(y+.045)}V${FL}" stroke="${st}" stroke-width=".022" stroke-linecap="round"/>`;
  case'incline':return `<rect x="${f3(x)}" y="${f3(y-.03)}" width="${f3(w)}" height=".045" rx=".02" fill="#D8EEFA" stroke="#9CCBEE" stroke-width=".008" transform="rotate(-45 ${f3(x+.02)} ${f3(y-.005)})" opacity=".0"/>`;
  case'wall':return `<rect x="${f3(x)}" y="${f3(y)}" width="${f3(w)}" height="${f3(h)}" fill="#EAF3F6"/><path d="M${f3(x)} ${f3(y)}V${FL}" stroke="#BFD2DC" stroke-width=".014"/>`;
  case'seat':return rr(x,y,w,.045,.02,'#D8EEFA','#9CCBEE')+`<rect x="${f3(x+w-.045)}" y="${f3(y-.2)}" width=".045" height=".245" rx=".02" fill="#D8EEFA" stroke="#9CCBEE" stroke-width=".008"/><path d="M${f3(x+.05)} ${f3(y+.045)}V${FL}" stroke="${st}" stroke-width=".022" stroke-linecap="round"/>`+tx;
  default:return rr(x,y,w,h,.02,fl,st)+tx}}

const AR='#F5A25D';
function poseSVG(e,t,opts={}){const d=e.pose,b=buildPose(e),z=e.zone;let s=`<svg viewBox="${f3(b.x)} ${f3(b.y)} ${f3(b.w)} ${f3(b.h)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Schéma de l'exercice ${e.name}">`;
 s+=`<ellipse cx="${f3(b.x+b.w/2)}" cy="${FL+.012}" rx="${f3(b.w*.42)}" ry=".016" fill="#2E4054" opacity=".08"/><path d="M${f3(b.x+.04)} ${FL}H${f3(b.x+b.w-.04)}" stroke="#C9DBE3" stroke-width=".012" stroke-linecap="round"/>`;
 for(const p of b.props)s+=propSVG(p);
 const P=opts.only==='s'?b.A:opts.only==='e'?b.E:lerpPose(b.A,b.E,t);
 if(!opts.only&&opts.ghost!==false)s+=`<g opacity=".38">${figure(b.E,z,true)}</g>`;
 if(d.showArrow&&!opts.only){const J={wrist:'wr',ankle:'an',hip:'hip',shoulder:'sho',knee:'kn',head:'head'},k=J[d.arrow||'wrist'],a=b.A[k],q=b.E[k],dd=(a&&q)?Math.hypot(a[0]-q[0],a[1]-q[1]):0;if(dd>.04){const g=Math.atan2(q[1]-a[1],q[0]-a[0]),h=.045,p1=[q[0]-h*Math.cos(g-.5),q[1]-h*Math.sin(g-.5)],p2=[q[0]-h*Math.cos(g+.5),q[1]-h*Math.sin(g+.5)];const aw=(x,y,c,w)=>`<path d="M${f3(x[0])} ${f3(x[1])}L${f3(y[0])} ${f3(y[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray=".02 .022"/>`;s+=`<g opacity=".95"><path d="M${f3(a[0])} ${f3(a[1])}L${f3(q[0])} ${f3(q[1])}" stroke="${AR}" stroke-width=".016" stroke-linecap="round" stroke-dasharray=".02 .024"/>${seg(q,p1,AR,.016)}${seg(q,p2,AR,.016)}</g>`}}
 if(b.band){s+=`<path d="M${f3(b.band[0])} ${f3(b.band[1])}L${f3(P.wr[0])} ${f3(P.wr[1])}" stroke="${AR}" stroke-width=".014" stroke-linecap="round"/><circle cx="${f3(b.band[0])}" cy="${f3(b.band[1])}" r=".022" fill="${AR}" stroke="#fff" stroke-width=".008"/>`}
 s+=figure(P,z,false);
 const hw=d.held,W=P.wr;if(hw==='dumbbell')s+=`<circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".04" fill="#FFB98A" stroke="#fff" stroke-width=".012"/><circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".016" fill="#F59A63"/>`;
 else if(hw==='kettlebell')s+=`<path d="M${f3(W[0]-.025)} ${f3(W[1]+.01)}a.025 .03 0 0 1 .05 0" stroke="#4F6B7C" stroke-width=".014" fill="none"/><circle cx="${f3(W[0])}" cy="${f3(W[1]+.05)}" r=".045" fill="#6D8CA0" stroke="#fff" stroke-width=".012"/>`;
 else if(hw==='barbell')s+=`<circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".062" fill="#6D8CA0" stroke="#fff" stroke-width=".012"/><circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".022" fill="#C9D6DE"/>`;
 else if(hw==='crate')s+=`<rect x="${f3(W[0]-.06)}" y="${f3(W[1]-.06)}" width=".12" height=".12" rx=".016" fill="#F2C98A" stroke="#fff" stroke-width=".012"/><path d="M${f3(W[0]-.035)} ${f3(W[1]-.02)}h.07" stroke="#C9965A" stroke-width=".014" stroke-linecap="round"/>`;
 else if(hw==='ball')s+=`<circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".05" fill="#B5E3BE" stroke="#fff" stroke-width=".012"/>`;
 else if(hw==='handle')s+=`<circle cx="${f3(W[0])}" cy="${f3(W[1])}" r=".022" fill="${AR}" stroke="#fff" stroke-width=".008"/>`;
 return s+'</svg>'}
function diagram(e,big){const c=ZONES[e.zone].c;if(!e.pose)return`<div class="diag ${big?'big':''}" style="--c:${c}"><div style="height:${big?250:150}px;display:grid;place-items:center;text-align:center;color:var(--c)"><div>${ic(ZONES[e.zone].ic,72)}<div class="small muted" style="margin-top:8px;max-width:240px">Pas encore de schéma animé pour celui-ci.<br>Les étapes ci-dessous te guident.</div></div></div></div>`;
 return`<div class="diag ${big?'big':''}" style="--c:${c}"><div class="anim" data-ex="${e.id}">${poseSVG(e,0)}</div><div class="cap" data-cap>${e.pose.cs||''}</div></div>`}
let animT=null;
function startAnims(){clearInterval(animT);const els=[...document.querySelectorAll('.anim')];if(!els.length)return;const t0=performance.now();
 animT=setInterval(()=>{els.forEach(el=>{if(!el.isConnected)return;const e=EX[el.dataset.ex],ph=((performance.now()-t0)/2100)%2,v=ph<1?ph:2-ph,t=v<.5?2*v*v:1-2*(1-v)*(1-v);el.innerHTML=poseSVG(e,t);const cap=el.parentNode.querySelector('[data-cap]');if(cap)cap.textContent=v<.5?(e.pose.cs||''):(e.pose.ce||e.pose.cs||'')})},50)}
function frames(e){if(!e.pose)return'';return`<div class="pair" style="--c:${ZONES[e.zone].c}"><div>${poseSVG(e,0,{only:'s'})}<b>DÉPART</b></div><div>${poseSVG(e,1,{only:'e'})}<b>ARRIVÉE</b></div></div>`}

// ───────── Poses (vue de profil, tournée vers la droite) ─────────
const SD=o=>({torso:-90,th:90,sh:90,ua:90,fa:90,...o});
const SQB=o=>({torso:-55,th:20,sh:100,head:-70,ua:10,fa:5,...o});
const HG=o=>({torso:-25,th:75,sh:95,head:-40,ua:90,fa:90,...o});
const SEAT=o=>({torso:-90,th:0,sh:90,ua:90,fa:90,...o});
const BL=o=>({torso:180,th:0,sh:90,ua:-90,fa:-90,...o});
const CHAIR={k:'chair',x:-.42,w:.42,h:.165},BENCHS={k:'bench',x:-.38,w:.4,h:.165},BENCHL={k:'bench',x:-.76,w:.62,h:.165};
const PUP={torso:-22,th:158,sh:158,iw:[.66,0]},PDN={torso:-6,th:174,sh:174,iw:[.7,0]};
const BAR1=1.22;
const HANG=(o)=>SD({iw:[.02,BAR1],...o});
const POSES={
 tirage_vertical:{s:SEAT({torso:-92,iw:[-.1,.78]}),e:SEAT({torso:-100,iw:[-.04,.47]}),props:[CHAIR],band:[-.1,.98],bandNew:1,held:'handle',showArrow:1,arrow:'wrist',cs:"Bras tendus vers le haut",ce:"Barre à hauteur de poitrine"},
 tirage_horizontal:{s:{torso:-80,th:0,sh:0,iw:[-.08,.26]},e:{torso:-100,th:0,sh:0,iw:[-.3,.2]},lifts:[.03,.03],props:[{k:'post',x:.46,w:.07,h:.5}],band:[.5,.24],bandNew:1,held:'handle',cs:"Bras tendus devant toi",ce:"Coudes en arrière, omoplates serrées"},
 rowing_deux_bras:{s:HG({ua:95,fa:92}),e:HG({ua:165,fa:100}),held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Bras tendus, dos plat",ce:"Coude vers la hanche"},
 rowing_inverse:{s:{torso:-160,th:20,sh:20,iw:[-.69,.53]},e:{torso:-152,th:28,sh:28,iw:[-.69,.53]},props:[{k:'bar',x:-.84,w:.3,h:.55}],cs:"Corps gainé, bras tendus",ce:"Poitrine vers la barre"},
 ytw:{s:{torso:-5,th:175,sh:175,ua:0,fa:0},e:{torso:-5,th:175,sh:175,ua:-38,fa:-38},cs:"Allongée sur le ventre, bras devant",ce:"Soulève les bras, pouces vers le haut",showArrow:1,arrow:'wrist'},
 elev_laterales:{s:SD({ua:90,fa:88}),e:SD({ua:18,fa:10}),held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Bras le long du corps",ce:"Bras à hauteur d'épaules (vu de profil)"},
 oiseau:{s:HG({ua:90,fa:90}),e:HG({ua:128,fa:118}),held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Penchée, bras pendants",ce:"Ouvre les bras, omoplates serrées"},
 developpe_couche:{s:BL({ua:90,fa:-90}),e:BL(),props:[BENCHL],held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Haltères à hauteur de poitrine",ce:"Bras tendus vers le plafond"},
 pompes_sol:{s:PUP,e:PDN,showArrow:1,arrow:'sho',cs:"Planche, bras tendus",ce:"Poitrine vers le sol, corps droit"},
 pompes_genoux:{an:'kn',s:{torso:-40,th:140,sh:-150,iw:[.43,0]},e:{torso:-10,th:170,sh:-160,iw:[.45,0]},showArrow:1,arrow:'sho',cs:"Sur les genoux, bras tendus",ce:"Poitrine vers le sol"},
 dips_chaise:{an:'sho',s:{torso:-90,th:35,sh:35,iw:[-.07,.24]},e:{torso:-90,th:12,sh:12,iw:[-.07,.24]},props:[{k:'box',x:-.25,w:.24,h:.24}],showArrow:1,arrow:'sho',cs:"Mains sur la chaise, bras tendus",ce:"Plie les coudes, fesses près de la chaise"},
 curl_marteau:{s:SD({ua:90,fa:88}),e:SD({ua:80,fa:-75}),held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Bras le long du corps",ce:"Poings aux épaules, coudes collés"},
 curl_elastique:{s:SD({ua:90,fa:88}),e:SD({ua:80,fa:-75}),band:[0,.02],bandNew:1,held:'handle',cs:"Élastique sous les pieds",ce:"Plie les bras, coudes collés"},
 curl_barre:{s:SD({ua:90,fa:88}),e:SD({ua:80,fa:-75}),held:'barbell',showArrow:1,arrow:'wrist',cs:"Barre devant les cuisses",ce:"Barre vers les épaules"},
 curl_poulie:{s:SD({ua:90,fa:88}),e:SD({ua:80,fa:-75}),band:[.38,.05],bandNew:1,held:'handle',cs:"Poignée en bas, coudes collés",ce:"Plie les bras"},
 triceps_poulie:{s:SD({ua:80,fa:-70}),e:SD({ua:92,fa:92}),band:[.14,.98],bandNew:1,held:'handle',cs:"Mains à hauteur de poitrine",ce:"Bras tendus vers le bas"},
 band_triceps:{s:SD({ua:80,fa:-70}),e:SD({ua:92,fa:92}),band:[.14,.98],bandNew:1,held:'handle',cs:"Mains à hauteur de poitrine",ce:"Bras tendus vers le bas"},
 triceps_tete:{s:SD({ua:-72,fa:150}),e:SD({ua:-88,fa:-88}),held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Haltère derrière la tête",ce:"Bras tendus vers le haut"},
 suspension:{s:HANG(),e:HANG({th:80,sh:100}),lifts:[.24,.24],props:[{k:'bar',x:-.2,w:.45,h:BAR1}],cs:"Suspendue, épaules actives",ce:"On tient, respiration calme"},
 tractions:{s:HANG(),e:{...HANG({th:80,sh:100}),iw:[.02,BAR1]},lifts:[.24,.46],props:[{k:'bar',x:-.2,w:.45,h:BAR1}],showArrow:1,arrow:'head',cs:"Suspendue, bras tendus",ce:"Menton au-dessus de la barre"},
 tractions_elastique:{s:HANG(),e:{...HANG({th:80,sh:100}),iw:[.02,BAR1]},lifts:[.24,.46],props:[{k:'bar',x:-.2,w:.45,h:BAR1}],showArrow:1,arrow:'head',cs:"Suspendue, élastique sous le pied",ce:"Menton au-dessus de la barre"},
 planche_laterale:{s:{torso:-8,ua:90,fa:0,th:168,sh:168},e:{torso:-12,ua:90,fa:0,th:164,sh:164},cs:"Sur l'avant-bras, corps aligné",ce:"Hanche haute (vue de profil)"},
 crunch_inverse:{s:{torso:180,th:-90,sh:0,ua:0,fa:0},e:{torso:178,th:-118,sh:-28,ua:0,fa:0},showArrow:1,arrow:'kn',cs:"Genoux au-dessus des hanches",ce:"Ramène les genoux vers la poitrine"},
 hollow:{s:{torso:180,th:0,sh:0,ua:0,fa:0},e:{torso:-168,th:-14,sh:-14,ua:-170,fa:-170},cs:"Allongée, jambes tendues",ce:"Épaules et jambes décollées"},
 squat:{s:SD({ua:0,fa:0}),e:SQB(),showArrow:1,arrow:'hip',cs:"Debout, pieds largeur d'épaules",ce:"Hanches en arrière, dos droit"},
 squat_gobelet:{s:SD({ua:70,fa:-100}),e:SQB({ua:70,fa:-100}),held:'dumbbell',cs:"Haltère contre la poitrine",ce:"Descends, buste droit"},
 band_squat:{s:SD({ua:75,fa:-80}),e:SQB({ua:75,fa:-80}),band:[0,.01],bandNew:1,held:'handle',cs:"Élastique sous les pieds",ce:"Descends contre la résistance"},
 squat_chaise:{s:SEAT({ua:10,fa:5}),e:SD({ua:10,fa:5}),props:[CHAIR],cs:"Assise, pieds sous les genoux",ce:"Debout, fesses serrées"},
 squat_saute:{s:SQB(),e:SD({ua:-80,fa:-80}),lifts:[0,.16],showArrow:1,arrow:'hip',cs:"Descends en squat",ce:"Saute, bras vers le ciel"},
 squat_barre:{s:SD({ua:60,fa:-150}),e:SQB({ua:60,fa:-150}),held:'barbell',cs:"Barre sur le haut du dos",ce:"Descends, dos droit"},
 fente_avant:{s:SD({leg2:[90,90]}),e:SD({th:0,sh:90,leg2:[100,190]}),showArrow:1,arrow:'hip',cs:"Debout",ce:"Genoux à 90°, buste droit"},
 fentes_marchees:{s:SD({leg2:[90,90]}),e:SD({th:0,sh:90,leg2:[100,190]}),held:'dumbbell',cs:"Debout, haltères le long du corps",ce:"Fente, buste droit"},
 pont_fessier:{s:{torso:180,th:-62,sh:62,ua:0,fa:0},e:{torso:158,th:-22,sh:72,ua:0,fa:0},showArrow:1,arrow:'hip',cs:"Allongée, genoux pliés",ce:"Bassin haut, fesses serrées"},
 hip_thrust:{s:{torso:-140,th:-60,sh:60,ua:0,fa:0},e:{torso:180,th:0,sh:90,ua:0,fa:0},props:[{k:'bench',x:-.9,w:.5,h:.165}],showArrow:1,arrow:'hip',cs:"Dos contre le banc, bassin bas",ce:"Bassin monté, fesses serrées"},
 mollets:{s:SD(),e:SD(),lifts:[0,.05],held:null,cs:"Debout, pieds à plat",ce:"Monte sur la pointe des pieds"},
 kettlebell_swing:{s:HG({ua:75,fa:90,th:62,sh:105,torso:-35}),e:SD({ua:0,fa:0}),held:'kettlebell',showArrow:1,arrow:'wrist',cs:"Hanches en arrière, kettlebell entre les jambes",ce:"Hanches poussées, bras à l'horizontale"},
 chat_vache:{an:'kn',s:{torso:-8,th:90,sh:178,head:-35,ua:90,fa:90},e:{torso:-22,th:90,sh:178,head:62,ua:90,fa:90},cs:"Dos creusé, regard devant",ce:"Dos rond, menton vers la poitrine"},
 souleve_roumain:{s:SD({ua:90,fa:90}),e:HG({th:80,sh:95,torso:-22,ua:95,fa:92}),held:'dumbbell',cs:"Debout, haltères devant les cuisses",ce:"Hanches en arrière, dos plat"},
 developpe_incline:{s:{torso:-135,th:0,sh:90,ua:80,fa:-95},e:{torso:-135,th:0,sh:90,ua:-70,fa:-80},props:[{k:'bench',x:-.42,w:.42,h:.165},{k:'incline',x:-.42,w:.44,h:.165}],held:'dumbbell',showArrow:1,arrow:'wrist',cs:"Haltères à hauteur de poitrine",ce:"Bras tendus vers le haut"},
 rowing_barre:{s:HG({ua:95,fa:92}),e:HG({ua:165,fa:100}),held:'barbell',showArrow:1,arrow:'wrist',cs:"Dos plat, bras tendus",ce:"Barre vers le bas du ventre"},
 souleve_de_terre:{s:HG({torso:-38,th:58,sh:108,ua:90,fa:90}),e:SD(),held:'barbell',showArrow:1,arrow:'wrist',cs:"Dos plat, barre aux tibias",ce:"Debout, hanches et genoux tendus"},
 band_row:{s:{torso:-80,th:0,sh:0,iw:[-.08,.26]},e:{torso:-98,th:0,sh:0,iw:[-.3,.2]},lifts:[.03,.03],band:[0,.05],bandNew:1,held:'handle',cs:"Bras tendus, élastique aux pieds",ce:"Coudes en arrière"},
 band_press:{s:SD({ua:75,fa:-80}),e:SD({ua:-88,fa:-90}),band:[0,.01],bandNew:1,held:'handle',cs:"Mains aux épaules",ce:"Bras tendus vers le haut"},
 band_good_morning:{s:SD({ua:75,fa:-80}),e:HG({torso:-35,th:80,sh:95,ua:75,fa:-80}),band:[0,.01],bandNew:1,held:'handle',cs:"Debout, élastique aux épaules",ce:"Hanches en arrière, dos plat"},
 band_elev_laterales:{s:SD({ua:90,fa:88}),e:SD({ua:18,fa:10}),band:[0,.01],bandNew:1,held:'handle',cs:"Bras le long du corps",ce:"Bras à hauteur d'épaules"},
 band_tirage_vertical:{s:SEAT({torso:-92,iw:[-.1,.78]}),e:SEAT({torso:-100,iw:[-.04,.47]}),props:[CHAIR],band:[-.1,.98],bandNew:1,held:'handle',cs:"Bras tendus vers le haut",ce:"Coudes vers le bas"},
 pompes_mur:{s:{torso:-78,th:102,sh:102,iw:[.43,.68]},e:{torso:-60,th:120,sh:120,iw:[.43,.64]},props:[{k:'wall',x:.45,w:.08,h:1.15}],cs:"Face au mur, bras tendus",ce:"Poitrine vers le mur"},
 pompes_declinees:{s:{torso:2,th:178,sh:178,iw:[.7,0]},e:{torso:14,th:-166,sh:-166,iw:[.7,0]},lifts:[.3,.3],props:[{k:'box',x:-.12,w:.3,h:.3}],cs:"Pieds sur le banc, bras tendus",ce:"Poitrine vers le sol"},
 mountain_climbers:{s:{...PUP,leg2:[158,158]},e:{...PUP,leg2:[40,125]},cs:"Planche haute",ce:"Genou vers la poitrine, on alterne"},
 leg_extension:{lifts:[0,.2],s:SEAT({sh:90}),e:SEAT({sh:0}),props:[CHAIR],showArrow:1,arrow:'ankle',cs:"Jambe pliée",ce:"Jambe tendue, quadriceps contractés"},
 leg_curl:{lifts:[.2,0],s:SEAT({sh:5}),e:SEAT({sh:105}),props:[CHAIR],showArrow:1,arrow:'ankle',cs:"Jambes tendues",ce:"Talons vers les fesses"},
 chest_press_machine:{s:SEAT({iw:[-.2,.46]}),e:SEAT({iw:[.07,.5]}),props:[CHAIR],held:'handle',cs:"Poignées à hauteur de poitrine",ce:"Bras presque tendus"},
 shoulder_press_machine:{s:SEAT({iw:[-.1,.56]}),e:SEAT({iw:[-.1,.78]}),props:[CHAIR],held:'handle',showArrow:1,arrow:'wrist',cs:"Poignées à hauteur d'épaules",ce:"Bras tendus vers le haut"},
 rowing_machine:{s:SEAT({torso:-86,iw:[.08,.46]}),e:SEAT({torso:-96,iw:[-.24,.42]}),props:[CHAIR],held:'handle',cs:"Bras tendus",ce:"Coudes en arrière"}
};
for(const e of ALL){const p=POSES[e.id];if(p&&!e.pose)e.pose=p}
// incline: ajouter le dessin du dossier
