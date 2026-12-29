'use strict';
/* Tudo é desenhado por código. "h" (0 a 1) é o quanto a realidade já vazou. */
const TAU=Math.PI*2;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const hexRgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hexRgb(a),y=hexRgb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const Arte={
 el(g,x,y,rx,ry,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),r,0,TAU);g.fill()},
 li(g,pts,c,w=2){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()},
 po(g,pts,c){g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()},
 rr(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},

 /* gato: origem = pés, centro. */
 gato(g,x,y,s,dir,id,o={}){
  const c=GATOS[id],h=o.h||0,t=o.t||0,corre=o.corre||0,ar=o.ar||0;
  const suj=h>.4?(h-.4)*.75:0,pelo=mix(c.pelo,'#6f6258',suj),man=mix(c.mancha,'#4a3328',suj),tin=mix('#5b2a4a','#120a0a',h);
  g.save();g.translate(x,y);g.scale(s*dir,s*(o.amassa||1));
  const mag=h>.6?(h-.6)*1.6:0,b=Math.sin(t*(corre?16:3))*(corre?1.6:.7);
  // rabo
  g.strokeStyle=man;g.lineWidth=7-mag*3;g.lineCap='round';g.beginPath();g.moveTo(-13,-12);g.quadraticCurveTo(-30,-14,-26+Math.sin(t*4)*4,-32+(h>.7?16:0));g.stroke();
  // patas
  for(let i=0;i<4;i++){const px=[-10,-5,6,11][i],f=corre?Math.sin(t*18+i*1.7)*6:0;Arte.li(g,[[px,-9],[px+(ar?(i<2?-5:6):f),ar?-3:-2-Math.max(0,f*.35)]],i%2?pelo:mix(pelo,'#000000',.12),6-mag*2)}
  // corpo
  Arte.el(g,0,-14+b*.4,16,10.5-mag*3,pelo);Arte.el(g,-6,-19+b*.4,7,4.5-mag,man);
  if(mag>.1)for(let i=0;i<4;i++)Arte.li(g,[[-6+i*4,-18],[-7+i*4,-10]],'#3b2a24aa',1.1);
  if(h>.72){Arte.el(g,-3,-11,4,2.4,'#7c1717');Arte.el(g,7,-6,2,1.4,'#7c1717')}
  // cabeça
  g.translate(10,-28+b);
  Arte.po(g,[[-13,-6],[-12,-21],[-2,-12]],man);
  if(!(o.orelha||h>.85))Arte.po(g,[[13,-6],[12,-21],[2,-12]],pelo);else Arte.po(g,[[13,-6],[11,-14],[8,-11],[5,-14],[2,-11]],pelo);
  Arte.po(g,[[-10.5,-9],[-10.5,-17],[-5,-12]],'#ff9dbb');
  Arte.el(g,0,0,15,12.5,pelo);
  g.save();g.beginPath();g.ellipse(0,0,15,12.5,0,0,TAU);g.clip();Arte.el(g,-9,-9,8,7,man);g.restore();
  if(o.semRosto){Arte.el(g,2,1,10.5,9,'#6b1515');Arte.el(g,2,1,8.5,7,'#2a0505');for(let i=0;i<9;i++)Arte.li(g,[[2+Math.cos(i*.7)*9,1+Math.sin(i*.7)*8],[2+Math.cos(i*.7)*6,3+Math.sin(i*.7)*5+Math.sin(t*6+i)]],'#a83232',1.4);for(let i=0;i<5;i++)Arte.po(g,[[-3+i*2.2,4],[-1.6+i*2.2,4],[-2.3+i*2.2,7]],'#e8dfca')}
  else if(!o.costas){
   const pisca=(t%3.7)<.12,ey=0;
   if(h>.85){for(const ex of[-4,7]){Arte.el(g,ex,ey,4,4.4,'#1c0f0f');Arte.el(g,ex,ey,1.2,1.4,'#cfc6b4')}}
   else if(pisca||o.dorme)for(const ex of[-4,7])Arte.li(g,[[ex-2.6,ey],[ex,ey+1.4],[ex+2.6,ey]],tin,1.7);
   else for(const ex of[-4,7]){Arte.el(g,ex,ey,3.6,4.6,tin);Arte.el(g,ex,ey+.8,2.7,3.1,mix(c.olho,'#333333',h*.5));Arte.el(g,ex,ey,1.5,h>.4?1.2:2.8,'#160a12');Arte.el(g,ex+1.1,ey-1.8,1.1,1.1,'#fff')}
   Arte.po(g,[[.2,4],[3.4,4],[1.8,5.8]],'#ff7a9c');
   if(h>.5)Arte.li(g,[[-1.6,8.4],[1.8,7],[5,8.4]],tin,1.2);else{Arte.li(g,[[1.8,6],[0,7.8],[-1.8,7]],tin,1.2);Arte.li(g,[[1.8,6],[3.6,7.8],[5.4,7]],tin,1.2)}
   if(h<.35){Arte.el(g,-8.5,4.5,2.7,1.7,'#ff9dbb99');Arte.el(g,11.5,4.5,2.4,1.7,'#ff9dbb99')}
   Arte.li(g,[[12,4],[19,3]],tin+'88',.8);Arte.li(g,[[12,6],[19,7]],tin+'88',.8);
  }
  if(h<.72&&!o.semLaco){const l=mix(c.laco,'#5a2020',suj);g.save();g.translate(8,-12);g.rotate(.25);Arte.po(g,[[0,0],[-7,-5],[-7,5]],l);Arte.po(g,[[0,0],[7,-5],[7,5]],l);Arte.el(g,0,0,2.4,2.4,mix(l,'#ffffff',.3));g.restore()}
  if(o.guizo)Arte.el(g,-1,13,3,3,h>.6?'#8c7a3c':'#ffd447');
  g.restore();
 },

 /* sorveteiro: origem = pés. h baixo = fofo; h alto = o que ele é nos sonhos dela. */
 homem(g,x,y,s,h,t=0,o={}){
  g.save();g.translate(x,y);g.scale(s,s);
  const a=h>.4?(h-.4)/.6:0,alt=1+a*.45,pele=mix('#ffd2b0','#8f8a78',a),c1=mix('#ff8fb4','#4a1616',a),c2=mix('#fffaf0','#a89880',a),esc='#140a0c';
  if(o.sombra){g.globalAlpha*=o.sombra;}
  g.save();g.scale(1,alt);
  Arte.rr(g,-15,-34,12,34,3,mix('#6b7fc9','#1c1a20',a));Arte.rr(g,3,-34,12,34,3,mix('#6b7fc9','#1c1a20',a));
  Arte.el(g,-11,-1,10,4,esc);Arte.el(g,11,-1,10,4,esc);
  Arte.rr(g,-22,-84,44,56,14,c2);
  g.save();g.beginPath();g.roundRect(-22,-84,44,56,14);g.clip();for(let i=-20;i<22;i+=12)Arte.rr(g,i,-84,6,60,0,c1);g.restore();
  Arte.rr(g,-15,-66,30,42,6,mix('#ffffff','#8c7a66',a));
  if(h>.45)for(let i=0;i<10;i++)Arte.el(g,-12+rnd(i)*24,-62+rnd(i+9)*34,1.5+rnd(i+3)*5*a,2+rnd(i+5)*7*a,'#6b1010cc');
  g.restore();
  const ty=-84*alt;
  const bal=Math.sin(t*2.4)*(h<.4?9:2);
  Arte.li(g,[[-20,ty+10],[-34,ty+34*alt],[-32-a*6,ty+(58+a*34)]],c2,9);Arte.li(g,[[20,ty+10],[36,ty+(h<.4?0:34)*alt],[h<.4?42+bal:36+a*6,ty+(h<.4?-24:58+a*34)]],c2,9);
  if(a>.3)for(const m of[-1,1])for(let i=0;i<4;i++)Arte.li(g,[[m*36,ty+58+a*34],[m*(30+i*4),ty+72+a*44]],pele,2.6);
  else{Arte.el(g,h<.4?42+bal:36,ty+(h<.4?-26:60),6,6,pele);Arte.el(g,-32,ty+60,6,6,pele)}
  g.translate(0,ty-20);if(a>.4)g.rotate(Math.sin(t*1.3)*.09+.12);
  Arte.el(g,0,0,20-a*2,21+a*7,pele);
  if(a<.25){ // rosto feliz
   for(const e of[-8,8]){g.strokeStyle='#4a2a2a';g.lineWidth=2.4;g.beginPath();g.arc(e,-2,4,Math.PI,0);g.stroke();Arte.el(g,e*1.55,5,4,3,'#ff9d9d99')}
   Arte.el(g,0,3,3.6,3,'#f0a484');Arte.el(g,-5,8,7,3.4,'#8a5636',.25);Arte.el(g,5,8,7,3.4,'#8a5636',-.25);
   g.strokeStyle='#8a2f3f';g.lineWidth=2;g.beginPath();g.arc(0,10,5,.2,Math.PI-.2);g.stroke();
  }else{
   for(const e of[-8,8]){Arte.el(g,e,-4,5.5,6+a*2,'#0c0606');Arte.el(g,e+Math.sin(t)*.8,-4,1.3,1.3,o.olha?'#ff4a2a':'#f2ead2')}
   g.fillStyle='#1d0606';g.beginPath();g.moveTo(-17,2);g.quadraticCurveTo(0,14+a*4,17,2);g.quadraticCurveTo(2,28+a*9,-17,2);g.fill();
   for(let i=-6;i<=6;i++){const yy=9-Math.abs(i)*.95;Arte.po(g,[[i*2.3-1.1,yy],[i*2.3+1.1,yy],[i*2.3,yy+4+rnd(i+20)*3]],'#cbbd8e')}
  }
  Arte.rr(g,-21,-24-a*4,42,7,3,c1);Arte.rr(g,-15,-40-a*4,30,18,5,c2);
  g.restore();
 },

 sorvete(g,x,y,h,t,i=0,s=1){
  g.save();g.translate(x,y+Math.sin(t*3+i)*3);g.scale(s,s);
  const cs=['#ff9dc0','#fff1b8','#a5ecd0','#cdb2ff','#ffc28a'],c=mix(cs[i%5],'#8e4038',h>.3?lim((h-.3)*1.5,0,1):0);
  Arte.po(g,[[-9,0],[9,0],[0,22]],mix('#e8a55c','#59412f',h));
  for(const k of[-4,2])Arte.li(g,[[k,1],[k+5,9]],'#a8683088',1.2);
  Arte.el(g,0,-5,11,10,c);for(let k=-1;k<2;k++)Arte.el(g,k*7,1,4,3.4+(h>.5?Math.abs(Math.sin(i+k))*4:0),c);
  Arte.el(g,-4,-9,3,2.2,'#ffffffaa',-.5);
  const olho=h>.42&&i%3===0||h>.7;
  if(olho){const f=(t+i*.7)%3<.15;Arte.el(g,1,-5,5.5,f?.8:4.8,'#e9e0c8');if(!f){Arte.el(g,1+Math.sin(t+i),-5,2.4,2.4,'#5c3a16');Arte.el(g,1+Math.sin(t+i),-5,1.1,1.1,'#000')}Arte.li(g,[[-4,-5],[-1,-6]],'#a01818',.7)}
  else if(h<.4){Arte.el(g,-3,-4,1.3,1.6,'#5b2a4a');Arte.el(g,4,-4,1.3,1.6,'#5b2a4a');Arte.li(g,[[-1,-1.6],[.5,-.6],[2,-1.6]],'#5b2a4a',1.1)}
  if(h>.55){for(let k=0;k<4;k++)Arte.li(g,[[-6+k*4,-12],[-8+k*5,-18-k%2*3]],'#2b1c16',.8);Arte.li(g,[[-6,3],[-6,9+Math.sin(t*2+i)*3]],'#701414',2.4)}
  else if(h<.42)Arte.el(g,0,-16,3,3,'#e8344f');
  g.restore();
 },

 inimigo(g,e,h,t){
  g.save();g.translate(e.x,e.y);const q=1+Math.sin(t*8)*.07;g.scale(q*(e.vx<0?-1:1),1/q);
  if(h<.45){const c=['#ff7f9f','#7fd0ff','#b7e36b'][e.i%3];
   g.fillStyle=mix(c,'#6b4a4a',h);g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(-17,-31,0,-31);g.quadraticCurveTo(17,-31,17,0);g.closePath();g.fill();
   for(let i=0;i<8;i++)Arte.el(g,-10+rnd(i+e.i)*22,-4-rnd(i*3)*20,1,1,'#fff9');
   Arte.el(g,-2,-15,2.6,3.6,'#3b1a2a');Arte.el(g,8,-15,2.6,3.6,'#3b1a2a');Arte.li(g,[[-6,-21],[0,-19]],'#3b1a2a',2);Arte.li(g,[[12,-21],[6,-19]],'#3b1a2a',2);
   if(h>.2){Arte.po(g,[[-4,-9],[10,-9],[3,-4]],'#4a1020');for(let i=0;i<4;i++)Arte.po(g,[[-3+i*3,-9],[-.5+i*3,-9],[-2+i*3,-6]],'#fff')}else Arte.li(g,[[0,-7],[3,-9],[6,-7]],'#3b1a2a',1.6);
  }else{ // carne
   for(let i=0;i<4;i++)Arte.li(g,[[-12+i*8,-8],[-14+i*8+Math.sin(t*14+i)*5,0]],'#c9b896',3);
   g.fillStyle='#7a2622';g.beginPath();for(let i=0;i<=14;i++){const a=i/14*TAU,r=16+rnd(i%14+e.i*5)*5+Math.sin(t*5+i)*1.2;g[i?'lineTo':'moveTo'](Math.cos(a)*r,-18+Math.sin(a)*r*.8)}g.fill();
   for(let i=0;i<5;i++)Arte.li(g,[[-12+i*4,-28+rnd(i)*4],[-9+i*4,-17],[-12+i*5,-8]],i%2?'#b5524a':'#4d1212',2);
   Arte.el(g,8,-22,4.5,4.5,'#e6dcc0');Arte.el(g,9.5,-22,1.8,2.4,'#1b0b0b');Arte.el(g,-2,-25,3,3,'#cfc4a0');Arte.el(g,-1,-25,1,1.6,'#1b0b0b');
   Arte.el(g,6,-11,9,5,'#1c0505');for(let i=0;i<5;i++)Arte.po(g,[[-1+i*3.2,-15],[1.6+i*3.2,-15],[i*3.2,-9.5]],'#d9cda6');
  }
  g.restore();
 },

 caminhao(g,x,y,t,h){
  g.save();g.translate(x,y+Math.sin(t*30)*1.5);
  if(h>.5){const l=g.createLinearGradient(0,0,330,0);l.addColorStop(0,'#ffe9a866');l.addColorStop(1,'#ffe9a800');Arte.po(g,[[0,-55],[330,-150],[330,20],[0,-35]],l)}
  const c=mix('#ff9dc0','#57302f',h),w=mix('#fffaf0','#857564',h);
  Arte.rr(g,-230,-165,175,140,12,w);for(let i=0;i<7;i++)Arte.rr(g,-230+i*25,-165,13,24,[0,0,7,7],c);
  Arte.rr(g,-62,-120,62,95,[10,22,4,4],c);Arte.rr(g,-46,-108,38,36,6,h>.5?'#160b0b':'#bfeaff');
  if(h>.5){Arte.el(g,-32,-90,2.6,2.6,'#fff2c0');Arte.el(g,-19,-90,2.6,2.6,'#fff2c0');Arte.li(g,[[-39,-81],[-26,-74],[-12,-81]],'#e6d9a8',2.4)}
  Arte.rr(g,-14,-30,20,10,3,'#444');Arte.el(g,1,-46,7,9,'#fff3b0');
  if(h>.5){for(let i=0;i<6;i++)Arte.po(g,[[-60+i*11,-26],[-50+i*11,-26],[-55+i*11,-8]],'#b8b0a0');Arte.rr(g,-200,-120,120,60,4,'#1a0c0c');for(let i=0;i<4;i++){Arte.li(g,[[-185+i*30,-120],[-185+i*30,-96]],'#999',2);Arte.el(g,-185+i*30,-84,8,14,'#6e2421');Arte.po(g,[[-192+i*30,-74],[-190+i*30,-64],[-185+i*30,-71],[-180+i*30,-64],[-178+i*30,-74]],'#6e2421')}for(let i=0;i<9;i++)Arte.el(g,-225+i*18,-30,4,10+rnd(i)*22,'#5b0f0f')}
  else{Arte.rr(g,-205,-120,120,52,6,'#8fe0e8');Arte.sorvete(g,-145,-190,0,0,0,1.8)}
  for(const r of[-185,-36]){Arte.el(g,r,-18,20,20,'#222');Arte.el(g,r,-18,9,9,'#999')}
  g.restore();
 },

 decor(g,x,y,k,h,t,c){
  const r=rnd(k),v=Math.floor(rnd(k*3)*4);g.save();g.translate(x,y);
  if(h<.55){
   const p=h>.35?mix(c[6],'#5a4038',.5):c[6];
   if(v===0){Arte.rr(g,-3,-66-r*30,6,66+r*30,3,mix('#ffffff','#8a7a6a',h));g.translate(0,-76-r*30);Arte.el(g,0,0,20,20,p);g.strokeStyle='#ffffffbb';g.lineWidth=4;g.beginPath();for(let a=0;a<13;a+=.4)g.lineTo(Math.cos(a)*a*1.35,Math.sin(a)*a*1.35);g.stroke()}
   else if(v===1){Arte.po(g,[[-20,-46],[20,-46],[0,2]],'#e0a05e');Arte.el(g,0,-58,26,22,p);Arte.el(g,-9,-80,17,15,mix(p,'#ffffff',.45));Arte.el(g,-14,-86,5,3,'#fff9')}
   else if(v===2){for(let i=-1;i<2;i++){const b=Math.sin(t*1.5+k+i)*2;Arte.li(g,[[i*13,0],[i*13+b,-22-((i+k)&1)*8]],'#6cc06f',3);for(let j=0;j<5;j++)Arte.el(g,i*13+b+Math.cos(j*1.26)*6,-24-((i+k)&1)*8+Math.sin(j*1.26)*6,4,4,h>.35?'#9a7a70':'#fff');Arte.el(g,i*13+b,-24-((i+k)&1)*8,3.4,3.4,'#ffcf4a')}}
   else{Arte.el(g,-12,-12,20,15,mix('#8fdc8c','#4a4a34',h*1.4));Arte.el(g,12,-16,22,19,mix('#7fd08a','#40402e',h*1.4));for(let i=0;i<5;i++)Arte.el(g,-20+i*11,-10-rnd(i+k)*14,3,3,p)}
  }else{
   if(v===0){Arte.li(g,[[0,0],[-3,-50],[4,-120]],'#0e090a',8);for(let i=0;i<5;i++)Arte.li(g,[[0,-45-i*15],[(i%2?1:-1)*(25+r*20),-70-i*16],[(i%2?1:-1)*(32+r*20),-62-i*16]],'#0e090a',3)}
   else if(v===1){Arte.li(g,[[0,-300],[0,-95]],'#4a4444',2);g.strokeStyle='#777';g.lineWidth=4;g.beginPath();g.arc(-5,-88,9,0,Math.PI);g.stroke();Arte.el(g,-5,-58,12,24,'#4f1a18');Arte.li(g,[[-9,-72],[-3,-60],[-9,-44]],'#8c3a34',2);Arte.li(g,[[-5,-34],[-5,-24+Math.sin(t+k)*3]],'#6b1010',2)}
   else if(v===2){for(let i=0;i<4;i++)Arte.li(g,[[-18+i*9,0],[-14+i*8,-12-i%2*8]],'#9a8d74',4);Arte.el(g,8,-7,10,8,'#a89a7e');Arte.el(g,5,-8,2.6,3,'#1a1010');Arte.el(g,12,-8,2.6,3,'#1a1010');Arte.po(g,[[-1,-11],[0,-20],[5,-13]],'#a89a7e');Arte.po(g,[[11,-13],[16,-20],[17,-11]],'#a89a7e')}
   else{Arte.rr(g,-22,-52,44,52,3,'#231a1c');Arte.li(g,[[-22,-30],[22,-30]],'#3b2c2e',2);Arte.el(g,0,-1,34,4,'#4a0d0d')}
  }
  g.restore();
 },

 cartaz(g,x,y,id,h,t){
  g.save();g.translate(x,y);Arte.rr(g,-4,-110,8,110,2,'#6b5644');g.rotate(-.04);Arte.rr(g,-36,-128,72,92,2,mix('#fffbe8','#9c8f78',h));
  g.fillStyle='#8a1f1f';g.textAlign='center';g.font='700 11px Fredoka,sans-serif';g.fillText('PROCURA-SE',0,-113);
  g.save();g.beginPath();g.rect(-26,-108,52,46);g.clip();Arte.gato(g,-9,-48,1.1,1,id,{h:h*.4,t:1});g.restore();
  g.fillStyle='#4a2a2a';g.fillText(GATOS[id].nome.toUpperCase(),0,-49);if(h>.4)for(let i=0;i<4;i++)Arte.li(g,[[-30+i*7,-120],[-12+i*7,-44]],'#5a0f0f99',2);g.restore();
 },
 pote(g,x,y,id,t){
  g.save();g.translate(x,y);Arte.rr(g,-26,-74,52,74,8,'#7a927a66');Arte.el(g,0,-34,20,25,'#8a4a3a');Arte.gato(g,-8,-14,.95,1,id,{h:.8,t:1,dorme:true});Arte.rr(g,-26,-74,52,74,8,'#a8c08a44');Arte.rr(g,-28,-82,56,11,3,'#555');Arte.rr(g,-20,-20,40,14,1,'#cfc3a0');g.fillStyle='#222';g.font='11px "Special Elite",monospace';g.textAlign='center';g.fillText(GATOS[id].nome,0,-9);g.restore();
 },

 fundo(g,W,H,cam,y0,L,t,h,o={}){
  const c=L.cor,s=g.createLinearGradient(0,0,0,y0+440);s.addColorStop(0,c[0]);s.addColorStop(1,c[1]);g.fillStyle=s;g.fillRect(0,0,W,H);
  // sol
  const sx=W*.76-cam*.02,sy=y0+96;
  if(!L.escuro&&h<.9){
   const f=mix('#fff0a0','#a8432e',h),noite=h>.72;Arte.el(g,sx,sy,56,56,f+'44');Arte.el(g,sx,sy,40,40,noite?'#8d8577':f);
   if(h<.3||o.solOlha){for(const e of[-13,13]){if(o.solOlha){Arte.el(g,sx+e,sy-4,9,10,'#fff6df');Arte.el(g,sx+e+(o.px<sx?-3:3),sy-1,3.4,3.4,'#200808');Arte.li(g,[[sx+e,sy+6],[sx+e,sy+38]],'#7a1212',3)}else Arte.li(g,[[sx+e-5,sy-2],[sx+e,sy-7],[sx+e+5,sy-2]],'#d98a3a',3)}
    Arte.li(g,o.solOlha?[[sx-22,sy+12],[sx-8,sy+22],[sx+8,sy+22],[sx+22,sy+12]]:[[sx-7,sy+7],[sx,sy+12],[sx+7,sy+7]],o.solOlha?'#200808':'#d98a3a',3)}
  }
  // nuvens
  for(let i=0;i<7;i++){const w=W+300,x=((i*267-cam*.12+t*(h<.5?6:2))%w+w)%w-150,y=y0+40+rnd(i)*150,n=h<.5?'#ffffff':mix(c[0],'#000000',.35);g.globalAlpha=.75;Arte.el(g,x,y,42,16,n);Arte.el(g,x-18,y-9,20,17,n);Arte.el(g,x+13,y-14,25,22,n);g.globalAlpha=1;if(h<.12){Arte.el(g,x-5,y-3,1.8,2.4,'#b77a9c');Arte.el(g,x+9,y-3,1.8,2.4,'#b77a9c')}}
  // colinas: bolas de sorvete → prédios tortos
  for(let k=0;k<2;k++){const par=k?.45:.25,cor=c[2+k],pas=k?210:260,off=cam*par,i0=Math.floor(off/pas)-1;
   for(let i=i0;i<i0+W/pas+3;i++){const x=i*pas-off+pas/2,r=rnd(i+k*50),y=y0+(k?410:350);
    if(h<.6){Arte.el(g,x,y+60,150+r*50,130+r*80,cor);if(h<.35)Arte.el(g,x-45,y-30-r*60,28,12,'#ffffff44',-.5);
     if(k&&r>.45){const e=c[4];Arte.rr(g,x-24,y-90-r*50,48,60,6,mix(e,cor,.25));Arte.po(g,[[x-32,y-88-r*50],[x+32,y-88-r*50],[x,y-122-r*50]],mix(c[6],cor,.3));Arte.rr(g,x-7,y-62-r*50,14,30,7,cor);if(h>.25){Arte.el(g,x-13,y-74-r*50,4,4,'#1a0e10');Arte.el(g,x+13,y-74-r*50,4,4,'#1a0e10')}}}
    else{const w=70+r*70,hh=150+rnd(i+9)*140;Arte.po(g,[[x-w/2,y+200],[x-w/2+r*20,y-hh+60],[x+w/2,y-hh+90-r*50],[x+w/2,y+200]],cor);for(let j=0;j<4;j++)if(rnd(i*7+j)>.6)Arte.rr(g,x-20+j%2*26,y-hh+110+j*24,9,13,1,'#8a5a2055')}
   }
   if(h<.6)Arte.rr(g,0,y0+(k?440:400),W,H,0,cor);
   else{g.fillStyle=mix(c[1],'#000000',.4)+'55';g.fillRect(0,y0+300,W,H)}
  }
 },

 /* a realidade: traço cru, sem cor, tremendo. */
 rabisco(g,pts,w=2,cor='#1b1a19',t=0){const s=Math.floor(t*7);for(let k=0;k<2;k++){g.strokeStyle=cor;g.lineWidth=w*(k?.5:1);g.lineCap='round';g.beginPath();pts.forEach((p,i)=>{const x=p[0]+(rnd(i+s+k*9+p[1])-.5)*3.4,y=p[1]+(rnd(i*3+s+k*5+p[0])-.5)*3.4;i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}},
 gataReal(g,x,y,s,dir,t,anda,o={}){
  g.save();g.translate(x,y);g.scale(s*dir,s);const R=(p,w,c)=>Arte.rabisco(g,p,w,c||'#1b1a19',t),p=anda?Math.sin(t*8)*4:0,tr=Math.sin(t*50)*.5;g.translate(tr,0);
  Arte.po(g,[[-19,-17],[-4,-21],[10,-20],[12,-10],[-14,-7]],'#a59f94');
  R([[-20,-8],[-19,-17],[-10,-21],[-3,-19],[8,-22],[14,-14],[8,-8],[-6,-11],[-15,-7]],1.8);
  for(let i=0;i<5;i++)R([[-7+i*3.4,-18],[-8+i*3.4,-10]],1);
  R([[-16,-9],[-19+p,-4],[-16+p,0]],1.8);R([[-11,-9],[-12-p,-4],[-9-p,0]],1.8);R([[8,-9],[7-p,-4],[9-p,0]],1.8);R([[12,-10],[13+p,-4],[15+p,0]],1.8);R([[-19,-14],[-28,-6],[-34,-3]],1.6);
  Arte.po(g,[[8,-19],[10,-32],[14,-27],[21,-27],[26,-31],[27,-19],[18,-13]],'#a59f94');
  R([[8,-19],[9,-32],[14,-27],[20,-27],[23,-30],[24,-27],[27,-19],[18,-13],[9,-18]],1.8);
  Arte.el(g,14,-21,2.6,3,'#111');Arte.el(g,22,-21,2.6,3,'#111');Arte.el(g,14.6,-21.5,.8,.8,'#eee');Arte.el(g,22.6,-21.5,.8,.8,'#eee');
  R([[16,-16],[18,-17],[20,-16]],1.2);Arte.el(g,18,-18.6,1.2,.9,'#7a4a4a');Arte.el(g,10,-28,2.4,3.4,'#6e1a18');Arte.el(g,14,-1,3,1.2,'#6e1a18');
  if(o.guizos)for(let i=0;i<o.guizos;i++)Arte.el(g,7+i*3.2,-13+Math.sin(i)*1.4,1.7,1.7,'#c79a22');
  g.restore();
 },
 real(g,W,H,cam,y0,t,chao){
  g.fillStyle='#c4c2bc';g.fillRect(0,0,W,H);g.fillStyle='#9d9b95';g.fillRect(0,chao,W,H);
  for(let i=Math.floor(cam/90)-1;i<(cam+W)/90+1;i++){const x=i*90-cam;Arte.rabisco(g,[[x,chao-330],[x+2,chao]],1,'#8b8983',t);Arte.po(g,[[x+20,chao-330],[x+60,chao-330],[x+48,chao-300-rnd(i)*50],[x+34,chao-290]],'#e9e9e6');for(let k=0;k<3;k++)Arte.rabisco(g,[[x+rnd(i+k)*80,chao-40-rnd(i*2+k)*60],[x+rnd(i+k)*80+8,chao-85-rnd(i*2+k)*60]],1.1,'#5d1512',t)}
  Arte.rabisco(g,[[0,chao],[W*.3,chao],[W*.7,chao],[W,chao]],3,'#1b1a19',t);Arte.rabisco(g,[[0,chao-330],[W/2,chao-330],[W,chao-330]],3,'#1b1a19',t);
  g.fillStyle='#4d4b48';if(chao>330)g.fillRect(0,0,W,chao-332);
 },
 saco(g,x,y,id,t){
  g.save();g.translate(x,y);Arte.po(g,[[-46,0],[-50,-18],[-30,-36],[20,-38],[46,-20],[50,0]],'#b3b8b9');
  Arte.po(g,[[-30,-4],[-32,-16],[-10,-24],[12,-22],[14,-31],[19,-26],[25,-26],[30,-31],[32,-15],[22,-6]],mix(GATOS[id].pelo,'#55504a',.65));
  Arte.rabisco(g,[[17,-17],[21,-14]],1.4,'#111',t);Arte.rabisco(g,[[21,-17],[17,-14]],1.4,'#111',t);Arte.el(g,26,-7,6,2.4,'#5d1512');
  g.fillStyle='#e8f0f266';g.fillRect(-48,-36,94,36);
  Arte.rabisco(g,[[-46,0],[-50,-18],[-30,-36],[-4,-31],[20,-38],[46,-20],[50,0],[-46,0]],2,'#1b1a19',t);Arte.rabisco(g,[[-38,-26],[-22,-10],[-28,-3]],1,'#fff',t);Arte.rabisco(g,[[2,-34],[8,-18]],1,'#fff',t);
  Arte.rr(g,-34,-20,52,15,1,'#efe9d6');g.fillStyle='#5d1512';g.font='12px "Special Elite",monospace';g.textAlign='center';g.fillText(GATOS[id].nome.toUpperCase(),-8,-8);g.restore();
 },
 janela(g,x,y,t){ // o homem comum, de costas
  g.save();g.translate(x,y);Arte.rr(g,-80,-270,160,150,0,'#e8dca8');g.save();g.beginPath();g.rect(-80,-270,160,150);g.clip();
  const m=Math.sin(t*3)*3;Arte.el(g,0,-216,17,21,'#4a4038');Arte.rr(g,-34,-196,68,90,18,'#d9d4c8');Arte.li(g,[[-28,-178],[-40,-146],[-12+m,-134]],'#d9d4c8',13);Arte.li(g,[[28,-178],[40,-146],[12-m,-134]],'#d9d4c8',13);Arte.li(g,[[-10,-190],[8,-120]],'#8a8578',2);Arte.li(g,[[10,-190],[-8,-120]],'#8a8578',2);Arte.rr(g,-80,-132,160,14,0,'#8f8b80');for(let i=0;i<4;i++)Arte.rr(g,48+i%2*13,-258+Math.floor(i/2)*22,10,14,0,['#c96','#69a','#a66','#6a7'][i]);
  g.restore();Arte.rabisco(g,[[-80,-270],[80,-270],[80,-120],[-80,-120],[-80,-270]],4,'#1b1a19',t);g.restore();
 },
 porta(g,x,y,t,arr=0){
  g.save();g.translate(x,y);Arte.rr(g,-70,-300,140,300,0,'#b0aea8');Arte.rabisco(g,[[-70,0],[-70,-300],[70,-300],[70,0]],5,'#1b1a19',t);Arte.rabisco(g,[[-58,-4],[-58,-288],[58,-288],[58,-4]],2,'#1b1a19',t);Arte.rr(g,40,-160,12,44,3,'#444');
  for(let i=0;i<16+arr;i++){const a=-50+rnd(i)*90,b=-12-rnd(i+40)*70;Arte.rabisco(g,[[a,b-26],[a+5,b]],i>15?2.4:1.2,i>15?'#7a1210':'#55524d',t)}g.restore();
 }
};
