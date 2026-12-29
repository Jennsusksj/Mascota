// ---- Dibujo 64x32. Cada escena tiene 4 cuadros que hacen bucle ----
const C={b:0xf08a34,d:0x8a3c0c,s:0xb85a18,k:0,w:0xfff2dc,r:0xff2440,t:0x10d8c8,y:0xffc81e,g:0x2cc84a,G:0x0a5a20,u:0x3c78ff,p:0xff5a96,m:0x4a2a80};
const SCENES={feliz:'Feliz',comer:'Comiendo',pasear:'De paseo',cerveza:'Cervecita',spot:'En el spot',mimos:'Mimado',dormir:'Dormido',hambre:'Con hambre',triste:'Triste'};
// La mascota sale de la imagen que ponga la administradora. Mientras no haya, sale el leopardo.
const POSES=['normal','cerrados','triste','boca'];
// Pasa los pixeles RGBA de una imagen de 32x32 a colores (-1 = transparente)
const aPose=d=>Array.from({length:1024},(_,i)=>d[i*4+3]<128?-1:(d[i*4]<<16)|(d[i*4+1]<<8)|d[i*4+2]);
// Cada cara se guarda como texto: 6 letras por pixel, o ------ si es transparente
const aTextoCara=p=>p.map(c=>c<0?'------':c.toString(16).padStart(6,'0')).join('');
const deTextoCara=t=>/^(?:[0-9a-f]{6}|-{6}){1024}$/.test(t||'')?t.match(/.{6}/g).map(c=>c[0]==='-'?-1:parseInt(c,16)):null;
const carasDe=o=>{const n=deTextoCara(o?.normal);if(!n)return null;const p={normal:n};for(const k of POSES.slice(1))p[k]=deTextoCara(o[k]);return p};
let CUS=null;
function frame(sc,f,cus=CUS){
  const g=new Uint32Array(2048);
  const R=(x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&i<64&&j>=0&&j<32)g[j*64+i]=c};
  const M=(x,y,rows,map)=>rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.')R(x+i,y+j,1,1,map[ch])}));
  const plus=(x,y,c)=>{R(x-1,y,3,1,c);R(x,y-1,1,3,c)};
  const heart=(x,y,c)=>M(x,y,['x.x','xxx','.x.'],{x:c});
  const stars=()=>{[[6,6],[55,5],[10,18],[58,17]].forEach(([x,y],i)=>(i+f)%4<2?plus(x,y,C.w):R(x,y,1,1,C.y));R(3,12,1,1,C.w);R(49,10,1,1,C.w)};
  let ox=0,oy=f%2,eyes='open',mouth='n',cheek=false;
  if(sc==='feliz'){stars();if(f===3)eyes='shut'}
  if(sc==='comer'){ox=-8;mouth=f%2?'open':'n'}
  if(sc==='pasear'){for(let i=-1;i<5;i++){const x=i*16-f*4+8;R(x,18,2,12,C.d);R(x-3,9,8,8,C.G);R(x-2,7,6,2,C.G);R(x-1,11,2,2,C.g)}R(0,30,64,2,C.g)}
  if(sc==='cerveza'){ox=-8;cheek=true;if(f>1)eyes='shut'}
  if(sc==='spot'){for(let x=0;x<64;x++){const h=Math.max(16-Math.abs(x-10),13-Math.abs(x-34),18-Math.abs(x-58));if(h>0)R(x,32-h,1,h,C.m)}R(2,3,5,5,C.y);ox=-6}
  if(sc==='mimos'){eyes='happy';cheek=true;[[6,20],[12,8],[50,18],[56,6]].forEach(([x,y],i)=>heart(x,y-(f+i)%4*2,i%2?C.p:C.r))}
  if(sc==='dormir'){eyes='shut';oy=f>1?1:0;M(4,3,['..yyy...','.yyy....','yyy.....','yyy.....','yyy....y','.yyy..yy','.yyyyyy.','...yyy..'],{y:C.y});[[47,13],[51,8],[56,2]].forEach(([x,y],i)=>{if(i<=f)M(x,y,['xxxx','..x.','.x..','xxxx'],{x:C.t})});R(16,5,1,1,C.w);R(6,20,1,1,C.w)}
  if(sc==='hambre'){ox=-9;mouth='sad';oy=0;R(39,3,22,13,C.w);R(38,4,24,11,C.w);R(37,17,2,2,C.w);if(f<3){R(44,9,12,2,C.u);R(45,11,10,2,C.u);R(46,7,8,2,C.g)}}
  if(sc==='triste'){mouth='sad';oy=0;for(let i=0;i<9;i++){const x=(i*7+3)%64;R(x,(i*5+f*8)%32,1,3,C.u)}}
  if(cus&&ox<0)ox=-14;
  const X=ox+0,Y=oy;
  if(cus){const q=(mouth==='sad'&&cus.triste)||(mouth==='open'&&cus.boca)||(eyes!=='open'&&cus.cerrados)||cus.normal;for(let i=0;i<1024;i++){if(q[i]>=0)R(X+16+i%32,Y+(i>>5),1,1,q[i])}}else{
  // Leopardo rosado con manchas de corazón
  const B=0xffb0cc,O=0xc02a72,H=0xff2f7e,W=0xfff0e4,h5=['.x.x.','xxxxx','.xxx.','..x..'],h3=['x.x','xxx','.x.'];
  R(X+19,Y+21,26,2,B);R(X+17,Y+23,30,10,B);R(X+28,Y+23,8,10,W);R(X+27,Y+28,1,5,O);R(X+36,Y+28,1,5,O);
  M(X+20,Y+24,h5,{x:H});M(X+39,Y+24,h5,{x:H});M(X+18,Y+29,h3,{x:H});M(X+43,Y+29,h3,{x:H});
  for(const a of[20,38]){R(X+a+1,Y+1,4,1,O);R(X+a,Y+2,6,5,O);R(X+a+1,Y+2,4,4,B);R(X+a+2,Y+3,2,3,H)}
  R(X+23,Y+4,18,18,B);R(X+21,Y+6,22,14,B);R(X+20,Y+9,24,8,B);
  M(X+30,Y+5,h5,{x:H});M(X+24,Y+5,h3,{x:H});M(X+37,Y+5,h3,{x:H});M(X+20,Y+14,h3,{x:H});M(X+41,Y+14,h3,{x:H});
  R(X+27,Y+15,10,5,W);R(X+28,Y+20,8,1,W);R(X+30,Y+14,4,1,O);R(X+31,Y+15,2,1,O);
  R(X+28,Y+17,1,1,O);R(X+35,Y+17,1,1,O);
  for(const x of[24,36]){const E=(a,b,w,h,c=0x3a0a24)=>R(X+x+a,Y+10+b,w,h,c);
    if(eyes==='open'){E(0,0,4,3);E(0,0,4,1,O);E(1,1,1,1,W);E(2,1,1,2,C.t)}else if(eyes==='shut'){E(0,2,4,1,O)}else{E(0,1,1,1,O);E(1,0,2,1,O);E(3,1,1,1,O)}}
  if(cheek){R(X+24,Y+14,2,1,C.r);R(X+38,Y+14,2,1,C.r)}
  if(mouth==='n'){R(X+30,Y+17,1,1,O);R(X+33,Y+17,1,1,O);R(X+31,Y+16,2,1,O);R(X+29,Y+18,1,1,O);R(X+34,Y+18,1,1,O)}
  if(mouth==='open'){R(X+30,Y+17,4,4,0x5a0a30);R(X+31,Y+19,2,2,C.r)}
  if(mouth==='sad'){R(X+31,Y+16,2,2,O);R(X+30,Y+18,1,1,O);R(X+33,Y+18,1,1,O);R(X+29,Y+19,1,1,O);R(X+34,Y+19,1,1,O)}
  }
  if(sc==='triste'&&!cus){const t=13+f*2;R(X+25,Y+t,1,2,C.u);R(X+38,Y+t,1,2,C.u)}
  if(sc==='comer'){M(46,13,['....gg....','..gygg....','.yyyyyyy..','yyyyyyyyy.','yyyyyyyyyy','ryyyyyyyyy','rryyyyyyy.','.rryyyyy..','...ryy....'],{g:C.g,y:C.y,r:0xff7010});if(f>0)R(44,12,2+f*2,12,0);if(f%2)[[43,15],[42,20],[44,23]].forEach(([x,y])=>R(x,y,1,1,C.y))}
  if(sc==='cerveza'){const y=[14,13,12,13][f];R(45,y,11,14,C.y);R(56,y+3,4,2,C.w);R(58,y+3,2,7,C.w);R(56,y+9,4,2,C.w);R(44,y-2,13,4,C.w);R(46,y-3,8,1,C.w);R(47,y+5,1,7,0xff9010);R(51,y+5,1,7,0xff9010);R(46+f*2,y-6-f,1,1,C.w);R(53-f,y-8+f,1,1,C.w)}
  if(sc==='spot'){const y=[5,4,3,4][f];M(47,y,['..rrrrr..','.rrrrrrr.','rrrwwwrrr','rrrwwwrrr','rrrwwwrrr','.rrrrrrr.','..rrrrr..','...rrr...','...rrr...','....r....'],{r:C.r,w:C.w})}
  return g;
}
const cache={};const fr=(s,f)=>cache[s+f]||(cache[s+f]=frame(s,f));
function paint(cv,g){const x=cv.getContext('2d'),u=cv.width/64;x.fillStyle='#0a0709';x.fillRect(0,0,cv.width,cv.height);
  for(let i=0;i<2048;i++){x.fillStyle=g[i]?'#'+g[i].toString(16).padStart(6,'0'):'#1b1519';x.beginPath();x.arc((i%64+.5)*u,((i>>6)+.5)*u,u*.43,0,7);x.fill()}}
