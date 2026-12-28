/* World Hecla - desenhos (1 unidade = 1 cm; pés/base em y=0) */
const OL='#3b2340';
const L5=`stroke="${OL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const L3=`stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
let UID=0;const uid=()=> 'u'+(++UID)+Math.random().toString(36).slice(2,6);

/* ---------- opções do criador de pessoas ---------- */
const OPC={
 pele:['#ffe0c8','#f7d3b5','#eab98f','#d39a6a','#b07a4f','#8a5a3c','#6a4228','#4a2e1c'],
 olhos:['brilho','redondo','cilios','feliz','sono','estrela'],
 corOlho:['#5a2a10','#1f5fb0','#2f8a3a','#7a7a7a','#8a3fd8','#111111','#c47a3a'],
 sobr:['fina','grossa','alta','nenhuma'],
 boca:['sorriso','aberto','lingua','o','dentinho','timido','beijo'],
 rosto:['bochecha','sardas','ambos','nada'],
 cabelo:['longo','curto','coques','rabo','trancas','cacheado','chanel','chiquinha','franja','black','raspado','careca'],
 corCabelo:['#2a1a14','#5a3a2a','#8a5a2b','#c47a3a','#f2c04f','#fff0a0','#e84a3a','#ff6fb0','#8a3fd8','#3f7fe0','#3fae4a','#e9e9e9'],
 blusa:['camiseta','manga','regata','moletom','laco','vestido'],
 corBlusa:['#b15cff','#ff6fb0','#ffd23f','#4d96ff','#3bceac','#ff8c42','#ff4d4d','#ffffff','#2b2f45','#8fd18a'],
 baixo:['saia','calca','short','saiaLonga'],
 corBaixo:['#ff7fc0','#4d96ff','#2a5bd7','#ffd23f','#3bceac','#b15cff','#2b2f45','#ffffff','#ff8c42','#8a5a2b'],
 estampa:['lisa','bolinhas','listras','estrelas','coracoes'],
 sapato:['tenis','bota','sandalia','sapatilha'],
 corSapato:['#ff4d8d','#2a5bd7','#ffffff','#2b2f45','#ffd23f','#ff8c42','#8a3fd8','#3fae4a'],
 enfeite:['nada','laco','tiara','flor','chapeu','bone','coroa','oculos','fone','orelhinhas'],
 corEnfeite:['#ff4d8d','#ffd23f','#4d96ff','#3fae4a','#b15cff','#ffffff','#ff8c42'],
 altura:[0.9,1.1,1.3,1.6,1.75]
};
const ROT={altura:['Bebê grande','Criança','Criança grande','Adolescente','Adulto']};
function pessoaPadrao(){return{pele:'#8a5a3c',olhos:'brilho',corOlho:'#5a2a10',sobr:'fina',boca:'sorriso',rosto:'bochecha',cabelo:'longo',corCabelo:'#2a1a14',blusa:'camiseta',corBlusa:'#b15cff',baixo:'saia',corBaixo:'#ff7fc0',estampa:'lisa',sapato:'tenis',corSapato:'#ff4d8d',enfeite:'laco',corEnfeite:'#ff4d8d',altura:1.1}}
function pessoaAleatoria(){const r=a=>a[Math.floor(Math.random()*a.length)];const c={};for(const k in OPC)c[k]=r(OPC[k]);c.altura=r([0.9,1.1,1.3]);return c}
function escurece(hex,f=.82){const n=parseInt(hex.slice(1),16);const r=Math.round(((n>>16)&255)*f),g=Math.round(((n>>8)&255)*f),b=Math.round((n&255)*f);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function clareia(hex,f=.35){const n=parseInt(hex.slice(1),16);const m=v=>Math.round(v+(255-v)*f);const r=m((n>>16)&255),g=m((n>>8)&255),b=m(n&255);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function estampaFill(cor,est,defs){if(est==='lisa')return cor;const id=uid(),c2=clareia(cor,.55);let m='';
 if(est==='bolinhas')m=`<circle cx="7" cy="7" r="3.6" fill="${c2}"/><circle cx="19" cy="19" r="3.6" fill="${c2}"/>`;
 if(est==='listras')m=`<rect x="0" y="0" width="26" height="7" fill="${c2}"/><rect x="0" y="13" width="26" height="7" fill="${c2}"/>`;
 if(est==='estrelas')m=`<path d="M8 2l1.8 4 4.4.4-3.3 2.9 1 4.3L8 11.4 4.1 13.6l1-4.3L1.8 6.4l4.4-.4z" fill="${c2}"/><path d="M20 14l1.4 3 3.3.3-2.5 2.2.8 3.2L20 21l-3 1.7.8-3.2-2.5-2.2 3.3-.3z" fill="${c2}"/>`;
 if(est==='coracoes')m=`<path d="M8 12c-6-4-5-9-1.5-9 1.4 0 1.5 1 1.5 1s.1-1 1.5-1C13 3 14 8 8 12z" fill="${c2}"/><path d="M20 24c-6-4-5-9-1.5-9 1.4 0 1.5 1 1.5 1s.1-1 1.5-1c3.5 0 4.5 5-1.5 9z" fill="${c2}"/>`;
 defs.push(`<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${cor}"/>${m}</pattern>`);return`url(#${id})`}

function olhoSVG(tipo,cor,lado){const s=lado<0?'scale(-1 1)':'';
 if(tipo==='feliz')return`<g transform="${s}"><path d="M-16 4 q16 -22 32 0" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
 if(tipo==='redondo')return`<g transform="${s}"><ellipse rx="9" ry="11" fill="${OL}"/><circle cx="-3" cy="-4" r="3.4" fill="#fff"/></g>`;
 if(tipo==='sono')return`<g transform="${s}"><ellipse rx="16" ry="18" fill="#fff" ${L3}/><ellipse cy="4" rx="11" ry="13" fill="${cor}"/><ellipse cy="6" rx="5.5" ry="7" fill="#1d0f18"/><circle cx="-3" cy="1" r="3" fill="#fff"/><path d="M-17 -2 q17 -8 34 0 v-18 h-34z" fill="var(--pele)" ${L3}/></g>`;
 const big=tipo==='brilho'||tipo==='cilios'||tipo==='estrela';
 let g=`<g transform="${s}"><ellipse rx="17" ry="21" fill="#fff" ${L3}/><ellipse cy="3" rx="13" ry="17" fill="${cor}"/><ellipse cy="5" rx="6.5" ry="8.5" fill="#1d0f18"/>`;
 if(tipo==='estrela')g+=`<path d="M0 -6l2.4 5 5.4.5-4 3.6 1.2 5.3L0 5.6-5 8.4l1.2-5.3-4-3.6 5.4-.5z" fill="#fff"/>`;else g+=`<ellipse cx="-5" cy="-6" rx="5" ry="6" fill="#fff"/><circle cx="5" cy="9" r="2.6" fill="#fff"/>`;
 g+=`<path d="M-19 -14 Q0 -30 19 -14" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(tipo==='cilios')g+=`<path d="M14 -17 l8 -8 M18 -11 l9 -4 M8 -21 l4 -9" stroke="${OL}" stroke-width="3.5" stroke-linecap="round"/>`;
 return g+'</g>'}
function bocaSVG(t){switch(t){
 case'aberto':return`<path d="M-17 -206 q17 26 34 0z" fill="#9a2a40" ${L3}/><path d="M-9 -196 q9 -7 18 0 q-9 6 -18 0z" fill="#ff7f9a"/>`;
 case'lingua':return`<path d="M-15 -206 q15 16 30 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M-2 -200 q8 14 14 -1" fill="#ff6f8f" ${L3}/>`;
 case'o':return`<ellipse cx="0" cy="-202" rx="8" ry="10" fill="#9a2a40" ${L3}/>`;
 case'dentinho':return`<path d="M-17 -207 q17 22 34 0z" fill="#9a2a40" ${L3}/><rect x="-7" y="-207" width="14" height="7" rx="2" fill="#fff"/>`;
 case'timido':return`<path d="M-7 -203 q7 5 14 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
 case'beijo':return`<path d="M-3 -210 q8 0 4 6 q6 2 0 8 q-4 0 -6 -1" stroke="${OL}" stroke-width="4" fill="#ff6f8f" stroke-linecap="round"/>`;
 default:return`<path d="M-16 -208 q16 16 32 0" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`}}
function sobrSVG(t,cor){const c=escurece(cor,.7);if(t==='nenhuma')return'';
 const w=t==='grossa'?9:5,y=t==='alta'?-298:-286;return`<path d="M-50 ${y} q16 -14 34 -6 M16 ${y-6} q18 -8 34 6" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`}
function cabeloTras(t,c){const d=escurece(c,.85);switch(t){
 case'longo':case'franja':return`<path d="M-82 -246 q-10 90 -22 160 q34 12 56 -22 q-6 -60 -4 -120z M82 -246 q10 90 22 160 q-34 12 -56 -22 q6 -60 4 -120z" fill="${c}" ${L5}/>`;
 case'rabo':return`<path d="M60 -320 q70 0 66 80 q-4 70 -40 110 q-6 -60 -34 -96z" fill="${c}" ${L5}/>`;
 case'trancas':return [-1,1].map(s=>`<g transform="scale(${s} 1)">${[0,1,2,3].map(i=>`<ellipse cx="${78+i*2}" cy="${-220+i*34}" rx="16" ry="20" fill="${c}" ${L3}/>`).join('')}<circle cx="86" cy="-92" r="9" fill="var(--enf)" ${L3}/></g>`).join('');
 case'chiquinha':return [-1,1].map(s=>`<g transform="scale(${s} 1)"><path d="M70 -300 q60 -10 70 50 q6 50 -24 80 q-6 -50 -40 -80z" fill="${c}" ${L5}/><circle cx="74" cy="-298" r="10" fill="var(--enf)" ${L3}/></g>`).join('');
 case'chanel':return`<path d="M-86 -256 q-4 60 4 86 h40 v-50z M86 -256 q4 60 -4 86 h-40 v-50z" fill="${c}" ${L5}/>`;
 case'cacheado':return`<g fill="${c}" ${L3}>${[[-80,-300,34],[80,-300,34],[-92,-250,32],[92,-250,32],[-86,-200,30],[86,-200,30],[-70,-170,26],[70,-170,26]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
 default:return''}}
function cabeloFrente(t,c){const h=clareia(c,.3);switch(t){
 case'longo':return`<path d="M-82 -246 q-6 -112 82 -110 q88 -2 82 110 q-20 -50 -40 -60 q-10 22 -42 30 q10 -18 6 -32 q-30 36 -88 62z" fill="${c}" ${L5}/><path d="M-40 -330 q30 -14 66 -4" stroke="${h}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 case'franja':return`<path d="M-82 -246 q-6 -112 82 -110 q88 -2 82 110 q-8 -18 -14 -34 h-136 q-6 16 -14 34z" fill="${c}" ${L5}/><path d="M-40 -330 q30 -14 66 -4" stroke="${h}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 case'coques':return`<circle cx="-58" cy="-332" r="34" fill="${c}" ${L5}/><circle cx="58" cy="-332" r="34" fill="${c}" ${L5}/><path d="M-80 -250 q-4 -104 80 -104 q84 0 80 104 q-14 -36 -30 -46 q-6 18 -30 22 q8 -14 4 -28 q-22 24 -46 24 q8 -12 6 -22 q-22 26 -64 50z" fill="${c}" ${L5}/><path d="M-30 -340 q24 -10 52 -2" stroke="${h}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 case'black':return`<circle cx="0" cy="-360" r="56" fill="${c}" ${L5}/><path d="M-80 -256 q-4 -100 80 -100 q84 0 80 100 q-30 -40 -80 -42 q-50 2 -80 42z" fill="${c}" ${L5}/><rect x="-40" y="-322" width="80" height="14" rx="7" fill="var(--enf)" ${L3}/>`;
 case'raspado':return`<path d="M-78 -262 q-2 -92 78 -92 q80 0 78 92 q-18 -54 -78 -56 q-60 2 -78 56z" fill="${c}" ${L3}/>`;
 case'careca':return`<path d="M-30 -330 q24 -12 52 -4" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`;
 case'cacheado':return`<g fill="${c}" ${L3}>${[[-60,-338,30],[-20,-352,32],[22,-352,32],[62,-338,30],[-80,-300,24],[80,-300,24],[-40,-318,22],[40,-318,22],[0,-326,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
 default:return`<path d="M-80 -250 q-4 -106 80 -106 q84 0 80 106 q-10 -34 -26 -46 q-24 20 -60 18 q16 -10 18 -20 q-34 22 -92 48z" fill="${c}" ${L5}/><path d="M-30 -338 q24 -10 52 -2" stroke="${h}" stroke-width="7" fill="none" stroke-linecap="round"/>`}}
function enfeiteSVG(t,c){switch(t){
 case'laco':return`<g transform="translate(54 -326) rotate(20)"><path d="M0 0 l-24 -15 v30z M0 0 l24 -15 v30z" fill="${c}" ${L3}/><circle r="8" fill="${clareia(c,.4)}" ${L3}/></g>`;
 case'tiara':return`<path d="M-74 -296 q74 -68 148 0" stroke="${OL}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-74 -296 q74 -68 148 0" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 case'flor':return`<g transform="translate(-58 -318)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-12" rx="9" ry="13" transform="rotate(${a})" fill="${c}" ${L3}/>`).join('')}<circle r="8" fill="#ffd23f" ${L3}/></g>`;
 case'chapeu':return`<ellipse cx="0" cy="-322" rx="118" ry="24" fill="${c}" ${L5}/><path d="M-62 -326 q0 -70 62 -70 q62 0 62 70z" fill="${c}" ${L5}/><path d="M-62 -334 h124" stroke="${clareia(c,.45)}" stroke-width="12"/>`;
 case'bone':return`<path d="M-80 -300 q0 -76 80 -76 q80 0 80 76z" fill="${c}" ${L5}/><path d="M40 -304 q60 -6 92 12 q-40 14 -92 4z" fill="${escurece(c)}" ${L5}/><circle cx="0" cy="-374" r="8" fill="${escurece(c)}" ${L3}/>`;
 case'coroa':return`<path d="M-50 -330 l-6 -46 26 22 30 -36 30 36 26 -22 -6 46z" fill="#ffd23f" ${L5}/><circle cx="0" cy="-350" r="7" fill="${c}" ${L3}/>`;
 case'oculos':return`<g fill="rgba(255,255,255,.25)" stroke="${c==='#ffffff'?OL:c}" stroke-width="6"><circle cx="-30" cy="-246" r="24"/><circle cx="30" cy="-246" r="24"/></g><path d="M-6 -248 h12" stroke="${OL}" stroke-width="5"/>`;
 case'fone':return`<path d="M-84 -250 q0 -120 84 -120 q84 0 84 120" stroke="${OL}" stroke-width="14" fill="none"/><path d="M-84 -250 q0 -120 84 -120 q84 0 84 120" stroke="${c}" stroke-width="8" fill="none"/><rect x="-100" y="-276" width="26" height="46" rx="12" fill="${c}" ${L5}/><rect x="74" y="-276" width="26" height="46" rx="12" fill="${c}" ${L5}/>`;
 case'orelhinhas':return`<path d="M-70 -320 l-14 -56 46 30z M70 -320 l14 -56 -46 30z" fill="${c}" ${L5}/><path d="M-66 -330 l-8 -30 24 18z M66 -330 l8 -30 -24 18z" fill="#ffb3cf"/>`;
 default:return''}}
function sapatoSVG(t,c){const d=escurece(c);switch(t){
 case'bota':return`<path d="M-34 -36 h28 v32 h-36 q0 -10 8 -12z" fill="${c}" ${L5}/><path d="M6 -36 h28 v20 q8 2 8 12 v4 h-36z" fill="${c}" ${L5}/>`;
 case'sandalia':return`<path d="M-42 0 h40 v-6 h-40z M2 0 h40 v-6 h-40z" fill="${c}" ${L3}/><path d="M-30 -6 l10 -12 l10 12 M14 -6 l10 -12 l10 12" stroke="${c}" stroke-width="6" fill="none"/>`;
 case'sapatilha':return`<path d="M-40 0 q0 -14 18 -14 h16 v14z M6 0 v-14 h16 q18 0 18 14z" fill="${c}" ${L3}/><circle cx="-20" cy="-12" r="4" fill="${d}"/><circle cx="20" cy="-12" r="4" fill="${d}"/>`;
 default:return`<path d="M-42 0 q0 -20 22 -20 h12 q8 0 8 12 v8z M2 0 v-8 q0 -12 8 -12 h12 q22 0 22 20z" fill="${c}" ${L5}/><path d="M-42 -4 h40 M2 -4 h40" stroke="#fff" stroke-width="4"/>`}}
function pessoaSVG(c){const defs=[];const pele=c.pele,p2=escurece(pele,.85);
 const fb=estampaFill(c.corBlusa,c.estampa,defs),vest=c.blusa==='vestido';const fbx=vest?fb:c.corBaixo;
 let g=`<g style="--pele:${pele};--enf:${c.corEnfeite}">`;
 g+=`<ellipse cy="4" rx="62" ry="11" fill="#000" opacity=".16"/>`;
 // pernas
 const calca=!vest&&c.baixo==='calca',short=!vest&&c.baixo==='short',longa=!vest&&c.baixo==='saiaLonga';
 g+=`<path d="M-30 -70 v62 q0 8 8 8 h12 q6 0 6 -8 v-62z" fill="${pele}" ${L5}/><path d="M6 -70 v62 q0 8 8 8 h12 q6 0 6 -8 v-62z" fill="${pele}" ${L5}/>`;
 if(calca)g+=`<path d="M-32 -76 v62 h28 v-62z M4 -76 v62 h28 v-62z" fill="${fbx}" ${L5}/>`;
 g+=sapatoSVG(c.sapato,c.corSapato);
 // baixo
 if(vest||c.baixo==='saia')g+=`<path d="M-48 -58 q48 18 96 0 l-14 -64 h-68z" fill="${fbx}" ${L5}/><path d="M-42 -64 q42 12 84 0" stroke="${OL}" stroke-width="3" fill="none" opacity=".3"/>`;
 else if(longa)g+=`<path d="M-50 -16 q50 14 100 0 l-16 -106 h-68z" fill="${fbx}" ${L5}/>`;
 else if(short)g+=`<path d="M-36 -122 h72 l4 70 h-34 l-6 -24 l-6 24 h-34z" fill="${fbx}" ${L5}/>`;
 else if(calca)g+=`<path d="M-36 -122 h72 l4 52 h-80z" fill="${fbx}" ${L5}/>`;
 // tronco
 const mang=c.blusa==='manga'||c.blusa==='moletom',reg=c.blusa==='regata';
 g+=`<path d="M-36 -118 q-2 -46 36 -50 q38 4 36 50 z" fill="${fb}" ${L5}/>`;
 if(c.blusa==='moletom')g+=`<path d="M-20 -140 h40 v16 h-40z" fill="${escurece(c.corBlusa)}" ${L3}/><path d="M-26 -166 q26 26 52 0" fill="none" ${L3}/>`;
 else g+=`<path d="M-14 -166 q14 14 28 0" fill="${p2}" ${L3}/>`;
 if(c.blusa==='laco')g+=`<g transform="translate(0 -150)"><path d="M0 0 l-14 -9 v18z M0 0 l14 -9 v18z" fill="${clareia(c.corBlusa,.5)}" ${L3}/><circle r="5" fill="#fff" ${L3}/></g>`;
 // braços
 const ab=reg?pele:fb;
 for(const s of[-1,1]){g+=`<g transform="scale(${s} 1)"><path d="M34 -150 q30 20 36 54 q2 12 -8 12 q-8 0 -10 -10 q-6 -24 -22 -38z" fill="${ab}" ${L5}/>`;
  if(!mang&&!reg)g+=`<path d="M51 -122 q-8 -6 -14 -3 l7 24 q8 4 14 -2z" fill="${pele}" ${L3}/>`;
  g+=`<circle cx="62" cy="-86" r="11" fill="${pele}" ${L3}/></g>`}
 // cabeça
 g+=cabeloTras(c.cabelo,c.corCabelo);
 g+=`<rect x="-12" y="-182" width="24" height="22" fill="${p2}" ${L3}/>`;
 g+=`<ellipse cx="-74" cy="-250" rx="14" ry="18" fill="${pele}" ${L5}/><ellipse cx="74" cy="-250" rx="14" ry="18" fill="${pele}" ${L5}/>`;
 g+=`<path d="M-76 -262 q0 -84 76 -86 q76 2 76 86 q0 70 -76 82 q-76 -12 -76 -82z" fill="${pele}" ${L5}/>`;
 g+=`<g transform="translate(-30 -246)">${olhoSVG(c.olhos,c.corOlho,-1)}</g><g transform="translate(30 -246)">${olhoSVG(c.olhos,c.corOlho,1)}</g>`;
 g+=sobrSVG(c.sobr,c.cabelo==='careca'?'#8a5a3c':c.corCabelo);
 if(c.rosto==='bochecha'||c.rosto==='ambos')g+=`<ellipse cx="-50" cy="-214" rx="13" ry="8" fill="#ff7fa3" opacity=".55"/><ellipse cx="50" cy="-214" rx="13" ry="8" fill="#ff7fa3" opacity=".55"/>`;
 if(c.rosto==='sardas'||c.rosto==='ambos')g+=`<g fill="${escurece(pele,.6)}">${[[-56,-224],[-46,-218],[-60,-212],[46,-218],[56,-224],[60,-212]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
 g+=`<path d="M-3 -222 q3 4 6 0" stroke="${p2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 g+=bocaSVG(c.boca);
 g+=cabeloFrente(c.cabelo,c.corCabelo);
 g+=enfeiteSVG(c.enfeite,c.corEnfeite);
 g+='</g>';
 const s=c.altura*100/380;
 return`<defs>${defs.join('')}</defs><g transform="scale(${s.toFixed(4)})">${g}</g>`}
function pessoaTam(c){const h=c.altura*100;return{w:h*.5,h}}

/* ---------- bichos de estimação ---------- */
const ESPECIES=[['cachorro','Cachorro'],['gato','Gato'],['coelho','Coelho'],['hamster','Hamster'],['cavalo','Cavalo'],['cobra','Cobra']];
const OPB={especie:ESPECIES.map(e=>e[0]),cor:['#e0a462','#8a5a2b','#2b2b2b','#ffffff','#9aa0a8','#f2c04f','#ff9a3c','#c7b39a','#ffb3cf','#7fbf6a'],
 padrao:['lisa','manchas','listras','barriga'],olhosB:['brilho','redondo','feliz'],acess:['nada','coleira','laco','chapeu','coroa']};
function bichoPadrao(){return{especie:'cachorro',cor:'#e0a462',cor2:'#8a5a2b',padrao:'barriga',olhosB:'brilho',acess:'coleira'}}
function bOlho(x,y,t,r=7){if(t==='feliz')return`<path d="M${x-r} ${y+2} q${r} ${-r*1.6} ${r*2} 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 if(t==='redondo')return`<circle cx="${x}" cy="${y}" r="${r*.7}" fill="${OL}"/><circle cx="${x-2}" cy="${y-2}" r="${r*.25}" fill="#fff"/>`;
 return`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.25}" fill="${OL}"/><circle cx="${x-r*.3}" cy="${y-r*.4}" r="${r*.38}" fill="#fff"/><circle cx="${x+r*.35}" cy="${y+r*.45}" r="${r*.16}" fill="#fff"/>`}
function padraoB(b,cx,cy,rx,ry){const c2=b.cor2||escurece(b.cor,.7);if(b.padrao==='manchas')return`<g fill="${c2}"><ellipse cx="${cx-rx*.4}" cy="${cy-ry*.3}" rx="${rx*.22}" ry="${ry*.3}"/><ellipse cx="${cx+rx*.3}" cy="${cy}" rx="${rx*.18}" ry="${ry*.26}"/><ellipse cx="${cx}" cy="${cy-ry*.55}" rx="${rx*.14}" ry="${ry*.2}"/></g>`;
 if(b.padrao==='listras')return`<g stroke="${c2}" stroke-width="${Math.max(4,rx*.09)}" stroke-linecap="round">${[-.5,-.15,.2,.55].map(f=>`<path d="M${cx+rx*f} ${cy-ry*.9} q${rx*.08} ${ry*.5} 0 ${ry*.8}"/>`).join('')}</g>`;
 if(b.padrao==='barriga')return`<ellipse cx="${cx}" cy="${cy+ry*.45}" rx="${rx*.6}" ry="${ry*.42}" fill="${clareia(b.cor,.6)}"/>`;return''}
function acessB(t,x,y,r){if(t==='coleira')return`<path d="M${x-r} ${y} q${r} ${r*.5} ${r*2} 0" stroke="#ff4d6d" stroke-width="${r*.35}" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y+r*.35}" r="${r*.25}" fill="#ffd23f" ${L3}/>`;
 if(t==='laco')return`<g transform="translate(${x} ${y})"><path d="M0 0 l${-r*.8} ${-r*.5} v${r} z M0 0 l${r*.8} ${-r*.5} v${r}z" fill="#ff4d8d" ${L3}/><circle r="${r*.25}" fill="#ffb3cf" ${L3}/></g>`;return''}
function acessCab(t,x,y,r){if(t==='chapeu')return`<g transform="translate(${x} ${y})"><ellipse rx="${r*1.1}" ry="${r*.25}" fill="#b15cff" ${L3}/><path d="M${-r*.6} 0 q0 ${-r*.9} ${r*.6} ${-r*.9} q${r*.6} 0 ${r*.6} ${r*.9}z" fill="#b15cff" ${L3}/></g>`;
 if(t==='coroa')return`<path d="M${x-r*.6} ${y} l${-r*.05} ${-r*.6} ${r*.3} ${r*.25} ${r*.35} ${-r*.4} ${r*.35} ${r*.4} ${r*.3} ${-r*.25} ${-r*.05} ${r*.6}z" fill="#ffd23f" ${L3}/>`;return''}
function bichoSVG(b){const c=b.cor,d=escurece(c,.75),o=b.olhosB;let g='';
 switch(b.especie){
 case'gato': // 30 cm de altura
  g=`<ellipse cy="3" rx="34" ry="6" fill="#000" opacity=".15"/><path d="M-30 -18 q-26 -6 -22 -40 q2 -10 8 -4 q-4 26 18 30" fill="${c}" ${L3}/>`+
  `<rect x="-26" y="-16" width="9" height="17" rx="4" fill="${c}" ${L3}/><rect x="14" y="-16" width="9" height="17" rx="4" fill="${c}" ${L3}/><ellipse cx="-4" cy="-20" rx="30" ry="14" fill="${c}" ${L3}/>${padraoB(b,-4,-20,30,14)}`+
  `<circle cx="22" cy="-36" r="15" fill="${c}" ${L3}/><path d="M11 -44 l-1 -17 l11 9z M27 -46 l9 -14 l3 17z" fill="${c}" ${L3}/><path d="M13 -46 l0 -9 l6 5z M29 -47 l5 -8 l1 9z" fill="#ffb3cf"/>`+
  bOlho(17,-37,o,3.4)+bOlho(28,-37,o,3.4)+`<path d="M22 -31 l-2 -2 h4z" fill="#ff6f8f"/><path d="M30 -30 h12 M30 -32 l11 -3 M14 -30 h-12" stroke="${OL}" stroke-width="1.4"/>`+acessB(b.acess,22,-24,7)+acessCab(b.acess,22,-50,10);break;
 case'coelho': // 25 cm
  g=`<ellipse cy="3" rx="26" ry="5" fill="#000" opacity=".15"/><circle cx="-22" cy="-16" r="7" fill="#fff" ${L3}/><ellipse cx="-4" cy="-14" rx="22" ry="15" fill="${c}" ${L3}/>${padraoB(b,-4,-14,22,15)}<ellipse cx="10" cy="-4" rx="10" ry="5" fill="${c}" ${L3}/>`+
  `<path d="M8 -34 q-8 -34 2 -38 q8 2 6 36z M18 -34 q2 -34 12 -34 q6 6 -6 36z" fill="${c}" ${L3}/><path d="M10 -40 q-4 -20 1 -26 M21 -40 q4 -20 7 -24" stroke="#ffb3cf" stroke-width="3"/>`+
  `<circle cx="16" cy="-26" r="12" fill="${c}" ${L3}/>`+bOlho(13,-27,o,2.8)+bOlho(22,-27,o,2.8)+`<circle cx="25" cy="-21" r="2" fill="#ff6f8f"/>`+acessB(b.acess,16,-15,6)+acessCab(b.acess,14,-37,8);break;
 case'hamster': // 12 cm
  g=`<ellipse cy="2" rx="14" ry="3" fill="#000" opacity=".15"/><ellipse cy="-8" rx="14" ry="10" fill="${c}" ${L3}/>${padraoB(b,0,-8,14,10)}<circle cx="-6" cy="-17" r="3.4" fill="${c}" ${L3}/><circle cx="6" cy="-17" r="3.4" fill="${c}" ${L3}/>`+
  bOlho(-4,-10,o,1.8)+bOlho(4,-10,o,1.8)+`<circle cy="-7" r="1.3" fill="#ff6f8f"/><ellipse cx="-8" cy="-6" rx="3" ry="2" fill="#ff9fb8" opacity=".6"/><ellipse cx="8" cy="-6" rx="3" ry="2" fill="#ff9fb8" opacity=".6"/>`+acessCab(b.acess,0,-17,5);break;
 case'cavalo': // 160 cm
  g=`<ellipse cy="5" rx="100" ry="12" fill="#000" opacity=".15"/><path d="M-90 -110 q-36 10 -30 74 q14 -2 16 -20 q0 -30 22 -42z" fill="${d}" ${L5}/>`+
  [-74,-50,46,70].map((x,i)=>`<path d="M${x} -100 v94 q0 6 6 6 h10 q6 0 6 -6 v-94z" fill="${i%2?d:c}" ${L5}/><rect x="${x-2}" y="-10" width="26" height="12" rx="4" fill="#3b2a20"/>`).join('')+
  `<ellipse cx="-6" cy="-112" rx="96" ry="38" fill="${c}" ${L5}/>${padraoB(b,-6,-112,96,38)}`+
  `<path d="M40 -128 q30 -70 60 -104 l36 18 q-26 40 -40 96z" fill="${c}" ${L5}/><path d="M96 -236 q-26 30 -48 98 q-8 6 -16 6 q18 -70 44 -112z" fill="${d}" ${L3}/>`+
  `<g transform="translate(140 -206) rotate(34)"><ellipse rx="46" ry="24" fill="${c}" ${L5}/><ellipse cx="34" cy="2" rx="18" ry="16" fill="${clareia(c,.35)}" ${L3}/><circle cx="40" cy="-2" r="3" fill="${OL}"/></g>`+
  `<path d="M112 -236 l-2 -22 14 14z" fill="${c}" ${L3}/>`+bOlho(124,-220,o,5)+acessB(b.acess,90,-160,14)+acessCab(b.acess,118,-240,22);break;
 case'cobra': // 1 m de comprimento
  g=`<ellipse cy="3" rx="56" ry="5" fill="#000" opacity=".12"/><path d="M-60 -6 q15 -16 30 0 t30 0 t30 0 t24 -6" stroke="${OL}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-60 -6 q15 -16 30 0 t30 0 t30 0 t24 -6" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>`+
  (b.padrao!=='lisa'?`<path d="M-60 -6 q15 -16 30 0 t30 0 t30 0 t24 -6" stroke="${b.cor2||escurece(c,.65)}" stroke-width="5" fill="none" stroke-dasharray="6 10"/>`:'')+
  `<ellipse cx="62" cy="-18" rx="16" ry="11" fill="${c}" ${L3}/>`+bOlho(64,-21,o,2.8)+`<path d="M78 -16 l8 1 l3 -3 M86 -15 l3 3" stroke="#ff4d6d" stroke-width="2" fill="none"/>`+acessCab(b.acess,60,-28,9);break;
 default: // cachorro 50 cm
  g=`<ellipse cy="4" rx="46" ry="7" fill="#000" opacity=".15"/><path d="M-36 -24 q-22 -14 -18 -36" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-36 -24 q-22 -14 -18 -36" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`+
  `<rect x="-32" y="-26" width="13" height="27" rx="6" fill="${c}" ${L3}/><rect x="16" y="-26" width="13" height="27" rx="6" fill="${c}" ${L3}/><ellipse cy="-34" rx="40" ry="20" fill="${c}" ${L3}/>${padraoB(b,0,-34,40,20)}`+
  `<circle cx="36" cy="-56" r="22" fill="${c}" ${L3}/><ellipse cx="47" cy="-47" rx="12" ry="8" fill="${clareia(c,.5)}" ${L3}/><ellipse cx="56" cy="-51" rx="4.5" ry="3.5" fill="${OL}"/>`+
  `<path d="M18 -72 q-16 4 -14 30 q10 2 14 -8z" fill="${d}" ${L3}/>`+bOlho(36,-60,o,4)+`<path d="M44 -40 q5 6 10 0" fill="#ff6b8a" ${L3}/>`+acessB(b.acess,32,-38,10)+acessCab(b.acess,34,-76,14)}
 return g}
function bichoTam(b){return{cachorro:{w:100,h:80},gato:{w:90,h:62},coelho:{w:60,h:72},hamster:{w:32,h:24},cavalo:{w:260,h:230},cobra:{w:150,h:34}}[b.especie]||{w:100,h:80}}

/* ---------- bichos selvagens (prontos) ---------- */
function leaoSVG(){return`<ellipse cy="5" rx="110" ry="11" fill="#000" opacity=".14"/><path d="M-100 -50 Q-140 -60 -150 -100" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-100 -50 Q-140 -60 -150 -100" stroke="#d99a42" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-150" cy="-102" r="10" fill="#7a4216" ${L3}/>
 ${[-90,-55,40,70].map((x,i)=>`<rect x="${x}" y="-52" width="22" height="54" rx="9" fill="${i%2?'#c88a36':'#d99a42'}" ${L5}/>`).join('')}<ellipse cx="-5" cy="-70" rx="105" ry="36" fill="#e3a84a" ${L5}/>
 <g fill="#a8561e" ${L5}>${[0,40,80,120,160,200,240,280,320].map(a=>{const r=a*Math.PI/180;return`<circle cx="${(96+Math.cos(r)*36).toFixed(1)}" cy="${(-96+Math.sin(r)*36).toFixed(1)}" r="20"/>`}).join('')}</g><circle cx="96" cy="-96" r="32" fill="#efbc5c" ${L5}/>
 ${bOlho(86,-102,'brilho',5)}${bOlho(108,-102,'brilho',5)}<ellipse cx="98" cy="-86" rx="8" ry="6" fill="#6a3a1a"/><path d="M90 -78 q8 6 16 0" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
function tigreSVG(){return`<ellipse cy="5" rx="110" ry="11" fill="#000" opacity=".14"/><path d="M-100 -60 Q-150 -60 -150 -110" stroke="${OL}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-100 -60 Q-150 -60 -150 -110" stroke="#ff9a3c" stroke-width="9" fill="none" stroke-linecap="round"/>
 ${[-90,-55,40,70].map((x,i)=>`<rect x="${x}" y="-52" width="22" height="54" rx="9" fill="${i%2?'#e88a30':'#ff9a3c'}" ${L5}/>`).join('')}<ellipse cx="-5" cy="-70" rx="105" ry="34" fill="#ff9a3c" ${L5}/><ellipse cx="0" cy="-52" rx="70" ry="14" fill="#fff3e0"/>
 <g stroke="${OL}" stroke-width="8" stroke-linecap="round">${[-70,-40,-10,20,50].map(x=>`<path d="M${x} -102 q8 14 0 28"/>`).join('')}</g>
 <circle cx="96" cy="-92" r="34" fill="#ff9a3c" ${L5}/><path d="M70 -118 l-4 -20 18 8z M122 -118 l4 -20 -18 8z" fill="#ff9a3c" ${L3}/><ellipse cx="100" cy="-78" rx="20" ry="13" fill="#fff3e0"/><path d="M80 -114 q6 6 0 12 M112 -114 q-6 6 0 12 M96 -124 v10" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
 ${bOlho(86,-96,'brilho',5)}${bOlho(108,-96,'brilho',5)}<ellipse cx="98" cy="-82" rx="7" ry="5" fill="#ff6f8f" ${L3}/>`}
function raposaSVG(){return`<ellipse cy="3" rx="44" ry="6" fill="#000" opacity=".14"/><path d="M-30 -20 Q-74 -22 -82 -56 Q-50 -52 -28 -32Z" fill="#ff8c2a" ${L3}/><path d="M-82 -56 q4 10 14 12" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
 <ellipse cx="0" cy="-24" rx="32" ry="17" fill="#ff8c2a" ${L3}/><rect x="-22" y="-12" width="8" height="15" rx="4" fill="#3a2a20"/><rect x="12" y="-12" width="8" height="15" rx="4" fill="#3a2a20"/>
 <path d="M18 -38 L26 -72 L36 -48Z M36 -48 L52 -74 L52 -42Z" fill="#ff8c2a" ${L3}/><path d="M22 -44 Q36 -50 56 -32 Q42 -22 24 -30Z" fill="#ff8c2a" ${L3}/><path d="M34 -32 Q48 -30 56 -32 Q44 -20 32 -25Z" fill="#fff"/><circle cx="56" cy="-32" r="3.6" fill="${OL}"/>${bOlho(38,-41,'brilho',3.4)}`}
function dinoSVG(){return`<ellipse cy="6" rx="130" ry="13" fill="#000" opacity=".14"/><path d="M-60 -70 q-80 10 -110 50 q60 -6 110 -20z" fill="#5cbf6a" ${L5}/>
 <path d="M-30 -60 v58 h30 v-58z M30 -60 v58 h30 v-58z" fill="#4fae5c" ${L5}/><ellipse cx="0" cy="-80" rx="80" ry="46" fill="#6cd07a" ${L5}/><ellipse cx="6" cy="-62" rx="50" ry="22" fill="#d8f5c8"/>
 <path d="M46 -110 q26 -60 30 -110 l34 4 q0 70 -30 110z" fill="#6cd07a" ${L5}/><ellipse cx="96" cy="-228" rx="42" ry="28" fill="#6cd07a" ${L5}/>
 <g fill="#ffd23f" ${L3}>${[[-40,-122],[-10,-128],[20,-124],[62,-160],[78,-200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>${bOlho(104,-236,'brilho',6)}<path d="M112 -214 q10 6 20 -2" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-30" cy="-90" rx="10" ry="7" fill="#4fae5c"/><ellipse cx="20" cy="-96" rx="12" ry="8" fill="#4fae5c"/>`}
const SELVAGENS={leao:{n:'Leão',svg:leaoSVG,w:300,h:150,som:'Rrraaarr!'},tigre:{n:'Tigre',svg:tigreSVG,w:300,h:150,som:'Rrrr!'},raposa:{n:'Raposa',svg:raposaSVG,w:140,h:80,som:'Iiip!'},dino:{n:'Dinossauro',svg:dinoSVG,w:300,h:270,som:'Rôôôar!'}};

/* ---------- móveis e coisas (tamanho real) ---------- */
const COISAS={
 sofa:{n:'Sofá',w:240,h:100,svg:c=>`<rect x="-120" y="-60" width="240" height="56" rx="20" fill="${c||'#7b6cf6'}" ${L5}/><rect x="-136" y="-80" width="40" height="80" rx="16" fill="${escurece(c||'#7b6cf6')}" ${L5}/><rect x="96" y="-80" width="40" height="80" rx="16" fill="${escurece(c||'#7b6cf6')}" ${L5}/><rect x="-94" y="-104" width="188" height="56" rx="18" fill="${clareia(c||'#7b6cf6',.2)}" ${L5}/>`,cores:['#7b6cf6','#ff6fb0','#3bceac','#ffd23f','#ff8c42']},
 cama:{n:'Cama',w:200,h:90,svg:c=>`<rect x="-100" y="-56" width="200" height="40" rx="10" fill="#fff" ${L5}/><path d="M-30 -56 h130 v30 q-65 12 -130 0z" fill="${c||'#b15cff'}" ${L5}/><rect x="-92" y="-74" width="56" height="26" rx="12" fill="#fff" ${L5}/><rect x="-108" y="-96" width="20" height="96" rx="8" fill="#b07a4a" ${L5}/><rect x="90" y="-70" width="20" height="70" rx="8" fill="#b07a4a" ${L5}/>`,cores:['#b15cff','#ff8c42','#4d96ff','#ff6fb0','#3fae4a']},
 mesa:{n:'Mesa',w:140,h:76,svg:()=>`<rect x="-70" y="-76" width="140" height="14" rx="5" fill="#c98a52" ${L5}/><rect x="-60" y="-64" width="12" height="64" fill="#b07a4a" ${L5}/><rect x="48" y="-64" width="12" height="64" fill="#b07a4a" ${L5}/>`},
 cadeira:{n:'Cadeira',w:50,h:90,svg:c=>`<rect x="-22" y="-90" width="10" height="90" rx="4" fill="#b07a4a" ${L3}/><rect x="-24" y="-48" width="48" height="10" rx="4" fill="${c||'#ff8c42'}" ${L3}/><rect x="16" y="-40" width="8" height="40" rx="3" fill="#b07a4a" ${L3}/><rect x="-22" y="-88" width="10" height="40" rx="4" fill="${c||'#ff8c42'}" ${L3}/>`,cores:['#ff8c42','#4d96ff','#ff6fb0']},
 planta:{n:'Planta',w:60,h:110,svg:()=>`<path d="M-24 0 h48 l-6 -44 h-36z" fill="#ff8c42" ${L5}/><g fill="#3fae4a" ${L5}><ellipse cx="-14" cy="-70" rx="14" ry="32" transform="rotate(-20 -14 -70)"/><ellipse cx="14" cy="-72" rx="14" ry="34" transform="rotate(18 14 -72)"/><ellipse cx="0" cy="-82" rx="13" ry="34"/></g>`},
 abajur:{n:'Luz',w:50,h:140,acao:'luz',svg:(c,on)=>`${on?'<ellipse cx="0" cy="-110" rx="70" ry="60" fill="#fff3a0" opacity=".45"/>':''}<rect x="-20" y="-6" width="40" height="6" rx="3" fill="#8a8a8a" ${L3}/><rect x="-3" y="-90" width="6" height="86" fill="#8a8a8a"/><path d="M-26 -88 l8 -36 h36 l8 36z" fill="${on?'#fff3a0':'#ffd23f'}" ${L5}/>`},
 tv:{n:'TV',w:110,h:120,acao:'tv',svg:(c,on)=>`<rect x="-60" y="-50" width="120" height="50" rx="6" fill="#c98a52" ${L5}/><rect x="-52" y="-118" width="104" height="62" rx="8" fill="#2b2f45" ${L5}/>${on?'<rect x="-44" y="-110" width="88" height="46" rx="4" fill="#7fd0ff"/><circle cx="-10" cy="-88" r="10" fill="#ffd23f"/><path d="M-40 -66 q20 -20 40 0 t40 -6 v8 h-80z" fill="#3fae4a"/>':''}`},
 geladeira:{n:'Geladeira',w:80,h:180,svg:()=>`<rect x="-40" y="-180" width="80" height="180" rx="10" fill="#e9f6ff" ${L5}/><path d="M-40 -116 h80" stroke="${OL}" stroke-width="4"/><rect x="26" y="-158" width="6" height="26" rx="3" fill="${OL}"/><rect x="26" y="-100" width="6" height="34" rx="3" fill="${OL}"/>`},
 fogao:{n:'Fogão',w:80,h:90,svg:()=>`<rect x="-40" y="-86" width="80" height="86" rx="6" fill="#fff" ${L5}/><rect x="-30" y="-56" width="60" height="40" rx="4" fill="#2b2f45" ${L3}/><circle cx="-18" cy="-74" r="6" fill="${OL}"/><circle cx="18" cy="-74" r="6" fill="${OL}"/>`},
 banheira:{n:'Banheira',w:170,h:70,svg:()=>`<path d="M-85 -60 h170 v34 q0 26 -26 26 h-118 q-26 0 -26 -26z" fill="#fff" ${L5}/><g fill="#bfeaff" ${L3}><circle cx="-40" cy="-66" r="12"/><circle cx="-12" cy="-74" r="9"/><circle cx="16" cy="-64" r="11"/></g>`},
 estante:{n:'Estante',w:100,h:170,svg:()=>`<rect x="-50" y="-170" width="100" height="170" rx="6" fill="#c98a52" ${L5}/>${[-120,-70,-20].map(y=>`<path d="M-44 ${y} h88" stroke="${OL}" stroke-width="4"/>`).join('')}<g ${L3}><rect x="-38" y="-158" width="12" height="36" fill="#ff6fb0"/><rect x="-24" y="-152" width="12" height="30" fill="#4d96ff"/><rect x="-8" y="-158" width="12" height="36" fill="#ffd23f"/><circle cx="20" cy="-86" r="12" fill="#3bceac"/><rect x="-36" y="-60" width="40" height="36" fill="#ff8c42"/></g>`},
 tapete:{n:'Tapete',w:260,h:20,fundo:1,svg:c=>`<ellipse cx="0" cy="-4" rx="130" ry="12" fill="${c||'#ffd23f'}" ${L5}/>`,cores:['#ffd23f','#ff6fb0','#3bceac']},
 quadro:{n:'Quadro',w:100,h:70,parede:1,svg:()=>`<rect x="-50" y="-70" width="100" height="70" fill="#fff" ${L5}/><path d="M-42 -8 l30 -40 l24 26 l14 -16 l20 30z" fill="#8fd18a"/><circle cx="30" cy="-54" r="8" fill="#ffd23f"/>`},
 bola:{n:'Bola',w:30,h:30,acao:'pula',svg:()=>`<circle cx="0" cy="-15" r="15" fill="#ff4d4d" ${L3}/><path d="M-15 -15 h30 M0 -30 q-10 15 0 30" stroke="#fff" stroke-width="4" fill="none"/>`},
 ursinho:{n:'Ursinho',w:40,h:45,svg:()=>`<g fill="#c98a52" ${L3}><circle cx="-12" cy="-40" r="6"/><circle cx="12" cy="-40" r="6"/><ellipse cx="0" cy="-12" rx="16" ry="12"/><circle cx="0" cy="-32" r="13"/></g><circle cx="-4" cy="-34" r="2" fill="${OL}"/><circle cx="4" cy="-34" r="2" fill="${OL}"/><ellipse cx="0" cy="-28" rx="4" ry="3" fill="#7a4a1a"/>`},
 bolo:{n:'Bolo',w:44,h:50,svg:()=>`<rect x="-20" y="-28" width="40" height="28" rx="4" fill="#ffb3cf" ${L3}/><path d="M-20 -28 q10 10 20 0 q10 10 20 0" fill="#fff" ${L3}/><rect x="-2" y="-46" width="4" height="16" fill="#4d96ff"/><path d="M0 -50 q-4 -4 0 -8 q4 4 0 8z" fill="#ffd23f"/>`},
 carro:{n:'Carro',w:420,h:150,acao:'dirige',svg:c=>`<path d="M-210 -30 v-50 q0 -14 16 -16 l60 -6 l50 -60 h150 l60 60 l40 6 q16 2 16 18 v48z" fill="${c||'#ff4d6d'}" ${L5}/><path d="M-122 -156 h64 v52 h-104z" fill="#bfeaff" ${L5}/><path d="M-40 -156 h70 l48 52 h-118z" fill="#bfeaff" ${L5}/><circle cx="-120" cy="-30" r="34" fill="#3b3b48" ${L5}/><circle cx="-120" cy="-30" r="13" fill="#ccc"/><circle cx="110" cy="-30" r="34" fill="#3b3b48" ${L5}/><circle cx="110" cy="-30" r="13" fill="#ccc"/><circle cx="178" cy="-76" r="9" fill="#fff3a0" ${L3}/>`,cores:['#ff4d6d','#4d96ff','#ffd23f','#3bceac']},
 aviao:{n:'Avião',w:360,h:120,acao:'voa',parede:1,svg:()=>`<ellipse cx="0" cy="-60" rx="170" ry="34" fill="#fff" ${L5}/><path d="M-20 -70 L-90 -170 L-50 -170 L40 -70Z" fill="#ff6b8a" ${L5}/><path d="M-20 -50 L-70 20 L-36 20 L30 -50Z" fill="#ff8fa6" ${L5}/><path d="M-150 -66 L-190 -128 L-160 -128 L-120 -70Z" fill="#ff6b8a" ${L5}/>${[60,30,0,-30,-60].map(x=>`<circle cx="${x}" cy="-64" r="9" fill="#7cc8ff" ${L3}/>`).join('')}<path d="M140 -76 Q172 -60 140 -44Z" fill="#2a5bd7"/>`}
};
