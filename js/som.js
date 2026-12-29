'use strict';
/* Música e efeitos sintetizados: a mesma melodia vai desafinando conforme "h" sobe. */
const Som=(()=>{
 let ac,saida,ruido,drone,ganhoDrone,passo=0,prox=0,h=0,calado=false,mudoAte=0,tocando=false,real=false;
 const mel=[76,79,84,79,81,79,76,0,74,77,81,77,79,76,72,0,76,79,84,88,86,84,81,0,79,77,76,74,72,79,84,0];
 const bx=[48,0,55,0,53,0,55,0,50,0,57,0,55,0,52,0,48,0,55,0,53,0,57,0,55,0,55,0,48,0,48,0];
 const f=n=>440*2**((n-69)/12);
 function iniciar(){
  if(ac){if(ac.state!=='running')ac.resume().catch(()=>{});return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  try{ac=new A()}catch(e){return}
  saida=ac.createGain();saida.gain.value=calado?0:.55;
  const c=ac.createDynamicsCompressor();saida.connect(c);c.connect(ac.destination);
  ruido=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  ganhoDrone=ac.createGain();ganhoDrone.gain.value=0;const lp=ac.createBiquadFilter();lp.frequency.value=260;ganhoDrone.connect(lp);lp.connect(saida);
  for(const x of[36.7,38.9,55.3,77.1]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=x;o.connect(ganhoDrone);o.start()}
  const n=ac.createBufferSource();n.buffer=ruido;n.loop=true;const ng=ac.createGain();ng.gain.value=.5;n.connect(ng);ng.connect(ganhoDrone);n.start();
  setInterval(agenda,60);
 }
 function nota(freq,t,dur,vol,tipo='triangle',fim){
  if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(Math.max(20,freq),t);
  if(fim)o.frequency.exponentialRampToValueAtTime(Math.max(20,fim),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  o.connect(g);g.connect(saida);o.start(t);o.stop(t+dur+.05);
 }
 function chiado(t,dur,vol,freq,q=1){
  if(!ac)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;b.type='bandpass';b.frequency.value=freq;b.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(b);b.connect(g);g.connect(saida);s.start(t,Math.random());s.stop(t+dur);
 }
 function agenda(){
  const t=ac.currentTime;
  ganhoDrone.gain.setTargetAtTime(tocando?Math.max(0,h-.25)*.17:0,t,.6);
  if(!tocando||t<mudoAte){prox=0;return}
  if(prox<t)prox=t+.05;
  while(prox<t+.15){
   const i=passo%32,des=-h*7+(h>.1?Math.sin(passo*.7)*h*1.1:0);
   if(!real){
    if(mel[i]&&Math.random()>(h-.2)*.5){const x=f(mel[i]+des);nota(x,prox,.5+h,.13*(1-h*.35));nota(x*2,prox,.25,.035,'sine')}
    if(bx[i])nota(f(bx[i]+des),prox,.35,.13,'sine');
    if(h<.4&&i%2)chiado(prox,.04,.05,7000);
   }
   if(h>.55&&i%8===0){nota(62,prox,.16,.5,'sine',38);nota(55,prox+.22,.16,.35,'sine',34)}
   if(real&&i%16===5)nota(1100+Math.random()*60,prox,1.6,.012,'sine');
   prox+=.17+h*.17;passo++;
  }
 }
 const ef={
  pulo:t=>nota(h>.6?210:380,t,.16,.16,'sine',h>.6?330:760),
  pega:t=>{if(h<.5){nota(988,t,.1,.15);nota(1319,t+.07,.2,.15)}else{chiado(t,.13,.4,500,2);nota(170,t,.2,.2,'sine',70)}},
  guizo:t=>{for(let i=0;i<5;i++)nota(2100+i*230,t+i*.06,.7,.08,'sine')},
  pisa:t=>{if(h<.45)nota(300,t,.18,.25,'sine',110);else{chiado(t,.25,.7,320,1);chiado(t+.05,.2,.4,900,2)}},
  dano:t=>miado(t,h>.5?.8:.3,h>.5?520:700),
  miau:t=>miado(t,.35,650),
  mola:t=>nota(200,t,.3,.22,'sine',900),
  grito:t=>{chiado(t,.9,.7,1700,.7);for(const x of[511,547,733,1021])nota(x,t,1,.16,'sawtooth',x*.4)},
  passo:t=>{nota(70,t,.2,.6,'sine',35);chiado(t,.1,.3,200)},
  arranha:t=>chiado(t,.16,.6,2600,3),
  prensa:t=>{nota(60,t,.25,.5,'square',30);chiado(t,.2,.4,300)},
  buzina:t=>{nota(311,t,.8,.12,'sawtooth');nota(329,t,.8,.12,'sawtooth')},
  letra:t=>nota(h>.6?120:520,t,.03,.03,'square'),
  fim:t=>[72,76,79,84].forEach((n,i)=>nota(f(n-h*8*(i/3)),t+i*.12,.5,.15)),
  sirene:t=>{for(let i=0;i<4;i++)nota(i%2?650:480,t+i*.5,.5,.05,'triangle')}
 };
 function miado(t,d,x){nota(x,t,d,.16,'sawtooth',x*1.5);nota(x*1.5,t+d*.6,d,.13,'sawtooth',x*.6)}
 return{iniciar,fx(n){if(ac&&ac.state==='running')ef[n](ac.currentTime)},
  ambiente(v,on=true,r=false){h=v;tocando=on;real=r},mudo(s){if(ac)mudoAte=ac.currentTime+s},volta(){mudoAte=0},
  liga(on){if(ac)on?ac.resume().catch(()=>{}):ac.suspend().catch(()=>{})},
  alterna(){calado=!calado;if(saida)saida.gain.value=calado?0:.55;return calado}};
})();
