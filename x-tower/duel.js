;(()=>{
const cloud=location.hostname==='ican101-cmd.github.io'?'https://zoqygcineggnqqdaqoqa.supabase.co/functions/v1/tower-duel':''
const css=document.createElement('style')
css.textContent=`
#vsEntry{width:100%;background:linear-gradient(105deg,#143e7d,#472987);border-color:#63eaff;color:white;margin-top:8px}
#vs{display:grid;gap:12px;text-align:center}
#vs h2,#vs p{margin:0}
#vs .twins{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#vs .card{padding:10px 3px;border-radius:16px;border:1px solid #36dfff;background:linear-gradient(#144070,#081934);overflow-wrap:anywhere}
#vs .card+div{border-color:#ff638d;background:linear-gradient(#692948,#191932)}
#vs .face{width:58px;display:block;margin:0 auto 4px}
#vs small{display:block;font-size:14px;color:#cfddff}
#vs b{color:#77ffff}#vs .code{letter-spacing:5px;color:#ffe270;font-size:30px}
#vs input,#vs select{min-width:0;width:100%;padding:12px;border-radius:12px;font:bold 18px system-ui;text-align:center;color:white;background:#081634;border:1px solid #5799c8}
#vs svg{background:white;width:148px;height:148px;margin:auto;display:block}
#vs canvas{width:100%;height:auto;display:block}
#vs .big{font:900 42px system-ui;color:#ffdf64}
#vs .answers button{font-size:26px;min-height:56px}
#vs .emoji button{font-size:22px;padding:6px 10px}
#vs .back{font-size:15px;background:transparent;padding:9px}
#vs progress{width:93%;margin:auto}
#vs .warn{color:#ffcf66;font-size:15px}
`
document.head.append(css)
const emoji=['👍','🔥','👏','🤝'],grades=['SSS','S','A','B','C','D']
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const oldHome=home,session=()=>key+'-vsRoom',historyKey=()=>key+'-vsStats'
const read=k=>JSON.parse(localStorage.getItem(k)||'null')
const stats=()=>read(historyKey())||{w:0,l:0}
let room,auth,timer,offset=0,last='',gen=0,queue=Promise.resolve(),invite='',lastSound='',prepared=''
window.launchDuel=()=>{
 invite=location.hash.match(/^#join=(\d{6})$/)?.[1]||''
 menu()
}
let qrReady
function loadQR(){
 if(window.qrcode)return Promise.resolve()
 return qrReady??=new Promise((ok,fail)=>{
  const el=document.createElement('script')
  el.src='qr.js';el.onload=ok;el.onerror=()=>{qrReady=null;fail()}
  document.head.append(el)
 })
}
function button(a,title,primary=false,disabled=false){
 return '<button data-do="'+a+'" '+(primary?'class="primary" ':'')+(disabled?'disabled':'')+'>'+title+'</button>'
}
function screen(html){
 if(phase!=='pvp')view('pvp','<section id="vs"></section>','',false)
 $('vs').innerHTML=html+'<div class="warn" id="net"></div><button class="back" data-do="exit">'+(auth?'離開房間':'返回基地')+'</button>'
 $('vs').onclick=e=>{
  const b=e.target.closest('button[data-do]')
  if(!b||b.disabled)return
  const [action,v]=b.dataset.do.split(':')
  if(action==='exit'){
   if(auth&&room?.phase==='quiz'&&!confirm('離開會結束雙方的對戰，確定離開？'))return
   if(auth&&room?.phase==='fight'&&!confirm('戰鬥仍會繼續，提前離開將無法記錄本場戰績。確定離開？'))return
   if(auth)post({...auth,action:'leave'}).catch(()=>{})
   clear();home();return
  }
  if(action==='join'&&!/^\d{6}$/.test($('vsCode').value.trim()))return warn('請輸入 6 位數房號')
  if(action==='answer'){
   $('vs').querySelectorAll('.answers button').forEach(x=>x.disabled=true)
   b.style.borderColor='#ffce35'
  }
  const data=action==='create'||action==='join'?{name:s.nickname||cast[s.player],avatar:s.player,...top(s.id??2),fair:v!=='own',code:$('vsCode').value.trim()}:
   {match:room.match,index:room.index,value:+v,icon:+v,ready:!room.players[room.me].ready}
  if(['create','join'].includes(action))$('vs').querySelectorAll('button[data-do]:not(.back)').forEach(x=>x.disabled=true)
  send(action,data)
 }
}
function top(id){return {id,xp:s.bag[id]?.xp||0}}
function clear(){
 gen++;clearTimeout(timer);room=auth=null;last='';localStorage.removeItem(session())
 if(invite)history.replaceState(null,'',location.pathname+location.search)
 invite=''
}
function menu(){
 if(location.hostname.endsWith('.github.io')&&!cloud){
  screen('<h2>⚔ 好友對戰</h2><b>區網備用版</b><p>請用電腦下載並解壓縮對戰版，安裝 Node.js，再依說明啟動遊戲。兩台裝置開啟電腦顯示的區網網址，就能建立或加入房間。</p><a style="color:#ffe270" href="tower-pvp.zip" download>下載雙人對戰版 ↓</a><a style="color:#77ffff" href="https://github.com/ican101-cmd/rune-quest/blob/main/x-tower/README.md">啟動與存檔轉移說明</a><small>GitHub Pages 無法直接開房。原有進度可在設定下載備份。</small>')
  return
 }
 auth=read(session())
 if(auth){screen('正在返回房間…');send('poll');return}
 const h=stats()
 screen('<h2>⚔ 好友對戰</h2><b>'+h.w+' 勝　·　'+h.l+' 敗</b><small>5 題乘法　／　每題 8 秒　／　先得 4 分</small>'+
 '<input id="vsCode" inputmode="numeric" maxlength="6" placeholder="輸入好友房號" value="'+invite+'">'+button('join','加入房間',!!invite)+
 '<small>或建立新房間，邀請一位好友</small>'+button('create:fair','公平賽　·　統一 5000 RPM',!invite)+
 button('create:own','實力賽　·　使用養成戰力',false,!active())+
 '<small>'+(active()?'公平賽統一能力，外型自選':'公平賽可借用魔導幻箭，購買陀螺後可玩實力賽')+'<br>只記勝敗，不影響金幣和經驗</small>')
}
function warn(msg){if($('net'))$('net').textContent=msg}
async function post(body){
 const res=await fetch(cloud||'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error("retry")
 return res.json()
}
function send(action,data={}){
 const g=gen
 queue=queue.then(async()=>{
  if(g!==gen||phase!=='pvp')return
  clearTimeout(timer)
  const begin=Date.now()
  let d
  try{d=await post({...auth,action,...data,owned:!!active()})}
  catch{
   if(g!==gen)return
   if(!auth)menu()
   else{timer=setTimeout(()=>send('poll'),900);last=''}
   return warn(auth?'連線中斷，正在重連…':'無法連線，請檢查網路後重試')
  }
  if(g!==gen)return
  if(d.error||d.phase==='closed'){clear();menu();return warn(d.error||'對方已離開或連線逾時')}
  offset=d.t-(begin+Date.now())/2
  auth={code:d.code,token:d.token};localStorage.setItem(session(),JSON.stringify(auth))
  room=d;warn('');show(d)
  timer=setTimeout(()=>send('poll'),d.phase==='quiz'?220:d.phase==='fight'?2400:900)
 }).catch(e=>{console.error(e);warn('請重新整理，返回對戰')})
}
function cards(d){
 return '<div class="twins">'+d.players.map((p,i)=>'<div class="card">'+face(p.avatar)+
 (i===d.me?'我 · ':'')+esc(p.name)+'<span id="em'+i+'"></span><small>'+esc(models[p.id][0])+'</small>'+
 '<strong>'+(p.power||p.rpm)+' RPM</strong><small>'+(p.offline?'重連中…':d.phase==='lobby'?p.ready?'✓ 已準備':'準備中':d.phase==='quiz'?p.count+' / 5':grades[p.grade]+'　'+p.correct+'/5　'+(p.avg/1000).toFixed(2)+' 秒')+'</small></div>').join('')+
 (d.players.length===1?'<div class="card"><br>等待好友<br>加入…</div>':'')+'</div>'
}
function show(d){
 const {phase:f,players:ps,me,match}=d,p=ps[me]
 const signature=JSON.stringify([match,f,d.index,!!d.q,ps.map(x=>[x.ready,x.id,x.offline,x.count,x.again,x.left])])
 if(last!==signature){
  last=signature
  const title='<h2>'+(d.fair?'公平賽':'實力賽')+'　'+d.code+'</h2>'
  const icons='<div class="emoji">'+emoji.map((x,i)=>button('emoji:'+i,x)).join(' ')+'</div>'
  const art=ps.map(x=>x.id).join(',')
  if(prepared!==art){prepared=art;ps.forEach(x=>loadTop(x.id,true))}
  if(f==='lobby'){
   let qr=''
   if(ps.length===1){
    const url=(d.invite||location.origin+location.pathname)+'#join='+d.code
    qr='<div id="qrInvite"><small>好友輸入房號即可加入</small></div>'
    loadQR().then(()=>{
     if(!$('qrInvite')||room?.code!==d.code)return
     const q=window.qrcode(0,'M');q.addData(url);q.make()
     $('qrInvite').innerHTML=q.createSvgTag(4,16)+'<small>好友掃碼或輸入房號加入</small>'
    }).catch(()=>{})

   }
   const ids=active()?Object.keys(s.bag):[2]
   screen(title+cards(d)+qr+'<select aria-label="出戰陀螺" id="pickTop" '+(p.ready?'disabled':'')+'>'+ids.map(id=>'<option value="'+id+'" '+(+id===p.id?'selected':'')+'>'+esc(models[id][0])+'</option>').join('')+'</select>'+
    button('ready',p.ready?'取消準備':'準備好了',!p.ready)+icons)
   $('pickTop').onchange=e=>send('pick',top(+e.target.value))
  }
  if(f==='quiz'){
   const done=p.count>d.index
   screen('<b>發射測驗　'+(d.index+1)+' / 5</b>'+cards(d)+'<progress id="seconds" max="8000"></progress>'+
    (done?'<h2>已送出，等待好友…</h2>':!d.q?'<div class="big" id="countdown"></div>':'<div class="big">'+d.q.a+' × '+d.q.b+' = ?</div><div class="twins answers">'+d.q.options.map(v=>button('answer:'+v,v)).join('')+'</div>'))
  }
  if(f==='fight'){
   for(const i of new Set(d.fight.events.flatMap(x=>x.spirits)))loadSpirit(ps[i].id)
   screen(cards(d)+'<h2 id="duelScore"></h2><canvas id="ring" width="1440" height="720"></canvas><div class="twins"><progress id="duelHp0"></progress><progress id="duelHp1"></progress></div><b id="move"></b>')
  }
  if(f==='result'){
   const win=d.fight.winner===me,h=stats()
   if(h.last!==match){h.last=match;h[win?'w':'l']++;localStorage.setItem(historyKey(),JSON.stringify(h))}
   screen('<div class="big">'+(win?'勝利！':'惜敗')+'</div><h2>'+d.fight.score.join('　:　')+'</h2>'+cards(d)+
    '<b>好友對戰　'+h.w+' 勝 '+h.l+' 敗</b>'+button('again',ps[1-me].left?'好友已離開':p.again?'等待好友…':ps[1-me].again?'接受再戰':'再戰一場',true,p.again||ps[1-me].left)+icons)
  }
 }
 ps.forEach((x,i)=>{if($('em'+i))$('em'+i).textContent=x.emoji?.until>d.t?emoji[x.emoji.icon]:''})
}
let scene={}
function draw(d,t){
 const {events,start,base}=d.fight
 const elapsed=t-start
 const k=Math.max(0,events.findLastIndex(x=>x.offset<=elapsed)),e=events[k]
 const dual=e.spirits.length===2,delay=e.duration-(e.type?2300:850),ms=elapsed-e.offset
 const raw=Math.max(0,Math.min(1,(elapsed-e.offset-delay)/(e.duration-delay)))
 const u=!delay||reduced?raw:raw<.36?raw*1.25:raw<.7?.45+(raw-.36)*.47:.6098+(raw-.7)*1.30066667
 const age=ms-(dual?delay*.62:delay*.8)
 const impact=e.ko?age>=0:u>=.53
 const burst=()=>e.damage?.forEach((v,j)=>flashDamage($('duelHp'+j),e.rpm[j],v,age,j))
 const score=impact?e.score:events[k-1]?.score||[0,0]
 $('duelScore').textContent='第 '+e.round+' 局　 '+score.join(' : ')
 $('move').textContent=elapsed<0?'準備發射！':elapsed-e.offset<delay?(dual?'✦ 雙幻獸對決 ✦':'✦ 4X 幻獸覺醒'):impact&&e.type?d.players[e.winner].name+'　'+e.type+' +'+points[e.type]:e.avoid?'敏捷閃躲':e.boost?'強力衝擊':'高速交鋒'
 if(e.ko&&impact)$('move').textContent=e.draw?'雙方停轉　平手重發！':'幻獸終結　'+d.players[e.winner].name+' +1'
 if(impact&&lastSound!==start+':'+k){lastSound=start+':'+k;sound(e.type?350:180,45,.22,.12,'air')}
 const prev=C
 C=$('ring').getContext('2d')
 try{
  C.setTransform(2,0,0,2,0,0);C.clearRect(0,0,720,360)
  if(delay&&ms<delay){
   const i=e.spirits[0]
   if(scene.key!==start+':'+k){
    scene={key:start+':'+k,actor:d.players[i].id,rival:d.players[1-i].id,side:i,start:0,duration:3000,title:'4X 幻獸覺醒'}
    if(ms<500)sound(130,950,.8,.14,'triangle')
   }
   for(let j=0;j<2;j++){const h=$('duelHp'+j);h.max=base[j];h.value=e.rpm[j]}
   if(!dual){scene.struck=!!e.damage;spiritScene(ms*3000/delay,scene);burst();return}
   const progress=ms/delay
   if(progress>.19&&!scene.roar){scene.roar=true;sound(90,350,1.25,.17);sound(430,2400,1.1,.2,'air')}
   if(progress>.62&&!scene.hit){scene.hit=true;sound(175,32,.7,.34);sound(3400,85,.64,.33,'air')}
  }
  stadium()
  if(delay&&ms>=delay&&!reduced){
   const zoom=1+.24*Math.sin(Math.PI*u)**4
   C.translate(360,180);C.scale(zoom,zoom);C.translate(-360,-180)
  }
  const angle=t-start,spread=Math.abs(u-.53)*315
  for(let i=0;i<2;i++){
   const side=i?1:-1,loss=impact&&e.type&&i!==e.winner
   const h=$('duelHp'+i);h.max=base[i];h.value=impact?e.next[i]:(e.after||e.rpm)[i];h.style.filter=h.style.outline=""
   const dist=e.ko?145+(!reduced&&!e.next[i]?130*(1-(1-raw)**3):0):65+spread+(loss?(u-.53)*385:0)
   const y=180+side*(e.avoid?85:Math.sin(angle*.005)*Math.min(85,spread))
   topDraw(d.players[i].id,360+side*dist,y,66,side*angle*(e.type?.004:.013),0,.88,0,-1,i)
  }
  if(!e.ko&&impact&&!e.avoid&&u<.81){
   C.save();C.translate(360,180);C.strokeStyle='#ffe389';C.shadowColor='#ff7400';C.shadowBlur=18
   C.lineWidth=5;C.globalAlpha=(.81-u)/.28
   for(let j=0;j<24;j++){C.rotate(T/24);C.beginPath();C.moveTo(12,0);C.lineTo(34+(u-.53)*(j%2?500:850),3);C.stroke()}
   C.restore()
  }
  if(dual&&elapsed-e.offset<delay){
   const f=Math.max(0,(elapsed-e.offset)/delay)
   const approach=reduced?1:1-(1-Math.min(1,f/.62))**2,flare=reduced?.32:Math.sin(Math.PI*Math.max(0,(f-.62)/.38))
   C.save()
   C.fillStyle='#020921bb';C.fillRect(0,0,720,360)
   if(!reduced){
    C.translate(flare*Math.sin(ms*.05)*6,flare*Math.cos(ms*.08)*4)
    C.strokeStyle='#fff1a5';C.lineWidth=5;C.globalAlpha=flare
    C.beginPath();C.arc(360,180,Math.max(0,f-.62)*980,0,T);C.stroke()
    C.globalAlpha=1
   }
   for(const i of [0,1]){
    const sign=i?1:-1,color=i?'#ff4285':'#25efff'
    C.save();C.translate(360,180);C.scale(sign,1)
    C.shadowColor=color;C.shadowBlur=18;C.strokeStyle=color
    for(let j=-5;j<=5;j++){
     C.lineWidth=j===0?15:3;C.beginPath();C.moveTo(340,j*30)
     C.quadraticCurveTo(160,j*18+Math.sin(f*12+j)*16,190*(1-approach),j*3);C.stroke()
    }
    C.restore()
    const x=360+sign*(242-85*approach+flare*72)
    C.save();C.globalAlpha=.94;C.fillStyle=color
    if(!reduced)for(let j=0;j<30;j++){
     const q=(j*.618+f*1.6)%1
     C.fillRect(x+120*Math.cos(j*2.4),350-q*350,2,3+9*q)
    }
    C.restore()
    spiritPortrait(C,d.players[i].id,x,165,180+114*approach,false,i)
    if(e.damage&&age>=0)topDraw(d.players[i].id,x,259,48,(i?1:-1)*age*.006,0,.84,0,-1,i)
    C.save();C.font='italic 900 24px system-ui';C.fillStyle=color;C.textAlign='center'
    C.fillText(models[d.players[i].id][0],x,335,242);C.restore()
   }
   C.translate(360,180)
   const radius=18+approach*20+flare*155
   const glow=C.createRadialGradient(0,0,0,0,0,radius)
   glow.addColorStop(0,'white');glow.addColorStop(.24,'#ffeba7');glow.addColorStop(1,'#bd62ff00')
   C.fillStyle=glow;C.fillRect(-radius,-radius,radius*2,radius*2)
   if(flare>0&&!reduced){
    C.globalAlpha=flare;C.strokeStyle='#fffad0';C.lineWidth=4
    for(let j=0;j<32;j++){C.rotate(T/32);C.beginPath();C.moveTo(radius*.33,0);C.lineTo(radius*(j%2?.86:1.45),5);C.stroke()}
   }
   C.restore()
  }
  if(age<=1050&&(!impact||e.ko))burst()
 }finally{C=prev}
}
let frameTime=0
function animate(ts){
 requestAnimationFrame(animate)
 if(!room||phase!=='pvp'||ts-frameTime<30)return
 frameTime=ts
 const t=Date.now()+offset
 if($('seconds'))$('seconds').value=Math.max(0,room.start+8000-t)
 if($('countdown'))$('countdown').textContent=room.index?'下一題':Math.max(1,Math.ceil((room.start-t)/1000))
 if($('ring'))draw(room,t)
}
requestAnimationFrame(animate)
})()
