// ───────── Décors en couches (parallaxe) : images WebP des 4 saisons + personnages qui se promènent ─────────
const DEC={};const DK=270/800;
function decorLoad(id){if(DEC[id])return DEC[id];const d=DEC[id]={ready:false};
 Promise.all([fetch(`saisons/${id}/manifest.json`).then(r=>r.json()),fetch(`saisons/${id}/npcs.json`).then(r=>r.json()),fetch(`saisons/${id}/elevation.json`).then(r=>r.json()).catch(()=>null)]).then(([m,n,el])=>{d.m=m;d.npcs=n;d.el=el&&el.samples?el.samples.map(x=>x.elevation_px):null;
  const urls=[`saisons/${id}/sky.webp`];if(m.overlay)urls.push(`saisons/${id}/${m.overlay}`);
  for(const k of m.draw_order)for(const t of m.layers[k].tiles)urls.push(`saisons/${id}/${t.file}`);
  [...new Set(n.map(x=>x.sprite))].forEach(s=>['idle','walk1','walk2'].forEach(f=>urls.push(`saisons/personnages/${s}_${f}.webp`)));
  let left=urls.length;urls.forEach(u=>{const im=new Image();im.onload=im.onerror=()=>{if(--left===0){d.ready=true;redecor()}};im.src=u})}).catch(()=>{d.fail=true});
 return d}
function redecor(n=0){if(S.tab!=='home'||document.getElementById('wimg')||n>20)return;if(UI.run||UI.sheet||UI.modal||UI.report||WALK){setTimeout(()=>redecor(n+1),700);return}render()}
// relief : le chemin monte et descend, Popi suit (y_pieds = popi_feet_y - élévation)
const relief=(d,q)=>{if(!d||!d.el)return 0;const t=Math.max(0,Math.min(1,q))*(d.el.length-1),i=Math.floor(t),a=d.el[i],b=d.el[Math.min(i+1,d.el.length-1)];return a+(b-a)*(t-i)};
const feetY=(d,prog)=>((d.m.popi_feet_y-relief(d,prog))*DK).toFixed(1);
const zoneAt=p=>{const d=DEC[curReg().id];if(!d||!d.m)return'';const q=Math.min(.999,p/KM_REG),z=d.m.zones.find(z=>q>=z.progress_start&&q<z.progress_end);return z?z.nom:''};
const locLabel=p=>{const d=DEC[curReg().id];if(d&&d.ready){return p>=KM_REG-.05?'Devant le château':zoneAt(p)}return terrLabel(p)};
function heroSVG(){const R=curReg(),d=decorLoad(R.id);return d.ready?heroImg(d):heroVec()}
function heroImg(d){const r=regIdx(),R=curReg(),m=d.m,id=R.id,p=S.trip.pos,f=fxOn(),mo=petMood(),t=speedTier(),night=isNight(),fy=feetY(d,p/KM_REG);
 const tiles=n=>m.layers[n].tiles.map(x=>`<image href="saisons/${id}/${x.file}" x="${x.x}" y="0" width="${x.w}" height="800" preserveAspectRatio="none"/>`).join('');
 const lay=n=>`<g id="wl_${n}"><g transform="scale(${DK})">${tiles(n)}${n==='near'?d.npcs.filter(q=>q.layer==='near').map(q=>`<g id="npc_${q.id}" transform="translate(${q.x} ${q.y})"><image x="${-150*q.scale}" y="${-380*q.scale}" width="${300*q.scale}" height="${400*q.scale}" href="saisons/personnages/${q.sprite}_idle.webp"/></g>`).join(''):''}</g></g>`;
 let s=`<svg id="wsvg" class="sc wsc ${t===2?'fast':''}" viewBox="0 0 360 270" role="img" aria-label="${R.n}"><g id="wimg"><image href="saisons/${id}/sky.webp" width="360" height="270" preserveAspectRatio="none"/>`;
 for(const n of m.draw_order)if(n!=='front')s+=lay(n);
 s+=`<g id="wpopi" transform="translate(${PX} ${fy})"><g class="dust">${[0,1,2].map(i=>`<circle class="puff" style="animation-delay:-${i*.2}s" cx="${-34-i*7}" cy="${-4-i*3}" r="${5-i}" fill="#fff" opacity=".7"/>`).join('')}</g><g class="spds">${[0,1,2].map(i=>`<path class="spd" style="animation-delay:-${i*.15}s" d="M-50 ${-18-i*16}h-24" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`).join('')}</g><g data-act="petPopi" style="cursor:pointer"><g transform="scale(.95)"><g id="wbody" class="${f?'hop':''}">${popi({mood:mo,st:S.stage})}</g></g></g></g>`;
 if(m.draw_order.includes('front'))s+=lay('front');
 s+=`</g>`;
 if(m.overlay)s+=`<image href="saisons/${id}/${m.overlay}" width="360" height="270" preserveAspectRatio="none" pointer-events="none"/>`;
 if(night)s+=`<rect width="360" height="270" fill="#1B2A5E" opacity=".3" pointer-events="none"/>`;
 if(r===3)for(let i=0;i<30;i++)s+=`<circle class="snow" style="animation-delay:-${(i*.37)%5}s" cx="${(i*47)%360}" cy="${(i*41)%270}" r="${1.2+hsh(i,7)*1.4}" fill="#fff" pointer-events="none"/>`;
 s+=`<g id="wfx" transform="translate(${PX} ${fy})">`;
 if(f){if(f.k==='love')s+=`<g transform="translate(0 -62) scale(1.3)">${hearts(5)}</g>`;
  if(f.k==='food')s+=`<g transform="translate(0 -70)"><g class="fall">${spBerry(0,0,1.5)}</g></g>`;
  if(f.k==='water')s+=[-16,0,16].map((x,i)=>`<g transform="translate(${x} -70)"><g class="fall" style="animation-delay:${i*.28}s">${spDrop(0,0,1.15)}</g></g>`).join('');
  if(f.k==='toy')s+=`<g transform="translate(92 0)"><g class="ballb">${spBall(0,0,1.8)}</g></g>`+sparkle(-40,-90,1.6,0)+sparkle(50,-100,1.4,.6)}
 return s+'</g></svg>'}
function setCamImg(p){const d=DEC[curReg().id];if(!d||!d.m)return;const prog=p/KM_REG;
 for(const n of d.m.draw_order){const g=document.getElementById('wl_'+n);if(g)g.setAttribute('transform',`translate(${(-prog*d.m.travel_px_near_layer*d.m.layers[n].speed*DK).toFixed(1)} 0)`)}
 const fy=feetY(d,prog);for(const i of ['wpopi','wfx']){const g=document.getElementById(i);if(g)g.setAttribute('transform',`translate(${PX} ${fy})`)}}
// les personnages du décor se promènent (aller-retour) et changent de pose
const tri=u=>{const w=((u%2)+2)%2;return w<1?w:2-w};
function npcTick(){const d=DEC[curReg().id];if(!d||!d.ready||!document.getElementById('wimg')||document.hidden)return;const t=(Date.now()-(UI.npcT0||(UI.npcT0=Date.now())))/1000,R=400;
 for(const q of d.npcs){const g=document.getElementById('npc_'+q.id);if(!g)continue;const u=q.vx*t/R,w=((u%2)+2)%2,off=tri(u)*R*(q.vx>=0?1:-1),right=(w<1)===(q.vx>=0),fr=Math.floor(t*q.fps)%2?'walk1':'walk2',im=g.firstChild;
  const T=d.m.travel_px_near_layer,X0=d.m.popi_screen_x,yy=q.suit_le_relief&&d.el?q.y+relief(d,(q.x-X0)/T)-relief(d,(q.x+off-X0)/T):q.y;g.setAttribute('transform',`translate(${(q.x+off).toFixed(1)} ${yy.toFixed(1)}) scale(${right?1:-1} 1)`);const h=`saisons/personnages/${q.sprite}_${fr}.webp`;if(im.getAttribute('href')!==h)im.setAttribute('href',h)}}
setInterval(npcTick,110);
