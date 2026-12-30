const $=id=>document.getElementById(id),card=$('card'),ctx=card.getContext('2d'),dark='#233b37',paper='#fffcf2',colors=['#e85f43','#3b91bd','#f0ad26','#67a574','#876cbe','#ed879c','#0c9a94','#dc494a','#82b542','#4974ce','#ea782b','#a57159']
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
let g=ctx
function fill(d,f,s,w=1){let p=typeof d==='string'?new Path2D(d):d;if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}}
function dot(x,y,a,b,f){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=f;g.fill()}
function at(x,y,a,k,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);fn();g.restore()}
function label(t,x,y,font,color=dark,w=430){g.font=font;g.fillStyle=color;g.textAlign='center';g.fillText(t,x,y,w)}
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
let sprites=new Map()
function rock(o){
let d=o.path||paths[o.i],f=o.color||colors[o.i],key=d+f;if(sprites.has(key))return sprites.get(key)
let old=g,a=canvas(400,304);g=a.getContext('2d');g.scale(4,4);g.translate(50,36);g.lineJoin='round';let p=new Path2D(d),rand=rng(d.length+f.charCodeAt(1))
g.save();g.shadowColor='#452e2280';g.shadowBlur=13;g.shadowOffsetY=16;fill(p,f);g.restore()
at(0,3,0,1,()=>{fill(p,f);fill(p,'#351a2666')})
fill(p,f);g.save();g.clip(p)
let grad=g.createLinearGradient(-8,-20,6,20);grad.addColorStop(0,'#fff7d974');grad.addColorStop(.36,'#fff4d509');grad.addColorStop(.7,'#30102413');grad.addColorStop(1,'#270e2354');fill(p,grad)
at(-3,-6,0,.96,()=>fill(p,null,'#51203136',4))
if([2,6,11].includes(o.i)){fill('M-36 16L-7 -3L-10 -31L-40 -17Z','#fff6ca55');fill('M-7 -3L34 8L7 32L-40 21Z','#46173133');fill('M-7 -3L33 8',null,'#fffce557',1)}
else if(!o.path&&![5,9].includes(o.i)){
let lip=['M-24 1Q-2 -19 21 -8','M-30 -6 Q-7 6 29 -8','', 'M-29 6Q-18 -19 -8 -9','M-17 -6 C-16 -19 14 -18 16 -7 Q15 0 0 -1 Q-16 1 -17 -6Z','','','M-14 1Q9 5 12 -14','M-13 -5Q-6 -17 6 -9','','M-22 -5Q-12 -14 16 -15'][o.i]
g.lineCap='round';at(0,2,0,1,()=>fill(lip,null,'#fff6cd94',4));fill(lip,o.i===4?'#2b122988':null,'#36132b66',4);fill(lip,null,'#26142c44',1.6)}
for(let i=0;i<3500;i++)dot(rand()*80-40,rand()*60-30,.12+rand()*.52,.12+rand()*.38,rand()>.46?'#fffce846':'#3811232a')
for(let j=0;j<32;j++){let x=rand()*58-33,y=rand()*18-20;fill('M'+x+' '+y+'l'+(rand()*7)+' -2',null,'#fffeed58',rand()*1.2)}
let x=o.bx??(o.i===3?9:0),y=o.by??(o.i===9?1:7);dot(x,y+1,4.5,4.4,'#fffbdb94');dot(x,y,4.5,4.4,'#35182ba0');dot(x,y,3,3,'#aea699');dot(x,y-.4,2,2,'#332b32');dot(x-2,y+1,.65,.6,'white')
g.restore();g=old;if(sprites.size>80)sprites.clear();sprites.set(key,a);return a}
function place(o){let a=rock(o);at(o.x,o.y,o.r,o.k,()=>g.drawImage(a,-50,-36,100,76))}
function xy(e,a,w,h){let r=a.getBoundingClientRect();return [Math.max(0,Math.min(w,(e.clientX-r.left)*w/r.width)),Math.max(0,Math.min(h,(e.clientY-r.top)*h/r.height))]}
const pad=$('pad'),pc=pad.getContext('2d');let pts=null,custom=null
function clearPad(){pc.clearRect(0,0,720,560);custom=pts=null;$('random').disabled=$('add').disabled=true;$('hint').textContent='一笔勾出轮廓，松手随机上色。'}
$('custom').onclick=()=>{clearPad();$('modal').showModal()};$('close').onclick=()=>$('modal').close();$('clear').onclick=clearPad
pad.onpointerdown=e=>{if(!e.isPrimary)return;clearPad();pad.setPointerCapture(e.pointerId);pts=[xy(e,pad,720,560)];pc.lineWidth=6;pc.strokeStyle=dark;pc.lineJoin='round';pc.beginPath();pc.moveTo(...pts[0])}
pad.onpointermove=e=>{if(!pts||!e.isPrimary)return;let pt=xy(e,pad,720,560);pts.push(pt);pc.lineTo(...pt);pc.stroke()}
function reroll(){let options=colors.filter(f=>f!==custom.color);custom.color=options[Math.floor(Math.random()*options.length)];pc.clearRect(0,0,720,560);pc.drawImage(rock(custom),0,15,720,547);$('random').disabled=$('add').disabled=false;$('hint').textContent='已随机上色，也可以直接再画一个。'}
pad.onpointerup=e=>{if(!pts||!e.isPrimary)return;let xs=pts.map(t=>t[0]),ys=pts.map(t=>t[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,k=Math.min(74/w,54/h)
let arr=pts.map(([a,b])=>[+((a-x-w/2)*k).toFixed(1),+((b-y-h/2)*k).toFixed(1)]);pts=null
let path='M'+arr.join('L')+'Z',p=new Path2D(path),best=0,bx,by
for(let i=-36;i<=36;i+=2)for(let j=-26;j<=26;j+=2)if(pc.isPointInPath(p,i,j)){let val=1;while(val<8&&[0,1,2,3,4,5,6,7].every(t=>pc.isPointInPath(p,i+val*Math.cos(t*.7854),j+val*Math.sin(t*.7854))))val++;val-=Math.hypot(i,j)*.05;if(val>best){best=val;bx=i;by=j}}
if(best<2||w+h<36){clearPad();$('hint').textContent='轮廓太细了，试试画一个更饱满的形状。';return}custom={path,bx,by};reroll()}
pad.onpointercancel=clearPad;$('random').onclick=reroll;$('add').onclick=()=>{add(custom);$('modal').close()}
const rail=$('rail'), tools=$('tools'),undo=[],rocks=[],palette=['#ff4325','#0074ed','#ff9000','#04a667','#8536ec','#fa237b']
let items=[],bg=10,sel=null,pen=false,ink=dark,drag,editing,swap=false
let timer;function tell(s){clearTimeout(timer);$('tip').textContent=s;timer=setTimeout(()=>$('tip').textContent='',2600)}
const loadImage=async src=>{let im=new Image;im.src=src;await im.decode();return im}
const remember=()=>{undo.push([bg,items.map(o=>({...o})),wide]);if(undo.length>35)undo.shift()}
const button=(parent,title,fn)=>{let b=document.createElement('button');b.textContent=title;b.onclick=fn;parent.append(b);return b}
let W=480,H=600,wide=false,walls=[]
function makeWalls(){
 if(walls.length)return
 for(let [base,facet] of [['#e1c9ab','#cdae8b'],['#bcdccf','#85bcb7'],['#213455','#334b73'],['#ffc5a5','#ef9077']]){
 let a=canvas(960,1200),p=a.getContext('2d'),r=rng(77)
 p.fillStyle=base;p.fillRect(0,0,960,1200);p.fillStyle=facet
 p.beginPath();p.moveTo(0,0);p.lineTo(440,0);p.lineTo(0,300);p.fill()
 p.beginPath();p.moveTo(960,700);p.lineTo(960,1200);p.lineTo(520,1200);p.fill()
 let d=p.getImageData(0,0,960,1200)
 for(let i=0;i<d.data.length;i+=4){let n=(r()-.5)*24;for(let j=0;j<3;j++)d.data[i+j]+=n}
 p.putImageData(d,0,0)
 for(let y=60;y<1200;y+=120)for(let x=60;x<960;x+=120)for(let i of [2,0]){p.beginPath();p.arc(x,y+i,4.5,0,7);p.fillStyle=i?'#fff9':'#251d1ad9';p.fill()}
 walls.push(a)
 }
}
makeWalls()
function layout(){
 W=wide?600:480;H=wide?480:600;card.width=W*3;card.height=H*3;document.body.classList.toggle('wide',wide)
}
$('flip').onclick=()=>{remember();wide=!wide;let a=H/W,b=W/H;for(let o of items){if(o.line)o.line=o.line.map(([x,y])=>[x*a,y*b]);else{o.x*=a;o.y*=b}}layout();select(null)}
function sign(t){
 let r=rng(90),c=t==='TOP'?'#ed4c21':t.startsWith('V')?'#1264ad':'#126751'
 g.save();g.shadowColor='#271c17aa';g.shadowOffsetY=6;g.shadowBlur=6;g.beginPath();g.roundRect(-38,-16,76,32,3);g.fillStyle=c;g.fill();g.restore()
 let l=g.createLinearGradient(0,-16,0,16);l.addColorStop(0,'#fff6');l.addColorStop(.1,'#fff1');l.addColorStop(.85,'#0001');l.addColorStop(1,'#0006');g.fillStyle=l;g.fill()
 for(let i=0;i<600;i++)dot(r()*72-36,r()*28-14,.38,.32,r()>.5?'#fff4':'#0002')
 for(let x of [-32,32]){dot(x,0,2.5,2.5,'#151919');dot(x,-.5,2,2,'#c8c6bf');fill('M'+(x-1)+' 0l2 -1',null,'#4a4545',.7)}
 g.textBaseline='middle';label(t,0,1,'bold 17px system-ui','#fffbed',52)
}
const icons=['M4 5H17Q19 5 19 7V11M20 8L19 11L16 9M4 10H13V21H4ZM16 19H21V15', 'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17', 'M3 12Q7 2 14 4Q21 5 21 14Q21 21 11 20Q0 20 3 12ZM10 12a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0', 'M3 21L6 10L15 6L18 9L14 18ZM3 21L10 14M10 13a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M14 5L17 2L22 7L19 10Z', 'M3 18C5 13 10 23 12 18S6 15 9 10M11 12L18 3Q19 2 21 4Q22 5 21 6L13 14L9 15Z', 'M5 4H19Q21 4 21 6V18Q21 20 19 20H5Q3 20 3 18V6Q3 4 5 4ZM3 17L9 11L15 17M13 15L17 11L21 15M15 8h.2', 'M12 2V5M12 10V14M12 19V22M3 5H18L21 7.5L18 10H3ZM20 14H6L3 16.5L6 19H20Z', 'M9 5L3 11L9 17M4 11H14Q21 11 21 19', 'M10 8H19Q21 8 21 10V19Q21 21 19 21H10Q8 21 8 19V10Q8 8 10 8ZM4 16Q3 16 3 14V5Q3 3 5 3H14Q16 3 16 5', 'M4 11V19Q4 21 6 21H18Q20 21 20 19V11M12 15V2M7 7L12 2L17 7']
document.querySelectorAll('nav button').forEach((b,i)=>{b.title=b.ariaLabel=b.textContent;b.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'})

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function decorate(){
 const el=$('intro');if(!el)return
 el.querySelectorAll('canvas').forEach(c=>c.remove())
 const w=innerWidth,h=innerHeight,r=rng(572),base=Math.min(w*.21,h*.155,180),spots=[]
 const ids=[12,25,18,31,2,72,14,26,4,77,22,15,3,29,20,11,73,27,7,19,74,13,32,0,78,24,16,1,9,17,28,81]
 for(let i=0;i<750&&spots.length<48;i++){
  const x=(.04+r()*.92)*w,y=(.04+r()*.92)*h,d=base*(.5+r()*.68)
  if(Math.abs(x-w/2)<Math.min(.305*w,.255*h,270)+d*.58&&Math.abs(y-h/2)<Math.min(.105*w,.09*h,90)+d*.7)continue
  if(w/h>1.3&&(x<w*.15||x>w*.85))continue
  if(spots.some(p=>Math.hypot(x-p.x,y-p.y)<(p.d+d)*.62))continue
  let a=rocks[ids[spots.length%ids.length]];if(!a)continue
  spots.push({x,y,d})
  let c=canvas(150,150);c.getContext('2d').drawImage(a,0,0,150,150)
  c.style.cssText='left:'+x+'px;top:'+y+'px;width:'+d+'px;transform:translate(-50%,-50%) rotate('+(r()*92-46)+'deg);animation-delay:'+(1-y/h)*.22+'s'
  el.append(c)
 }
}
function enter(){$('intro')?.remove()}
$('intro').onclick=enter
window.addEventListener('resize',decorate)
setTimeout(enter,3500)
const finishes=[]
let texture
let knob
function render(clean=false){
 if(!texture)return
 g.setTransform(3,0,0,3,0,0)
 let w=texture.width/2,h=texture.height/2
 if(bg>=8&&finishes[bg]){g.save();if(wide){g.translate(W,0);g.rotate(Math.PI/2)}g.drawImage(finishes[bg],0,0,480,600);g.restore()}
 else if(bg>=4||!texture.width){g.save();if(wide){g.translate(W,0);g.rotate(Math.PI/2)}g.drawImage(walls[Math.max(0,bg-4)%4],0,0,480,600);g.restore()}
 else {g.save();if(wide){g.translate(W,0);g.rotate(Math.PI/2)}g.drawImage(texture,w*(bg%2)+3,h*(bg>>1)+3,w-6,h-6,0,0,480,600);g.restore()}
 for(const o of items)at(o.x,o.y,o.r,o.k,()=>{
  let w=90,h=90
  if(o.line){
   g.lineWidth=3;g.lineJoin=g.lineCap='round';g.strokeStyle=o.color;g.beginPath()
   for(let p of o.line)g.lineTo(...p)
   g.stroke();return
  }
  if(o.tag && typeof o.text==='string'){
   g.font='600 17px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle'
   w=Math.min(410,Math.ceil(g.measureText(o.text).width)+36);h=34
   g.save();g.shadowColor='#241b1840';g.shadowBlur=7;g.shadowOffsetY=4
   g.fillStyle='#fffaf0';g.beginPath();g.roundRect(-w/2,-17,w,h,8);g.fill();g.restore()
   dot(-w/2+11,0,3,3,'#e65c32');g.fillStyle=dark;g.fillText(o.text,4,0,w-32)
  }else if(o.text){
   const rows=o.text.split('\n').flatMap(s=>s.match(/.{1,12}/gu)||[''])
   let n=Math.max(...rows.map(s=>Array.from(s).length)),size=Math.min(39,410/n,470/rows.length/1.22)
   w=n*size;h=rows.length*size*1.22
   g.font=size+'px pen,brush,sans-serif';g.textBaseline='middle';g.textAlign='center'
   rows.forEach((s,j)=>{
    let letters=Array.from(s),widths=letters.map(c=>Math.min(size,g.measureText(c).width+1)),x=-widths.reduce((a,b)=>a+b,0)/2
    letters.forEach((c,i)=>{
     let col=(o.seed+i+2*j)%6
     g.fillStyle=[3,6,12,15].includes(bg)?['#ff8262','#69dfff','#ffda46','#89fc99','#d3aaff','#ff86c7'][col]:palette[col]
     at(x+widths[i]/2,(j-(rows.length-1)/2)*size*1.22+Math.sin(i*7)*1.5,.045*Math.sin(i*5),1,()=>g.fillText(c,0,0,size))
     x+=widths[i]
    })
   })
  }else if(o.mark){
   w=76;h=32;sign(o.mark)
  }else if(o.path){g.drawImage(rock(o),-50,-38,100,76)}
  else{
   let a=o.photo||rocks[o.id];if(!a){dot(0,0,25,25,'#efa634');label('…',0,4,'22px sans-serif');o.w=w;o.h=h;return}
   g.save();g.shadowColor='#32170866';g.shadowOffsetY=10;g.shadowBlur=12
   if(o.photo){w=Math.min(320,360*a.width/a.height);h=w*a.height/a.width;g.fillStyle='#fffdf4';g.fillRect(-w/2-7,-h/2-7,w+14,h+22);g.shadowColor='transparent'}
   g.drawImage(a,-w/2,-h/2,w,h);g.restore()
  }
  o.w=w;o.h=h
 })
 knob=null
 if(!clean&&sel&&items.includes(sel)){
  const {x,y,k,r,w,h}=sel,c=Math.cos(r),s=Math.sin(r)
  const unit=W/(card.clientWidth||W),pad=15*unit
  const u=(w/2+4)*k,v=(h/2+4)*k
  at(x,y,r,1,()=>{
   g.strokeStyle='#fff';g.lineWidth=2*unit;g.strokeRect(-u,-v,2*u,2*v)
   g.strokeStyle=dark;g.lineWidth=unit;g.setLineDash([4,4]);g.strokeRect(-u,-v,2*u,2*v)
  })
  for(const [i,l] of [[u,v],[-u,v],[u,-v],[-u,-v]]){
   let X=x+i*c-l*s,Y=y+i*s+l*c
   let dx=Math.max(pad,Math.min(W-pad,X)),dy=Math.max(pad,Math.min(H-pad,Y))
   let d=Math.hypot(dx-X,dy-Y)+((y>H/2?dy:H-dy)<(tools.offsetHeight+20)*unit?W:0)
   if(!knob||d<knob.d)knob={x:dx,y:dy,d,hit:21*unit}
   if(!d)break
  }
  at(knob.x,knob.y,Math.atan2(knob.y-y,knob.x-x)-Math.PI/4,unit,()=>{
   dot(0,0,13,13,'white');dot(0,0,11,11,dark)
   fill('M-5 -5L5 5M-5 0V-5H0M0 5H5V0',null,'white',1.7)
  })
 }
}
window.addEventListener('resize',()=>render())
function select(o){
 sel=o;swap=false;tools.replaceChildren();tools.hidden=!o&&!pen
 $('draw').classList.toggle('on',pen)
 card.style.cursor=pen?'crosshair':o?'move':'default'
 const tool=(s,f)=>button(tools,s,f)
 tell('')
 if(pen){
  for(const color of [dark,...colors.slice(0,5),'#fff']){
   let b=tool('',()=>{ink=color;select(null)});b.style.cssText='background:'+color+';padding:12px;margin:4px;outline:'+(ink===color?'2px solid #735':'none');b.ariaLabel='笔色 '+color
  }
  tool('完成',()=>{pen=false;select(null)})
 }else if(o){
  const change=f=>{remember();f();render()}
  if(o.tag)tool('改标签',()=>openTags(o))
  else if(o.text){tool('改字',()=>write(o));tool('换色',()=>change(()=>o.seed++))}
  if(o.id!=null||o.path)tool('换石头',()=>{swap=true;tell('从滚动机挑一颗，原位替换')})
  tool('−',()=>change(()=>o.k=Math.max(.32,o.k/1.17)));tool('＋',()=>change(()=>o.k=Math.min(4,o.k*1.17)))
  tool('旋转',()=>change(()=>o.r+=Math.PI/12))
  tool('删除',()=>{remember();items.splice(items.indexOf(o),1);select(null)})
  tool('完成',()=>select(null))
 }
 if(o)tools.style.bottom=o.y>H/2?'auto':'5px'
 else tools.style.bottom='5px'
 tools.style.top=o&&o.y>H/2?'5px':'auto'
 render()
}
function add(data){
 remember();pen=false
 let i=items.length,o={x:90+i*127%300,y:105+i*97%360,k:data.id==null?1:[1.07,.76,.91,1.18,.68,.84,1,.78][data.id%8],r:0,...data}
 if(data.x==null&&!swap){
  let best=-Infinity
  for(let y of [74,H-74,184,H-184,H/2])for(let x of [73,W-73,W/2,155,W-155]){
   let score=Math.min(180,...items.filter(a=>!a.line).map(a=>Math.hypot(Math.max(0,Math.abs(x-a.x)-a.w*a.k/2),Math.max(0,Math.abs(y-a.y)-a.h*a.k/2))))
   if(score>best){best=score;o.x=x;o.y=y}
  }
 }
 if(swap&&(data.id!=null||data.path)){let {x,y,k,r}=sel;Object.assign(o,{x,y,k,r});items[items.indexOf(sel)]=o}
 else items.push(o)
 select(o)
}
$('letter').onclick=()=>{pen=false;select(null);write({x:W/2,y:H/2})}
function write(o){editing=o;$('msg').value=o.text||'';$('write').showModal();$('msg').focus()}
$('ok').onclick=()=>{
 let text=$('msg').value.trim();if(!text)return
 $('write').close()
 if(editing.text){remember();editing.text=text;select(editing)}
 else add({...editing,text,seed:Math.floor(Math.random()*6)})
 let o=sel
 o.x=Math.max(o.w/2,Math.min(W-o.w/2,o.x));o.y=Math.max(o.h/2,Math.min(H-o.h/2,o.y));select(o)
}
let wishes=['新的一年，陪你再试一次。','愿你伸手，刚好够到。','下个顶点见！','新年快乐，落地有垫，身边有你。'],wi=0
$('wish').onclick=()=>$('msg').value=wishes[wi++%wishes.length]
const touches=new Map()
let pinch
card.onpointerdown=e=>{
 if(e.pointerType==='touch'&&!pen){
  touches.set(e.pointerId,[e.clientX,e.clientY]);card.setPointerCapture(e.pointerId)
  if(touches.size===2&&sel){
   const [a,b]=touches.values()
   pinch={o:sel,k:sel.k,d:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}
   drag=null;return
  }
 }
 if(!e.isPrimary)return
 let [x,y]=xy(e,card,W,H);card.setPointerCapture(e.pointerId)
 if(pen){remember();let line=[[x,y],[x+.1,y]];items.push({line,x:0,y:0,k:1,r:0,color:ink});drag={line};render();return}
 if(sel&&knob&&Math.hypot(x-knob.x,y-knob.y)<knob.hit){
  let len=Math.hypot(knob.x-sel.x,knob.y-sel.y)||1
  drag={o:sel,scale:sel.k,dx:(knob.x-sel.x)/len,dy:(knob.y-sel.y)/len,x:e.clientX,y:e.clientY}
  return
 }
 let o=items.findLast(a=>{
  let c=Math.cos(a.r),s=Math.sin(a.r),u=x-a.x,v=y-a.y
  return Math.abs(u*c+v*s)<a.w*a.k/2+5&&Math.abs(v*c-u*s)<a.h*a.k/2+5
 })
 if(!o){select(null);return}
 select(o);drag={o,x:x-o.x,y:y-o.y}
}
card.onpointermove=e=>{
 if(touches.has(e.pointerId))touches.set(e.pointerId,[e.clientX,e.clientY])
 if(pinch&&touches.size>=2){
  const [a,b]=touches.values()
  if(!pinch.moved){remember();pinch.moved=true}
  pinch.o.k=Math.max(.32,Math.min(4,pinch.k*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d))
  render();return
 }
 if(!drag||!e.isPrimary)return
 let [x,y]=xy(e,card,W,H)
 if(drag.line)drag.line.push([x,y])
 else{if(!drag.moved){remember();drag.moved=true}
 if(drag.scale)drag.o.k=Math.max(.32,Math.min(4,drag.scale+((e.clientX-drag.x)*drag.dx+(e.clientY-drag.y)*drag.dy)*W/card.clientWidth/Math.hypot(drag.o.w/2+4,drag.o.h/2+4)));else{drag.o.x=x-drag.x;drag.o.y=y-drag.y}}
 render()
}
card.onpointercancel=card.onpointerup=e=>{
 touches.delete(e.pointerId)
 if(pinch&&touches.size<2){pinch=null;return}
 if(e.isPrimary&&drag){if(drag.o)select(drag.o);drag=null}}
$('undo').onclick=()=>{if(undo.length){[bg,items,wide]=undo.pop();layout();select(null)}}
$('draw').onclick=()=>{pen=!pen;select(null)}
$('photo').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 let url=URL.createObjectURL(f)
 try{let im=await loadImage(url),k=Math.min(1,1800/Math.max(im.width,im.height)),a=canvas(im.width*k,im.height*k);a.getContext('2d').drawImage(im,0,0,a.width,a.height);add({photo:a,x:W/2,y:H/2,r:-.045})}
 catch{tell('无法打开照片，请试试 JPG 或 PNG')}finally{URL.revokeObjectURL(url);e.target.value=''}
}
$('bg').onclick=()=>{Array.from($('papers').children).forEach((b,i)=>b.setAttribute('aria-pressed',bg===i));$('chooser').showModal()}
;['折纹纸','木板','雾蓝','炭黑','砂岩','薄荷','夜蓝','珊瑚','砂岩洞壁','灰岩','木色拼板','蓝黄拼板','紫绿拼板','红白拼板','青瓷岩壁','黑粉拼板'].forEach((s,i)=>{
 let b=button($('papers'),'',()=>{remember();bg=i;$('chooser').close();select(null)});b.style.backgroundPosition=(i%2*100)+'% '+(i>>1)*100+'%';b.title=b.ariaLabel=s;if(i>=8){b.style.backgroundImage="url("+(i<12?"crag":"panels")+".webp)";b.style.backgroundPosition=(i%2*100)+"% "+(i%4>>1)*100+"%";b.disabled=true}else if(i>=4){b.style.backgroundImage="url("+walls[i-4].toDataURL()+")";b.style.backgroundSize="cover"}
})
let currentTag
function openTags(o){
 currentTag=o;$('tagValue').value=o?o.text:''
 $('marks').style.display=o?'none':'flex'
 $('tagForm').querySelector('button').textContent=o?'保存':'加标签'
 $('signs').showModal();if(o)$('tagValue').focus()
}
$('mark').onclick=()=>openTags(null)
$('tagForm').onsubmit=e=>{
 e.preventDefault();let text=$('tagValue').value.trim();if(!text)return
 $('signs').close()
 if(currentTag){remember();currentTag.text=text;select(currentTag)}
 else {
  let y=H-46
  while(y>76&&items.some(o=>o.tag&&Math.abs(o.y-y)<40))y-=44
  add({tag:true,text,x:W/2,y,k:1,r:0,seed:0})
 }
 const half=sel.w*sel.k/2
 sel.x=Math.max(half,Math.min(W-half,sel.x));render()
}
for(let mark of ['START','左手','右手','起步脚','TOP','↗','V0','V1','V2','V3','V4','V5','V6','V7','V8'])button($('marks'),mark,()=>{add({mark});$('signs').close()})
for(let d of document.querySelectorAll('dialog'))d.onclick=e=>{if(e.target.hasAttribute('data-close')||e.target===d)d.close()}
async function png(){
 if(bg>=8&&!finishes[bg])throw Error('墙面尚未加载')
 if(items.some(o=>o.text))await document.fonts.ready

 render(true)
 let p=new Promise(resolve=>card.toBlob(resolve));render();return p
}
const info=s=>$('info').textContent=s
const panel=$('share')
let previewURL
panel.addEventListener('close',()=>{URL.revokeObjectURL(previewURL);$('preview').removeAttribute('src')})
$('send').onclick=async()=>{
 pen=false;select(null)
 try{
  await document.fonts.ready
  const blob=await png();if(!blob)throw Error()
  previewURL=URL.createObjectURL(blob);$('preview').src=previewURL
  info(items.some(o=>o.photo)?'照片只在本机处理，请使用图片分享。':'')
  panel.showModal()
 }catch{tell('墙面正在加载，请稍后重试')}
}
$('save').onclick=async()=>{
 let blob=await png().catch(()=>null);if(!blob)return info('墙面正在加载，请稍后重试');let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Shitou.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);info('已导出 '+card.width+' × '+card.height+' PNG')
}
$('copy').onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':png()})]);info('图片已复制')}catch{info('无法复制，请保存图片')}}
$('native').onclick=async()=>{
 try{let files=[new File([await png()],'Shitou.png',{type:'image/png'})]
 if(!navigator.canShare?.({files}))return $('save').click()
 await navigator.share({files})}catch(e){if(e.name!=='AbortError')info('分享失败，请保存图片')}
}
function cardLink(){
 if(items.some(o=>o.photo)){info('带照片的卡请直接分享图片，照片不会上传。');return}
 const hash=btoa(unescape(encodeURIComponent(JSON.stringify([bg,items,wide]))))
 if(hash.length>30000){info('画稿较大，请直接分享图片');return}
 return (location.protocol==='file:'?'https://ruiling-smartbear.github.io/shitou-cards/':location.href.split('#')[0])+'#'+hash
}
$('link').onclick=async()=>{
 const url=cardLink();if(!url)return
 try{await navigator.clipboard.writeText(url);info('已复制这张卡的链接')}
 catch{const box=document.createElement('input');box.readOnly=true;box.value=url;box.ariaLabel='贺卡链接';info('请手动复制 ');$('info').append(box);box.select()}
}
$('ig').onclick=async()=>{
 if(navigator.canShare?.({files:[new File(['x'],'Shitou.png',{type:'image/png'})]}))return $('native').click()
 await $('save').onclick()
 info('保存后，打开 ')
 const a=document.createElement('a');a.href='https://www.instagram.com/';a.target='_blank';a.rel='noopener';a.textContent='Instagram';a.style.cssText='padding:0;text-decoration:underline'
 $('info').append(a,' 上传图片')
}
for(const [id,base] of [['tw','https://twitter.com/intent/tweet?url='],['li','https://www.linkedin.com/sharing/share-offsite/?url=']]){
 $(id).onclick=()=>{
  const url=cardLink();if(!url)return
  if(url.length>2000)return info('链接较长，请保存图片后分享。')
  window.open(base+encodeURIComponent(url),'_blank','noopener,noreferrer')
 }
}
function restore(){
 if(items.length||!location.hash||location.hash.length>30001)return
 try{
 let [b,list,land]=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(1)))))
 if(Number.isInteger(b)&&b>=0&&b<16&&Array.isArray(list)&&list.every(o=>!o.photo&&[o.x,o.y,o.k,o.r].every(Number.isFinite)&&o.k>0&&o.k<=4&&(o.text||o.line||o.mark||o.path||(Number.isInteger(o.id)&&o.id>=0&&o.id<96)))){
 let seen=new Set()
 for(let o of list){if(o.path)seen.add(o.path)}
 if(seen.size>70)throw Error()
 wide=!!land;layout();bg=b;items=list;render()
 }
 }catch{items=[];bg=0;tell('链接不完整，已打开空白卡')}
}
async function init(){
 texture={width:0,height:0};render()
 loadImage('paper.webp').then(a=>{texture=a;render()}).catch(()=>tell('纸面未加载，暂用砂岩墙'))
 for(let font of ['brush','pen'])document.fonts.load('36px '+font).then(()=>render()).catch(()=>{})
 for(let [first,url] of [[8,'crag.webp'],[12,'panels.webp']]){
 loadImage(url).then(a=>{
 let w=a.width/2,h=a.height/2
 for(let i=0;i<4;i++){
 let c=canvas(w,h);c.getContext('2d').drawImage(a,i%2*w+3,(i>>1)*h+3,w-6,h-6,0,0,w,h)
 finishes[first+i]=c;$('papers').children[first+i].disabled=false
 }
 render()
 }).catch(()=>tell('部分墙面未加载，请检查网络'))
 }
 function sliceSheet(j,a){

 let w=a.width/4,h=a.height/3
 for(let i=0;i<12;i++){
 let c=canvas(w,h),p=c.getContext('2d')
 p.drawImage(a,i%4*w+1,Math.floor(i/4)*h+1,w-2,h-2,0,0,c.width,c.height)
 if(!j){let data=p.getImageData(0,0,c.width,c.height);for(let k=3;k<data.data.length;k+=4)if(data.data[k]<110)data.data[k]=0;p.putImageData(data,0,0)}
 rocks[j*12+i]=c
 }

 }
 const order=[1,6,3,0,2,5,4]
 const sequence=[1,6,7,3,0,2,5,4]
 const shapes=[
 'M-39 7Q-37-19-9-26L22-22Q38-20 39 4L23 24L-27 21Z',
 'M-38 2C-42-27-20-33 2-17C25-34 43-15 36 3Q31 21 0 28Q-29 21-38 2Z',
 'M-41 5Q-36-12-8-20L33-27Q44-16 34 5L12 20L-29 23Z',
 'M-35 9Q-46-10-21-16Q-16-34 3-24Q29-34 29-13Q45-8 35 9Q23 31 1 21Q-23 33-35 9Z',
 'M-36 18L-20-21L8-29L37 2L25 19L-4 25Z',
 'M-38-9Q-35-29-19-22Q3-6 24-23Q41-25 38-3C28 37-26 35-38-9Z',
 'M-40 5L-18-25L23-19L39 9L12 27L-20 21Z',
 'M-37 12C-45-10-21-30 5-26Q41-22 37-1Q36 14 14 13Q-12 33-37 12Z',
 'M-40 4Q-29-12-17-11L0-30L19-9L35-10L41 12L6 24L-29 19Z',
 'M-33-4Q-26-32 0-26Q31-21 33 1Q32 27 0 24Q-38 24-33-4Z',
 'M-41 1Q-36-23-16-15L14-24Q38-29 39-3L31 16L-21 23Z',
 'M-40 13L-25-9L-2-28L27-18L39 13L14 25L-17 20Z'
 ]
 shapes.forEach((path,i)=>{
  const c=canvas(360,360)
  c.getContext('2d').drawImage(rock({path,i,color:colors[i]}),0,43,360,274)
  rocks[84+i]=c
 })
 addGroup(7)
 await Promise.allSettled(order.map(async j=>{
  const a=await loadImage(tiny[j]);sliceSheet(j,a);addGroup(j)
 }))
 restore();render();decorate()
 setTimeout(enter,reduced?0:1950)
 async function upgrade(j){
  let a
  try{a=await loadImage('holds'+j+'.webp')}catch{return}
  let missing=!rocks[j*12];sliceSheet(j,a);if(missing)addGroup(j)
  if(items.some(o=>Math.floor(o.id/12)===j))render()
 }
 const upgradeAll=()=>order.forEach(upgrade)
 upgradeAll();window.addEventListener('online',upgradeAll)
 function advance(dx){
  const span=rail.scrollWidth/2
  if(span>rail.clientWidth)rail.scrollLeft=((rail.scrollLeft+dx)%span+span)%span
 }
 let glide=0
 for(const [key,dir] of [['prev',-1],['next',1]])$(key).onclick=()=>{
  const distance=dir*Math.round(rail.clientWidth*.78)
  if(reduced)advance(distance)
  else glide=distance
 }
 function addGroup(j){
 for(let repeat=0;repeat<2;repeat++)for(let n=0;n<12;n++){
 let id=j*12+n
 let suppress=0
 let b=button(rail,'',()=>{if(performance.now()>suppress)add({id})});b.ariaLabel='岩点 '+(id+1);b.style.order=repeat*96+n*sequence.length+sequence.indexOf(j)
 let c=canvas(150,150);c.getContext('2d').drawImage(rocks[id],0,0,150,150);b.append(c)
 let start,ghost
 b.onpointerdown=e=>{
  if(!e.isPrimary)return
  start=e.clientY;b.setPointerCapture(e.pointerId)
 }
 b.onpointermove=e=>{
  if(start==null||!e.isPrimary)return
  if(!ghost&&start-e.clientY>9){hold=false;
   ghost=new Image;ghost.src=c.toDataURL()
   ghost.style.cssText='position:fixed;pointer-events:none;width:64px;transform:translate(-50%,-50%);filter:drop-shadow(0 6px 4px #3226)'
   document.body.append(ghost)
  }
  if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
 }
 b.onpointerup=b.onpointercancel=e=>{
  start=null
  if(!ghost)return
  ghost.remove();ghost=null;suppress=performance.now()+350
  if(e.type==='pointerup'&&document.elementFromPoint(e.clientX,e.clientY)===card){
   let [x,y]=xy(e,card,W,H);swap=false;add({id,x,y})
  }
 }
 }
 }
 let last=performance.now(),offset=0,hold=false
 rail.onpointerdown=()=>{hold=true;glide=0;if(rail.scrollLeft<rail.clientWidth)rail.scrollLeft+=rail.scrollWidth/2}
 window.addEventListener('pointerup',()=>hold=false)
 window.addEventListener('pointercancel',()=>hold=false)
 rail.onwheel=e=>{
  if(e.ctrlKey)return
  e.preventDefault();glide=0
  advance((Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX)*(e.deltaMode===1?16:e.deltaMode===2?rail.clientWidth:1))
 }
 function tick(now){
  const dt=Math.max(0,Math.min(100,now-last));last=now
  if(!hold){
   const step=Math.abs(glide)<1?glide:glide*(1-Math.exp(-dt/82))
   glide-=step;offset+=dt*.033+step
   const pixels=Math.trunc(offset)
   if(pixels){advance(pixels);offset-=pixels}
  }
  requestAnimationFrame(tick)
 }
 if(!reduced)requestAnimationFrame(tick)
}
$('direct').onclick=async()=>{await $('copy').onclick();tell($('info').textContent)};init().catch(e=>{console.error(e);tell('素材加载失败，请刷新重试')})
