// ───────── Popi, le compagnon (blob bleu-vert pastel) + les monstres du boss ─────────
const INK='#33466B';
const star5=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r;p+=(i?'L':'M')+(x+k*Math.cos(a)).toFixed(1)+' '+(y+k*Math.sin(a)).toFixed(1)}return`<path d="${p}Z" fill="${c}" stroke="#F2B63C" stroke-width="1" stroke-linejoin="round"/>`};
const heartP=(x,y,k,c)=>`<path d="M${x} ${y+5*k}c-9-5-11-12-6-14 3-1 5 1 6 3 1-2 3-4 6-3 5 2 3 9-6 14z" fill="${c}"/>`;
const EXPR=['clin','surpris','etoiles','coeur','langue','baille','gene','regard','motive','fatigue'];
const popiEyes=(m,look)=>{
 const arcU=`<path class="pl" d="M-21 -37q7-9 14 0M7 -37q7-9 14 0"/>`,arcD=`<path class="pl" d="M-21 -40q7 6 14 0M7 -40q7 6 14 0"/>`;
 const e=(x,rx=6,ry=7.8)=>`<g class="popi-e"><ellipse cx="${x+look}" cy="-40" rx="${rx}" ry="${ry}" fill="${INK}"/><circle cx="${x+look-2.1}" cy="-43.2" r="2.5" fill="#fff"/><circle cx="${x+look+2.3}" cy="-36.6" r="1.2" fill="#fff"/></g>`;
 if(m==='dort')return arcD;
 if(m==='mange'||m==='content')return arcU;
 if(m==='baille')return`<path class="pl" d="M-21 -41h14M7 -41h14"/>`;
 if(m==='clin')return e(-14)+`<path class="pl" d="M7 -38q7-8 14 0"/>`;
 if(m==='surpris')return e(-14,7.4,9.2)+e(14,7.4,9.2);
 if(m==='etoiles')return star5(-14,-40,10,'#FFD95A')+star5(14,-40,10,'#FFD95A')+`<circle cx="-16" cy="-43" r="1.8" fill="#fff"/><circle cx="12" cy="-43" r="1.8" fill="#fff"/>`;
 if(m==='coeur')return heartP(-14,-43,1.1,'#FF6F96')+heartP(14,-43,1.1,'#FF6F96');
 if(m==='fatigue')return`<path d="M-22 -39h16M6 -39h16" class="pl"/><ellipse cx="${-14+look}" cy="-35" rx="5.5" ry="3.2" fill="${INK}"/><ellipse cx="${14+look}" cy="-35" rx="5.5" ry="3.2" fill="${INK}"/><path d="M30 -58q-4 6 0 9 4-3 0-9z" fill="#8CD3F5"/>`;
 if(m==='motive')return e(-14)+e(14)+`<path class="pl" d="M-24 -52l15 5M24 -52l-15 5"/><path class="pl" style="stroke:#FFC22E;stroke-width:2" d="M-38 -62l-5-6M-34 -70l-2-7M38 -62l5-6M34 -70l2-7"/>`;
 if(m==='gene')return e(-14)+e(14)+`<path d="M30 -58q-4 6 0 9 4-3 0-9z" fill="#8CD3F5"/>`;
 return e(-14)+e(14)+(m==='triste'?`<path class="pl" d="M-22 -52q7-4 13 1M9 -51q7-5 13-1"/>`:'')};
const popiMouth=m=>m==='content'?`<path d="M-6.5 -31q6.5 12.5 13 0z" fill="#D9566B" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/><ellipse cx="0" cy="-26.6" rx="3.2" ry="1.9" fill="#FF9FB2"/>`
 :m==='mange'?`<g class="popi-munch"><ellipse cx="0" cy="-29" rx="4.8" ry="4.2" fill="#D9566B" stroke="${INK}" stroke-width="1.7"/></g>`
 :m==='dort'?`<ellipse cx="0" cy="-29.5" rx="2.2" ry="2.6" fill="#E8667A" opacity=".85"/>`
 :m==='triste'?`<path class="pl" d="M-4.5 -27q4.5-4.5 9 0"/>`
 :m==='surpris'?`<ellipse cx="0" cy="-28.5" rx="3.2" ry="4.2" fill="#D9566B" stroke="${INK}" stroke-width="1.6"/>`
 :m==='baille'?`<ellipse cx="0" cy="-27" rx="6.5" ry="8" fill="#D9566B" stroke="${INK}" stroke-width="1.7"/><ellipse cx="0" cy="-23.5" rx="3.6" ry="2.6" fill="#FF9FB2"/>`
 :m==='langue'?`<path class="pl" d="M-6.5 -31q6.5 8 13 0"/><path d="M-2.6 -27.4v5.5a2.6 2.6 0 0 0 5.2 0v-5.5z" fill="#FF8FA6" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`
 :m==='etoiles'||m==='coeur'?`<path d="M-6.5 -31q6.5 12.5 13 0z" fill="#D9566B" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>`
 :m==='gene'||m==='fatigue'?`<path class="pl" d="M-6 -29q3-3 6 0t6 0"/>`
 :m==='motive'?`<path d="M-6.5 -31q6.5 12.5 13 0z" fill="#D9566B" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>`
 :`<path class="pl" style="stroke-width:2" d="M-6 -31q3 4.500 6 0 3 4.500 6 0"/>`;
const flower=(x,y,s=1,c='#FFC6D8')=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-4.4" rx="3" ry="4.4" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="#FFE27A"/></g>`;

// ───────── les compagnons : même gabarit (pieds à y=0, visage à y≈-40), silhouettes différentes ─────────
const SP={
 popi:{n:'Popi le chat rose',d:'Câlin, rose et malicieux',p:0,c:['#F9B8CF','#D9739A','#F4A3BD','#E58AA8'],belly:'#FFE6EF'},
 blob:{n:'Bibou le blob',d:'Doux et menthe',p:0,c:['url(#popiG)','#3FA39E','#8FD9D0','#7ACBC3'],belly:'#E2FFF6'},
 chat:{n:'Mochi le chaton',d:'Câlin et malicieux',p:40,c:['#FFE2C6','#F2B58C','#FFD0AC','#F2B58C'],belly:'#FFF7EE'},
 lapin:{n:'Bouba le lapin',d:'Grandes oreilles, grand cœur',p:60,c:['#F5ECFF','#C9B6EE','#E7D9FA','#D9C8F4'],belly:'#FFFFFF'},
 panda:{n:'Mimi le panda',d:'Rond comme un nuage',p:80,c:['#FBFBFE','#C9CFDF','#3C4256','#3C4256'],belly:'#FFFFFF'},
 renard:{n:'Roux le renard',d:'Vif et rigolo',p:100,c:['#FFC896','#EE9A5E','#FFB178','#7A5240'],belly:'#FFF5E8'},
 grenouille:{n:'Gaga la grenouille',d:'Toujours de bonne humeur',p:120,c:['#BDEFB3','#7FCB8D','#A5E39C','#7FCB8D'],belly:'#F2FFE9'},
 pingouin:{n:'Pino le pingouin',d:'Un peu frileux, très mignon',p:150,c:['#9DB4F0','#6F88D6','#8AA4EA','#FFB45E'],belly:'#FFFFFF'}};
const SPK=Object.keys(SP);
const spParts=k=>{const c=SP[k].c,w=c[0],ears=(l,r)=>l+r;let back='',front='',deco='',nose='',bow='';
 if(k==='popi'){front=`<path d="M-37 -57L-39 -92 -11 -69z" fill="${w}" stroke="${c[1]}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-32 -63L-33 -83 -17 -70z" fill="#FFC3D6"/><path d="M37 -57L39 -92 11 -69z" fill="${w}" stroke="${c[1]}" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 -63L33 -83 17 -70z" fill="#FFC3D6"/>`;
  deco=`<path d="M-31 -38l-17-4M-31 -33l-17 2M31 -38l17-4M31 -33l17 2" stroke="${c[1]}" stroke-width="1.7" stroke-linecap="round" fill="none"/>`;nose=`<path d="M-3.5 -35.5h7l-3.5 4z" fill="#FF7AA2"/>`;
  bow=`<g transform="translate(27 -68) rotate(14) scale(.9)"><path d="M0 0L-22-13v26zM0 0L22-13v26z" fill="#A690E0" stroke="#6F58B8" stroke-width="2.2" stroke-linejoin="round"/><path d="M-15-5l7 3M15-5l-7 3" stroke="#C9BBF0" stroke-width="2" stroke-linecap="round"/><circle r="6" fill="#FFD54F" stroke="#D9A02A" stroke-width="2"/></g>`}
 if(k==='chat'){back=`<path d="M40 -12q26-4 22-30" stroke="${c[1]}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  front=`<path d="M-33 -56L-36 -86 -12 -70z" fill="${w}"/><path d="M33 -56L36 -86 12 -70z" fill="${w}"/><path d="M-31 -62L-32 -78 -19 -70z" fill="#FFB3C6"/><path d="M31 -62L32 -78 19 -70z" fill="#FFB3C6"/>`;
  deco=`<path d="M-4 -70q0 8 3 12M0 -71v10M4 -70q0 8-3 12" stroke="${c[1]}" stroke-width="2.4" stroke-linecap="round" fill="none"/><path class="pl" style="stroke-width:1.3" d="M-27 -33l-13-2M-27 -29l-13 2M27 -33l13-2M27 -29l13 2"/>`;nose=`<path d="M-2.6 -35.5h5.2l-2.6 3z" fill="#FF8FA6"/>`}
 if(k==='lapin'){back=`<ellipse cx="-15" cy="-96" rx="8.5" ry="25" fill="${w}" transform="rotate(-9 -15 -96)"/><ellipse cx="15" cy="-96" rx="8.5" ry="25" fill="${w}" transform="rotate(9 15 -96)"/><ellipse cx="-15" cy="-96" rx="4.4" ry="19" fill="#FFC1D4" transform="rotate(-9 -15 -96)"/><ellipse cx="15" cy="-96" rx="4.4" ry="19" fill="#FFC1D4" transform="rotate(9 15 -96)"/><circle cx="42" cy="-10" r="8" fill="#fff"/>`;nose=`<path d="M-2.4 -35.5h4.8l-2.4 2.8z" fill="#FF8FA6"/>`}
 if(k==='panda'){front=`<circle cx="-30" cy="-66" r="11.5" fill="${c[2]}"/><circle cx="30" cy="-66" r="11.5" fill="${c[2]}"/>`;back=`<circle cx="44" cy="-10" r="6" fill="#fff"/>`;deco=`<ellipse cx="-14" cy="-40" rx="11" ry="13" fill="${c[2]}" transform="rotate(18 -14 -40)"/><ellipse cx="14" cy="-40" rx="11" ry="13" fill="${c[2]}" transform="rotate(-18 14 -40)"/>`;nose=`<ellipse cx="0" cy="-34.5" rx="3.4" ry="2.4" fill="${c[2]}"/>`}
 if(k==='renard'){back=`<path d="M38 -10q30 2 26-34-18 6-30 24z" fill="${c[0]}"/><path d="M64 -44q-4 14-16 16 6-6 6-14z" fill="#fff"/>`;
  front=`<path d="M-34 -58L-38 -90 -12 -70z" fill="${c[0]}"/><path d="M34 -58L38 -90 12 -70z" fill="${c[0]}"/><path d="M-33 -66L-35 -83 -21 -72z" fill="${c[3]}"/><path d="M33 -66L35 -83 21 -72z" fill="${c[3]}"/>`;
  deco=`<ellipse cx="0" cy="-27" rx="17" ry="11" fill="#fff" opacity=".92"/><path d="M-40 -36l-9 3 9 7zM40 -36l9 3-9 7z" fill="#fff"/>`;nose=`<ellipse cx="0" cy="-34.5" rx="3" ry="2.2" fill="#5A3F36"/>`}
 if(k==='grenouille'){back=`<circle cx="-22" cy="-70" r="14" fill="${c[0]}"/><circle cx="22" cy="-70" r="14" fill="${c[0]}"/>`;front=`<ellipse cx="-26" cy="-76" rx="4" ry="6" fill="#fff" opacity=".55" transform="rotate(25 -26 -76)"/>`;deco=`<circle cx="-20" cy="-56" r="2.4" fill="#6FBF80" opacity=".7"/><circle cx="-12" cy="-62" r="1.8" fill="#6FBF80" opacity=".7"/><circle cx="19" cy="-58" r="2.2" fill="#6FBF80" opacity=".7"/>`}
 if(k==='pingouin'){back=`<ellipse cx="-44" cy="-26" rx="7" ry="15" fill="${c[1]}" transform="rotate(20 -44 -26)"/><ellipse cx="44" cy="-26" rx="7" ry="15" fill="${c[1]}" transform="rotate(-20 44 -26)"/>`;deco=`<path d="M-26 -62q26-22 52 0 0 28-26 28T-26 -62z" fill="#fff" opacity=".96"/>`;nose=`<path d="M-4.5 -36q4.5-3 9 0l-4.5 6z" fill="#FFB45E" stroke="#E8923A" stroke-width="1" stroke-linejoin="round"/>`}
 return{back,front,deco,nose,bow}};
// accessoires (tenues) : se posent sur la tête
const OUTFITS={
 bonnet:{n:'Bonnet de Noël',f:()=>`<g transform="translate(2 -68) rotate(8)"><path d="M-22 0q4-30 24-34 14 3 20 34z" fill="#E8556A"/><path d="M-24 0q24 8 46 0l1-7q-24 8-48 0z" fill="#fff"/><circle cx="2" cy="-35" r="6.5" fill="#fff"/></g>`},
 sorciere:{n:'Chapeau de sorcière',f:()=>`<g transform="translate(0 -69) rotate(-6)"><ellipse cx="0" cy="0" rx="30" ry="6" fill="#6E58B8"/><path d="M-16 -1q2-24 10-34 4 8 10 34z" fill="#8A72D8"/><rect x="-16" y="-8" width="24" height="5" fill="#FFB35E"/></g>`},
 noeud:{n:'Nœud Saint-Valentin',f:()=>`<g transform="translate(-24 -66) rotate(-18)"><path d="M0 0L-13-8v16zM0 0L13-8v16z" fill="#FF7FA6"/><circle r="4" fill="#FF5D8E"/></g>`},
 oreilles:{n:'Serre-tête de Pâques',f:()=>`<path d="M-26 -62q26-18 52 0" stroke="#FFD0E2" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="-82" rx="5.6" ry="16" fill="#FFE3EE" transform="rotate(-12 -14 -82)"/><ellipse cx="14" cy="-82" rx="5.6" ry="16" fill="#FFE3EE" transform="rotate(12 14 -82)"/><ellipse cx="-14" cy="-82" rx="2.8" ry="11" fill="#FFB3CB" transform="rotate(-12 -14 -82)"/><ellipse cx="14" cy="-82" rx="2.8" ry="11" fill="#FFB3CB" transform="rotate(12 14 -82)"/>`},
 lunettes:{n:'Lunettes de soleil',f:()=>`<g><rect x="-24" y="-47" width="20" height="14" rx="6" fill="#3B3F66" opacity=".92"/><rect x="4" y="-47" width="20" height="14" rx="6" fill="#3B3F66" opacity=".92"/><path d="M-4 -42h8" stroke="#3B3F66" stroke-width="2.4"/><path d="M-21 -45l7-1" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>`}};
const PN=()=>{try{return(S.pet&&S.pet.name)||'Popi'}catch(e){return'Popi'}};
const petKind=()=>{try{return(S.pet&&S.pet.kind&&SP[S.pet.kind])?S.pet.kind:'blob'}catch(e){return'blob'}};
const petOutfit=()=>{try{return S.pet&&S.pet.outfit&&OUTFITS[S.pet.outfit]?S.pet.outfit:''}catch(e){return''}};
const faceInner=(m,look)=>popiEyes(m,look)+popiMouth(m);
function popi(o={}){
 const m=o.mood||'attend',st=Math.max(1,Math.min(4,o.st||1)),look=o.look||0,k=o.kind&&SP[o.kind]?o.kind:petKind(),out=o.outfit!==undefined?o.outfit:petOutfit(),sp=SP[k],c=sp.c,pt=spParts(k),hat=out&&out!=='lunettes'&&out!=='noeud';
 let g='';
 if(st>=4)g+=`<g transform="translate(0 -40)"><g class="popi-orbit">${[0,120,240].map(a=>`<path d="M0 -62l2.4 5.6 5.8 2.2-5.8 2.2-2.4 5.6-2.4-5.6-5.8-2.2 5.8-2.2z" fill="#FFE27A" transform="rotate(${a})"/>`).join('')}</g></g>`;
 const foot=k==='pingouin'?c[3]:k==='panda'?c[2]:k==='renard'?c[3]:c[3];
 g+=`<ellipse cx="0" cy="5" rx="42" ry="6.5" fill="#3A5A7A" opacity=".14"/><ellipse cx="-17" cy="1" rx="10.5" ry="5.6" fill="${foot}"/><ellipse cx="17" cy="1" rx="10.5" ry="5.6" fill="${foot}"/>`;
 g+=`<g class="popi-b">${pt.back}`;
 g+=`<ellipse class="popi-arm" cx="-47" cy="-24" rx="7" ry="10" fill="${c[2]}" transform="rotate(30 -47 -24)"/><ellipse class="popi-arm r" cx="47" cy="-24" rx="7" ry="10" fill="${c[2]}" transform="rotate(-30 47 -24)"/>`;
 g+=`<path d="M-43 -6C-55 -20 -52 -67 0 -68S55 -20 43 -6C39 5 -39 5 -43 -6Z" fill="${c[0]}" stroke="${k==='blob'?'#3FA39E':c[1]}" stroke-width="2.4" stroke-linejoin="round"/>${pt.front}`;
 g+=`<ellipse cx="0" cy="-8" rx="37" ry="9" fill="${c[1]}" opacity=".26"/><ellipse cx="0" cy="-17" rx="20" ry="12" fill="${sp.belly}" opacity=".7"/>${pt.deco}`;
 g+=`<ellipse cx="-25" cy="-53" rx="8.5" ry="12" fill="#fff" opacity=".62" transform="rotate(26 -25 -53)"/><circle cx="-11" cy="-63" r="3" fill="#fff" opacity=".9"/><path d="M30 -52q6 14 2 30" stroke="${k==='popi'?'#D9739A':'#3FA39E'}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".16"/>`;
 g+=`<ellipse cx="-24.5" cy="-29" rx="6.8" ry="4.3" fill="#FFA7BE" opacity=".78"/><ellipse cx="24.5" cy="-29" rx="6.8" ry="4.3" fill="#FFA7BE" opacity=".78"/>`;
 g+=`<g data-face="${k}" data-look="${look}">${faceInner(m,look)}</g>${pt.nose}`;
 if(out)g+=OUTFITS[out].f();
 if(pt.bow&&!hat)g+=pt.bow;
 if(st>=2)g+=flower(-27,-60,.8,'#FFC6D8');
 if(st>=3)g+=flower(-14,-66,.6,'#fff');
 if(st>=4&&!hat)g+=`<g transform="translate(15 -70) rotate(14)"><path d="M-10 0l2.5-9 5 5 2.5-8 2.5 8 5-5 2.5 9z" fill="#FFD95A" stroke="#F2B63C" stroke-width="1.2" stroke-linejoin="round"/><circle cx="0" cy="-3.6" r="1.7" fill="#FF8FA6"/></g>`;
 g+=`</g>`;
 if(m==='dort')g+=`<g><text class="zz" x="28" y="-58" font-size="14">z</text><text class="zz b" x="34" y="-68" font-size="11">z</text><text class="zz c" x="22" y="-72" font-size="9">z</text></g>`;
 return`<g class="${m==='content'||m==='mange'?'pcheer':''}">${g}</g>`}
// petit sprite autonome (liste, assistant de création…)
const popiIcon=(size=60,mood='content',st=1)=>`<svg class="ic" width="${size}" height="${size*1.1}" viewBox="-52 -96 104 108" aria-hidden="true">${popi({mood,st})}</svg>`;

// ───────── objets du soin ─────────
const spBerry=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 12c-9 0-14-6-12-14 2-7 7-10 12-10s10 3 12 10c2 8-3 14-12 14z" fill="#FF7F9C"/><path d="M0-8c-1.5-5-6-6-9-4 1 4 5 6 9 4zm0 0c2-5 6-6 9-3-1 4-5 6-9 3z" fill="#6CBF8B"/><ellipse cx="-6" cy="-1" rx="2.3" ry="3.5" fill="#fff" opacity=".5"/></g>`;
const spDrop=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-14C-6-5-11 0-11 6a11 11 0 0 0 22 0C11 0 6-5 0-14z" fill="#8CD3F5"/><ellipse cx="-4" cy="6" rx="2.2" ry="4" fill="#fff" opacity=".6"/></g>`;
const spBall=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" fill="#FFD76A"/><path d="M-10-3c6 3 14 3 20 0M-10 4c6-3 14-3 20 0" stroke="#FFB84A" stroke-width="2.2" fill="none"/><ellipse cx="-4" cy="-6" rx="3" ry="1.8" fill="#fff" opacity=".6"/></g>`;
const hearts=(n=5)=>Array.from({length:n},(_,i)=>`<path class="heart" style="--dx:${(i-2)*13}px;animation-delay:${i*.14}s" d="M0 -48c-9-9-22 3-8 14 4 3 8 6 8 6s4-3 8-6c14-11 1-23-8-14z" transform="translate(${(i-2)*17} ${-12-(i%2)*10})" fill="#FF8FB1"/>`).join('');

// ───────── les monstres du boss (ils s'abîment quand ses PV baissent) ─────────
const BOSSES=[
 {id:'colosse',n:'Le Colosse des 30 kilos',c:['#C3CFDD','#98A9BE']},
 {id:'dragon',n:'Le Dragon de la flemme',c:['#CDB9F5','#A28BDF']},
 {id:'mur',n:'Le Mur de la routine',c:['#F6BBA8','#DC8E7B']},
 {id:'reine',n:'La Reine du canapé',c:['#F8B0CE','#DB84AA']}];
const mFace=(x,y,hp,s=1)=>{const I='#3A3558';
 if(hp<=.28)return`<g stroke="${I}" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M${x-13*s} ${y-4*s}l7 7M${x-6*s} ${y-4*s}l-7 7M${x+6*s} ${y-4*s}l7 7M${x+13*s} ${y-4*s}l-7 7"/><path d="M${x-5*s} ${y+10*s}q5-5 10 0"/></g><ellipse cx="${x}" cy="${y+13*s}" rx="2.5" ry="3.2" fill="#FF8FA6"/>`;
 if(hp<=.6)return`<g><ellipse cx="${x-9*s}" cy="${y}" rx="4.4" ry="5.6" fill="${I}"/><ellipse cx="${x+9*s}" cy="${y}" rx="4.4" ry="5.6" fill="${I}"/><circle cx="${x-10.4*s}" cy="${y-2*s}" r="1.7" fill="#fff"/><circle cx="${x+7.6*s}" cy="${y-2*s}" r="1.7" fill="#fff"/><path d="M${x-15*s} ${y-9*s}l9 -3M${x+15*s} ${y-9*s}l-9 -3" stroke="${I}" stroke-width="2.2" stroke-linecap="round"/><path d="M${x-5*s} ${y+10*s}q2.5-3 5 0t5 0" fill="none" stroke="${I}" stroke-width="2" stroke-linecap="round"/></g>`;
 return`<g><ellipse cx="${x-9*s}" cy="${y}" rx="4.4" ry="5.6" fill="${I}"/><ellipse cx="${x+9*s}" cy="${y}" rx="4.4" ry="5.6" fill="${I}"/><circle cx="${x-10.4*s}" cy="${y-2*s}" r="1.7" fill="#fff"/><circle cx="${x+7.6*s}" cy="${y-2*s}" r="1.7" fill="#fff"/><path d="M${x-15*s} ${y-11*s}l10 4M${x+15*s} ${y-11*s}l-10 4" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/><path d="M${x-6*s} ${y+8*s}q6 6 12 0z" fill="#fff" stroke="${I}" stroke-width="1.8" stroke-linejoin="round"/></g>`};
const mBlob=(x,y,c,hp,i)=>`<g class="mwob" style="animation-delay:-${i*.7}s"><path d="M${x-13} ${y}c-4-16 4-26 13-26s17 10 13 26z" fill="${c}"/><circle cx="${x-5}" cy="${y-14}" r="2.3" fill="#3A3558"/><circle cx="${x+5}" cy="${y-14}" r="2.3" fill="#3A3558"/><path d="M${x-3} ${y-8}q3 3 6 0" stroke="#3A3558" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${x-9} ${y-24}l-2-7 6 4zM${x+9} ${y-24}l2-7-6 4z" fill="${c}"/></g>`;
function bossBody(b,hp){ // dessiné autour de (0,0) = pieds, ~90 px de haut
 const [c1,c2]=b.c;let s='';
 const cracks=(a)=>hp<.75?`<path d="M${a[0]} ${a[1]}l6 10-7 8 6 9" stroke="#4A5873" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+(hp<.5?`<path d="M${a[0]+34} ${a[1]+4}l-6 9 7 7" stroke="#4A5873" stroke-width="2.2" fill="none" stroke-linecap="round"/>`:''):'';
 if(b.id==='colosse'){
  s+=`<rect x="-24" y="-20" width="17" height="20" rx="7" fill="${c2}"/><rect x="7" y="-20" width="17" height="20" rx="7" fill="${c2}"/><rect x="-37" y="-84" width="74" height="70" rx="26" fill="${c1}"/><ellipse cx="-14" cy="-72" rx="9" ry="5" fill="#fff" opacity=".35"/>`;
  s+=`<rect x="-21" y="-40" width="42" height="21" rx="9" fill="${c2}"/><text x="0" y="-25" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="12" fill="#fff">30 kg</text>`;
  s+=`<circle cx="-47" cy="-44" r="12" fill="${c1}"/><circle cx="47" cy="-44" r="12" fill="${c1}"/><rect x="38" y="-62" width="5" height="28" rx="2.5" fill="#5E6E88"/><rect x="31" y="-66" width="19" height="9" rx="4" fill="#5E6E88"/><rect x="31" y="-38" width="19" height="9" rx="4" fill="#5E6E88"/>`;
  s+=`<path d="M-26-83q8-9 16-3 6-7 14-1 8-5 18 3" fill="#9BD6A5"/>`+mFace(0,-62,hp,1)+cracks([-16,-82]);
  if(hp<.5)s+=`<rect x="14" y="-76" width="16" height="7" rx="3" fill="#FFE9C7" transform="rotate(-18 22 -72)"/>`}
 else if(b.id==='dragon'){
  const dr=(1-hp)*34;
  s+=`<path d="M30 -10q36-2 30-34-10 6-14 24z" fill="${c2}"/><g transform="rotate(${-dr} -20 -52)"><path d="M-22 -56l-34-20 4 28 26 8z" fill="${c2}"/></g><g transform="rotate(${dr} 20 -52)"><path d="M22 -56l34-20-4 28-26 8z" fill="${c2}"/></g>`;
  s+=`<ellipse cx="0" cy="-34" rx="42" ry="36" fill="${c1}"/><ellipse cx="0" cy="-22" rx="26" ry="19" fill="#F4ECFF"/><path d="M-22-64l-7-16 14 8zM22-64l7-16-14 8z" fill="#FFE59A"/><path d="M-30-8l8 8h-16zM30-8l8 8h-16z" fill="${c1}"/>`;
  s+=`<ellipse cx="-14" cy="-56" rx="9" ry="5" fill="#fff" opacity=".35"/>`+mFace(0,-44,hp,1);
  if(hp>.4)s+=`<g class="flick"><path d="M8-30q22-8 28 0-12 2-12 8-6-4-16-8z" fill="#FFB35C" opacity="${.4+hp*.6}"/></g>`;else s+=`<circle cx="26" cy="-34" r="4" fill="#B9C0CF" opacity=".7"/><circle cx="34" cy="-42" r="3" fill="#B9C0CF" opacity=".5"/>`;
  if(hp<.5)s+=`<rect x="16" y="-62" width="16" height="7" rx="3" fill="#FFE9C7" transform="rotate(20 24 -58)"/>`}
 else if(b.id==='mur'){
  const rows=5,cols=4,w=19,h=13,tot=rows*cols,order=[...Array(tot).keys()].sort((a,b2)=>(-Math.floor(a/cols)*10+((a*7+3)%11))-(-Math.floor(b2/cols)*10+((b2*7+3)%11))),vis=Math.ceil(hp*tot),gone=new Set(order.slice(0,tot-vis));
  s+=`<rect x="-26" y="-14" width="16" height="14" rx="6" fill="${c2}"/><rect x="10" y="-14" width="16" height="14" rx="6" fill="${c2}"/>`;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c;if(gone.has(i)&&r>0)continue;const off=r%2?9:0,x=-38+c*w+off;if(x<-40||x+w>42)continue;s+=`<rect x="${x}" y="${-14-(r+1)*h}" width="${w-2}" height="${h-2}" rx="4" fill="${(r+c)%2?c1:'#F9CDBE'}"/>`}
  const faceHp=Math.max(hp,.3);s+=mFace(0,-52,faceHp,1);
  gone.forEach(i=>{if(i%2===0)s+=`<rect x="${-58+(i*9)%110}" y="-9" width="14" height="9" rx="3" fill="${c2}" transform="rotate(${(i*23)%40-20} ${-50+(i*9)%110} -4)"/>`})}
 else{
  const lose=hp<.66?1:0,lose2=hp<.33?1:0;
  s+=`<rect x="-34" y="-12" width="9" height="12" rx="4" fill="#B96A8E"/><rect x="25" y="-12" width="9" height="12" rx="4" fill="#B96A8E"/><rect x="-46" y="-52" width="20" height="42" rx="10" fill="${c2}"/><rect x="26" y="-52" width="20" height="42" rx="10" fill="${c2}"/><rect x="-40" y="-70" width="80" height="62" rx="20" fill="${c1}"/><rect x="-33" y="-28" width="66" height="22" rx="10" fill="${c2}"/>`;
  if(!lose)s+=`<circle cx="-26" cy="-62" r="12" fill="#FFD6E6"/>`;if(!lose2)s+=`<circle cx="26" cy="-62" r="12" fill="#FFE7F0"/>`;
  s+=mFace(0,-48,hp,1);
  const t=(1-hp)*28;s+=`<g transform="translate(${hp<.2?24:0} ${hp<.2?58:0}) rotate(${hp<.2?40:t} 0 -76)"><path d="M-14-70l3-12 6 6 5-10 5 10 6-6 3 12z" fill="#FFD95A" stroke="#F2B63C" stroke-width="1.4" stroke-linejoin="round"/></g>`;
  if(lose)s+=`<circle cx="-58" cy="-6" r="9" fill="#FFD6E6"/>`;if(lose2)s+=`<circle cx="60" cy="-5" r="9" fill="#FFE7F0"/>`;
  if(hp<.5)s+=`<path d="M10-70l5 6-5 6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="30" cy="-38" r="3" fill="#fff"/>`}
 if(hp<=.3)s+=`<g transform="translate(0 -62)"><g class="popi-orbit">${[0,120,240].map(a=>`<path d="M0-52l2 4.5 4.6 1.8-4.6 1.8-2 4.5-2-4.5-4.6-1.8 4.6-1.8z" fill="#FFE27A" transform="rotate(${a})"/>`).join('')}</g></g>`;
 return s}
function bossScene(b,hp,hit){ // hp : 0..1
 const sc=hp<=0?.62:.74+.26*hp;
 let s=`<svg viewBox="0 0 300 170" role="img" aria-label="${b.n}">`;
 s+=`<ellipse cx="150" cy="150" rx="118" ry="14" fill="#E8B9C6" opacity=".35"/>`;
 [[44,150,.8],[256,150,.5],[88,152,.3]].forEach(([x,y,th],i)=>{if(hp>th)s+=mBlob(x,y,i%2?b.c[1]:b.c[0],hp,i)});
 s+=`<g class="${hit?'shake':''}"><g transform="translate(150 150) scale(${sc}) ${hp<=0?'rotate(-14)':''}">${bossBody(b,Math.max(0,hp))}</g></g>`;
 if(hp<=0)s+=`<g transform="translate(222 98)"><path d="M0 0v50" stroke="#8A6E5A" stroke-width="3" stroke-linecap="round"/><path d="M0 2h28l-6 8 6 8H0z" fill="#fff" stroke="#E5E0EA" stroke-width="1"/></g>`;
 return s+'</svg>'}
