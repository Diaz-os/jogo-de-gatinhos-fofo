'use strict';
const T=40,$=i=>document.getElementById(i),tela=$('tela'),g=tela.getContext('2d'),ret=$('retrato').getContext('2d'),corpo=document.body,painel=$('painel');
let W=800,H=480,esc=1,y0=0,t=0,modo='titulo',F=null,flash=null,mostra={},cap=null;
const K={e:false,d:false},calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
let salvo={max:0,guizos:[],finais:[],leve:calmo};
try{const s=JSON.parse(localStorage.getItem('mimi-save'));if(s&&Array.isArray(s.guizos)&&Array.isArray(s.finais))salvo={...salvo,...s,max:lim(s.max|0,0,11)}}catch(e){}
const grava=()=>{try{localStorage.setItem('mimi-save',JSON.stringify(salvo))}catch(e){}};

function medir(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2);esc=Math.min(w/420,h/480);W=w/esc;H=h/esc;tela.width=Math.round(w*d);tela.height=Math.round(h*d);g.setTransform(esc*d,0,0,esc*d,0,0);medir.b=esc*d;y0=H>560?(H-480)*.62:H-480}
addEventListener('resize',medir);medir();

/* ---------- montagem da fase ---------- */
function montar(n){
 const L=FASES[n],f={n,L,h:L.h,sol:[],plat:[],sorv:[],ini:[],esp:[],pre:[],mola:[],npc:[],ev:[],desc:[],guizo:null,part:[],px:60,cam:0,treme:0,mudo:0,cara:0,escuro:0,vulto:null,cartazes:[],potes:[],olhar:0,relogio:7,fim:0,nj:0,msg:null};
 let y=9,x=0;const chao=(k)=>{for(let i=0;i<k;i++)f.sol[x++]=y};
 const S=(c,r)=>f.sorv.push({x:c*T+20,y:r*T+8,i:f.sorv.length}),P=(c,r,w,o={})=>f.plat.push({x:c*T,y:r*T,bx:c*T,w:w*T,dx:0,...o});
 let ne=0;
 for(const k of L.mapa.split(' ')){const c=k[0],v=+k.slice(1)||0,a=x;
  switch(c){
   case'f':chao(v);break;
   case'u':y=Math.max(6,y-v);break;case'd':y=Math.min(10,y+v);break;
   case'g':for(let i=0;i<v;i++){f.sol[x++]=null;if(v>2)S(a+i,y-3-(i>0&&i<v-1?.5:0))}break;
   case'i':chao(v);for(let i=1;i<v;i++)S(a+i,y-1);break;
   case'p':chao(7);P(a+2,y-3,3);for(let i=2;i<5;i++)S(a+i,y-4);break;
   case'q':chao(10);P(a+1,y-3,3);P(a+5,y-5,4);S(a+2,y-4);for(let i=5;i<9;i++)S(a+i,y-6);break;
   case'e':chao(6);f.ini.push({x:(a+3)*T,y:y*T,a:(a+.6)*T,b:(a+5.4)*T,vx:-45-n*4,i:f.ini.length});break;
   case's':chao(5);f.esp.push({x:(a+2)*T,y:y*T,w:T});break;
   case'S':chao(6);f.esp.push({x:(a+2)*T,y:y*T,w:T*2});break;
   case'm':for(let i=0;i<7;i++)f.sol[x++]=null;P(a+2,y,3,{mov:62});S(a+3,y-3);S(a+4,y-3);break;
   case'k':for(let i=0;i<8;i++)f.sol[x++]=null;P(a+1,y,2,{cai:0});P(a+5,y,2,{cai:0});S(a+1.5,y-2);S(a+5.5,y-2);break;
   case'j':chao(8);f.mola.push({x:(a+2)*T+20,y:y*T,q:0});P(a+4,y-5,3);for(let i=4;i<7;i++)S(a+i,y-6);break;
   case'b':chao(9);P(a+1,y-3,2);P(a+4,y-5,3);f.guizo={x:(a+5)*T+20,y:(y-6)*T+16};break;
   case'c':chao(4);f.desc.push({x:(a+2)*T,y:y*T,on:false});break;
   case'h':chao(6);f.pre.push({x:(a+3)*T,y:y*T,off:x*.31,p:0});break;
   case'v':chao(5);f.npc.push({...L.npc[v],x:(a+3)*T,y:y*T,ok:false});break;
   case'x':chao(3);f.ev.push({x:(a+1)*T,y:y*T,tipo:L.ev[v],i:v});break;
  }}
 y=Math.min(9,y);f.porta={x:(x+4)*T,y:y*T};chao(10);f.larg=x*T;
 for(const e of f.ev){if(e.tipo==='cartaz')f.cartazes.push({x:e.x+60,y:e.y,g:AMIGOS[lim(n-4,0,4)]});if(e.tipo==='potes')AMIGOS.forEach((a,i)=>f.potes.push({x:e.x+80+i*66,y:0,g:a}))}
 for(const p of f.potes)p.y=(f.sol[Math.floor(p.x/T)]??-9)*T;f.potes=f.potes.filter(p=>p.y>0);
 f.meta=L.caca||L.real?0:Math.floor(f.sorv.length*.45);f.total=f.sorv.length;f.pegos=0;
 f.j={x:70,y:9*T,vx:0,vy:0,dir:1,chao:true,co:0,buf:0,pulos:0,inv:0,vida:3,t:0,am:1,sobre:null};f.volta={x:70,y:9*T};f.cam=0;f.truck=-420;
 return f;
}

/* ---------- interface ---------- */
let fila=[],aoFim=null,letra=0;
function falar(l,fn){if(!l||!l.length){fn&&fn();return}fila=l.slice();aoFim=fn;modo='fala';soltar();proxima()}
function proxima(){
 if(!fila.length){$('fala').hidden=true;modo='jogo';const f=aoFim;aoFim=null;f&&f();return}
 const[q]=fila[0];letra=0;$('fala').hidden=false;$('quem').textContent=q==='s'?'Seu Geladinho':q?GATOS[q].nome:'';$('texto').textContent='';$('retrato').hidden=!q;if(q)retrato(q);
}
function retrato(q){const h=F?F.h:0;ret.setTransform(1,0,0,1,0,0);ret.fillStyle=F?mix(F.L.cor[1],h>.6?'#100808':'#ffffff',.35):'#ffe';ret.fillRect(0,0,176,176);
 if(q==='s')Arte.homem(ret,88,h>.4?320+h*60:300,1.75,h,1);else{const n=F&&F.npc.find(n=>n.perto);Arte.gato(ret,64,190,4,1,q,{h:q==='mimi'?h:h*.8,t:1,costas:n&&n.vira&&q!=='mimi'})}}
function avancar(){if(modo!=='fala')return;const s=fila[0][1];if(letra<s.length){letra=s.length;$('texto').textContent=s;return}fila.shift();proxima()}
$('fala').onclick=avancar;
function tema(h){corpo.classList.toggle('podre',h>.6)}
function mostrar(html,b=[]){painel.innerHTML=html;const d=painel.firstElementChild;if(b.length){const c=document.createElement('div');c.className='botoes';b.forEach(([n,f,k])=>{const e=document.createElement('button');e.textContent=n;if(k)e.className='principal';e.onclick=()=>{Som.iniciar();Som.fx('letra');f()};c.append(e)});d.append(c);c.firstChild.focus({preventScroll:true})}}
const limpar=()=>{painel.innerHTML='';document.activeElement?.blur?.()};
function soltar(){K.e=K.d=false}
function titulo(){
 modo='titulo';F=null;cap=null;corpo.classList.remove('jogando');const m=salvo.max,h=salvo.finais.includes('salva')?0:m>8?.8:m>5?.35:0;mostra={h};tema(h);Som.ambiente(h);
 const b=[[m?'Continuar':'Jogar',()=>jogar(m),1]];if(m)b.push(['Fases',fases]);b.push(['Como jogar',ajuda]);
 mostrar(`<div class="solto"><h1>${h>.6?'Mimi':'Sorvetinho da Mimi'}</h1><p>${h>.6?'Ela ainda está lá dentro.':h?'Todo mundo volta para mais uma bola.':'Uma aventura docinha, docinha!'}</p></div>`,b);
 if(!h||h<.6)painel.firstElementChild.insertAdjacentHTML('beforeend','<p style="font-size:14px">16+. Este jogo muda: contém terror, sangue e morte de animais.</p>');
}
function fases(){mostrar(`<div><h2>Fases</h2><p>Guizos: ${salvo.guizos.length} de 5. Finais: ${salvo.finais.length} de 3.</p><div class="fases">${FASES.map((f,i)=>`<button data-i="${i}" ${i>salvo.max?'disabled':''}>${i+1}<br>${i>salvo.max?'?':f.nome}</button>`).join('')}</div></div>`,[['Voltar',titulo],['Apagar progresso',()=>mostrar('<div><h2>Apagar tudo?</h2><p>Fases, guizos e finais serão perdidos.</p></div>',[['Não, voltar',fases],['Sim, apagar',()=>{salvo={max:0,guizos:[],finais:[],leve:salvo.leve};grava();titulo()}]])]]);painel.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{Som.iniciar();jogar(+b.dataset.i)})}
function ajuda(){const pausado=modo==='pausa';mostrar(`<div><h2>Como jogar</h2><p>Setas ou A e D para andar. Espaço, seta para cima ou W para pular, e de novo no ar para o pulo duplo. No celular, use os botões na tela.</p><p>Pegue sorvetes suficientes e leve ao carrinho no fim da fase. Pule em cima dos inimigos. Procure os guizos escondidos.</p><p>${salvo.leve?'Modo leve ligado: sem clarões, tremores ou sustos repentinos.':'Modo completo: com clarões, tremores e sustos repentinos.'}</p></div>`,[['Voltar',pausado?pausa:titulo,1],[salvo.leve?'Ligar sustos':'Desligar sustos',()=>{salvo.leve=!salvo.leve;grava();ajuda()}]])}
function jogar(n){
 limpar();$('fala').hidden=true;cap=null;F=montar(n);tema(F.h);corpo.classList.add('jogando');Som.volta();Som.ambiente(F.h,true,!!F.L.real);soltar();
 modo='cartao';mostrar(`<div><h2></h2><p>${F.L.real?'':'Fase '+(n+1)}</p></div>`);painel.querySelector('h2').textContent=F.L.nome;
 const f=F;setTimeout(()=>{if(F===f&&modo==='cartao'){limpar();falar(F.L.ini,()=>{F.msg=F.L.caca?['CORRE',2]:F.L.real?['ande até a porta',4]:null})}},1300);
}
let antes='jogo';
function pausa(){if(modo==='jogo'||modo==='fala'){antes=modo;modo='pausa'}if(modo!=='pausa')return;soltar();Som.ambiente(0,false);const volta=()=>{limpar();modo=antes;Som.ambiente(F.h,true,!!F.L.real)};pausa.volta=volta;
 mostrar(`<div><h2>${F.h>.6?'Você pode parar. Ela não.':'Pausa para o lanchinho'}</h2><p>Guizos: ${salvo.guizos.length} de 5</p></div>`,[['Continuar',volta,1],['Recomeçar fase',()=>jogar(F.n)],['Como jogar',ajuda],['Sair',titulo]])}
function fimFase(){
 if(F.L.real){falar(F.L.fim,escolha);return}
 modo='fim';Som.fx('fim');falar(F.L.fim,()=>{
  modo='placar';salvo.max=Math.max(salvo.max,Math.min(11,F.n+1));grava();const n=F.n,L=F.L;
  mostrar(`<div><p>${F.h>.6?'Processado':'Sabor do dia'}</p><h2>${L.sabor}</h2><p>${L.nota}</p><p>Sorvetes: ${F.pegos} de ${F.total}</p></div>`,[[n===10?'Abrir os olhos':F.h>.6?'Continuar':'Próxima fase',()=>jogar(n+1),1],['Repetir',()=>jogar(n)]])})
}
function escolha(){modo='escolha';mostrar('<div><h2>Você está com muito sono.</h2><p>O chão parece quentinho.</p></div>',[['Dormir',()=>final('dormir')],['Arranhar a porta',()=>{limpar();modo='arranha';F.arr=0;F.tArr=0}]])}
function arranhar(){if(modo!=='arranha')return;F.arr++;F.treme=salvo.leve?0:5;Som.fx('arranha');if(F.arr%6===0)Som.fx('miau');for(let i=0;i<3;i++)part(F.porta.x-20+Math.random()*30,F.porta.y-30-Math.random()*50,'#7a1210');if(F.arr>=28)final(salvo.guizos.length>=5?'salva':'sozinha')}
function final(id){
 modo='final';corpo.classList.remove('jogando');cap={id,i:0,t:0};if(!salvo.finais.includes(id))salvo.finais.push(id);grava();tema(1);
 if(id==='dormir')Som.ambiente(.02);else Som.ambiente(.3,true,true);if(id==='salva'){Som.fx('guizo')}else if(id==='sozinha')Som.fx('passo');cena();
}
function cena(){const L=FINAIS[cap.id],u=cap.i===L.length-1;cap.t=0;if(cap.id==='dormir'&&cap.i>2)Som.ambiente(.8);if(cap.id==='salva'){if(cap.i===3)Som.fx('sirene');if(cap.i===4)Som.ambiente(.08)}if(cap.id==='sozinha'&&cap.i===3){Som.fx('prensa');Som.ambiente(.3,false)}
 mostrar('<div class="legenda"><p></p></div>',u?[['Voltar ao início',titulo],['Tentar outro final',()=>jogar(11)]]:[['Continuar',()=>{cap.i++;cena()}]]);painel.querySelector('p').textContent=L[cap.i]+(u&&salvo.guizos.length<5?` · Guizos: ${salvo.guizos.length} de 5`:'')}

/* ---------- controles ---------- */
let buf=()=>{if(modo==='jogo')F.j.buf=.13;else if(modo==='arranha')arranhar()};
addEventListener('keydown',e=>{const c=e.code;Som.iniciar();
 if(c==='ArrowLeft'||c==='KeyA')K.e=true;if(c==='ArrowRight'||c==='KeyD')K.d=true;
 const p=c==='Space'||c==='ArrowUp'||c==='KeyW';
 if(p||c==='Enter'){if(modo==='fala'){e.preventDefault();if(!e.repeat)avancar()}else if(modo==='jogo'||modo==='arranha'){e.preventDefault();if(!e.repeat)buf()}}
 if(p||c.startsWith('Arrow'))if(!painel.firstChild)e.preventDefault();
 if((c==='Escape'||c==='KeyP')&&!e.repeat){if(modo==='pausa')pausa.volta();else pausa()}});
addEventListener('keyup',e=>{const c=e.code;if(c==='ArrowLeft'||c==='KeyA')K.e=false;if(c==='ArrowRight'||c==='KeyD')K.d=false;if((c==='Space'||c==='ArrowUp'||c==='KeyW')&&F&&F.j.vy<-260)F.j.vy=-260});
addEventListener('blur',soltar);
document.addEventListener('visibilitychange',()=>{Som.liga(!document.hidden);if(document.hidden&&(modo==='jogo'))pausa()});
const dedo=()=>corpo.classList.add('dedo');if(matchMedia('(pointer: coarse)').matches)dedo();
addEventListener('pointerdown',e=>{Som.iniciar();if(e.pointerType==='touch')dedo()});
for(const[i,k]of[['tE','e'],['tD','d']]){const b=$(i);b.onpointerdown=e=>{e.preventDefault();K[k]=true;try{b.setPointerCapture(e.pointerId)}catch(_){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>K[k]=false}
$('tP').onpointerdown=e=>{e.preventDefault();modo==='fala'?avancar():buf()};$('tP').onpointerup=()=>{if(F&&F.j.vy<-260)F.j.vy=-260};
tela.onpointerdown=()=>{if(modo==='fala')avancar();else if(modo==='arranha')arranhar()};
addEventListener('contextmenu',e=>e.preventDefault());
$('btPausa').onclick=e=>{e.currentTarget.blur();modo==='pausa'?pausa.volta():pausa()};
$('btSom').onclick=e=>{Som.iniciar();e.currentTarget.textContent=Som.alterna()?'Mudo':'Som';e.currentTarget.blur()};

/* ---------- mundo ---------- */
function part(x,y,c,n=1){for(let i=0;i<n;i++)F.part.push({x,y,vx:(Math.random()-.5)*220,vy:-Math.random()*240,c,v:.7,r:2+Math.random()*4})}
function dano(cai){const j=F.j;if(j.inv>0&&!cai)return;j.vida--;j.inv=1.4;Som.fx('dano');F.treme=salvo.leve?0:8;part(j.x,j.y-20,F.h>.45?'#7c1212':'#ffd447',9);
 if(cai||j.vida<=0){if(j.vida<=0){j.vida=3;F.msg=[F.h>.6?'de novo':'Opa! Tenta de novo!',1.6]}Object.assign(j,{x:F.volta.x,y:F.volta.y,vx:0,vy:0,sobre:null});F.truck=F.volta.x-520;F.olhar=0;F.relogio=7;for(const p of F.plat)if('cai'in p){p.cai=0;p.y=p.oy??p.y}}
 else{j.vy=-330;j.vx=-j.dir*230}}
const solido=(c,yy)=>c<0||c*T>=F.larg||(F.sol[c]!=null&&yy>F.sol[c]*T+.01);
function evento(e){const s=e.tipo,L=salvo.leve;
 if(s==='mudo'){Som.mudo(5);F.mudo=5}
 if(s==='vulto')F.vulto={x:F.j.x+430,v:9};
 if(s==='piscar'){if(!L){flash={t:.16};Som.fx('prensa')}Som.mudo(1.6)}
 if(s==='cara'){if(L)F.vulto={x:F.j.x+300,v:6};else{F.cara=.55;F.treme=14;Som.fx('grito')}}
 if(s==='solOlha')F.solOlha=true;}
function passo(d){
 const j=F.j,L=F.L,real=L.real;j.t+=d;j.inv-=d;F.tempo=(F.tempo||0)+d;
 // olhar do sorveteiro
 const olhando=F.olhar>0&&F.olhar<2.1;
 if(L.vigia&&!F.fim){if(F.olhar>0){F.olhar-=d;if(olhando&&F.olhar<1.7&&(K.e||K.d)&&Math.abs(j.vx)>40&&j.inv<=0){dano();if(!salvo.leve)F.cara=.3;Som.fx('grito')}if(F.olhar<=0){F.relogio=6+Math.random()*4;Som.volta()}}
  else if((F.relogio-=d)<=0){F.olhar=3.9;F.nPasso=0;Som.mudo(3.9)}
  if(F.olhar>2.1&&(F.nPasso-=d)<=0){F.nPasso=.45;Som.fx('passo');F.treme=salvo.leve?0:3}}
 const para=F.olhar>0;
 for(const p of F.plat){const ox=p.x;if(p.mov&&!para)p.f=(p.f||0)+d;if(p.mov)p.x=p.bx+Math.sin((p.f||0)*1.3)*p.mov;p.dx=p.x-ox;
  if('cai'in p){p.oy??=p.y;if(j.sobre===p&&!p.cai)p.cai=.001;if(p.cai&&!para)p.cai+=d;if(p.cai>.65)p.y+=d*420;if(p.cai>3){p.cai=0;p.y=p.oy}}}
 // movimento
 const dir=(K.d?1:0)-(K.e?1:0),vm=real?95:235;
 if(dir)j.dir=dir;j.vx+=(dir*vm-j.vx)*Math.min(1,d*(j.chao?13:8));if(Math.abs(j.vx)<3)j.vx=0;
 if(j.sobre)j.x+=j.sobre.dx;
 const nx=j.x+j.vx*d,b=Math.floor((nx+Math.sign(j.vx)*13)/T);
 if(j.vx&&(solido(b,j.y-2)))j.vx=0;else j.x=nx;
 j.x=lim(j.x,15,F.larg-15);
 j.co=j.chao?.1:j.co-d;j.buf-=d;
 if(j.buf>0&&!real){if(j.co>0){j.vy=-650;j.buf=j.co=0;j.pulos=1;j.chao=false;j.sobre=null;Som.fx('pulo');j.am=1.2;F.nj++}else if(j.pulos<2){j.vy=-560;j.buf=0;j.pulos=2;Som.fx('pulo');part(j.x,j.y,F.h>.5?'#555':'#fff',5)}}
 const py=j.y;j.vy=Math.min(760,j.vy+1750*d);let ny=j.y+j.vy*d;const era=j.chao;j.chao=false;j.sobre=null;
 if(j.vy>=0){
  let top=Infinity;for(const m of[-10,10]){const s=F.sol[Math.floor((j.x+m)/T)];if(s!=null&&py<=s*T+14&&ny>=s*T)top=Math.min(top,s*T)}
  for(const p of F.plat)if(j.x+10>p.x&&j.x-10<p.x+p.w&&py<=p.y+9&&ny>=p.y-1&&p.y<top&&!(p.cai>.65)){top=p.y;j.sobre=p}
  if(top<Infinity){if(j.sobre&&j.sobre.y!==top)j.sobre=null;ny=top;if(!era&&j.vy>200)j.am=.75;j.vy=0;j.chao=true;j.pulos=0}
 }
 j.y=ny;j.am+=(1-j.am)*Math.min(1,d*12);
 if(!j.chao&&j.pulos===0&&j.co<=0)j.pulos=1;
 if(j.y>14*T){dano(true);return}
 // coisas
 F.sorv=F.sorv.filter(s=>{if(Math.abs(s.x-j.x)<28&&Math.abs(s.y-(j.y-20))<34){F.pegos++;Som.fx('pega');part(s.x,s.y,F.h>.5?'#7c1212':'#ff9dc0',6);return false}return true});
 if(F.guizo&&Math.hypot(F.guizo.x-j.x,F.guizo.y-j.y+18)<34){const a=AMIGOS[[4,5,6,7,9].indexOf(F.n)];if(!salvo.guizos.includes(a)){salvo.guizos.push(a);grava()}F.guizo=null;Som.fx('guizo');F.msg=['O guizo de '+GATOS[a].nome+' ('+salvo.guizos.length+' de 5)',3]}
 for(const m of F.mola){m.q=Math.max(0,m.q-d*4);if(Math.abs(m.x-j.x)<26&&j.vy>=0&&j.y>m.y-16&&py<=m.y+2&&(j.vy>60||Math.abs(m.x-j.x)<14)){j.vy=-860;j.y=m.y-18;j.chao=false;j.pulos=1;j.co=0;m.q=1;Som.fx('mola')}}
 for(const e of F.ini){if(!para)e.x+=e.vx*d;if(e.x<e.a)e.vx=Math.abs(e.vx);if(e.x>e.b)e.vx=-Math.abs(e.vx);
  if(Math.abs(e.x-j.x)<27&&j.y>e.y-32&&j.y-32<e.y){if(j.vy>40&&py<e.y-10){e.morto=1;j.vy=-440;j.pulos=1;Som.fx('pisa');part(e.x,e.y-12,F.h>.45?'#7c1212':'#ff7f9f',16)}else dano()}}
 F.ini=F.ini.filter(e=>!e.morto);
 for(const s of F.esp)if(j.x+8>s.x+5&&j.x-8<s.x+s.w-5&&j.y>s.y-18)dano();
 for(const p of F.pre){if(!para)p.f=(p.f??p.off)+d;const c=(p.f||0)%2.6,a=p.p;p.p=c<1.5?0:c<1.68?(c-1.5)/.18:c<2?1:1-(c-2)/.6;if(p.p===1&&a<1&&Math.abs(p.x-j.x)<380)Som.fx('prensa');if(p.p>.5&&c<2.15&&Math.abs(p.x-j.x)<38&&j.y>p.y-150)dano()}
 for(const c of F.desc)if(!c.on&&Math.abs(c.x-j.x)<30&&j.chao){c.on=true;F.volta={x:c.x,y:c.y-1};if(!F.L.caca)j.vida=3;Som.fx('miau')}
 for(const e of F.ev)if(!e.ok&&j.x>e.x){e.ok=true;evento(e)}
 for(const n of F.npc){if(n.vai)n.vai+=d;if(!n.ok&&j.x>n.x-85&&(j.chao||j.x>n.x)){n.ok=n.perto=true;j.vx=0;falar(n.t,()=>{n.perto=false;if(n.vira){n.virou=true;n.vai=.01;Som.mudo(2);Som.fx('grito');if(!salvo.leve)F.treme=10}});return}}
 if(L.caca){F.truck=Math.max(F.truck+d*188,j.x-560);if(F.tempo%5<d)Som.fx('buzina');if(F.truck>j.x-18){dano(true);return}F.treme=salvo.leve?0:Math.max(F.treme,lim((F.truck-j.x+300)/60,0,4))}
 if(F.vulto){F.vulto.v-=d;if(F.vulto.v<0||Math.abs(F.vulto.x-j.x)<190)F.vulto=null}
 // saída
 if(!F.fim&&Math.abs(j.x-F.porta.x)<(real?50:46)&&j.chao){if(F.pegos>=F.meta){F.fim=1;j.vx=0;fimFase()}else F.msg=['Faltam '+(F.meta-F.pegos)+(F.h>.6?'. Volta e pega.':' sorvetinhos!'),.4]}
}
function sempre(d){ // efeitos que seguem mesmo em diálogo
 for(const p of F.part){p.x+=p.vx*d;p.y+=p.vy*d;p.vy+=700*d;p.v-=d}F.part=F.part.filter(p=>p.v>0);
 F.treme=Math.max(0,F.treme-d*22);F.cara=Math.max(0,F.cara-d);if(F.msg&&(F.msg[1]-=d)<=0)F.msg=null;
 F.cam+=(lim(F.j.x-W*(F.L.caca?.52:.4),0,Math.max(0,F.larg-W))-F.cam)*Math.min(1,d*7);
 if(modo==='arranha'){F.tArr+=d;if(F.tArr>30)final('dormir')}
}

/* ---------- desenho ---------- */
const grao=document.createElement('canvas');grao.width=grao.height=128;{const c=grao.getContext('2d'),i=c.createImageData(128,128);for(let k=0;k<i.data.length;k+=4){i.data[k]=i.data[k+1]=i.data[k+2]=Math.random()*255;i.data[k+3]=60}c.putImageData(i,0,0)}
function sujar(h){if(h<.15)return;g.save();g.globalAlpha=lim(h-.1,0,.55);const o=salvo.leve?0:Math.floor(t*12);for(let x=-(o*37%128);x<W;x+=128)for(let y=-(o*71%128);y<H;y+=128)g.drawImage(grao,x,y);g.globalAlpha=1;const v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.68);v.addColorStop(0,'#0000');v.addColorStop(1,`rgba(5,0,0,${h*.8})`);g.fillStyle=v;g.fillRect(0,0,W,H);g.restore()}
function desenha(){
 const{L,h,j}=F;g.save();
 if(F.treme)g.translate((Math.random()-.5)*F.treme,(Math.random()-.5)*F.treme);
 if(L.real)return desenhaReal();
 const c=L.cor;Arte.fundo(g,W,H,F.cam,y0,L,t,h,{solOlha:F.solOlha,px:j.x-F.cam});
 const vis=(x,m=140)=>x>F.cam-m&&x<F.cam+W+m;
 g.translate(-F.cam,y0);
 if(F.vulto)Arte.homem(g,F.vulto.x,9*T+4,h<.4?.95:h<.55?1.15:1.5,h<.4?.1:h<.55?.6:.95,h<.4?0:t,{sombra:(h<.4?.6:.85)*lim(F.vulto.v,0,1)});
 if(F.olhar>0&&F.olhar<2.4)Arte.homem(g,F.cam+W*.72,9.5*T,2.3,1,t,{olha:true});
 const a=Math.max(0,Math.floor(F.cam/T)-3),b=Math.min(F.sol.length,Math.ceil((F.cam+W)/T)+3);
 for(let i=a;i<b;i++)if(F.sol[i]!=null&&rnd(i*5+F.n)>.72&&!F.esp.some(e=>Math.abs(e.x-i*T)<70))Arte.decor(g,i*T+20,F.sol[i]*T+3,i,h,t,c);
 for(const p of F.cartazes)if(vis(p.x))Arte.cartaz(g,p.x,p.y,p.g,h,t);
 for(const p of F.potes)if(vis(p.x))Arte.pote(g,p.x,p.y,p.g,t);
 // chão: corpo e cobertura escorrendo
 const fundoY=H-y0+20;
 for(let i=a;i<b;i++){const s=F.sol[i];if(s==null)continue;const x=i*T,y=s*T;g.fillStyle=c[5];g.fillRect(x,y,T+1,fundoY-y);
  g.fillStyle=mix(c[5],h>.5?'#000000':'#ffffff',.16);if(h<.6){g.beginPath();g.arc(x+rnd(i)*30+5,y+50+rnd(i+3)*60,4+rnd(i+7)*4,0,TAU);g.fill();g.fillRect(x,y+126+(i%2)*6,T+1,8)}else{g.fillRect(x+4,y+40,T-6,2);g.fillRect(x+(i%2?10:26),y+42,2,40);g.fillRect(x+4,y+84,T-6,2)}}
 g.fillStyle=c[4];for(let i=a;i<b;i++){const s=F.sol[i];if(s==null)continue;const x=i*T,y=s*T;g.fillRect(x,y,T+1,12);g.beginPath();g.ellipse(x+10,y+11,10.5,6+rnd(i)*(h>.5?22:12),0,0,Math.PI);g.ellipse(x+30,y+11,10.5,6+rnd(i+99)*(h>.5?22:12),0,0,Math.PI);g.fill();if(h<.5){for(let k=0;k<3;k++){g.fillStyle=['#ff7fae','#6cc9e8','#ffd447'][(i+k)%3];g.fillRect(x+rnd(i*3+k)*34,y+3+rnd(i+k)*6,5,2.4)}g.fillStyle=c[4]}else if(rnd(i+5)>.7){Arte.el(g,x+20,y+3,16,4,'#5b0f0f');g.fillStyle=c[4]}}
 for(const p of F.plat){if(!vis(p.x,200))continue;const tr=p.cai&&p.cai<.65?Math.sin(t*70)*2:0;Arte.rr(g,p.x+tr,p.y,p.w,18,8,mix('cai'in p?'#e9b56e':c[5],'#000000',h>.5?.1:0));Arte.rr(g,p.x-3+tr,p.y-2,p.w+6,10,5,'cai'in p?mix(c[4],'#a8683a',.35):c[4]);if('cai'in p)for(let i=12;i<p.w;i+=16)Arte.li(g,[[p.x+i+tr,p.y+9],[p.x+i+6+tr,p.y+16]],'#00000044',2)}
 for(const s of F.esp)if(vis(s.x))for(let i=0;i<s.w/13;i++){const x=s.x+i*13.3;if(h<.45){Arte.po(g,[[x,s.y+2],[x+13,s.y+2],[x+6.5,s.y-25]],i%2?'#e8a55c':'#d6904a');Arte.li(g,[[x+4,s.y-6],[x+9,s.y-10]],'#a86830',1.3)}else{Arte.po(g,[[x+2,s.y+2],[x+11,s.y+2],[x+6+rnd(i)*8-4,s.y-27]],'#b5ab98');Arte.po(g,[[x+4,s.y-14],[x+9,s.y-14],[x+6+rnd(i)*8-4,s.y-27]],'#6e1515')}}
 for(const m of F.mola)if(vis(m.x)){const k=1-m.q*.6,e=h>.5;Arte.el(g,m.x,m.y-9*k,21,13*k,e?'#8a3a3a':'#ff6fa3');Arte.el(g,m.x-6,m.y-14*k,6,3,'#ffffff88');Arte.rr(g,m.x-23,m.y-4,46,6,3,e?'#4a3a34':'#ffd447')}
 for(const d of F.desc)if(vis(d.x)){Arte.el(g,d.x,d.y-5,30,9,h>.6?'#3a2a2a':d.on?'#ffd447':'#b5a0dd');Arte.el(g,d.x,d.y-8,22,5,h>.6?'#1f1515':'#fff6e0');if(d.on&&h<.6)Arte.el(g,d.x,d.y-34+Math.sin(t*3)*3,5,5,'#ff5c93')}
 for(const s of F.sorv)if(vis(s.x))Arte.sorvete(g,s.x,s.y,h,t,s.i);
 if(F.guizo){const z=F.guizo,r=Math.sin(t*5)*.25;g.save();g.translate(z.x,z.y);g.rotate(r);Arte.el(g,0,0,18,18,'#ffd44733');Arte.el(g,0,0,10,10,'#e8b52e');Arte.li(g,[[-9,2],[9,2]],'#7a5510',2);Arte.el(g,0,6,2.4,2.4,'#5a3a08');Arte.el(g,-3,-4,3,2,'#fff8');g.restore()}
 for(const n of F.npc){if(!vis(n.x))continue;const al=n.vai?lim(3-n.vai,0,1):1;g.globalAlpha=al;if(al>0){if(n.g==='todos')AMIGOS.forEach((q,i)=>Arte.gato(g,n.x-20+i*44,n.y,1.05,-1,q,{t:t+i,guizo:1}));else Arte.gato(g,n.x,n.y,n.virou?1.25:1.1,n.vira&&!n.virou?1:-1,n.g,{t,h:h*.85,costas:n.vira&&!n.virou,semRosto:n.virou,guizo:h<.1})}g.globalAlpha=1}
 for(const e of F.ini)if(vis(e.x))Arte.inimigo(g,e,h,t);
 for(const p of F.pre)if(vis(p.x)){const y=p.y-190+p.p*150;Arte.rr(g,p.x-7,-y0-20,14,y+y0+20,0,'#3a3232');Arte.rr(g,p.x-36,y,72,34,3,'#5b5350');for(let i=0;i<6;i++)Arte.po(g,[[p.x-36+i*12,y+34],[p.x-24+i*12,y+34],[p.x-30+i*12,y+42]],'#a3988a');Arte.el(g,p.x,y+30,26,6,'#5b0f0f');Arte.el(g,p.x,p.y+3,36,5,'#5b0f0f')}
 // carrinho
 const q=F.porta;if(vis(q.x,350)){Arte.caminhao(g,q.x+255,q.y,h>.5?t:0,h);if(!L.vigia&&!L.caca)Arte.homem(g,q.x+20,q.y,.95,h,t);const ok=F.pegos>=F.meta;g.textAlign='center';if(h<.6)Arte.el(g,q.x,q.y-160+Math.sin(t*3)*4,16,16,ok?'#7ddc7a':'#ffb0b0')}
 if(L.caca)Arte.caminhao(g,F.truck,(F.truckY=(F.truckY??j.y)+((j.chao?j.y:F.truckY??j.y)-(F.truckY??j.y))*.08)+6,t,h);
 if(j.inv<=0||Math.floor(t*14)%2||modo!=='jogo')Arte.gato(g,j.x,j.y,1.05,j.dir,'mimi',{h,t:j.t,corre:Math.abs(j.vx)>30&&j.chao,ar:!j.chao,amassa:j.am});
 for(const p of F.part)Arte.el(g,p.x,p.y,p.r,p.r,p.c);
 if(h>.5)for(let i=0;i<30;i++){const x=F.cam+(rnd(i)*W+t*14*(1+rnd(i+4)))%W,y=(rnd(i+8)*H+t*26)%H-y0;Arte.el(g,x,y,1.4,1.4,L.escuro?'#dfeaf0':'#b0a09077')}
 g.restore();
 if(L.escuro){const x=j.x-F.cam,y=j.y+y0-20,r=F.olhar>0?300:215+Math.sin(t*9)*5,v=g.createRadialGradient(x,y,40,x,y,r);v.addColorStop(0,'#0000');v.addColorStop(1,F.olhar>0?'#030508b0':'#030508f2');g.fillStyle=v;g.fillRect(-20,-20,W+40,H+40)}
 sujar(h);
 if(F.mudo>0){F.mudo-=1/60;g.fillStyle='#3a405022';g.fillRect(0,0,W,H)}
 if(F.olhar>0){g.strokeStyle='#a01212';g.lineWidth=10;g.strokeRect(0,0,W,H);txt(F.olhar>2.1?'passos...':'NÃO SE MEXA',W/2,H*.3,30,'#e8dcc8')}
 if(F.cara>0&&!salvo.leve){g.fillStyle='#0a0303';g.fillRect(0,0,W,H);Arte.homem(g,W/2+(Math.random()-.5)*16,H*.5+H*1.45,H/92,1,t*20)}
 // placar
 const fo=h>.6?'"Special Elite",monospace':'Fredoka,sans-serif';
 for(let i=0;i<3;i++){const x=26+i*27,y=30,on=i<j.vida;g.fillStyle=on?(h>.6?'#7c1515':'#ff5c8a'):'#00000033';g.beginPath();g.moveTo(x,y+9);g.bezierCurveTo(x-20,y-5,x-8,y-16,x,y-6);g.bezierCurveTo(x+8,y-16,x+20,y-5,x,y+9);g.fill()}
 if(F.total&&!L.caca){Arte.sorvete(g,28,58,h,0,1,.75);g.textAlign='left';txt(F.pegos+' / '+F.meta,46,68,20,h>.6?'#d8cbb8':'#5b2a4a',fo,'left',h>.6?'#000':'#fff')}
 if(L.caca){const d=Math.max(0,Math.round((j.x-F.truck)/20));txt(d+' m',18,68,20,'#e0b0a0',fo,'left','#000')}
 if(F.msg)txt(F.msg[0],W/2,H*.24,h>.6?28:26,h>.6?'#e8dcc8':'#5b2a4a',fo);
}
function txt(s,x,y,tam,c,fo='"Special Elite",monospace',al='center',borda){g.font=`700 ${tam}px ${fo}`;g.textAlign=al;while(al==='center'&&g.measureText(s).width>W-30&&tam>12)g.font=`700 ${--tam}px ${fo}`;g.lineJoin='round';g.lineWidth=5;g.strokeStyle=borda||(c==='#5b2a4a'?'#fff':'#000');g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function desenhaReal(){
 const j=F.j,ch=9*T+y0;Arte.real(g,W,H,F.cam,y0,t,ch);g.translate(-F.cam,y0);
 Arte.porta(g,F.porta.x+90,F.porta.y,t,F.arr||0);
 for(const n of F.npc)n.saco?Arte.saco(g,n.x+20,n.y,n.g,t):Arte.janela(g,n.x+20,n.y,t);
 Arte.gataReal(g,j.x,j.y,1.25,j.dir,t,Math.abs(j.vx)>10||modo==='arranha',{guizos:salvo.guizos.length});
 Arte.el(g,j.x+j.dir*34,j.y-28+Math.sin(t*2)*2,7+Math.sin(t*2)*4,4,'#ffffff55');
 for(const p of F.part)Arte.el(g,p.x,p.y,p.r,p.r,p.c);g.restore();sujar(.6);
 if(modo==='arranha'){txt('ARRANHE (espaço ou toque)',W/2,H*.2,24,'#e8dcc8');g.fillStyle='#0008';g.fillRect(W/2-100,H*.23,200,8);g.fillStyle='#7a1210';g.fillRect(W/2-100,H*.23,200*F.arr/28,8)}
 if(F.msg)txt(F.msg[0],W/2,H*.2,22,'#e8dcc8');
}
function desenhaTitulo(){
 const h=mostra.h||0,L=FASES[h>.6?8:h?5:0];Arte.fundo(g,W,H,t*(h>.6?4:18),y0,L,t,h);const y=Math.max(y0+400,H-90);
 g.fillStyle=L.cor[5];g.fillRect(0,y,W,H);g.fillStyle=L.cor[4];g.fillRect(0,y,W,12);for(let i=0;i<W/22+1;i++){g.beginPath();g.ellipse(i*22,y+11,11.5,8+rnd(i)*14,0,0,Math.PI);g.fill()}
 if(W>620)Arte.caminhao(g,W+20,y+2,h>.6?t:0,h);const s=W>620?2.5:1.9;
 if(h<.6)AMIGOS.forEach((a,i)=>{if(h&&i<2)return;const x=W*(.3+i*(W>620?.08:.14));Arte.gato(g,x,y+2-Math.abs(Math.sin(t*3+i))*12,1.25,-1,a,{t:t+i,h,guizo:1})});
 else Arte.homem(g,W*.55,y+4,1.9,1,t);
 Arte.gato(g,W*.15,y+8,s,1,'mimi',{t,h});if(h<.6)Arte.sorvete(g,W*.15+s*27,y-s*18,h,t,0,s*.75);sujar(h);
}
function desenhaFinal(){
 const{id,i}=cap;cap.t+=1/60;const ch=H*(id==='salva'&&i>4?.46:.62);
 if(id==='dormir'&&i<3){const a=i?1:lim(cap.t/2,0,.35);Arte.real(g,W,H,0,0,t,ch);Arte.gataReal(g,W/2,ch+6,2,1,t,false);g.save();g.globalAlpha=a;const L=FASES[0];Arte.fundo(g,W,H,0,ch-400,L,t,0);g.fillStyle=L.cor[5];g.fillRect(0,ch,W,H);g.fillStyle=L.cor[4];g.fillRect(0,ch,W,14);g.restore();if(i===2){AMIGOS.forEach((q,k)=>Arte.gato(g,W/2-10+(k-2)*Math.min(70,W/7),ch-26-(k%2)*16,1.3,k<2?1:-1,q,{t:t+k,guizo:1}));Arte.gato(g,W/2,ch+16,1.7,1,'mimi',{t,dorme:true})}else if(i)Arte.gato(g,W/2,ch+4,1.7,1,'mimi',{t,dorme:true})}
 else if(id==='dormir'){Arte.real(g,W,H,0,0,t,ch);Arte.saco(g,W/2,ch+4,'mimi',t);if(i===4){g.fillStyle='#000a';g.fillRect(0,0,W,H);Arte.sorvete(g,W/2,H*.35,1,t,0,4)}sujar(.7)}
 else if(id==='sozinha'){Arte.real(g,W,H,0,0,t,ch);Arte.porta(g,W/2,ch,t,28);if(i===1||i===2){Arte.rr(g,W/2-58,ch-288,116,288,0,'#f2ecd0');g.save();g.beginPath();g.rect(W/2-58,ch-288,116,288);g.clip();Arte.el(g,W/2,ch-222,24,29,'#2b2724');Arte.rr(g,W/2-44,ch-194,88,220,22,'#2b2724');g.restore()}Arte.gataReal(g,W/2-105,ch+8,1.6,1,t,false);if(i>=3){g.fillStyle='#000000'+(i===3?'c8':'f4');g.fillRect(0,0,W,H)}sujar(.7)}
 else if(i<4){Arte.real(g,W,H,0,0,t,ch);Arte.porta(g,W/2,ch,t,28);if(i===3){Arte.rr(g,W/2-58,ch-288,116,288,0,'#ffffff');if(!salvo.leve){g.fillStyle=Math.sin(t*4)>0?'#c0202030':'#2040c030';g.fillRect(0,0,W,H)}}Arte.gataReal(g,W/2-105,ch+8,1.6,1,t,false,{guizos:5});if(i===1)AMIGOS.forEach((q,k)=>{g.globalAlpha=.3+Math.sin(t*2+k)*.1;Arte.gato(g,W/2-10+(k-2)*Math.min(74,W/6),ch-60-(k%2)*20,1.4,1,q,{t:t+k})});g.globalAlpha=1;sujar(.5)}
 else{ // casa: nem fofa, nem crua
  g.fillStyle='#8c7f74';g.fillRect(0,0,W,H);g.fillStyle='#5f4d42';g.fillRect(0,ch,W,H);Arte.rr(g,W/2-130,ch-270,260,190,4,'#e9dfcd');const s=g.createLinearGradient(0,ch-260,0,ch-90);s.addColorStop(0,'#7fa3b8');s.addColorStop(1,'#e8c9a0');Arte.rr(g,W/2-120,ch-260,240,170,0,s);Arte.rr(g,W/2-3,ch-260,6,170,0,'#e9dfcd');
  if(i===4){Arte.rr(g,W/2-140,ch-84,280,14,3,'#e9dfcd');Arte.gato(g,W/2-20,ch-84,1.8,1,'mimi',{t,h:.3,orelha:true,semLaco:true});Arte.el(g,W/2+90,ch+30,28,9,'#4a6f86');Arte.el(g,W/2+90,ch+26,22,5,'#8a5a3a')}
  else{g.fillStyle='#0003';g.fillRect(0,0,W,H);Arte.rr(g,W/2-170,ch-50,340,40,6,'#a35d4e');Arte.rr(g,W/2-165,ch-12,14,40,0,'#3b2c25');Arte.rr(g,W/2+151,ch-12,14,40,0,'#3b2c25');Arte.rr(g,W/2-151,ch-12,302,40,0,'#2b201c');Arte.gato(g,W/2-60,ch+28,1.05,1,'mimi',{t,h:.3,orelha:true,semLaco:true});Arte.rr(g,W/2+20,ch+32,170,34,16,'#4d6b63');Arte.el(g,W/2+10,ch+44,22,18,'#c98f6e');Arte.el(g,W/2+18,ch+36,20,14,'#3a2a22');Arte.li(g,[[W/2+44,ch+46],[W/2+6,ch+24],[W/2-28,ch+27]],'#c98f6e',9)}
  sujar(.25)}
}
let ult=0,acum=0;
function quadro(ms){
 requestAnimationFrame(quadro);const d=Math.min(.1,(ms-ult)/1000||0);ult=ms;if(modo!=='pausa')t+=d;
 g.setTransform(medir.b,0,0,medir.b,0,0);g.globalAlpha=1;
 if(modo==='jogo'){acum+=d;while(acum>=1/120){acum-=1/120;if(modo==='jogo')passo(1/120)}}else acum=0;
 if(F&&modo!=='pausa')sempre(d);
 if(modo==='fala'){const s=fila[0][1],a=Math.floor(letra);if(a<s.length){letra+=d*(F&&F.h>.6?26:42);if(Math.floor(letra)!==a){$('texto').textContent=s.slice(0,Math.floor(letra));if(a%3===0)Som.fx('letra')}}}
 if(cap)desenhaFinal();else if(F)desenha();else desenhaTitulo();
 if(flash){flash.t-=d;if(flash.t<=0)flash=null;else{Arte.real(g,W,H,0,0,t,H*.7);Arte.saco(g,W*.72,H*.7,'pipoca',t);Arte.gataReal(g,W*.4,H*.72,3,1,t,false)}}
}
window.jogo={get F(){return F},get modo(){return modo},get salvo(){return salvo},K,jogar,passo,avancar,final,montar,pular:()=>buf()};
titulo();requestAnimationFrame(quadro);
