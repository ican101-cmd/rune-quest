const wishes=['說好的那顆星，你摘到了！','這一刻，慢慢呼吸。','整座森林都在歡呼！','這次的結局，滿分！','你把火種帶到了塔頂。','再大的浪也攔不住你。','漂亮！再來一場吧！','我看見你每一次練習。','展翅吧，新王！','第十枚徽章，屬於你。']
export function play(box,record,player){
 const {id,name,wins,correct}=record
 loadTop(id);loadTop(rivalAt(100).i);loadSpirit(id)
 box.innerHTML=`<style>
 #laurel{padding:0;width:min(96vw,65dvh,570px);max-width:96vw;max-height:98dvh;background:#040c22;color:white;border:1px solid #bb9454;border-radius:20px;overflow:hidden;margin:auto}
 #laurel::backdrop{background:#010516f5}
 #laurel .film{position:relative;aspect-ratio:720/920;overflow:hidden}
 #laurel canvas{width:100%;height:100%;position:absolute;inset:0}
 #laurel .cast>*{position:absolute;transform:translate(-50%,-50%);margin:0;border-radius:50%;border:2px solid #ffdf8c;box-shadow:0 0 20px #ffce674d;display:none}
 #laurel footer{position:static;display:flex;align-items:center;gap:8px;padding:8px;background:#101f3b}
 #laurel button{margin:0;width:auto;flex:none;font-size:15px;padding:10px}
 #laurel progress{min-width:0;flex:1;margin:0;accent-color:gold}
 </style><div class="film"><canvas width="720" height="920"></canvas><div class="cast">${guards.map((_,i)=>portrait(i)).join('')+face(player)}</div></div><footer><button>暫停</button><progress aria-label="結局進度" max="60"></progress><button>跳過</button></footer>`
 const g=box.querySelector('canvas').getContext('2d'),actors=box.querySelector('.cast').children
 const [pause,exit]=box.querySelectorAll('button'),bar=box.querySelector('progress')
 let time=0,prev=performance.now(),paused=false,shot='',lastBang=-1
 pause.onclick=()=>{paused=!paused;pause.textContent=paused?'繼續':'暫停';prev=performance.now()}
 exit.onclick=()=>box.close()
 const gold='#ffdb78',blue='#78edff',tau=Math.PI*2
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
 function word(str,y,size=36,col='white',x=360,max=656){
  g.font='900 '+size+'px system-ui';g.fillStyle=col;g.textAlign='center';g.fillText(str,x,y,max)
 }
 function actor(i,x,y,w){
  const el=actors[i];Object.assign(el.style,{display:'block',left:x/7.2+'%',top:y/9.2+'%',width:w/7.2+'%'})
 }
 function glow(x,y,r,c){
  const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,'transparent')
  g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function line(x,y,a,b,c,w=2){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
 }
 function top(i,x,y,r,angle,side=0){
  const old=C;C=g;g.save()
  try{topDraw(i,x,y,r,angle,0,.84,0,-1,side)}finally{g.restore();C=old}
 }
 function title(a,b){word(a,770,39,gold);word(b,839,34)}
 function sky(t){
  g.fillStyle='#040a20';g.fillRect(0,0,720,920);glow(360,375,520,t>42?'#775033':'#18488b')
  for(let j=0;j<112;j++){
   const x=(j*331)%720,y=(j*j*23+37*j+(reduced?0:t*9))%720
   g.fillStyle=j%3?'#ffffffad':gold;g.fillRect(x,y,2+j%3,2+j%3)
  }
 }
 function tower(u){
  const h=Math.round(100*ease(u)),base=680+11*h
  for(let i=0;i<=100;i++){
   const y=base-i*15,w=178-i*.95
   if(y>715||y<0)continue
   g.fillStyle=i<=h?'#1267a4':'#132541';g.fillRect(360-w,y,2*w,14)
   line(360-w,y,360+w,y,i%10?'#3787ae':gold,i%10?1:5)
   if(i%10===0){
    word(i+' F',y+7,23,gold,597)
    for(const sign of [-1,1])line(360+w*sign,y,360-(w+10)*sign,y+150,'#a7efff',8)
   }
  }
  const y=base-1500
  glow(360,y,130,'#ffd477');word('✦',y+22,78,gold)
  g.fillStyle='#040c22';g.fillRect(0,720,720,200)
  title(h+' F　／　100 F','每一盞燈，都是和你交手過的朋友。')
 }
 function fireworks(t){
  if(!reduced&&Math.floor(t*2)!==lastBang){
   lastBang=Math.floor(t*2);sound(640,50,.48,.13,'air');sound(110,38,.24,.09)
  }
  for(let j=0;j<5;j++){
   const u=reduced?.67:(t*.72+j*.2)%1,x=[116,625,215,470,350][j],y=[305,265,132,125,380][j]
   g.globalAlpha=1-u*u
   for(let i=0;i<32;i++){
    const a=tau*i/32,r=(i%2?152:105)*Math.sqrt(u),dx=r*Math.cos(a),dy=r*Math.sin(a)
    line(x+dx*.83,y+dy*.83+60*u*u,x+dx,y+dy+60*u*u,[gold,blue,'#ff96bd'][j%3],3)
   }
  }
  g.globalAlpha=1
 }
 function draw(t){
  sky(t)
  for(const el of actors)el.style.display='none'
  const part=[5,12,22,32,42,50,60].findIndex(x=>t<x)
  if(shot!==part){
   shot=part
   if(part===4)sound(150,900,1,.19,'air')
   if(part===5){for(let j=0;j<7;j++)sound(380+j*74,800+j*120,1.7,.048,'air',j*.24);sound(95,32,.9,.3);sound(410,1500,3,.15,'air')}
  }
  word('X   /   100      ✦      王者誕生',62,26,gold)
  if(t<5){
   const u=reduced?1:ease(t/4)
   for(let i=1;i<=5;i++){g.strokeStyle='#47c8ff77';g.beginPath();g.ellipse(360,422,i*79,i*46,0,0,tau);g.stroke()}
   top(rivalAt(100).i,534,382,104,38*u,1);top(id,220,455,144,reduced?0:t*4)
   title('最後一聲碰撞，迴盪在塔頂。',t<2?'……':'曜皇的陀螺停了。')
  }else if(t<12){
   actor(9,360,375,385)
   title('曜皇',t<8.5?'「還記得第一場的約定嗎？」':'「抬頭看。那顆星，現在是你的了。」')
  }else if(t<22){
   const k=Math.min(9,Math.floor(t-12))
   for(let i=0;i<10;i++)if(i!==k)actor(i,90+i%5*135,i<5?155:629,i<k?92:68)
   actor(k,360,395,300)
   word(guards[k][0],770,46,guards[k][2]);word(wishes[k],839,36)
  }else if(t<32)tower(reduced?Math.floor(t-22)/9:(t-22)/9)
  else if(t<42){
   const u=reduced?1:ease((t-32)/4),v=reduced?1:ease((t-35)/2.5)
   glow(360,245,300,'#f4ad40')
   if(v){g.save();g.globalCompositeOperation='screen';spiritPortrait(g,id,360,233,340*v,true);g.restore()}
   actor(10,256,552,258)
   const y=571-208*u
   line(332,622,485,y+68,'#091634',83);line(332,622,485,y+68,tones[player],63)
   g.fillStyle='#ffe0b8';g.beginPath();g.ellipse(485,y+74,72,40,-.23,0,tau);g.fill()
   top(id,485,y,110,reduced?0:t*2)
   title(name+'　✦　'+models[id][0],t<37?'「烈翔，你看！我到塔頂了！」':'「這一次，我們一起發光！」')
  }else if(t<50){
   fireworks(t);actor(10,360,429,302)
   word('♛',reduced?262:125+137*ease((t-42)/2),139,gold)
   title('世界冠軍　·　'+name,'第十枚徽章　✦　星光加冕')
  }else{
   actor(10,220,260,190);top(id,499,262,123,reduced?0:t*.7)
   word(name+'　×　'+models[id][0],461,41,gold)
   word('100 層制霸　／　10 枚徽章',539,35,blue)
   word('累計 '+wins+' 勝　·　答對 '+correct+' 題',602,31)
   word('真正讓你成為冠軍的，',736,36,gold)
   word('是每一次答錯後，',794,36)
   word('仍然願意再試一次的勇氣。',852,36)
  }
 }
 function frame(now){
  if(!box.open)return
  if(paused||document.hidden){prev=now}
  else if(now-prev>=33){
   time+=Math.min(120,now-prev)/1000;prev=now
   if(time>=60){box.close();return}
   bar.value=time;draw(time)
  }
  requestAnimationFrame(frame)
 }
 draw(0);requestAnimationFrame(frame)
}
