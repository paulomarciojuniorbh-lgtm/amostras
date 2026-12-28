/* Cantinho - kit compartilhado: sons, fala, festa. Sem rede, sem dados. */
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const LSK={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let AC,somOn=true;
function audioOn(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume().catch(()=>{})}
function bip(f,d=.12,t='sine',v=.12,f2){if(!AC||!somOn)return;try{const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const SFX={comer:()=>bip(420,.09,'square',.05,640),beber:()=>bip(300,.12,'sine',.08,500),dano:()=>bip(200,.3,'sawtooth',.08,90),festa:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>bip(f,.18,'triangle',.1),i*110)),pulo:()=>bip(330,.12,'triangle',.06,520),rugir:()=>{bip(110,.5,'sawtooth',.12,70);bip(160,.4,'square',.04,90)},alerta:()=>bip(880,.08,'square',.05),raio:()=>bip(80,.5,'sawtooth',.12,40),pegar:()=>bip(660,.08,'triangle',.08,880),golpe:()=>{bip(150,.12,'sawtooth',.1,60);bip(900,.05,'square',.04,300)},vitoria:()=>[392,523,659].forEach((f,i)=>setTimeout(()=>bip(f,.14,'square',.07),i*90))};
function sfx(k){if(SFX[k])SFX[k]()}

// ================= SONS DA NATUREZA =================
let master=null,nbuf=null;const amb={on:0,nodes:[],t:2,water:null};
function mkMaster(){if(master||!AC)return;master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);const d=AC.createDelay(1);d.delayTime.value=.23;const fb=AC.createGain();fb.gain.value=.3;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1600;const wet=AC.createGain();wet.gain.value=.35;master.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(wet);wet.connect(AC.destination)}
function noise(){if(!nbuf){nbuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nbuf.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b=(b+.02*w)/1.02;d[i]=w*.6+b*3}}return nbuf}
function env(g,t,a,h,r,v){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.setValueAtTime(Math.max(.0002,v),t+a+h);g.gain.exponentialRampToValueAtTime(.0001,t+a+h+r)}
function osc(type,f0,f1,t,dur,v,out,opt={}){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(opt.mid)o.frequency.exponentialRampToValueAtTime(opt.mid,t+dur*.45);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);let node=o;if(opt.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=opt.vib;lg.gain.value=opt.vd||f0*.04;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.1)}
 if(opt.bp){const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=opt.bp;f.Q.value=opt.q||2;node.connect(f);node=f}else if(opt.lp){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=opt.lp;node.connect(f);node=f}
 const g=AC.createGain();env(g,t,opt.a||.03,dur*(opt.h||.5),dur*(1-(opt.h||.5)),v);node.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.1)}
function nz(t,dur,v,out,opt={}){const n=AC.createBufferSource();n.buffer=noise();n.loop=true;let node=n;const f=AC.createBiquadFilter();f.type=opt.type||'lowpass';f.frequency.setValueAtTime(opt.f0||800,t);if(opt.f1)f.frequency.exponentialRampToValueAtTime(opt.f1,t+dur);f.Q.value=opt.q||1;node.connect(f);node=f;const g=AC.createGain();env(g,t,opt.a||.05,dur*(opt.h||.4),dur*(1-(opt.h||.4)),v);node.connect(g);g.connect(out);n.start(t,Math.random());n.stop(t+dur+.1)}
function voz(tipo,vol=1,pan=0){if(!AC||!somOn||!tipo)return;mkMaster();const t=AC.currentTime+.01;const out=AC.createGain();out.gain.value=clamp(vol,0,1.2);if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=clamp(pan,-1,1);out.connect(p);p.connect(master)}else out.connect(master);
 const V={
 rugido(){nz(t,1.5,.9,out,{f0:900,f1:220,a:.08,h:.35});osc('sawtooth',150,62,t,1.5,.4,out,{vib:26,vd:22,lp:700,a:.08,h:.35});osc('sawtooth',75,45,t+.05,1.4,.3,out,{vib:30,vd:10,lp:400})},
 urro(){nz(t,.9,.6,out,{f0:700,f1:300,a:.04,h:.3});osc('sawtooth',220,120,t,.8,.3,out,{vib:35,vd:30,lp:900})},
 uivo(){osc('sine',380,520,t,2.2,.45,out,{mid:720,vib:5.5,vd:14,a:.25,h:.6});osc('sine',760,1040,t,2.2,.08,out,{mid:1440,vib:5.5,vd:28,a:.25,h:.6})},
 trombeta(){osc('sawtooth',420,560,t,1.3,.35,out,{mid:700,vib:7,vd:25,bp:1300,q:3,a:.06,h:.6});osc('square',210,280,t,1.3,.12,out,{mid:350,bp:800,q:2})},
 relincho(){osc('sawtooth',1100,450,t,1.1,.3,out,{vib:17,vd:90,bp:1600,q:2,a:.04,h:.3});nz(t+.9,.4,.15,out,{f0:600,type:'bandpass',q:1})},
 berro(){osc('sawtooth',700,380,t,.9,.28,out,{vib:9,vd:40,bp:1200,q:3})},
 guincho(){for(let i=0;i<3;i++)osc('square',2200,2900,t+i*.12,.08,.12,out,{bp:2600,q:5,a:.005,h:.3})},
 grunhido(){nz(t,.7,.5,out,{f0:400,f1:200,a:.05,h:.3});osc('sawtooth',95,70,t,.7,.3,out,{vib:22,vd:12,lp:350})},
 risada(){for(let i=0;i<6;i++)osc('triangle',700+i*30,900+i*30,t+i*.13,.1,.25,out,{bp:1100,q:3,a:.01,h:.3})},
 sibilo(){nz(t,1,.35,out,{type:'highpass',f0:4500,a:.05,h:.7})},
 croc(){nz(t,.8,.5,out,{f0:250,f1:120,a:.08,h:.4});osc('sawtooth',55,40,t,.8,.3,out,{vib:15,vd:8,lp:200})},
 macaco(){for(let i=0;i<5;i++)osc('square',420+i*110,560+i*140,t+i*.18,.15,.18,out,{bp:900,q:2,a:.01,h:.4})},
 arara(){for(let i=0;i<2;i++)osc('sawtooth',1300,900,t+i*.32,.26,.3,out,{vib:220,vd:500,bp:2200,q:2,a:.01,h:.3})},
 coruja(){osc('sine',400,380,t,.28,.4,out,{lp:900,a:.04,h:.5});osc('sine',360,320,t+.45,.55,.45,out,{lp:900,a:.05,h:.5,vib:6,vd:8})},
 aguia(){osc('sine',2900,1900,t,.8,.3,out,{vib:24,vd:180,a:.02,h:.3});osc('sine',2700,1700,t+.9,.5,.2,out,{vib:24,vd:150,a:.02})},
 canto(){const n=4+Math.floor(Math.random()*5),b=2400+Math.random()*2400;for(let i=0;i<n;i++){const f=b*(1+Math.sin(i*1.7)*.18);osc('sine',f,f*(Math.random()<.5?1.3:.75),t+i*.11,.08,.18,out,{a:.005,h:.2})}},
 pombo(){for(let i=0;i<2;i++)osc('sine',320,280,t+i*.5,.4,.35,out,{vib:12,vd:20,lp:700,a:.06,h:.4})},
 gaivota(){for(let i=0;i<3;i++)osc('sawtooth',1500,950,t+i*.28,.22,.25,out,{bp:1800,q:3,a:.01,h:.3})},
 golfinho(){for(let i=0;i<10;i++)nz(t+i*.035,.012,.35,out,{type:'bandpass',f0:3500,q:4,a:.002,h:.2});osc('sine',4200,5200,t+.45,.7,.2,out,{mid:8200,a:.02,h:.5})},
 baleia(){osc('sine',170,260,t,3.2,.5,out,{mid:430,vib:3,vd:6,lp:900,a:.6,h:.5});osc('sine',340,520,t,3.2,.12,out,{mid:860,vib:3,vd:12,lp:1200,a:.6,h:.5})},
 orca(){osc('sine',1600,1300,t,.9,.3,out,{mid:3100,a:.03,h:.4});for(let i=0;i<6;i++)nz(t+1+i*.04,.015,.3,out,{type:'bandpass',f0:3000,q:4,a:.002})},
 pinguim(){for(let i=0;i<4;i++)osc('sawtooth',600,520,t+i*.18,.15,.25,out,{bp:1000,q:2,a:.01,h:.4})},
 bolhas(){for(let i=0;i<5;i++){const f=500+Math.random()*900;osc('sine',f,f*2.2,t+i*.07+Math.random()*.05,.05,.12,out,{a:.003,h:.1})}},
 tubarao(){nz(t,.9,.4,out,{f0:300,f1:120,a:.1,h:.3})},
 trovao(){nz(t,2.6,.9,out,{f0:220,f1:60,a:.02,h:.15});nz(t+.1,1.2,.5,out,{f0:900,f1:200,a:.01,h:.05})},
 sapo(){for(let i=0;i<3;i++)osc('square',160,140,t+i*.2,.12,.15,out,{bp:500,q:4,a:.005})},
 cigarra(){nz(t,2.5,.08,out,{type:'bandpass',f0:5200,q:12,a:.4,h:.6})}};
 if(V[tipo])V[tipo]()}
/* fala em português (voz do próprio aparelho) */
let vozPT=null;function achaVoz(){try{const vs=speechSynthesis.getVoices();vozPT=vs.find(v=>/pt[-_]BR/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang))||null}catch(e){}}
try{achaVoz();speechSynthesis.onvoiceschanged=achaVoz}catch(e){}
function fala(t,rate=.9){try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';if(vozPT)u.voice=vozPT;u.rate=rate;u.pitch=1.25;speechSynthesis.speak(u)}catch(e){}}
const SOM={pop:()=>bip(520,.08,'triangle',.12,900),vira:()=>bip(380,.07,'sine',.1,620),erro:()=>bip(300,.18,'triangle',.07,220),
 acerto:()=>[660,880].forEach((f,i)=>setTimeout(()=>bip(f,.14,'triangle',.11),i*90)),
 festa:()=>[523,659,784,1046,1318].forEach((f,i)=>setTimeout(()=>bip(f,.2,'triangle',.11),i*120)),
 encaixe:()=>{bip(240,.06,'square',.06,180);setTimeout(()=>bip(720,.1,'triangle',.1),50)},
 tinta:()=>bip(200+Math.random()*80,.12,'sine',.08,420)};
/* confete */
function confete(n=120){const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:99';document.body.appendChild(c);const W_=c.width=innerWidth,H_=c.height=innerHeight,g=c.getContext('2d');
 const cs=['#ff4d6d','#ffd23f','#3bceac','#4d96ff','#b15cff','#ff8c42'];const ps=Array.from({length:n},()=>({x:W_/2+rnd(-60,60),y:H_*.45,vx:rnd(-9,9),vy:rnd(-16,-6),r:rnd(6,12),c:pick(cs),a:rnd(0,6),va:rnd(-.3,.3),s:Math.random()<.4}));let t=0;
 (function f(){t++;g.clearRect(0,0,W_,H_);for(const p of ps){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.a+=p.va;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;if(p.s){g.beginPath();g.arc(0,0,p.r*.6,0,TAU);g.fill()}else g.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);g.restore()}if(t<160)requestAnimationFrame(f);else c.remove()})()}
/* animais (imagens geradas a partir do Lion Animals) */
const BICHOS={"leao": {"n": "Leão", "voz": "rugido"}, "elefante": {"n": "Elefante", "voz": "trombeta"}, "zebra": {"n": "Zebra", "voz": "relincho"}, "macaco": {"n": "Macaco", "voz": "macaco"}, "coelho": {"n": "Coelho", "voz": "guincho"}, "panda": {"n": "Panda", "voz": "grunhido"}, "capivara": {"n": "Capivara", "voz": "grunhido"}, "golfinho": {"n": "Golfinho", "voz": "golfinho"}, "tartaruga": {"n": "Tartaruga-marinha", "voz": "bolhas"}, "pinguim": {"n": "Pinguim", "voz": "pinguim"}, "palhaco": {"n": "Peixe-palhaço", "voz": "bolhas"}, "arara": {"n": "Arara-vermelha", "voz": "arara"}, "coruja": {"n": "Coruja", "voz": "coruja"}, "tucano": {"n": "Tucano", "voz": "arara"}, "flamingo": {"n": "Flamingo", "voz": "gaivota"}, "ursopolar": {"n": "Urso-polar", "voz": ""}, "rena": {"n": "Rena", "voz": ""}, "tricera": {"n": "Tricerátops", "voz": ""}, "estego": {"n": "Estegossauro", "voz": ""}, "cavalo": {"n": "Cavalo", "voz": "relincho"}};
const VOZEXTRA={ursopolar:'urro',rena:'berro',tricera:'urro',estego:'grunhido'};
function somBicho(id){audioOn();const v=(BICHOS[id]&&BICHOS[id].voz)||VOZEXTRA[id];if(v)voz(v,.9,0)}
function nomeBicho(id){return({tartaruga:'Tartaruga',arara:'Arara',palhaco:'Peixinho',tricera:'Dinossauro',estego:'Dinossauro'})[id]||BICHOS[id].n}
/* botão voltar segurando (para não sair sem querer) */
function botaoCasa(el,href){let t=null;const ini=e=>{e.preventDefault();el.classList.add('seg');t=setTimeout(()=>{location.href=href},650)},fim=()=>{clearTimeout(t);el.classList.remove('seg')};el.addEventListener('pointerdown',ini);['pointerup','pointerleave','pointercancel'].forEach(k=>el.addEventListener(k,fim))}
document.addEventListener('pointerdown',()=>audioOn(),{once:true});
