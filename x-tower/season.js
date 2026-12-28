const style=document.createElement('style')
style.textContent=`
#w2{--tone:#71f5ff;text-align:center;display:grid;gap:11px;color:white}
#w2 *{min-width:0}#w2 h2,#w2 p{margin:0}#w2 h2{font-size:clamp(21px,5vw,32px)}
#w2 b{color:var(--tone)}#w2 small{display:block;font-size:14px;color:#cadcf7}
#w2 .split{display:flex;justify-content:space-between;gap:7px;align-items:center}
#w2 button{margin:0;padding:11px 7px;font-size:16px;line-height:1.3}
#w2 .tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#w2 .atlas{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);aspect-ratio:4/5;background:center/cover url(worlds.webp);border-radius:16px;overflow:hidden;box-shadow:0 0 0 1px #65ceff66}
#w2 .atlas button{align-self:stretch;display:flex;align-items:center;justify-content:end;flex-direction:column;gap:1px;background:none;border:none;box-shadow:none;font-size:clamp(13px,3.9vw,18px);padding:2px;opacity:1}
#w2 .atlas strong{background:#02081edb;padding:4px;border:1px solid var(--tone);border-radius:8px;font-size:inherit;color:white}
#w2 .atlas button:disabled{background:#020624a6}
#w2 .atlas small{font-size:12px;color:#ffdf71}
#w2 .hero{display:block;background-image:url(rivals.webp);background-size:500% 300%;width:82px;aspect-ratio:1;border:2px solid var(--tone);border-radius:15%;flex:none}
#w2 .chapter{position:relative;background-image:linear-gradient(#03082033,#030820ef),url(worlds.webp);background-size:300% 300%;border-radius:16px;padding:14px;overflow:hidden;border:1px solid var(--tone)}
#w2 .chapter .hero,#w2 .chapter .guard,#w2 .chapter .face{display:block;width:min(60%,32vh);border-radius:50%;margin:14px auto;box-shadow:0 0 26px var(--tone);border:3px solid var(--tone)}
#w2 .chapter p{min-height:4em;font-size:19px;line-height:1.6;color:white;text-shadow:0 2px 4px black}
#w2 .chapter h2{color:#ffe086;margin-bottom:12px}
#w2 .chapter:before{content:"✦　·　✧　　 ✦　　✦　　 ✧";position:absolute;left:0;top:15%;width:100%;color:#ffeea2;pointer-events:none;text-shadow:0 0 9px gold}
#w2 .stages{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
#w2 .done{color:#74ffcb;background:#0a443f}
#w2 .chosen{border-color:gold;box-shadow:inset 0 0 12px #ffda5040;color:gold}
#w2 .lineup{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
#w2 .lineup button{font-size:14px}
#w2 select{width:100%;border:1px solid #4977a9;color:white;background:#0d1b34;padding:10px;border-radius:10px;font-size:16px}
#w2 .unit{background:#08162ce8;padding:6px;border-radius:13px;border:1px solid #42628a}
#w2 .thumb{display:block;width:clamp(45px,7svh,72px);height:clamp(45px,7svh,72px);margin:auto;background-size:contain;background-repeat:no-repeat}
#w2 .equation{font-size:clamp(23px,6vw,36px);color:#ffe479;padding:24px 0;font-weight:900}
#w2 .ans button{min-height:58px;font-size:23px}
#w2 canvas{display:block;width:100%;height:auto;border-radius:18px;border:1px solid var(--tone)}
#w2 progress{width:100%;margin:4px 0}
#w2 .recap{color:#ffcf80}
#w2 .showcase{position:fixed;inset:0;z-index:300;background:radial-gradient(ellipse at center,#7e441f,#0d0826 63%,#01041a);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;pointer-events:none}
#w2 .showcase strong{font-size:clamp(28px,8vw,64px);color:#fff5cb;text-shadow:0 0 32px #ff9600}
#w2 .showcase canvas{width:min(100%,140vh);box-shadow:0 0 64px #ffbb32;border-color:gold}
#w2 .chapter canvas{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;animation:none}
#w2 .chapter h2,#w2 .chapter p{position:relative;z-index:1}
#w2 .launchDock{position:sticky;bottom:6px;box-shadow:0 4px 12px #0009;z-index:2}
#w2 .roll{position:relative;overflow:hidden;background:linear-gradient(#06122d45,#030918e0),url(worlds.webp) center 0 / 300% 300%;border-radius:18px;padding:10px}
#w2 .roll .hero{width:45px}
#w2 .roll .thumb{width:24%;height:auto;aspect-ratio:1}
#w2 .roll canvas{width:100%;border:none}
@keyframes wArrival{from{opacity:0;transform:scale(.55) rotate(-14deg)}65%{transform:scale(1.06)}to{opacity:1;transform:none}}
@keyframes wStars{from{transform:translateY(240px);opacity:0}50%{opacity:1}to{transform:translateY(-100px);opacity:0}}
@keyframes wPan{from{background-size:350% 350%}to{background-size:300% 300%}}
#w2.motion .chapter>*{animation:wArrival .62s both}
#w2.motion .chapter:before{animation:wStars 3s infinite}
#w2.motion .chapter{animation:wPan 4s both}
`
document.head.append(style)
const zones=['熔岩火山','極寒冰原','暴風峽谷','雷霆都市','深海遺跡','遠古森林','暗影要塞','天空神殿','世界冠軍聯盟']
const colors=['#ff9465','#8df1ff','#96ffc5','#ffe065','#5beaff','#a4fb7e','#d2a2ff','#ffdfae','#ffdb69']
const effects=['烈焰讓攻擊更強，雙方消耗加快','冰面減少摩擦，滑行加速','風牆提高雙方閃躲率','隨機衝上雷電加速軌道','防禦型獲得深海護盾','持久型每次交鋒回復 3% 轉速','敵方幻獸更容易覺醒','重力交替改變每次碰撞威力']
const names=['赤嵐','霜璃','風渡','閃鈴','澄淵','葉歌','暮刃','星祈','紅晶','藍鋒','策羽','紫電','蝕夜','金曜教練','無面']
const lines=['火山快噴發了，敢在熔岩前跟我比快嗎？','聽，冰層下有另一道旋轉的聲音。','風向變了！先看清對手，再選你的先鋒。','跑得過雷光，就能點亮全城！','深海沒有觀眾，只有你和自己的心跳。','別急，小種子也會長成守護森林的巨樹。','幻獸的影子，會先一步看穿你的弱點。','雲端之上，還有一座失去光芒的王城。','我守的是勇氣。讓我看看你的第一擊！','我守的是耐心。你能撐到最後一秒嗎？','三個位置，三種可能。你看穿我的陣式了嗎？','最後一道雷牆，闖過去吧！','只要吹熄八座燈塔，就再沒有人能挑戰我。']
const resolutions=['岩漿退去，第一道火光照向王城。','冰面映出一條星路。原來大家都朝著同一座城前進。','風車又轉起來了！我來替你送信給其他領主。','整座城市為你點燈。這次連我也慢了一拍！','你聽到了嗎？海底的鐘聲，正在呼喚夥伴。','我們把這片葉子交給你，它記得每一次重來。','我總在黑暗裡獨自練習。下一次，能和你一起嗎？','第八道星光找到了主人。讓我們在聯盟再見！']
const positions=[6,7,8,3,4,5,0,2,1],costs=[0,6,12,20,32],powers=[0,10,11,12,13,15]
const pos=i=>'background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%'
const art=i=>'<span class="hero" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*50+'%"></span>'
const button=(label,action,css='',off=false)=>'<button class="'+css+'" data-act="'+action+'" '+(off?'disabled':'')+'>'+label+'</button>'
const row=(a,b)=>'<div class="split">'+a+b+'</div>'
const star=id=>w.stars[id]||1
const type=id=>models[id][4],title=id=>models[id][0]
const list=()=>Object.keys(s.bag).map(Number).sort((a,b)=>growth(b)[1]-growth(a)[1])
const sum=()=>w.progress.reduce((a,b)=>a+b,0)
const ready=()=>w.progress.slice(0,8).every(n=>n===10)
const rand=n=>Math.floor(Math.random()*n),sample=a=>a[rand(a.length)]
let w,z,stage,secret,team,foes,group,leader,terrain,match,filmTimer,tick,token=0
function page(html,act){
 clearTimeout(filmTimer);cancelAnimationFrame(tick);token++
 view('world','<section id="w2" class="'+(reduced?'':'motion')+'" style="--tone:'+colors[z]+'">'+html+'</section>','',false)
 window.scrollTo(0,0)
 $('w2').onclick=e=>{
  const b=e.target.closest('[data-act]')
  if(b&&!b.disabled){unlock();act(b.dataset.act)}
 }
}
export function start(){
 if(!worldOpen())return
 w=s.world=worldData(s.world);z=8
 team=[...new Set([...w.team,s.id,...list()])].filter(i=>s.bag[i]).slice(0,3)
 if(!w.seen)intro();else atlas()
}
function starlight(){
 if(reduced)return
 const host=document.querySelector('#w2 .chapter')
 const sky=document.createElement('canvas')
 sky.width=640;sky.height=700;host.append(sky)
 const ctx=sky.getContext('2d'),start=performance.now()
 function light(now){
  if(!sky.isConnected)return
  const t=(now-start)/1000
  ctx.clearRect(0,0,640,700)
  ctx.save();ctx.translate(320,254)
  for(let j=0;j<65;j++){
   const a=j*2.4+.34*t,r=120+((j*37+t*75)%320)
   const x=Math.cos(a)*r,y=Math.sin(a)*r
   ctx.globalAlpha=.65*Math.sin((r-120)*Math.PI/320)
   ctx.strokeStyle=j%2?colors[z]:'#fff';ctx.lineWidth=1+j%4
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x*1.14,y*1.14);ctx.stroke()
  }
  ctx.restore();tick=requestAnimationFrame(light)
 }
 tick=requestAnimationFrame(light)
}
function story(frames,end){
 let i=0
 function show(){
  if(i>=frames.length){end();return}
  const [p,h,line]=frames[i]
  const img=p===-1?face(s.player):p<0?portrait(-p-2):art(p)
  page(row('<b>世界爭霸戰　'+(i+1)+' / '+frames.length+'</b>',button('跳過','skip'))+
   '<div class="chapter" style="'+pos(positions[z])+'">'+img+'<h2>'+h+'</h2><p>'+line+'</p></div>'+
   button(i===frames.length-1?'繼續':'下一幕','next','primary'),a=>{if(a==='skip')end();else{i++;show()}})
  starlight()
  sound(200+i*32,520,.29,.065,'triangle')
  if(!reduced)filmTimer=setTimeout(()=>{i++;show()},5100)
 }
 show()
}
function intro(){
 story([[-11,'曜皇 · 塔頂的邀請','冠軍，看看塔外。八座燈塔，竟然一夜之間全熄了！'],[12,'蝕夜','沒有燈塔引路，誰還敢踏進我的王城？'],[-2,'烈翔','你還記得我們的約定嗎？讓我們一起點亮它們！'],[-1,cast[s.player],'這次我要帶著整支隊伍出發。下一站，世界冠軍聯盟！']],()=>{w.seen=true;atlas()})
}
function atlas(){
 z=8
 page(row(button('‹ 基地','home'),'<b>◆ '+w.crystals+'　·　'+sum()+' / 100</b>')+
 '<h2>幻獸覺醒 · 世界爭霸戰</h2><small>'+(ready()?'八座燈塔已點亮，進軍王城！':'自由選擇戰區，點亮八座燈塔')+'</small>'+
 '<div class="atlas">'+[6,8,7,3,4,5,0,1,2].map(i=>button('<strong style="--tone:'+colors[i]+'">'+(i===8?'冠軍聯盟':zones[i])+'<small>'+(i===8&&!ready()?'🔒 '+w.progress.slice(0,8).filter(n=>n===10).length+' / 8':w.progress[i]===(i===8?20:10)?'✓ 已制霸':w.progress[i]+' / '+(i===8?20:10))+'</small></strong>',i,'',i===8&&!ready())).join('')+'</div>'+
 '<div class="tiles">'+button('✦ 幻獸進化','evolve')+button('乘法訓練','train')+button('重看序章','intro')+button('玩法指南','help')+'</div>'+(sum()===100?button('🏆 世界冠軍回憶','ending','primary'):''),
 a=>{
 if(a==='home')home()
 else if(a==='intro')intro()
 else if(a==='train')train()
 else if(a==='ending')ending()
 else if(a==='help')popup('世界爭霸戰','<p>攻擊剋持久，持久剋防禦，防禦剋攻擊。剋制 +15%，被剋 −10%，平衡型不受影響。</p><p>每 5 關派三顆不同陀螺，先拿兩勝。每顆發射前答三題，複雜題型會放寬計時。</p><p>一戰以轉速歸零或出界決勝。幻獸每顆每戰最多一次。首通和乘法訓練可得結晶，進化效果限第二季。</p>')
 else if(a==='evolve')evolve(team[0])
 else enter(+a)
 })
}
function enter(i){
 z=i
 if(!w.films.includes(z)){
  const p=z===8?8:z
  story([[-(z+2),guards[z][0]+' · 同行',effects[z]||'天王輪流守門。戰場每一關都會改變！'],[p,names[p]+' · '+zones[z],lines[p]],[-1,cast[s.player],'讓陀螺告訴你，我們準備好了！']],()=>{w.films.push(z);region()})
 }else region()
}
function region(){
 const n=w.progress[z],max=z===8?20:10
 page(row(button('‹ 世界地圖','back'),'<b>◆ '+w.crystals+'　'+n+' / '+max+'</b>')+
 '<div class="chapter" style="'+pos(positions[z])+'"><h2>'+zones[z]+'</h2>'+art(z===8?Math.min(12,8+Math.floor(n/4)):z)+'<b>'+(effects[z]||'四天王與蝕夜 · 八種戰場輪替')+'</b></div>'+
 '<div class="stages">'+Array.from({length:max},(_,k)=>button((k+1)%5?' '+(k+1):'♛'+(k+1),k+1,k<n?'done':k===n?'primary':'',k>n)).join('')+'</div><small>♛ 三對三　·　綠色為已通關</small>'+
 (n===max&&z<8?button((w.bonus.includes(z)?'✓ ':'')+'隱藏挑戰 · 無面試煉','secret'):'')+button('回顧戰區故事','film'),a=>{
 if(a==='back')atlas()
 else if(a==='film'){w.films=w.films.filter(i=>i!==z);enter(z)}
 else prepare(a==='secret'?11:+a,a==='secret')
 })
}
function evolve(id){
 if(id==null){fullShop();return}
 const level=star(id),cost=costs[level]
 page(row(button('‹ 地圖','back'),'<b>◆ '+w.crystals+'</b>')+'<h2>幻獸進化</h2>'+picker(id,0)+
 '<div class="chapter" style="'+pos(1)+'">'+art(13)+'<h2>'+title(id)+'</h2><b>'+'★'.repeat(level)+'</b><p>'+['','初始覺醒','能量覺醒','高階覺醒','王者覺醒','究極覺醒'][level]+' · 必殺 '+powers[level]+'%</p></div>'+
 button(cost?'◆ '+cost+'　進化至 '+powers[level+1]+'%':'究極幻獸已完成','up','primary',!cost||w.crystals<cost)+button('乘法訓練 · 每答對 3 題得 1 結晶','train'),a=>{
 if(a==='back')atlas()
 else if(a==='train'){s.id=id;train()}
 else if(cost&&w.crystals>=cost){w.crystals-=cost;w.stars[id]=level+1;sound(290,980,.6,.15);evolve(id)}
 })
 $('w2').querySelector('select').onchange=e=>evolve(+e.target.value)
}
function picker(id,i){
 return '<select aria-label="選擇出戰陀螺 '+(i+1)+'">'+list().map(k=>'<option value="'+k+'" '+(id===k?'selected':'')+'>'+title(k)+' · '+type(k)+' · '+growth(k)[1]+' RPM · ★'+star(k)+'</option>').join('')+'</select>'
}
const beats={攻擊:'持久',持久:'防禦',防禦:'攻擊'}
export function edge(a,b){return beats[type(a)]===type(b)?1.15:beats[type(b)]===type(a)?.9:1}
const levelNo=()=>z*10+stage
const foeRPM=()=>Math.round((z===8?10000+stage*120:7000+z*355+stage*190)+(group?380:0)+(secret?1600:0))
function prepare(n,hidden=false){
 stage=n;secret=hidden;group=hidden||n%5===0
 terrain=z===8?(n-1)%8:z
 leader=hidden?14:z===8?8+Math.floor((n-1)/4):z
 const id=rivalAt(hidden?100-z:levelNo()).i
 foes=Array.from({length:group?3:1},(_,i)=>(id+37*(i+1-(group?3:1))+100)%100)
 match={wins:[0,0],used:[],round:0}
 lineup()
}
function lineup(){
 const enough=team.length>=foes.length
 page(row(button('‹ 戰區','back'),'<b>'+zones[z]+' · '+(secret?'隱藏戰':levelNo()+' 關')+'</b>')+
 row(art(leader),'<div><b>'+names[leader]+'</b><p>'+(secret?'三次發射，都要全對才算過關！':lines[leader])+'</p></div>')+
 '<small>'+zones[terrain]+' · '+effects[terrain]+'</small>'+
 (group?'<h2>三對三 · 先贏兩戰</h2>':'')+foes.map((op,i)=>{
 const id=team[i],v=id==null?1:edge(id,op)
 return '<div class="unit">'+row(thumbBattle(op),'<div><b>'+(group?['先鋒','中堅','大將'][i]+'　':'')+title(op)+'</b><small>'+type(op)+' · '+foeRPM()+' RPM</small></div>',id==null?'？':thumbBattle(id))+(id==null?'尚缺陀螺':picker(id,i)+'<small>'+(v===1?'勢均力敵':v>1?'剋制 +15%':'被剋 −10%')+'　我方 '+Math.round(growth(id)[1]*v)+' RPM</small>')+'</div>'
 }).join('')+(enough?button('開始發射測驗','go','primary launchDock'):'<p>請先取得 '+foes.length+' 顆不同的陀螺。</p>')+
 '<div class="tiles">'+button('前往商店','shop')+button('回基地訓練','train')+'</div>',a=>{
 if(a==='back')region()
 else if(a==='shop')fullShop()
 else if(a==='train')home()
 else if(enough){w.team=team.slice();save();quiz()}
 })
 $('w2').querySelectorAll('select').forEach((sel,i)=>sel.onchange=()=>{
 const id=+sel.value,other=team.indexOf(id)
 if(other>=0)team[other]=team[i]
 team[i]=id;lineup()
 })
}
const product=([a,b])=>a*b
export function question(r=rand(100),excluded=[]){
 const pool=all.filter(x=>!excluded.includes(x.join()))
 const weakPool=weak().filter(x=>!excluded.includes(x.join()))
 let [a,b]=sample(r>=95&&weakPool.length?weakPool:pool)
 const p=a*b,opts=[],custom=r>=40&&r<95
 let explanation=a+' × '+b+' = '+p
 let label=a+' × '+b+' = ?',ans=p,scale=1
 if(r>=40&&r<60){label='？ × '+b+' = '+p;ans=a;scale=1.3}
 if(r>=60&&r<80){
  const [c,d]=sample(all.filter(x=>product(x)!==p))
  label='哪個比較大？';ans=a+' × '+b
  explanation+='　'+c+' × '+d+' = '+c*d
  const other=c+' × '+d
  opts.push(ans,other);if(c*d>p)ans=other
  scale=1.8
 }
 if(r>=80&&r<90){
  const value=rand(2)?p:p+(p>76?-1:1)*(1+rand(5))
  label=a+' × '+b+' = '+value+' ？';ans=value===p?'正確':'錯誤'
  opts.push('正確','錯誤');scale=1.15
 }
 if(r>=90&&r<95){
  label='哪一組等於 '+p+'？';ans=a+' × '+b;opts.push(ans)
  for(const [x,y] of shuffle(all.filter(x=>product(x)!==p)))if(opts.length<4&&!opts.includes(y+' × '+x))opts.push(x+' × '+y)
  scale=1.8
 }
 if(!opts.length){
  opts.push(ans)
  const choices=custom?nums:all.map(product)
  for(const x of shuffle([...new Set(choices)]))if(opts.length<6&&!opts.includes(x))opts.push(x)
 }
 return {a,b,label,ans,opts:shuffle(opts),scale,explanation}
}
function quiz(){
 const n=match.round,id=team[n],op=foes[n],rows=[]
 loadTop(id);loadTop(op)
 function ask(){
  const q=question(rand(100),rows.map(x=>[x.a,x.b].join()))
  let busy=false
  page(row(button('退出','quit'),'<b>'+(group?['先鋒','中堅','大將'][n]:'發射測驗')+'　'+(rows.length+1)+' / 3</b>')+
  '<small>'+title(id)+'　VS　'+title(op)+'</small><div class="equation">'+q.label+'</div><div class="tiles ans">'+q.opts.map((x,i)=>button(x,i)).join('')+'</div><b id="answerNote"></b>',a=>{
   if(busy)return
   if(a==='quit'){region();return}
   busy=true
   const sec=(performance.now()-begin)/1000,ok=q.opts[+a]===q.ans
   rows.push({...q,ok,sec})
   const h=s.history[[q.a,q.b]]??={n:0,ok:0,avg:0}
   h.avg=(h.avg*h.n+sec)/(h.n+1);h.n++;h.ok+=Number(ok);h.lastWrong=!ok
   save()
   $('answerNote').textContent=ok?'✓ 答對了！':'答案是 '+q.ans+'　·　'+q.explanation
   sound(ok?440:170,ok?840:95,.2,.12)
   $('w2').querySelectorAll('button').forEach(b=>b.disabled=true)
   filmTimer=setTimeout(rows.length===3?launchRound:ask,ok?400:1550)
  })
  const begin=performance.now()
 }
 function launchRound(){
  const ms=rows.map(x=>x.sec*1000/x.scale),correct=rows.filter(x=>x.ok).length
  const grade=gradeLaunch(correct,ms.reduce((a,b)=>a+b,0),Math.max(...ms))
  if(secret&&correct<3){result(false,'試煉需全對，再挑戰一次！');return}
  const rpm=[Math.round(growth(id)[1]*edge(id,op)*[1.25,1.15,1.05,.95,.85][grade]),foeRPM()]
  page('<h2>'+['SSS','S','A','B','C'][grade]+' 發射　'+[125,115,105,95,85][grade]+'%</h2><b>'+correct+' / 3 題正確</b>'+
  '<div class="tiles">'+[id,op].map((k,i)=>'<div class="unit">'+thumbBattle(k)+title(k)+'<small>'+rpm[i]+' RPM</small></div>').join('')+'</div>'+
  '<p>'+effects[terrain]+'</p>'+button('發射！','launch','primary'),()=>arena([id,op],rpm,grade))
 }
 ask()
}
export function simulate(ids,base,grade,field,level,rng=Math.random){
 let hp=base.slice(),offset=0
 const events=[],power=[false,false],roll=[rng(),rng()]
 const add=(kind,len,after,note,extra={})=>{
  events.push({kind,len,offset,before:hp,after,note,...extra})
  offset+=len;hp=after
 }
 for(let n=0;n<22;n++){
  if(n===1){
   const order=hp[0]<=hp[1]?[0,1]:[1,0]
   for(const i of order){
    if(roll[i]>=(i===0?[.55,.4,.3,.2,.1][grade]:field===6?.6:.18))continue
    power[i]=true
    const next=hp.slice(),pct=i===0?powers[level]:field===6?15:10
    next[1-i]=Math.max(0,hp[1-i]-Math.round(base[1-i]*pct/100))
    add('spirit',3000,next,'✦ '+title(ids[i])+'　必殺 '+pct+'%',{i,pct,level:i===0?level:field===6?5:1})
    if(!hp[1-i])return {events,winner:i,offset}
   }
  }
  const i=rng()<hp[0]/(hp[0]+hp[1])?0:1,j=1-i
  const [atk]=attributes[ids[i]],[,def]=attributes[ids[j]]
  const miss=rng()<.055+models[ids[j]][7]/600+(field===2?.16:0)+(power[j]?.1:0)
  const boost=field===3&&rng()<.32
  const gravity=field===7?(n%2?1.6:.65):1
  const hit=(.16+atk*.00125-def*.00075)*(power[i]?1.25:1)*(boost?1.72:1)*(field===0?1.32:1)*gravity
  const next=hp.map((v,k)=>{
   const drag=(.102-attributes[ids[k]][2]*.00038)*(field===0?1.32:field===1?.7:1)
   const cost=base[k]*Math.max(.05,drag)+(k===j&&!miss?hit*base[i]*(field===4&&type(ids[k])==='防禦'?.63:1):0)
   return Math.max(0,v-Math.ceil(cost))
  })
  if(field===5)next.forEach((v,k)=>{if(v>0&&type(ids[k])==='持久')next[k]=Math.min(base[k],v+Math.round(base[k]*.03))})
  let note=miss?'閃躲！':boost?'雷電加速！':field===7?(n%2?'重力壓制':'低重力'):'高速衝撞'
  if(!miss&&next[i]>0&&rng()<Math.max(.01,.03+(atk-def)*.0004+(boost?.08:0))){next[j]=0;note='出界！'}
  const done=next.includes(0)||n===21
  const winner=next[0]===next[1]?i:next[0]>next[1]?0:1
  if(done){next[1-winner]=0;next[winner]=Math.max(1,next[winner])}
  add('hit',done?2350:field===1?730:970,next,note,{i,miss,done,winner})
  if(done)return {events,winner,offset}
 }
}
function arena(ids,base,grade){
 const {events,winner,offset}=simulate(ids,base,grade,terrain,star(ids[0]))
 for(const e of events)if(e.kind==='spirit')loadSpirit(ids[e.i])
 page(row('<b>'+zones[terrain]+'</b>',match.wins.join('　:　'))+
 '<div class="tiles">'+ids.map((id,i)=>'<div>'+title(id)+'<progress id="wbar'+i+'" max="'+base[i]+'"></progress><small id="wrpm'+i+'"></small></div>').join('')+'</div><canvas width="1440" height="720" id="worldRing"></canvas><h2 id="worldCall"></h2><small>'+effects[terrain]+'</small>'+button('查看戰果','fast'),finish)
 const ctx=$('worldRing').getContext('2d'),stamp=token
 let clock=0,previous=performance.now(),done=false
 function finish(){
  if(done||stamp!==token)return
  done=true;match.wins[winner]++
  match.used.push(ids[0]);match.round++
  const won=winner===0
  if(!group||match.wins[winner]===2){result(won);return}
  page('<h2>'+(won?'拿下一勝！':'對方拿下一勝')+'</h2><b>'+match.wins.join('　:　')+'</b>'+
   '<p>下一棒 · '+title(team[match.round])+'</p>'+button(match.round===2?'大將決戰':'中堅出戰','go','primary'),quiz)
 }
 function frame(t){
  if(stamp!==token||phase!=='world')return
  if(document.hidden){previous=t;tick=requestAnimationFrame(frame);return}
  if(t-previous<30){tick=requestAnimationFrame(frame);return}
  clock+=Math.min(120,t-previous);previous=t
  if(clock>=offset){finish();return}
  const e=events.find(x=>clock<x.offset+x.len),ms=clock-e.offset,u=ms/e.len,sp=e.kind==='spirit'
  const hitAt=sp?.8:e.done?.39:.5,hit=u>=hitAt
  $('worldCall').textContent=e.note
  const old=C;C=ctx
  try{
   C.setTransform(2,0,0,2,0,0);C.clearRect(0,0,720,360)
   if(sp){
    if(e.level===5&&!reduced&&!$('nova')){
     const overlay=document.createElement('div')
     overlay.id='nova';overlay.className='showcase'
     overlay.innerHTML='<strong>★★★★★</strong><canvas width="1440" height="720"></canvas><strong>究極覺醒 · '+title(ids[e.i])+'</strong>'
     $('w2').append(overlay)
    }
    if(!e.scene)e.scene={start:0,duration:3000,actor:ids[e.i],rival:ids[1-e.i],side:e.i,struck:true,gold:e.level>=4,title:e.level===5?'究極覺醒':'幻獸覺醒'}
    spiritScene(ms,e.scene)
    if(e.level>=2){
     C.save();C.translate(360,180);C.strokeStyle=e.level>=4?'#ffce50':colors[terrain]
     for(let k=0;k<e.level*6;k++){
      C.rotate(T/(e.level*6));C.lineWidth=2+e.level*.55
      const r=162+(reduced?0:Math.sin(k*3+u*22)*23)
      C.beginPath();C.moveTo(r,0);C.lineTo(r+26,7);if(e.level>=3){C.lineTo(r+14,13);C.lineTo(r+66,20)}C.stroke()
     }
     C.restore()
    }
    if(e.level===5){
     const f=reduced?0:Math.sin(Math.PI*u)
     if(!reduced)$('worldRing').style.transform='scale('+(1+.12*f)+')'
     $('worldRing').style.boxShadow='0 0 42px #ffb533'
     $('worldCall').textContent='★★★★★ 究極必殺 · 15%'
    }
   }else{
    $('nova')?.remove()
    $('worldRing').removeAttribute('style')
    stadium()
    const col=colors[terrain]
    C.fillStyle=col+'28';C.fillRect(0,0,720,360)
    C.save();C.translate(360,180);C.scale(1,.5);C.rotate(reduced?0:clock*.0015)
    C.strokeStyle=col;C.lineWidth=6
    for(let k=0;k<12;k++){C.rotate(T/12);C.beginPath();C.arc(0,0,310,0,.33);C.stroke()}
    C.restore()
    if(!reduced)for(let k=0;k<38;k++){
     const x=(k*137+clock*(terrain===2?.35:.04))%720,y=(k*57+clock*.075)%360
     C.fillStyle=col;C.fillRect(x,[0,4,5].includes(terrain)?360-y:y,terrain===2?32:4,terrain===3?18:4)
    }
    if(hit&&!e.sounded){e.sounded=true;sound(650,65,.24,.15,'air');sound(138,40,.18,.15)}
    const v=Math.max(0,(u-hitAt)/(1-hitAt)),r=hit?67+v*(e.done?50:145):67+145*(1-u/hitAt)
    for(let i=0;i<2;i++){
     const side=i?1:-1,fly=e.done&&i!==e.winner?v*v*340:0
     topDraw(ids[i],360+side*(r+fly),180+side*(e.miss?85:Math.sin(clock*.006)*Math.min(86,r-67)),70,side*clock*(e.done?.005:.014),0,.88,0,-1,i)
    }
    if(hit&&!e.miss&&v<.65){
     C.save();C.translate(360,180);C.globalAlpha=1-v/.65;C.strokeStyle='#ffe9ab';C.lineWidth=5
     for(let k=0;k<27;k++){C.rotate(T/27);C.beginPath();C.moveTo(10,0);C.lineTo((k%2?230:420)*v+32,4);C.stroke()}
     C.restore()
    }
   }
   base.forEach((_,i)=>{
    const bar=$('wbar'+i),v=hit?e.after[i]:e.before[i]
    bar.value=v;bar.style.filter=bar.style.outline=''
    $('wrpm'+i).textContent=v+' RPM'
    if(sp&&hit)flashDamage(bar,e.before[i],e.before[i]-v,ms-2400,i)
   })
   if($('nova')){
    const big=$('nova').querySelector('canvas')
    big.getContext('2d').drawImage(ctx.canvas,0,0)
   }
  }finally{C=old}
  tick=requestAnimationFrame(frame)
 }
 tick=requestAnimationFrame(frame)
}
function result(won,message){
 const first=won&&(secret?!w.bonus.includes(z):stage===w.progress[z]+1)
 const gems=first?(secret?12:group?8:3):0
 if(first){
  if(!secret&&z===8&&stage===20)w.champions=team.slice()
  w.crystals+=gems
  if(secret)w.bonus.push(z)
  else w.progress[z]++
  for(const id of match.used)s.bag[id].xp=Math.min(5000,s.bag[id].xp+(group?20:10))
  save()
 }
 function report(){
  page('<h2>'+(message|| (won?'✦ 挑戰成功':'再接再厲'))+'</h2><b>'+zones[z]+'　'+match.wins.join(' : ')+'</b>'+
   (first?'<p>◆ 結晶 +'+gems+'　·　出戰陀螺 EXP +'+(group?20:10)+'</p>':'')+
   (won&&!secret&&stage<(z===8?20:10)?button('下一關 ›','next','primary'):button('回到戰區','region','primary'))+
   button('再戰一次','retry')+button('世界地圖','map'),a=>{
    if(a==='map')atlas()
    if(a==='next')prepare(stage+1)
    if(a==='region')region()
    if(a==='retry')prepare(stage,secret)
   })
 }
 if(first&&!secret&&z<8&&stage===10){
  story([[z,names[z],resolutions[z]],[-(z+2),guards[z][0],ready()?'八座燈塔全亮了！快進入世界冠軍聯盟！':'燈塔再次亮起。地圖上出現了無面試煉！']],report)
 }else if(first&&!secret&&z===8&&stage===20)ending(report)
 else report()
}
function ceremony(end){
 const winners=w.champions?.length?w.champions:team
 winners.forEach(id=>loadTop(id))
 page('<div class="roll"><h2>✦ 世界冠軍 ✦</h2><canvas id="trophy" width="960" height="860"></canvas><b id="teamName"></b><p>'+winners.map(title).join(' · ')+'</p><p>八座燈塔　／　100 關　／　隱藏挑戰 '+w.bonus.length+' 之 8</p></div>'+button('回到旅程','return','primary'),end)
 $('teamName').textContent=(s.nickname||cast[s.player])+' 的冠軍隊伍'
 const ctx=$('trophy').getContext('2d'),start=performance.now()
 let burst=-1
 function paint(now){
  if(!$('trophy'))return
  const t=reduced?3:(now-start)/1000
  const old=C;C=ctx
  try{
   ctx.setTransform(1.5,0,0,1.5,0,0);ctx.clearRect(0,0,640,580)
   if(!reduced&&Math.floor(t*1.5)!==burst&&t<6){burst=Math.floor(t*1.5);sound(520,52,.6,.1,'air')}
   for(let j=0;j<6;j++){
    const q=(t*.67+j*.17)%1,x=75+j*103,y=45+j*123%192
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=1-q;ctx.strokeStyle=colors[j];ctx.lineWidth=4
    for(let k=0;k<26;k++){ctx.rotate(T/26);ctx.beginPath();ctx.moveTo(0,q*116);ctx.lineTo(1,q*143);ctx.stroke()}
    ctx.restore()
   }
   ctx.textAlign='center';ctx.font='900 163px system-ui';ctx.fillStyle='#ffda60'
   ctx.shadowColor='#ff971e';ctx.shadowBlur=30;ctx.fillText('♛',320,180-Math.max(0,1-t)*155);ctx.shadowBlur=0
   winners.forEach((id,j)=>{
    const a=(j-1)*.89
    const u=Math.min(1,t/1.35)
    const x=320+Math.sin(a)*(195+58*u),y=426-Math.abs(j-1)*127+(1-u)*26
    topDraw(id,x,y,j===1?106:90,t*2+j,0,.84,0,-1,j)
   })
  }finally{C=old}
  if(t<12&&!reduced)tick=requestAnimationFrame(paint)
 }
 tick=requestAnimationFrame(paint)
}
function ending(end=atlas){
 const hero=(s.nickname||cast[s.player]).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 story([[12,'蝕夜','我曾經輸掉一切，才想讓這片夜空永遠暗下來。'],[-1,hero,'那就再來一場。這次，我們站在同一邊。'],[7,'星祈','看！八座燈塔的光匯在一起，王城終於有了黎明。'],[-11,'曜皇','當初站上塔頂的那個孩子，今天把所有人帶回了光裡。'],[-1,'🏆 世界冠軍 · '+hero,'100 關制霸！你和夥伴們寫下的故事，從一次又一次的練習開始。']],()=>ceremony(end))
}
