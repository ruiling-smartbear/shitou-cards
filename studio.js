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
let items=[],bg=0,sel=null,pen=false,ink=dark,drag,editing,pause=0,swap=false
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
const icons=['M2 5H22V19H2ZM6 9H18M6 9L9 12M18 9L15 12','M3 6L14 3L21 7L10 10ZM3 11L10 15L21 12M3 16L10 20L21 17','M3 13Q5 3 13 4T21 14Q19 22 8 20Q2 19 3 13ZM10 12A2 2 0 1 0 14 12A2 2 0 1 0 10 12','M4 15L16 3L21 8L9 20L3 21ZM13 6L18 11','M3 4H21V20H3ZM3 17L10 10L15 15L18 12L21 15M16 8h.5','M12 2V22M3 5H18L21 8L18 11H3ZM12 15H5L2 18L5 21H12','M4 10H15Q21 10 21 16Q21 20 15 20H11M9 4L3 10L9 16','M8 8H20V21H8ZM4 16H3V3H15V4','M4 11V21H20V11M12 15V2M6 8L12 2L18 8']
document.querySelectorAll('nav button').forEach((b,i)=>{b.title=b.ariaLabel=b.textContent;b.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'})
function decorate(){
 let n=innerWidth<600?5:9
 for(let j=0;j<6;j++)for(let i=0;i<n;i++){
 if(j>=2&&j<=3&&i>0&&i<n-1)continue
 let img=new Image;img.src=rocks[12+(i+j*5)%12].toDataURL();img.style.cssText='left:'+((i+.5)*100/n)+'%;top:'+((j+.5)*16.66)+'%;transform:translate(-50%,-50%) rotate('+(i*35+j*75)+'deg)'
 $('intro')?.append(img)}
}
function enter(){let a=$('intro');if(a){a.style.opacity=0;a.style.pointerEvents='none';setTimeout(()=>a.remove(),450)}}
$('intro').onclick=enter;setTimeout(enter,matchMedia('(prefers-reduced-motion: reduce)').matches?0:1800)

let texture
function render(clean=false){
 if(!texture)return
 g.setTransform(3,0,0,3,0,0)
 let w=texture.width/2,h=texture.height/2
 if(bg>=4||!texture.width){g.save();if(wide){g.translate(W,0);g.rotate(Math.PI/2)}g.drawImage(walls[Math.max(0,bg-4)],0,0,480,600);g.restore()}
 else {g.save();if(wide){g.translate(W,0);g.rotate(Math.PI/2)}g.drawImage(texture,w*(bg%2)+3,h*(bg>>1)+3,w-6,h-6,0,0,480,600);g.restore()}
 for(const o of items)at(o.x,o.y,o.r,o.k,()=>{
  let w=90,h=90
  if(o.line){
   g.lineWidth=3;g.lineJoin=g.lineCap='round';g.strokeStyle=o.color;g.beginPath()
   for(let p of o.line)g.lineTo(...p)
   g.stroke();return
  }
  if(o.text){
   const rows=o.text.split('\n').flatMap(s=>s.match(/.{1,12}/gu)||[''])
   let n=Math.max(...rows.map(s=>Array.from(s).length)),size=Math.min(39,410/n,470/rows.length/1.22)
   w=n*size;h=rows.length*size*1.22
   g.font=size+'px pen,brush,sans-serif';g.textBaseline='middle';g.textAlign='center'
   rows.forEach((s,j)=>{
    let letters=Array.from(s),widths=letters.map(c=>Math.min(size,g.measureText(c).width+1)),x=-widths.reduce((a,b)=>a+b,0)/2
    letters.forEach((c,i)=>{
     let col=(o.seed+i+2*j)%6
     g.fillStyle=[3,6].includes(bg)?['#ff8262','#69dfff','#ffda46','#89fc99','#d3aaff','#ff86c7'][col]:palette[col]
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
  if(!clean&&sel===o){g.strokeStyle=bg===3?'white':'#344a42a8';g.lineWidth=1/o.k;g.setLineDash([4,4]);g.strokeRect(-w/2-4,-h/2-4,w+8,h+8);g.setLineDash([]);at(w/2+4,h/2+4,0,1/o.k,()=>{dot(0,0,11,11,'white');dot(0,0,9,9,dark);fill('M-4 4L4 -4M-4 0V4H0M4 0V-4H0',null,'white',1.5)})}
 })
}
function select(o){
 sel=o;swap=false;tools.replaceChildren();tools.hidden=!o&&!pen
 $('draw').classList.toggle('on',pen)
 card.style.cursor=pen?'crosshair':o?'move':'text'
 const tool=(s,f)=>button(tools,s,f)
 tell(pen?'在纸上画画 · 再点涂鸦退出':o?'拖动调整位置 · 点空白处放好':'')
 if(pen){
  for(const color of [dark,...colors.slice(0,5),'#fff']){
   let b=tool('',()=>{ink=color;select(null)});b.style.cssText='background:'+color+';padding:12px;margin:4px;outline:'+(ink===color?'2px solid #735':'none');b.ariaLabel='笔色 '+color
  }
  tool('完成',()=>{pen=false;select(null)})
 }else if(o){
  const change=f=>{remember();f();render()}
  if(o.text){tool('改字',()=>write(o));tool('换色',()=>change(()=>o.seed++))}
  if(o.id!=null||o.path)tool('换石头',()=>{swap=true;tell('从滚动机挑一颗，原位替换')})
  tool('−',()=>change(()=>o.k=Math.max(.32,o.k/1.17)));tool('＋',()=>change(()=>o.k=Math.min(4,o.k*1.17)))
  tool('旋转',()=>change(()=>o.r+=Math.PI/12))
  tool('删除',()=>{remember();items.splice(items.indexOf(o),1);select(null)})
  tool('完成',()=>select(null))
 }
 if(o)tools.style.bottom=o.y>H-110?'auto':'5px'
 else tools.style.bottom='5px'
 tools.style.top=o&&o.y>H-110?'5px':'auto'
 render()
}
function add(data){
 remember();pen=false
 let i=items.length,o={x:90+i*127%300,y:105+i*97%360,k:1,r:0,...data}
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
card.onpointerdown=e=>{
 if(!e.isPrimary)return
 let [x,y]=xy(e,card,W,H);card.setPointerCapture(e.pointerId)
 if(pen){remember();let line=[[x,y],[x+.1,y]];items.push({line,x:0,y:0,k:1,r:0,color:ink});drag={line};render();return}
 if(sel){let a=sel,u=(a.w/2+4)*a.k,v=(a.h/2+4)*a.k,c=Math.cos(a.r),s=Math.sin(a.r)
 if(Math.hypot(x-a.x-u*c+v*s,y-a.y-u*s-v*c)<22){drag={o:a,scale:a.k/Math.hypot(u,v)};return}}
 let o=items.findLast(a=>{
  let c=Math.cos(a.r),s=Math.sin(a.r),u=x-a.x,v=y-a.y
  return Math.abs(u*c+v*s)<a.w*a.k/2+5&&Math.abs(v*c-u*s)<a.h*a.k/2+5
 })
 if(!o){if(sel)select(null);else write({x,y});return}
 select(o);drag={o,x:x-o.x,y:y-o.y}
}
card.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 let [x,y]=xy(e,card,W,H)
 if(drag.line)drag.line.push([x,y])
 else{if(!drag.moved){remember();drag.moved=true}
 if(drag.scale)drag.o.k=Math.max(.32,Math.min(4,drag.scale*Math.hypot(x-drag.o.x,y-drag.o.y)));else{drag.o.x=x-drag.x;drag.o.y=y-drag.y}}
 render()
}
card.onpointercancel=card.onpointerup=e=>{if(e.isPrimary&&drag){if(drag.o)select(drag.o);drag=null}}
$('undo').onclick=()=>{if(undo.length){[bg,items,wide]=undo.pop();layout();select(null)}}
$('draw').onclick=()=>{pen=!pen;select(null)}
$('photo').onclick=()=>$('file').click()
$('file').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 let url=URL.createObjectURL(f)
 try{let im=await loadImage(url),k=Math.min(1,1800/Math.max(im.width,im.height)),a=canvas(im.width*k,im.height*k);a.getContext('2d').drawImage(im,0,0,a.width,a.height);add({photo:a,x:W/2,y:H/2,r:-.045})}
 catch{tell('无法打开照片，请试试 JPG 或 PNG')}finally{URL.revokeObjectURL(url);e.target.value=''}
}
$('bg').onclick=()=>$('chooser').showModal()
;['折纹纸','木板','雾蓝','炭黑','砂岩','薄荷','夜蓝','珊瑚'].forEach((s,i)=>{
 let b=button($('papers'),'',()=>{remember();bg=i;$('chooser').close();select(null)});b.style.backgroundPosition=(i%2*100)+'% '+(i>>1)*100+'%';b.title=b.ariaLabel=b.textContent=s;if(i>=4){b.style.backgroundImage="url("+walls[i-4].toDataURL()+")";b.style.backgroundSize="cover"}
})
$('mark').onclick=()=>$('signs').showModal()
for(let mark of ['START','左手','右手','起步脚','TOP','↗','V0','V1','V2','V3','V4','V5','V6','V7','V8'])button($('marks'),mark,()=>{add({mark});$('signs').close()})
for(let d of document.querySelectorAll('dialog'))d.onclick=e=>{if(e.target.hasAttribute('data-close')||e.target===d)d.close()}
function png(){
 render(true)
 let p=new Promise(resolve=>card.toBlob(resolve));render();return p
}
const info=s=>$('info').textContent=s
$('send').onclick=async()=>{pen=false;select(null);await document.fonts.ready;$('share').showModal();info('点复制图片，再粘贴到聊天里。照片只在本机处理。')}
$('save').onclick=async()=>{
 let a=document.createElement('a');a.href=URL.createObjectURL(await png());a.download='Shitou.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);info('已导出 '+card.width+' × '+card.height+' PNG')
}
$('copy').onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':png()})]);info('图片已复制')}catch{info('无法复制，请保存图片')}}
$('native').onclick=async()=>{
 try{let files=[new File([await png()],'Shitou.png',{type:'image/png'})]
 if(!navigator.canShare?.({files}))return $('save').click()
 await navigator.share({files})}catch(e){if(e.name!=='AbortError')info('分享失败，请保存图片')}
}
$('link').onclick=async()=>{
 if(items.some(o=>o.photo))return info('带照片的卡请直接分享图片，照片不会上传。')
 let hash=btoa(unescape(encodeURIComponent(JSON.stringify([bg,items,wide]))))
 if(hash.length>30000)return info('画稿较大，请直接分享图片')
 try{await navigator.clipboard.writeText((location.protocol==='file:'?'https://ruiling-smartbear.github.io/shitou-cards/':location.href.split('#')[0])+'#'+hash);info('已复制这张卡的链接')}catch{info('复制失败，请允许访问剪贴板')}
}
function restore(){
 if(items.length||!location.hash||location.hash.length>30001)return
 try{
 let [b,list,land]=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(1)))))
 if([0,1,2,3,4,5,6,7].includes(b)&&Array.isArray(list)&&list.every(o=>!o.photo&&[o.x,o.y,o.k,o.r].every(Number.isFinite)&&o.k>0&&o.k<=4&&(o.text||o.line||o.mark||o.path||(Number.isInteger(o.id)&&o.id>=0&&o.id<84)))){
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
 async function group(j){
 if(rocks[j*12])return

 let a
 let url='holds'+j+'.webp'
 try{a=await loadImage(url)}catch{try{a=await loadImage(url+'?retry')}catch{return}}
 let w=a.width/4,h=a.height/3
 for(let i=0;i<12;i++){
 let c=canvas(w,h),p=c.getContext('2d')
 p.drawImage(a,i%4*w+1,Math.floor(i/4)*h+1,w-2,h-2,0,0,c.width,c.height)
 if(!j){let data=p.getImageData(0,0,c.width,c.height);for(let k=3;k<data.data.length;k+=4)if(data.data[k]<110)data.data[k]=0;p.putImageData(data,0,0)}
 rocks[j*12+i]=c
 }
 if(j===1&&$('intro'))decorate();render()
 addGroup(j)
 }
 const jobs=[1,6,3,0,2,5,4].map(group)
 await Promise.allSettled(jobs)
 restore();render()
 if(rocks.filter(Boolean).length<84){
 let retry=button(rail,'重试加载',async()=>{retry.disabled=true;await Promise.allSettled(Array.from({length:7},(_,i)=>group(i)));retry.disabled=false;if(rocks.filter(Boolean).length===84)retry.remove();render()});retry.style.order=-1
 
}
 function addGroup(j){
 for(let repeat=0;repeat<2;repeat++)for(let n=0;n<12;n++){
 let id=j*12+n
 let suppress=0
 let b=button(rail,'',()=>{if(performance.now()>suppress)add({id})});b.ariaLabel='岩点 '+(id+1);b.style.order=repeat*84+n*7+[1,6,3,0,2,5,4].indexOf(j)
 let c=canvas(150,150);c.getContext('2d').drawImage(rocks[id],0,0,150,150);b.append(c)
 let start,ghost
 b.onpointerdown=e=>{
  if(!e.isPrimary)return
  start=e.clientY;b.setPointerCapture(e.pointerId)
 }
 b.onpointermove=e=>{
  if(start==null||!e.isPrimary)return
  if(!ghost&&start-e.clientY>9){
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
 rail.onpointerenter=rail.onwheel=()=>pause=performance.now()+3500
 rail.onpointerdown=()=>hold=true
 window.addEventListener('pointerup',()=>hold=false)
 window.addEventListener('pointercancel',()=>hold=false)
 rail.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();rail.scrollLeft+=e.deltaY}}
 function tick(now){
 if(now>pause&&!hold&&!document.querySelector('dialog[open]')&&!rail.matches(':hover')&&!drag){
 offset+=Math.min(50,now-last)*.023
 if(offset>=1){rail.scrollLeft+=Math.floor(offset);offset%=1}
 if(rail.scrollWidth>rail.clientWidth&&rail.scrollLeft>=rail.scrollWidth/2)rail.scrollLeft-=rail.scrollWidth/2
 }
 last=now;requestAnimationFrame(tick)
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(tick)
}
$('direct').onclick=async()=>{await $('copy').onclick();tell($('info').textContent)};init().catch(e=>{console.error(e);tell('素材加载失败，请刷新重试')})
