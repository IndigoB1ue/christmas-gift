const [pause,state,letter,sound,wave]=["pause","state","letter","sound","wave"].map(id=>document.getElementById(id))
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),model=new Image(),bg=document.createElement('canvas')
model.src='noel.webp'
const tau=Math.PI*2,{sin,cos,exp,min,max,random}=Math
let w,h,u,horizon,base,mid,dpr,portrait,t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let seed=73
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const lights=new Map()
function glow(g,x,y,r,color,opacity=1){
 if(!lights.has(color)){
  const l=document.createElement('canvas');l.width=l.height=128
  const a=l.getContext('2d'),f=a.createRadialGradient(64,64,0,64,64,64)
  for(let [p,o] of [[0,'ff'],[.14,'a0'],[.38,'46'],[.68,'16'],[1,'00']])f.addColorStop(p,color+o)
  a.fillStyle=f;a.fillRect(0,0,128,128);lights.set(color,l)
 }
 g.globalAlpha=min(1,max(0,opacity));g.drawImage(lights.get(color),x-r,y-r,2*r,2*r);g.globalAlpha=1
}
function star(g,x,y,r,alpha){
 g.globalAlpha=alpha;g.fillStyle='#fff9dd';g.beginPath()
 for(let i=0;i<8;i++){
  let d=i%2?.17:1
  g.lineTo(x+cos(i*tau/8)*r*d*.7,y+sin(i*tau/8)*r*d)
 }
 g.fill();g.globalAlpha=1
}
function gradient(g,y,z,colors){
 let f=g.createLinearGradient(0,y,0,z)
 for(const [p,col] of colors)f.addColorStop(p,col)
 g.fillStyle=f;g.fillRect(0,y,w,z-y)
}
function resize(){
 w=innerWidth;h=innerHeight;portrait=w<=h;dpr=min(devicePixelRatio,2,2300/w)
 c.width=bg.width=w*dpr;c.height=bg.height=h*dpr;c.style.width=w+'px';c.style.height=h+'px'
 ctx.setTransform(dpr,0,0,dpr,0,0)
 u=min(h*.128,w/(portrait?8.75:10.65));mid=w*.5-(portrait?.72*u:0)
 base=h*(portrait?.79:.837);horizon=min(h*.55,base-2.71*u)
 seed=94
 const a=bg.getContext('2d');a.setTransform(dpr,0,0,dpr,0,0)
 gradient(a,0,horizon,[[0,'#050d28'],[.35,'#102351'],[.68,'#28478b'],[.89,'#795e9a'],[1,'#e09aa8']])
 gradient(a,horizon-1,h,[[0,'#5965a2'],[.085,'#273c7a'],[.26,'#102855'],[.52,'#0c1a38'],[1,'#090f21']])
 a.globalCompositeOperation='lighter'
 for(let i=0;i<115;i++){
  let x=rand()*w,y=horizon*(.88-x*.91/w+rand()*.32)
  glow(a,x,y,rand()*h*.22,'#684bc4',rand()*.09)
 }
 for(let i=0;i<w*h/690;i++){
  let x=rand()*w,y=rand()*horizon,r=rand()**6*1.3+.36
  a.fillStyle='rgba(216,233,255,'+(.18+rand()*.7)+')'
  a.fillRect(x,y,r,r)
  if(r>1.4)glow(a,x,y,6,'#83b7ff',.46)
 }
 a.globalCompositeOperation='source-over'
 // Rocky coast, with a village on the headland
 for(let side of [1,-1]){
  a.save()
  if(side===-1){a.translate(w,0);a.scale(-1,1)}
  for(let j=0;j<3;j++){
   const len=w*(.34-.058*j+(side<0?.042:0)),yy=horizon+j*.009*h
   a.fillStyle=['#454577','#252e5e','#131f46'][j]
   a.beginPath();a.moveTo(0,yy)
   for(let x=0;x<len;x+=2){
    let dy=h*(1-x/len)*(.075-j*.017+.012*sin(x*.042+j*5)+.014*cos(x*.016+side*j)+rand()*.004)
    a.lineTo(x,yy-dy)
   }
   a.lineTo(len,yy);a.fill()
  }
  for(let i=0;i<130;i++){
   let x=rand()**1.4*w*.226,y=horizon+h*(rand()*.023-.012)*(1-x/(w*.23))
   a.fillStyle=rand()<.5?'#ffbd6f':'#ffefd3';a.fillRect(x,y,rand()*2+.3,1.25)
   glow(a,x,y,5,'#ff9448',.7)
   for(let j=0;j<8;j++){
    a.fillStyle='#ffad6155';a.fillRect(x+rand()*8-4,horizon+h*(.019+rand()**2*.054),rand()*5,rand())
   }
  }
  a.restore()
 }
 const lx=.125*w,ly=horizon-.016*h,k=min(.001*h,.001*w)
 a.save();a.translate(lx,ly);a.scale(k,k)
 a.fillStyle='#ceacaa';a.beginPath();a.moveTo(-8,0);a.lineTo(-4,-39);a.lineTo(4,-39);a.lineTo(8,0);a.fill()
 a.fillStyle='#512343';a.fillRect(-6,-25,12,7);a.fillRect(-8,-42,16,4);a.fillRect(-6,-52,12,3)
 a.fillStyle='#ffefab';a.fillRect(-4,-49,8,7);a.fillRect(-1,-33,2,4)
 glow(a,0,-46,34,'#ffac45',.92);star(a,0,-46,10,1);a.restore()
 draw()
}
const colors=['#ffb56b','#ff739d','#76ccff','#ffdb89','#cf95ff']
let shells=[]
function burst(x,y,size,color,start){
 let sparks=[]
 for(let i=0;i<152;i++){
  const angle=i*2.39996,vel=Math.sqrt(1-(i/152)**2)*(.83+.28*random())
  sparks.push([cos(angle)*vel,sin(angle)*vel,.74+random()*.53,random()])
 }
 shells.push({x,y,size,color,start,sparks})
}
const sequence=[
 [.545,.42,.202,0],[.292,.748,.103,2],[.836,.326,.132,1],[.658,.62,.099,4],
 [.46,.47,.205,1],[.2,.705,.105,3],[.727,.38,.185,2],[.55,.59,.135,3]
]
let count=0,next=-.68
function schedule(){
 while(next<=t+.72){
  let [x,y,s,col]=sequence[count%sequence.length]
  burst(x,y,s,colors[col],next)
  count++;next+=count%4===2?.32:.666
 }
 shells=shells.filter(f=>t-f.start<2.7).slice(-15)
}
function coords(f){
 return [w*f.x,f.exact?h*f.y:horizon*(portrait?.29+.61*f.y:f.y),f.size*min(h,w*(portrait?1.27:.84))]
}
function fire(f){
 let age=t-f.start,[x,y,r]=coords(f),color=f.color
 if(age<0){
  let ty=y+(horizon-y)*(age/.72)**2
  let trail=ctx.createLinearGradient(0,ty,0,ty+55)
  trail.addColorStop(0,'#ffe5ae');trail.addColorStop(1,'#ff805100')
  ctx.fillStyle=trail;ctx.fillRect(x,ty,1.4,55)
  glow(ctx,x,ty,10,'#ff9e56');glow(ctx,x,ty,4,'#fff9d0');return
 }
 let alpha=min(1,2.6-age),flash=exp(-age*4)
 glow(ctx,x,y,r*1.45,color,.155*alpha+flash*.51)
 glow(ctx,x,y,r*.47,color,flash)
 glow(ctx,x,y,10,'#fffdea',flash)
 for(let [vx,vy,life,b] of f.sparks){
  let a=age/life
  if(a>2.12)continue
  const p=1-exp(-2.44*a),xx=x+r*p*vx,yy=y+r*(p*vy+.125*a*a)
  const tail=min(a,.21+.41*b),opacity=min(1,(2.12-a)*.86)*(.77+.23*sin(a*10+74*b))
  ctx.strokeStyle=b>.83?'#ffdfb2':color
  ctx.lineWidth=.63+b*.89;ctx.beginPath()
  for(let i=0;i<=5;i++){
   let v=a-tail*i/5,d=1-exp(-2.44*v)
   ctx.lineTo(x+r*d*vx,y+r*(d*vy+.125*v*v))
  }
  ctx.globalAlpha=opacity*(.34+b*.42);ctx.stroke()
  glow(ctx,xx,yy,4+b*4,color,opacity*.9)
  ctx.globalAlpha=opacity;ctx.fillStyle=b>.3?'#ffedce':color
  ctx.fillRect(xx-.83,yy-.83,1.75,1.75)
  for(let i=0;i<4;i++){
   let v=a-(tail+.18)*((i+b)/4),d=1-exp(-2.44*v)
   if(v<0)continue
   ctx.globalAlpha=opacity*(.52+.47*sin(17*t+b*51+i*34))
   ctx.fillRect(x+r*d*vx+2*sin(b*677+i),y+r*(d*vy+.132*v*v),1.25,1.25)
  }
 }
 ctx.globalAlpha=1
}
function ocean(){
 seed=39
 let depth=base-horizon
 for(let i=0;i<2250;i++){
  let x=rand()*w,v=rand()**1.7,y=horizon+v*depth
  ctx.fillStyle=i%3?'#86bfff':'#040929'
  ctx.globalAlpha=(.035+.16*rand())*(.62+.38*sin(x*2+t*2))
  ctx.fillRect(x+sin(y*12+t)*4,y,rand()*w*.022*(.34+2*v),.35+v*1.6)
 }
 ctx.globalCompositeOperation='lighter'
 for(let f of shells){
  let age=t-f.start
  if(age<0)continue
  let [x,y,r]=coords(f),strength=min(1,(2.6-age)*.68)
  ctx.save();ctx.translate(x,horizon+depth*.13);ctx.scale(.82,1.64)
  glow(ctx,0,0,r*1.05,f.color,.21*strength)
  ctx.restore()
  ctx.fillStyle=f.color
  for(let i=0;i<440;i++){
   let d=rand()**1.35,offset=(rand()+rand()+rand()-1.5)*(.44+d)*r
   ctx.globalAlpha=max(0,strength*(.08+.56*rand())*(.52+.48*cos(i*87+t*3))*(1-d))
   ctx.fillRect(x+offset+sin(i+t)*4,horizon+d*depth,1+rand()*(6+24*d),.6+d*2)
  }
 }
 ctx.globalAlpha=1
}
function draw(){
 schedule()
 ctx.drawImage(bg,0,0,w,h)
 seed=15
 for(let i=0;i<46;i++)star(ctx,rand()*w,rand()*horizon,1+rand()*5,.54+.41*sin(i+2*t))
 ctx.globalCompositeOperation='lighter'
 for(let f of shells)fire(f)
 ctx.globalCompositeOperation='source-over'
 ocean()
 ctx.globalCompositeOperation='source-over'
 const unit=u*(1+.005*sin(t*.48)),x=mid+sin(t*.33)*u*.031
 if(model.naturalWidth){
  const left=x-8*unit,top=base-(4+2.4*cos(.205))*unit,right=left+16*unit,bottom=top+8*unit
  ctx.drawImage(model,left,top,16*unit,8*unit)
  if(left>0)ctx.drawImage(model,0,0,30,model.height,0,top,left+1,8*unit)
  if(right<w)ctx.drawImage(model,model.width-30,0,30,model.height,right-1,top,w-right+1,8*unit)
  if(bottom<h)ctx.drawImage(model,0,model.height-9,model.width,9,left,bottom-1,16*unit,h-bottom+1)
 }
 ctx.globalCompositeOperation='lighter'
 function lamp(dx,dy,dz,rad,alpha){
  glow(ctx,x+dx*unit,base-(dz*.979+dy*.204)*unit,rad*unit,'#ff9a30',alpha)
 }
 lamp(3.56,.35,4.585,.83,.65+.12*sin(t*2))
 for(let [dx,dy,k] of [[-2.58,-.41,1],[-3.17,-.19,.64],[2.25,-.96,.64]])lamp(dx,dy,k*.38,.77*k,.52+.03*cos(t*9))
 for(let j=0;j<6;j++){
  let z=.63+j*.57,r=1.36-j*.176
  for(let i=32;i<64;i+=2){
   let a=i*tau/64,d=.25+.122*sin(4*a+j*1.45),rr=r*(1-d/(1.45-j*.062))+.183
   lamp(3.56+rr*cos(a),.35+rr*sin(a),z+d,.17,.47+.31*cos(i*9+j+t*2))
  }
 }
 ctx.globalCompositeOperation='source-over'
 gradient(ctx,base-.015*h,h,[[0,'#060c2200'],[1,'#02081bd9']])
 seed=209
 for(let i=0;i<w*h/5600+40;i++){
  let v=rand()**3,px=(rand()*w+sin(i+t*.52)*16+t*(3+v*5))%w,py=(rand()*h+t*(9+22*v))%h
  ctx.globalAlpha=(.34+rand()*.56)*(.82+.18*sin(t+i))
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px,py,.48+v*1.61,0,tau);ctx.fill()
  if(v>.82)glow(ctx,px,py,6,'#c1e2ff',.57)
 }
 ctx.globalAlpha=1
}
let last=0
function frame(now){
 if(!paused&&now-last>1000/45){
  t+=min(.085,(now-last)/1000);last=now;draw()
 }
 requestAnimationFrame(frame)
}
function label(button,str){button.title=str;button.setAttribute('aria-label',str)}
function playback(){
 label(pause,paused?'继续动画':'暂停动画')
 state.setAttribute('d',paused?'M7 5 18 12 7 19Z':'M8 5v14M16 5v14')
}
pause.onclick=()=>{paused=!paused;playback()}
function launch(x,y){
 burst(x/w,min(y,horizon*.88)/h,.16+random()*.06,colors[Math.floor(random()*colors.length)],t-.02)
 shells.at(-1).exact=true
 if(paused){paused=false;playback()}
}
c.onclick=e=>launch(e.clientX,e.clientY)
c.onkeydown=e=>{if(e.key===' '||e.key==='Enter')launch(w*(.22+random()*.56),horizon*.53)}
const gift=document.getElementById('gift'),cover=document.getElementById('cover')
const main=document.querySelector('main'),inside=document.querySelector('.inlay'),reveal=document.getElementById('reveal')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
cover.onclick=()=>{
 gift.classList.add('open')
 if(firstOpen){firstOpen=false;startMusic()}
 cover.inert=true
 inside.inert=false
 document.querySelector('.message').focus({preventScroll:true})
}
let hideGift
function showSea(){
 if(gift.hidden||gift.classList.contains('leaving'))return
 c.tabIndex=0
 main.inert=false
 gift.classList.add('leaving')
 gift.inert=true
 c.focus({preventScroll:true})
 if(!paused)burst(.55,.42,.2,colors[0],t+.26)
 hideGift=setTimeout(()=>{gift.hidden=true},reduced.matches?0:680)
}
reveal.onclick=showSea
letter.onclick=()=>{
 clearTimeout(hideGift)
 c.tabIndex=-1
 main.inert=true
 gift.hidden=false
 gift.inert=false
 gift.classList.remove('open','leaving')
 inside.inert=true
 cover.inert=false
 cover.focus({preventScroll:true})
}
gift.addEventListener('keydown',e=>{if(e.key==='Escape')showSea()})
const carol=document.getElementById('carol')
const cardSound=document.getElementById('cardSound'),cardWave=document.getElementById('cardWave')
let firstOpen=true
carol.volume=.52
function musicState(){
 const playing=!carol.paused
 for(const [btn,icon] of [[sound,wave],[cardSound,cardWave]]){
  label(btn,(playing?'暂停':'播放')+'《O Christmas Tree》')
  btn.setAttribute('aria-pressed',String(playing))
  icon.setAttribute('d',playing?'M15 8q4 4 0 8m3-11q7 7 0 14':'m16 10 5 5m0-5-5 5')
 }
}
function startMusic(){
 carol.play().catch(musicState)
}
carol.addEventListener('play',musicState)
carol.addEventListener('pause',musicState)
sound.onclick=cardSound.onclick=()=>{if(carol.paused)startMusic();else carol.pause()}
musicState()
model.onload=draw
window.addEventListener('resize',resize)
resize();playback();requestAnimationFrame(frame)
