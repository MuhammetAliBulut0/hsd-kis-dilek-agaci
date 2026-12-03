// Kış Dilek Ağacı — paylaşım kartı tasarımları (1080×1920, Canvas 2D)
// KDACards.draw(id, d) -> canvas.  d: {code, rank, goal, note, withNote, kindName, colorName, finishName,
//   color, orn (süsün şeffaf görseli), tree (şeffaf ağaç), treeBg (arka planlı ağaç), pos:{x,y} (0..1, ağaçtaki yeri), day, date, time}
(function(){
const W=1080,H=1920;
const FONTS=['400 112px Rye','700 70px "Courier Prime"','400 70px "Courier Prime"','600 134px "Cormorant Garamond"','700 62px "Cormorant Garamond"','italic 500 38px "Cormorant Garamond"',
  '600 80px Caveat','700 52px Caveat','700 168px Oswald','600 30px Oswald','700 132px Montserrat','500 44px Montserrat','400 28px Montserrat','italic 500 30px Montserrat'];
const DESIGNS=[{id:'bilet',name:'Bilet'},{id:'kure',name:'Kar küresi'},{id:'polaroid',name:'Polaroid'},{id:'etiket',name:'Etiket'},{id:'yildiz',name:'Takımyıldız'}];

function rng(seed){let s=seed>>>0||1;return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0)>>>0)/4294967296}
function hash(str){let h=2166136261;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0}
function canvas(){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
function circle(x,cx,cy,r,fill){x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fillStyle=fill;x.fill()}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
function radial(x,cx,cy,r,stops){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);stops.forEach(([o,c])=>g.addColorStop(o,c));return g}
function linear(x,x0,y0,x1,y1,stops){const g=x.createLinearGradient(x0,y0,x1,y1);stops.forEach(([o,c])=>g.addColorStop(o,c));return g}
function grain(x,rgb,amt,op,seed,scale=2,w=W,h=H){const c=document.createElement('canvas');c.width=Math.ceil(w/scale);c.height=Math.ceil(h/scale);const g=c.getContext('2d');const id=g.createImageData(c.width,c.height);const R=rng(seed);
  for(let i=0;i<id.data.length;i+=4){id.data[i]=rgb[0];id.data[i+1]=rgb[1];id.data[i+2]=rgb[2];id.data[i+3]=R()*amt*255}g.putImageData(id,0,0);x.save();x.globalCompositeOperation=op;x.drawImage(c,0,0,w,h);x.restore()}
function text(x,s,X,Y,font,fill,align='center',base='alphabetic'){x.font=font;x.fillStyle=fill;x.textAlign=align;x.textBaseline=base;x.fillText(s,X,Y)}
function spaced(x,s,X,Y,font,fill,sp,align='center'){x.font=font;x.fillStyle=fill;x.textBaseline='alphabetic';x.textAlign='left';const chars=[...s];const ws=chars.map(c=>x.measureText(c).width);
  const total=ws.reduce((a,b)=>a+b,0)+sp*(chars.length-1);let cx=align==='center'?X-total/2:align==='right'?X-total:X;chars.forEach((c,i)=>{x.fillText(c,cx,Y);cx+=ws[i]+sp})}
function wrap(x,s,maxW){const words=s.split(/\s+/).filter(Boolean),lines=[];let l='';for(const w of words){const t=l?l+' '+w:w;if(x.measureText(t).width>maxW&&l){lines.push(l);l=w}else l=t}if(l)lines.push(l);return lines}
function fitImg(x,img,X,Y,h){if(!img)return 0;const w=img.width*h/img.height;x.drawImage(img,X,Y,w,h);return w}
function cover(x,img,X,Y,w,h,ox=0,oy=0){if(!img)return;const s=Math.max(w/img.width,h/img.height);const iw=img.width*s,ih=img.height*s;x.drawImage(img,X+(w-iw)/2+ox,Y+(h-ih)/2+oy,iw,ih)}
const lower=s=>(s||'').toLocaleLowerCase('tr');
const ornLabel=d=>`${d.finishName} ${lower(d.colorName)} ${lower(d.kindName)}`;
// Kart altı logosu (HSD): tasarımda yerleştirilen konum ve boyutta, ortalı, 447 px genişlik
function brand(x,d,y){const img=d.logo;if(!img)return;const w=446.7,h=img.height*w/img.width;x.drawImage(img,540-w/2,y,w,h)}
const H_=d=>d.type==='hedef';const WORD=d=>H_(d)?'HEDEF':'DİLEK';const ORG=d=>d.orgShort||'İAÜ';const PLACE=d=>d.place||'İAÜ Ana Kampüs';
const SNOWFLAKE=new Path2D('M0 0 V-150 M0 -60 l-36 -36 M0 -60 l36 -36 M0 -110 l-26 -26 M0 -110 l26 -26');
function snowflake(x,cx,cy,s,stroke,lw){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=stroke;x.lineWidth=lw/s;x.lineCap='round';for(let i=0;i<6;i++){x.stroke(SNOWFLAKE);x.rotate(Math.PI/3)}x.restore()}
const STAR=new Path2D('M12 2l2.6 6.6 7 .5-5.4 4.5 1.8 6.9L12 16.8l-6 3.7 1.8-6.9L2.4 9.1l7-.5z');
const STAR2=new Path2D('M12 1.8l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17.2l-6.2 3.5 1.4-6.9L2 9l7-.8z');
function bez(p0,p1,p2,p3){return t=>{const u=1-t;return[u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]}}
function hexLum(h){const n=parseInt(h.slice(1),16);const r=n>>16&255,g=n>>8&255,b=n&255;return (0.299*r+0.587*g+0.114*b)/255}

function fairy(x,wires,bulbs){x.save();x.lineCap='round';wires.forEach(([pts,a,w])=>{x.strokeStyle=`rgba(230,220,200,${a})`;x.lineWidth=w;x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=6)x.bezierCurveTo(pts[i],pts[i+1],pts[i+2],pts[i+3],pts[i+4],pts[i+5]);x.stroke()});
  bulbs.forEach(([a,b])=>{x.fillStyle=radial(x,a,b,90,[[0,'rgba(255,214,140,.75)'],[.4,'rgba(255,180,90,.25)'],[1,'rgba(255,170,80,0)']]);x.fillRect(a-90,b-90,180,180);
    x.save();x.translate(a,b);x.scale(.7,1);x.fillStyle=radial(x,0,-3,13,[[0,'#fffdf4'],[.6,'#ffe7b0'],[1,'#ffc870']]);x.shadowColor='rgba(255,214,140,.9)';x.shadowBlur=24;x.beginPath();x.arc(0,0,13,0,7);x.fill();x.restore()});x.restore()}

/* ---------- 1 · Festival bileti ---------- */
const CORNER=['M8 112 V40 C8 20 20 8 40 8 H112','M26 84 C26 50 50 26 84 26','M40 40 c10 -14 30 -12 30 4 c0 12 -16 14 -20 4 c-3 -7 6 -11 9 -6','M26 100 c-10 -8 -4 -22 8 -18 M100 26 c-8 -10 -22 -4 -18 8'].map(p=>new Path2D(p));
function bilet(d){const c=canvas(),x=c.getContext('2d'),CREAM='#efe5d3',GOLD='#e2c48f',INK='#f4e6cc';
  x.fillStyle=CREAM;x.fillRect(0,0,W,H);
  x.fillStyle=radial(x,540,768,1300,[[0,'#a8172a'],[.45,'#93111f'],[1,'#7a0c18']]);x.fillRect(0,0,W,H);
  grain(x,[90,12,18],.4,'multiply',hash(d.code),2);
  const R=rng(7);for(let i=0;i<16;i++){x.fillStyle=radial(x,0,0,1,[[0,'rgba(60,0,8,.12)'],[1,'rgba(60,0,8,0)']]);const cx=R()*W,cy=R()*H,r=120+R()*260;x.fillStyle=radial(x,cx,cy,r,[[0,'rgba(60,0,8,.14)'],[1,'rgba(60,0,8,0)']]);x.fillRect(cx-r,cy-r,r*2,r*2)}
  [[250,560,1],[900,380,.7],[880,1060,.6],[300,1660,.85]].forEach(([a,b,s])=>snowflake(x,a,b,s,'rgba(255,235,215,.09)',6));
  for(let X=44;X<W+98;X+=98){circle(x,X,0,25,CREAM);circle(x,X,H,25,CREAM)}
  [[0,0],[W,0],[0,H],[W,H]].forEach(([a,b])=>circle(x,a,b,70,CREAM));circle(x,0,1440,48,CREAM);circle(x,W,1440,48,CREAM);
  x.save();x.setLineDash([26,18]);x.strokeStyle='rgba(239,229,211,.55)';x.lineWidth=7;x.beginPath();x.moveTo(90,1440);x.lineTo(990,1440);x.stroke();x.restore();
  const frame=(Y,h)=>{x.strokeStyle=GOLD;x.lineWidth=3;x.strokeRect(71.5,Y+1.5,937,h-3);x.strokeStyle='rgba(226,196,143,.75)';x.lineWidth=1.5;x.strokeRect(85,Y+15,910,h-30)};
  frame(130,1230);frame(1500,340);
  [[86,146,0],[874,146,90],[874,1244,180],[86,1244,270],[86,1516,0],[874,1516,90],[874,1724,180],[86,1724,270]].forEach(([a,b,r])=>{x.save();x.translate(a+60,b+60);x.rotate(r*Math.PI/180);x.translate(-60,-60);
    x.strokeStyle=GOLD;x.lineWidth=3;x.lineCap='round';CORNER.forEach(p=>x.stroke(p));x.restore()});
  [[108,210],[934,210],[108,1282],[934,1282]].forEach(([a,b])=>{x.save();x.translate(a,b);x.scale(38/24,38/24);x.fillStyle=GOLD;x.fill(STAR);x.restore()});
  const shadowText=(s,X,Y,font,dy)=>{text(x,s,X,Y+dy,font,'rgba(70,0,10,.5)');text(x,s,X,Y,font,'#f6e9d0')};
  shadowText(WORD(d)+' NO: '+String(d.rank).padStart(4,'0'),540,300,'400 78px Rye',3);
  const TT=d.ticketTitle||['FESTİVAL','DAVETİYESİ'];shadowText(TT[0],540,490,'400 112px Rye',5);shadowText(TT[1],540,611,'400 112px Rye',5);
  const vert=(s,X,Y,ang)=>{x.save();x.translate(X,Y);x.rotate(ang);x.font='700 30px "Courier Prime"';x.textBaseline='top';x.textAlign='left';x.fillStyle='#f0dcbc';spaced(x,s,0,26,'700 30px "Courier Prime"','#f0dcbc',4.2,'left');x.restore()};
  vert('GİRİŞ BİLETİ',22,1080,-Math.PI/2);vert('KIŞ DİLEK AĞACI',1058,760,Math.PI/2);
  x.fillStyle='rgba(60,0,10,.35)';x.fillRect(240,694,600,300);x.fillStyle='#f4ead8';x.fillRect(240,690,600,300);
  const BR=rng(hash(d.code));let bx=0;const bars=[];while(bx<430){const w=[2,3,4,6][(BR()*4)|0],g=[2,3,5][(BR()*3)|0];bars.push([bx,w]);bx+=w+g}
  const off=540-bx/2;x.fillStyle='#141414';bars.forEach(([a,w])=>x.fillRect(off+a,726,w,170));
  spaced(x,d.code,540,960,'400 70px "Courier Prime"','#141414',8);
  x.strokeStyle=GOLD;x.lineWidth=2;[1060,1160,1260].forEach(y=>{x.beginPath();x.moveTo(150,y);x.lineTo(930,y);x.stroke()});
  if(d.brand){text(x,d.title||'Kış Dilek Ağacı',540,1130,'400 44px "Courier Prime"',INK);text(x,H_(d)?`${d.year} hedefim ağaçta`:'Dileğim ağaçta',540,1230,'400 44px "Courier Prime"',INK)}
  else{text(x,`Tarih: ${d.date} – Saat: ${d.time}`,540,1130,'400 44px "Courier Prime"',INK);text(x,'Yer: '+PLACE(d),540,1230,'400 44px "Courier Prime"',INK)}
  x.strokeStyle='#d8c7a0';x.lineWidth=3;x.beginPath();x.moveTo(237,1500);x.lineTo(237,1530);x.stroke();
  x.save();x.shadowColor='rgba(40,0,5,.55)';x.shadowBlur=18;x.shadowOffsetY=16;const ow=d.orn?d.orn.width*300/d.orn.height:0;fitImg(x,d.orn,237-ow/2,1525,300);x.restore();
  spaced(x,'SÜSÜN',380,1611,'700 26px "Courier Prime"','#f0dcbc',4,'left');
  x.font='400 50px Rye';const l1=d.colorName,l2=`${lower(d.finishName)} ${lower(d.kindName)}`;
  [[l1,1672],[l2,1726]].forEach(([s,y])=>{text(x,s,380,y+3,'400 46px Rye','rgba(70,0,10,.45)','left');text(x,s,380,y,'400 46px Rye','#f6e9d0','left')});
  if(d.brand)brand(x,d,1752)
  else{text(x,'Işıklar birlikte',380,1782,'400 26px "Courier Prime"','#f0dcbc','left');text(x,'yanacak.',380,1814,'400 26px "Courier Prime"','#f0dcbc','left')}
  x.save();x.shadowColor='rgba(40,0,5,.5)';x.shadowBlur=14;x.shadowOffsetY=10;if(d.tree){const th=250,tw=d.tree.width*th/d.tree.height;x.drawImage(d.tree,965-tw,1560,tw,th)}x.restore();
  return c}

/* ---------- 2 · Kar küresi ---------- */
function kure(d){const c=canvas(),x=c.getContext('2d');const R=rng(21);
  x.fillStyle=radial(x,540,864,1100,[[0,'#1d3657'],[.42,'#102340'],[.7,'#08142a'],[1,'#050c1a']]);x.fillRect(0,0,W,H);
  for(let i=0;i<130;i++){const z=R()<.2?2:1;circle(x,R()*W,R()*H,z,`rgba(255,255,255,${.35+R()*.6})`)}
  for(let i=0;i<26;i++){const cx=R()*W,cy=R()*1900,r=10+R()*24;x.fillStyle=radial(x,cx,cy,r,[[0,`rgba(235,242,255,${.35+R()*.35})`],[.5,'rgba(235,242,255,.15)'],[1,'rgba(235,242,255,0)']]);x.fillRect(cx-r,cy-r,r*2,r*2)}
  spaced(x,'KIŞ DİLEK AĞACI · '+ORG(d),540,176,'600 26px "Cormorant Garamond"','#c9b27c',7.8);
  x.font='600 134px "Cormorant Garamond"';const a=H_(d)?'Hedefim ':'Dileğim ',b='Ağaçta';const wa=x.measureText(a).width,wb=x.measureText(b).width,sx=540-(wa+wb)/2;
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=30;x.shadowOffsetY=6;text(x,a,sx,330,'600 134px "Cormorant Garamond"','#f7ecd8','left');
  text(x,b,sx+wa,330,'600 134px "Cormorant Garamond"',linear(x,0,220,0,340,[[0,'#f6dd94'],[.55,'#d6a94e'],[1,'#a97a2c']]),'left');x.restore();
  x.save();x.translate(540,1360);x.scale(1,.15);x.fillStyle=radial(x,0,0,400,[[0,'rgba(0,0,0,.6)'],[1,'rgba(0,0,0,0)']]);x.fillRect(-400,-400,800,800);x.restore();
  const CX=540,CY=990;
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=80;x.shadowOffsetY=30;
  let ring;try{ring=x.createConicGradient(20*Math.PI/180,CX,CY);['#6e4d1f','#e9cd84','#a87d33','#f3dc98','#7b5622','#d9b465','#8a6428','#f0d58d','#6e4d1f'].forEach((col,i,arr)=>ring.addColorStop(i/(arr.length-1),col))}catch{ring=linear(x,110,560,970,1420,[[0,'#e9cd84'],[.5,'#8a6428'],[1,'#f0d58d']])}
  circle(x,CX,CY,430,ring);x.restore();
  x.strokeStyle='rgba(80,50,15,.6)';x.lineWidth=3;x.beginPath();x.arc(CX,CY,418,0,7);x.stroke();
  x.strokeStyle='rgba(90,60,20,.35)';x.lineWidth=2;for(let i=0;i<45;i++){const t=i/45*Math.PI*2;x.beginPath();x.moveTo(CX+Math.cos(t)*394,CY+Math.sin(t)*394);x.lineTo(CX+Math.cos(t)*410,CY+Math.sin(t)*410);x.stroke()}
  x.save();x.beginPath();x.arc(CX,CY,392,0,7);x.clip();x.translate(CX-392,CY-392);
  x.fillStyle=radial(x,392,408,470,[[0,'#2a5585'],[.55,'#173659'],[1,'#0c1f38']]);x.fillRect(0,0,784,784);
  x.save();x.translate(392,814);x.scale(1,.42);x.fillStyle=radial(x,0,0,420,[[0,'#ffffff'],[.45,'#e2ecf5'],[1,'rgba(226,236,245,0)']]);x.fillRect(-420,-420,840,840);x.restore();
  // küçük ağaç karın üstünde
  if(d.tree){const th=560,tw=d.tree.width*th/d.tree.height;x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=30;x.shadowOffsetY=10;x.drawImage(d.tree,392-tw/2,705-th,tw,th);x.restore()}
  x.save();x.translate(392,742);x.scale(1,.3);x.fillStyle=radial(x,0,0,380,[[0,'#ffffff'],[.6,'#e6eef6'],[1,'rgba(220,232,244,0)']]);x.beginPath();x.arc(0,0,380,0,7);x.fill();x.restore();
  // kişinin süsü önde, karın içinde duruyor
  if(d.orn){const oh=160,ow=d.orn.width*oh/d.orn.height,ox=480,oy=545;
    x.save();x.translate(ox+ow/2,oy+oh-6);x.scale(1,.28);x.fillStyle=radial(x,0,0,ow*.6,[[0,'rgba(20,30,50,.45)'],[1,'rgba(20,30,50,0)']]);x.beginPath();x.arc(0,0,ow*.6,0,7);x.fill();x.restore();
    x.save();x.translate(ox+ow/2,oy+oh/2);x.rotate(14*Math.PI/180);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.drawImage(d.orn,-ow/2,-oh/2,ow,oh);x.restore();
    x.save();x.translate(ox+ow/2,oy+oh-2);x.scale(1,.35);x.fillStyle=radial(x,0,0,ow*.75,[[0,'rgba(255,255,255,.95)'],[.6,'rgba(240,246,252,.7)'],[1,'rgba(240,246,252,0)']]);x.beginPath();x.arc(0,0,ow*.75,0,7);x.fill();x.restore()}
  // yumuşak kar taneleri
  for(let i=0;i<150;i++){const fx=30+R()*724,fy=30+R()*640,fr=1.5+R()*4.5;x.fillStyle=radial(x,fx,fy,fr*1.6,[[0,`rgba(255,255,255,${.55+R()*.4})`],[.6,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);x.fillRect(fx-fr*2,fy-fr*2,fr*4,fr*4)}
  // cam derinliği ve yansımalar
  x.fillStyle=radial(x,392,392,392,[[0,'rgba(0,0,0,0)'],[.78,'rgba(0,0,0,0)'],[1,'rgba(0,10,25,.45)']]);x.fillRect(0,0,784,784);
  x.lineCap='round';x.strokeStyle='rgba(255,255,255,.32)';x.lineWidth=14;x.beginPath();x.arc(392,392,340,Math.PI*1.08,Math.PI*1.42);x.stroke();
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=6;x.beginPath();x.arc(392,392,312,Math.PI*1.12,Math.PI*1.3);x.stroke();
  x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=8;x.beginPath();x.arc(392,392,350,Math.PI*.05,Math.PI*.22);x.stroke();
  circle(x,205,175,7,'rgba(255,255,255,.55)');
  x.restore();
  x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=3;x.beginPath();x.arc(CX,CY,392,0,7);x.stroke();
  [[540,566],[540,1414],[116,990],[964,990]].forEach(([a,b])=>{x.save();x.translate(a,b);x.rotate(Math.PI/4);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=10;x.fillStyle=linear(x,-26,-26,26,26,[[0,'#fff0bf'],[.5,'#c9973f'],[1,'#7a5520']]);x.fillRect(-26,-26,52,52);x.restore()});
  x.save();x.translate(540,1395);x.scale(1,90/580);x.fillStyle=linear(x,0,-290,0,290,[[0,'#8f3f22'],[1,'#4a1a0c']]);x.beginPath();x.arc(0,0,290,0,7);x.fill();x.restore();
  rr(x,220,1395,640,70,22);x.fillStyle=linear(x,220,0,860,0,[[0,'#3e130a'],[.25,'#7d321b'],[.5,'#a24a2a'],[.75,'#7d321b'],[1,'#3e130a']]);x.fill();
  x.beginPath();x.moveTo(218,1455);x.lineTo(862,1455);x.lineTo(890,1685);x.lineTo(190,1685);x.closePath();x.fillStyle=linear(x,190,0,890,0,[[0,'#3a1108'],[.22,'#74301a'],[.5,'#9b4527'],[.78,'#74301a'],[1,'#3a1108']]);x.fill();
  x.save();x.clip();x.strokeStyle='rgba(0,0,0,.08)';x.lineWidth=2;for(let X=190;X<900;X+=24){x.beginPath();x.moveTo(X,1455);x.lineTo(X+8,1685);x.stroke()}x.restore();
  const carve=[new Path2D('M60 120 c30 -60 100 -60 110 -10 c6 32 -40 40 -46 12 c-4 -18 18 -22 22 -10'),new Path2D('M70 160 c40 10 80 0 100 -20')];
  [[190,1],[890,-1]].forEach(([X,s])=>{x.save();x.translate(X,1455);x.scale(s,1);x.lineCap='round';x.strokeStyle='rgba(30,6,2,.75)';x.lineWidth=7;carve.forEach(p=>x.stroke(p));x.restore()});
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=14;x.shadowOffsetY=6;rr(x,340,1500,400,130,14);x.fillStyle=linear(x,0,1500,0,1630,[[0,'#f3dc98'],[.45,'#d1a650'],[1,'#b0863a']]);x.fill();x.restore();
  rr(x,350,1510,380,110,8);x.strokeStyle='rgba(110,75,20,.55)';x.lineWidth=2;x.stroke();
  [370,710].forEach(X=>{x.fillStyle=radial(x,X-2,1563,9,[[0,'#fff2c8'],[1,'#8a6424']]);x.beginPath();x.arc(X,1565,8,0,7);x.fill()});
  text(x,'KOD: '+d.code,540,1567,'700 62px "Cormorant Garamond"','rgba(255,240,200,.7)','center','middle');text(x,'KOD: '+d.code,540,1565,'700 62px "Cormorant Garamond"','#4a3010','center','middle');
  x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=40;x.shadowOffsetY=20;rr(x,160,1675,760,70,30);x.fillStyle=linear(x,160,0,920,0,[[0,'#330e06'],[.25,'#6c2b17'],[.5,'#8f3f22'],[.75,'#6c2b17'],[1,'#330e06']]);x.fill();x.restore();
  if(d.brand)brand(x,d,1748);else text(x,`${d.day} · ${d.time} · ${PLACE(d)}`,540,1830,'italic 500 38px "Cormorant Garamond"','#d8c69d');
  return c}

/* ---------- 3 · Polaroid ---------- */
function polaroid(d){const c=canvas(),x=c.getContext('2d');const R=rng(5);
  x.fillStyle=linear(x,0,0,0,H,[[0,'#6a4026'],[.5,'#573219'],[1,'#3f2312']]);x.fillRect(0,0,W,H);
  for(let i=0;i<300;i++){const y0=R()*H,amp=2+R()*6,fr=.002+R()*.006,ph=R()*6;x.strokeStyle=R()<.7?`rgba(30,12,4,${.08+R()*.18})`:`rgba(255,210,160,${.03+R()*.05})`;x.lineWidth=1+R()*2.5;x.beginPath();
    for(let X=0;X<=W;X+=20){const y=y0+Math.sin(X*fr+ph)*amp+X*.02;X?x.lineTo(X,y):x.moveTo(X,y)}x.stroke()}
  grain(x,[30,14,5],.18,'multiply',3,2);
  [618,1268].forEach(y=>{x.fillStyle='rgba(20,8,2,.45)';x.fillRect(0,y,W,3)});
  x.save();x.translate(540,230);x.scale(1,.4);x.fillStyle=radial(x,0,0,760,[[0,'rgba(255,190,110,.35)'],[1,'rgba(255,190,110,0)']]);x.fillRect(-760,-760,1520,1520);x.restore();
  x.fillStyle=radial(x,540,960,1300,[[0,'rgba(10,4,0,0)'],[.55,'rgba(10,4,0,0)'],[1,'rgba(10,4,0,.6)']]);x.fillRect(0,0,W,H);
  x.lineCap='round';x.strokeStyle='rgba(230,220,200,.75)';x.lineWidth=3;x.beginPath();x.moveTo(-20,520);x.bezierCurveTo(160,420,300,380,420,300);x.bezierCurveTo(540,220,700,120,840,160);x.bezierCurveTo(980,200,1030,260,1100,330);x.stroke();
  x.strokeStyle='rgba(230,220,200,.6)';x.lineWidth=2.5;x.beginPath();x.moveTo(140,-20);x.bezierCurveTo(220,120,360,220,560,250);x.bezierCurveTo(760,280,900,210,1100,60);x.stroke();
  [[60,470],[190,412],[330,360],[470,268],[640,175],[820,158],[990,250],[250,140],[420,232],[700,238],[930,120]].forEach(([a,b])=>{
    x.fillStyle=radial(x,a,b,90,[[0,'rgba(255,214,140,.75)'],[.4,'rgba(255,180,90,.25)'],[1,'rgba(255,170,80,0)']]);x.fillRect(a-90,b-90,180,180);
    x.save();x.translate(a,b);x.scale(.7,1);x.fillStyle=radial(x,0,-3,13,[[0,'#fffdf4'],[.6,'#ffe7b0'],[1,'#ffc870']]);x.shadowColor='rgba(255,214,140,.9)';x.shadowBlur=24;x.beginPath();x.arc(0,0,13,0,7);x.fill();x.restore()});
  const T=430;x.save();x.translate(540,T+550);x.rotate(-2.5*Math.PI/180);x.translate(-440,-550);
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=70;x.shadowOffsetY=50;rr(x,0,0,880,1100,4);x.fillStyle=linear(x,0,0,200,1100,[[0,'#fbf9f4'],[.6,'#f2eee4'],[1,'#e9e3d6']]);x.fill();x.restore();
  grain(x,[120,110,90],.08,'multiply',11,2,880,1100);
  x.save();x.beginPath();x.rect(50,50,780,820);x.clip();x.fillStyle='#0b1626';x.fillRect(50,50,780,820);cover(x,d.treeBg,50,50,780,820,0,10);
  x.globalCompositeOperation='overlay';x.fillStyle='rgba(255,150,70,.18)';x.fillRect(50,50,780,820);x.globalCompositeOperation='source-over';
  x.fillStyle=radial(x,440,460,600,[[0,'rgba(0,0,0,0)'],[.6,'rgba(0,0,0,.05)'],[1,'rgba(0,0,0,.55)']]);x.fillRect(50,50,780,820);x.restore();
  x.save();x.translate(141,137);x.rotate(-12*Math.PI/180);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=6;
  x.fillStyle=radial(x,-20,-25,130,[[0,'#d9575d'],[.7,'#b8323a'],[1,'#a92a33']]);x.beginPath();x.arc(0,0,105,0,7);x.fill();x.shadowColor='transparent';
  text(x,'SÜS:',0,-10,'700 46px "Courier Prime"','#fff7ef');text(x,d.code,0,42,'700 46px "Courier Prime"','#fff7ef');
  x.beginPath();x.moveTo(78,40);x.quadraticCurveTo(60,62,40,78);x.lineTo(70,70);x.closePath();x.fillStyle='#efe6d4';x.fill();x.restore();
  const cap=(d.withNote&&d.note)?d.note:(H_(d)?`${d.year||''} hedefim ağaçta!`.trim():'Bu kış benim dileğim de ağaçta!');
  let fs=80,lines;do{x.font=`600 ${fs}px Caveat`;lines=wrap(x,cap,780);fs-=4}while(lines.length>2&&fs>46);
  if(lines.length>2){lines=lines.slice(0,2);lines[1]=lines[1].replace(/\s*\S*$/,'')+'…'}
  const lh=(fs+4)*1.05,y0=985-(lines.length-1)*lh/2+fs*.3;lines.forEach((l,i)=>text(x,l,440,y0+i*lh,`600 ${fs+4}px Caveat`,'#1d1d1f'));
  x.restore();
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=6;x.shadowOffsetY=2;if(d.brand){x.restore();brand(x,d,1683.5)}else{text(x,`${ORG(d)} Kış Dilek Ağacı · ${d.day}, ${d.time}`,540,1665,'600 46px Caveat','#f3dcc0');x.restore()}
  x.save();x.translate(540,1850);x.scale(1,.35);x.fillStyle=radial(x,0,0,760,[[0,'rgba(255,190,110,.3)'],[1,'rgba(255,190,110,0)']]);x.fillRect(-760,-760,1520,1520);x.restore();
  fairy(x,[[[-20,1760,180,1860,380,1880,560,1830,740,1780,900,1800,1100,1880],.75,3]],[[70,1800],[230,1858],[400,1870],[580,1826],[760,1790],[930,1812],[1040,1850]]);
  return c}

/* ---------- 4 · Hediye etiketi ---------- */
function etiket(d){const c=canvas(),x=c.getContext('2d');const R=rng(33);
  x.fillStyle='#1c1c1d';x.fillRect(0,0,W,H);grain(x,[255,255,255],.07,'source-over',2,1.5);
  x.fillStyle=radial(x,324,960,800,[[0,'rgba(255,255,255,.06)'],[1,'rgba(255,255,255,0)']]);x.fillRect(0,0,W,H);
  x.fillStyle=radial(x,540,960,1250,[[0,'rgba(0,0,0,0)'],[.6,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.6)']]);x.fillRect(0,0,W,H);
  x.save();x.translate(540,250);x.scale(1,.35);x.fillStyle=radial(x,0,0,700,[[0,'rgba(255,190,110,.18)'],[1,'rgba(255,190,110,0)']]);x.fillRect(-700,-700,1400,1400);x.restore();
  x.save();x.translate(540,1860);x.scale(1,.35);x.fillStyle=radial(x,0,0,700,[[0,'rgba(255,190,110,.22)'],[1,'rgba(255,190,110,0)']]);x.fillRect(-700,-700,1400,1400);x.restore();
  fairy(x,[[[-20,230,180,300,420,330,620,280,820,230,960,200,1100,250],.6,2.5]],[[60,262],[250,312],[460,318],[650,270],[850,224],[1020,222]]);
  const oh=d.orn?Math.min(520,340*d.orn.height/d.orn.width):0,ow=d.orn?d.orn.width*oh/d.orn.height:0,ox=300-ow/2,oy=780;
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=50;x.shadowOffsetX=24;x.shadowOffsetY=36;fitImg(x,d.orn,ox,oy,oh);x.restore();
  const rib=linear(x,0,0,320,0,[[0,'#7d0f18'],[.45,'#d8303a'],[.6,'#f06a6f'],[1,'#8e1520']]);x.lineCap='round';
  x.strokeStyle=rib;x.lineWidth=26;x.beginPath();x.moveTo(250,140);x.bezierCurveTo(262,300,282,480,293,oy+12);x.stroke();
  x.lineWidth=24;x.beginPath();x.moveTo(350,150);x.bezierCurveTo(338,320,318,480,307,oy+12);x.stroke();
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=4;x.beginPath();x.moveTo(350,150);x.bezierCurveTo(338,320,318,480,307,oy+12);x.stroke();
  x.fillStyle=linear(x,250,0,350,0,[[0,'#7d0f18'],[.5,'#e0434c'],[1,'#8e1520']]);x.beginPath();x.ellipse(300,150,58,26,0,0,7);x.fill();
  x.strokeStyle='#4a2c18';x.lineWidth=12;x.beginPath();x.moveTo(-30,60);x.bezierCurveTo(200,120,420,150,760,110);x.stroke();
  x.lineWidth=8;x.beginPath();x.moveTo(300,140);x.bezierCurveTo(360,200,400,260,420,330);x.stroke();
  const branch=(P,n,len0)=>{for(let i=0;i<n;i++){const t=i/n,[px,py]=P(t),[qx,qy]=P(Math.min(1,t+.01)),ang=Math.atan2(qy-py,qx-px);
    for(const side of [1,-1]){const an=ang+side*(.6+R()*.35),len=len0*(.75+R()*.4)*(1-t*.3);x.strokeStyle=['#1d4a2e','#2a603d','#163d26','#335f3f'][(R()*4)|0];x.lineWidth=4+R()*2;
      x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an)*len,py+Math.sin(an)*len);x.stroke()}}};
  branch(bez([-30,60],[200,120],[420,150],[760,110]),60,90);branch(bez([300,140],[360,200],[400,260],[420,330]),22,70);
  x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=18;x.shadowOffsetY=8;text(x,H_(d)?'HEDEFİM':'DİLEĞİM',1020,463,'700 168px Oswald','#f1e4c6','right');text(x,'AĞAÇTA.',1020,634,'700 168px Oswald','#f1e4c6','right');x.restore();
  x.lineCap='round';x.strokeStyle='#8a6a44';x.lineWidth=7;x.beginPath();x.moveTo(1100,720);x.bezierCurveTo(1000,750,920,830,830,1020);x.stroke();
  x.strokeStyle='#b08a5c';x.lineWidth=5;x.beginPath();x.moveTo(1100,742);x.bezierCurveTo(1010,770,940,860,842,1024);x.stroke();
  x.save();x.translate(800,960);x.rotate(-7*Math.PI/180);x.translate(-200,0);
  const tag=new Path2D('M88 0 H312 L400 94 V720 H0 V94 Z');
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;x.shadowOffsetY=30;x.fillStyle=radial(x,160,216,520,[[0,'#d2b083'],[.8,'#b8935f'],[1,'#ad8854']]);x.fill(tag);x.restore();
  x.save();x.clip(tag);grain(x,[72,46,20],.35,'multiply',5,1.5,400,720);x.restore();
  x.fillStyle='rgba(60,40,15,.35)';x.beginPath();x.arc(200,84,39,0,7);x.fill();x.fillStyle='#a98a5a';x.beginPath();x.arc(200,84,36,0,7);x.fill();x.fillStyle='#1c1c1d';x.beginPath();x.arc(200,84,28,0,7);x.fill();
  x.strokeStyle='#9a7850';x.lineWidth=7;x.beginPath();x.arc(214,72,26,Math.PI*.9,Math.PI*2.3);x.stroke();
  const rows=['Kimden: Anonim',H_(d)?`Kime: ${d.year||'Yeni yıl'}'ye`:'Kime: Bu Kışa','Süs Kodu: '+d.code];
  rows.forEach((s,i)=>{const y=262+i*92;let fs=52;x.font=`700 ${fs}px Caveat`;while(x.measureText(s).width>336&&fs>36){fs-=2;x.font=`700 ${fs}px Caveat`}
    text(x,s,34,y,`700 ${fs}px Caveat`,'#2a1e12','left');x.fillStyle='rgba(42,30,18,.75)';x.fillRect(34,y+14,336,3)});
  x.save();x.translate(400-50-150,720-30-190);x.strokeStyle='#2a1e12';x.lineWidth=3;x.lineJoin='round';
  ['M75 8 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2z','M75 46 L52 82 h12 L38 120 h14 L22 160 h106 L98 120 h14 L86 82 h12 Z','M60 80 l8 6 M90 80 l-8 6 M46 118 l10 6 M104 118 l-10 6 M36 158 l12 -8 M114 158 l-12 -8','M68 160 v22 h14 v-22'].forEach(p=>x.stroke(new Path2D(p)));x.restore();
  x.restore();
  fairy(x,[[[-20,1830,200,1900,420,1910,600,1860,780,1810,940,1830,1100,1900],.6,2.5]],[[80,1868],[280,1900],[480,1890],[660,1846],[840,1818],[1010,1858]]);
  if(d.brand)brand(x,d,1683.5);else spaced(x,`${d.day.toLocaleUpperCase('tr')} · ${d.time} · ${PLACE(d).toLocaleUpperCase('tr')}`,1020,1772,'600 30px Oswald','#cbbd9e',1.8,'right');
  return c}

/* ---------- 5 · Takımyıldız ---------- */
function yildiz(d){const c=canvas(),x=c.getContext('2d');const R=rng(8);
  x.fillStyle=radial(x,540,864,1150,[[0,'#121a45'],[.6,'#0a0f2c'],[1,'#050818']]);x.fillRect(0,0,W,H);
  [[270,806,430,'rgba(110,70,170,.35)'],[778,576,380,'rgba(60,110,190,.35)'],[756,1190,480,'rgba(90,60,160,.3)'],[216,1382,430,'rgba(40,90,170,.28)']].forEach(([a,b,r,col])=>{
    x.save();x.translate(a,b);x.scale(1,.45);x.fillStyle=radial(x,0,0,r,[[0,col],[1,'rgba(0,0,0,0)']]);x.fillRect(-r,-r,r*2,r*2);x.restore()});
  for(let i=0;i<40;i++){const cx=R()*W,cy=R()*H,r=60+R()*160;x.fillStyle=radial(x,cx,cy,r,[[0,`rgba(${R()<.5?'120,90,200':'70,120,210'},.07)`],[1,'rgba(0,0,0,0)']]);x.fillRect(cx-r,cy-r,r*2,r*2)}
  for(let i=0;i<240;i++){const z=R()<.12?2:R()<.5?1:.8;circle(x,R()*W,R()*H,z,`rgba(220,230,255,${.3+R()*.65})`)}
  x.strokeStyle='#2a3d78';x.lineWidth=4;x.strokeRect(54,54,972,1812);
  const spark=(a,b,z,core)=>{x.fillStyle=radial(x,a,b,z,[[0,'rgba(255,226,150,.75)'],[.35,'rgba(255,200,90,.18)'],[1,'rgba(255,200,90,0)']]);x.fillRect(a-z,b-z,z*2,z*2);
    x.fillStyle=linear(x,a-z,0,a+z,0,[[0,'rgba(255,241,194,0)'],[.5,'#fff1c2'],[1,'rgba(255,241,194,0)']]);x.fillRect(a-z,b-1,z*2,2);
    x.fillStyle=linear(x,0,b-z,0,b+z,[[0,'rgba(255,241,194,0)'],[.5,'#fff1c2'],[1,'rgba(255,241,194,0)']]);x.fillRect(a-1,b-z,2,z*2);
    if(core){x.save();x.shadowColor='rgba(255,214,120,.9)';x.shadowBlur=12;circle(x,a,b,5,'#fff6d8');x.restore()}};
  [[30,520],[1040,300],[1050,760],[20,1150],[1045,1500],[40,1820],[520,30],[900,1880],[30,260],[1046,1100]].forEach(([a,b])=>spark(a,b,16,false));
  x.save();x.shadowColor='rgba(255,200,90,.85)';x.shadowBlur=24;spaced(x,`${d.rank}. ${WORD(d)}`,540,330,'700 132px Montserrat','#ffe7a6',0);x.shadowColor='rgba(255,180,60,.45)';x.shadowBlur=60;spaced(x,`${d.rank}. ${WORD(d)}`,540,330,'700 132px Montserrat','#ffe7a6',0);x.restore();
  const Rp=[[640,690],[595,682],[720,900],[655,892],[800,1130],[705,1122],[870,1380],[600,1372],[600,1520]],Lp=Rp.map(([a,b])=>[1080-a,b]).reverse(),apex=[540,480];
  const outline=[apex,...Rp,...Lp];
  const LINES=['640,690 540,790 440,690','720,900 540,1020 360,900','800,1130 540,1250 280,1130','870,1380 540,1450 210,1380','540,560 590,650 540,740 490,650 540,560','540,800 620,905 540,1010 460,905 540,800',
    '595,682 660,820 540,905','485,682 420,820 540,905','655,892 760,1030 540,1130','425,892 320,1030 540,1130','705,1122 760,1280 600,1372','375,1122 320,1280 480,1372','600,1520 540,1580 480,1520'].map(s=>s.split(' ').map(p=>p.split(',').map(Number)));
  x.save();x.strokeStyle='#e8be63';x.lineWidth=2.6;x.lineJoin='round';x.lineCap='round';x.shadowColor='rgba(255,200,90,.8)';x.shadowBlur=8;
  x.beginPath();outline.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.stroke();
  LINES.forEach(pts=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()});x.restore();
  x.save();x.setLineDash([10,12]);x.strokeStyle='rgba(232,190,99,.7)';x.lineWidth=2;x.beginPath();x.moveTo(540,560);x.lineTo(540,1500);x.moveTo(540,1180);x.lineTo(600,1290);x.lineTo(540,1400);x.lineTo(480,1290);x.closePath();x.stroke();x.restore();
  for(let i=0;i<56;i++){const t=.08+R()*.9,y=480+t*900,half=t*300,a=540+(R()*2-1)*half,z=3+R()*5;x.save();x.shadowColor='rgba(255,200,90,.6)';x.shadowBlur=8;x.fillStyle=radial(x,a-z*.2,y-z*.3,z,[[0,'#ffe7a6'],[1,'#c99a3c']]);x.beginPath();x.arc(a,y,z,0,7);x.fill();x.restore()}
  [apex,...Rp,...Lp,[540,790],[540,1020],[540,1250],[540,1450],[660,820],[420,820],[760,1030],[320,1030],[760,1280],[320,1280],[540,1580]].forEach(([a,b],i)=>spark(a,b,i%3===0?70:44,true));
  // kişinin süsü: ağaçtaki gerçek yerine göre
  const p=d.pos||{x:.62,y:.4};const hy=520+p.y*980;const hw=Math.max(40,(hy-480)/900*330);const hx=Math.min(1080-140,Math.max(140,540+p.x*hw));
  const hl='#ffcf4d'; // takımyıldız tamamen altın: seçili yıldız da altın kalır
  x.fillStyle=radial(x,hx,hy,170,[[0,'rgba(255,236,170,.9)'],[.22,'rgba(255,200,90,.45)'],[.62,'rgba(255,180,60,0)']]);x.fillRect(hx-170,hy-170,340,340);
  [0,22,45,67,90,112,135,157].forEach((deg,i)=>{const len=i%2?260:420;x.save();x.translate(hx,hy);x.rotate(deg*Math.PI/180);x.fillStyle=linear(x,-len/2,0,len/2,0,[[0,'rgba(255,236,170,0)'],[.5,'rgba(255,236,170,.95)'],[1,'rgba(255,236,170,0)']]);x.fillRect(-len/2,-1.5,len,3);x.restore()});
  x.save();x.translate(hx-75,hy-75);x.scale(150/24,150/24);x.shadowColor='rgba(255,210,100,.95)';x.shadowBlur=14;x.fillStyle=hl;x.fill(STAR2);x.lineWidth=.5;x.strokeStyle='#fff3c4';x.stroke(STAR2);x.restore();
  const right=hx<700;x.save();x.shadowColor='rgba(255,200,90,.7)';x.shadowBlur=10;text(x,'senin süsün',right?hx+90:hx-90,hy+80,'italic 500 30px Montserrat','#ffe7a6',right?'left':'right');x.restore();
  x.save();x.shadowColor='rgba(255,190,80,.45)';x.shadowBlur=12;text(x,`${d.goal} ${H_(d)?'hedeften':'dilekten'} biri • Kod: ${d.code}`,540,1705,'500 44px Montserrat','#f5cf7c');x.restore();
  if(d.brand)brand(x,d,1722);else spaced(x,`${ORG(d)} KIŞ DİLEK AĞACI · ${d.day.toLocaleUpperCase('tr')} ${d.time}`,540,1772,'400 28px Montserrat','#9aa6d6',2.2);
  return c}

const FN={bilet,kure,polaroid,etiket,yildiz};
async function ready(){try{await Promise.all(FONTS.map(f=>document.fonts.load(f,'İĞŞÇÖÜığşçöü')))}catch{}}
window.KDACards={DESIGNS,ready,draw:(id,d)=>(FN[id]||bilet)(d)};
})();
