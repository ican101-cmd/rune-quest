const http=require('node:http'),fs=require('node:fs'),os=require('node:os')
const {randomInt:rand,randomUUID:uuid}=require('node:crypto')
const {growth,collide,points,chance}=require('./rules.cjs')
const rooms=new Map(),limits=new Map()
const random=()=>rand(1e8)/1e8
function check(ok,msg='操作已過期'){if(!ok)throw Error(msg)}
function shuffle(a){
 for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function questions(){
 const pool=[]
 for(let a=1;a<=9;a++)for(let b=a;b<=9;b++)pool.push([a,b])
 return shuffle(pool).slice(0,5).map(([a,b])=>{
  const set=new Set([a*b])
  for(const x of shuffle([a,b,1,2,3,5,7,9].flatMap(d=>[a*b+d,a*b-d])))
   if(set.size<6&&x>0&&x<=81)set.add(x)
  return {a,b,options:shuffle([...set])}
 })
}
function pick(r,p,d){
 check(Number.isInteger(d.id)&&d.id>=0&&d.id<100&&Number.isInteger(d.xp)&&d.xp>=0,'請選擇陀螺')
 const [level,rpm]=r.fair?[15,5000]:growth(d.id,Math.min(5000,d.xp))
 Object.assign(p,{id:d.id,rpm,level,ready:false})
}
function spiritStrike(rpm,base,spirits){
 const damage=rpm.map((v,i)=>spirits.includes(1-i)?Math.min(v,Math.round(base[i]/(spirits.length===2?20:10))):0)
 const after=rpm.map((v,i)=>v-damage[i])
 const ko=after.includes(0),draw=ko&&after[0]===after[1]
 return {damage,after,ko,draw}
}
function duelChance(grade,gap,ratio,decider){
 return Math.min(70,[55,40,30,20,10,5][grade]+(gap>=3?15:gap===2?10:0)+(ratio<.2?5:0)+(decider?15:0))
}
function battle(r,t){
 let ps=r.players
 for(const p of ps){
  const correct=p.answers.filter(x=>x.ok).length
  const avg=p.answers.reduce((n,x)=>n+x.ms,0)/5
  const grade=correct===5?(avg<=1500?0:avg<=2500?1:2):correct===4?3:correct===3?4:5
  Object.assign(p,{correct,avg,grade,power:Math.round(p.rpm*[1.25,1.15,1.05,.95,.85,.75][grade])})
 }
 const ids=ps.map(p=>r.fair?2:p.id),base=ps.map(p=>p.power)
 const score=[0,0],events=[],awakened=[false,false],rolls=[rand(100),rand(100)]
 let offset=0,round=0
 while(Math.max(...score)<4){
  round++
  let rpm=base.slice(),powered=[false,false]
  for(;;){
   const spirits=[]
   // One percentile per player. Recheck only against the current threshold.
   const ratios=rpm.map((v,i)=>v/base[i])
   if(Math.max(...score)>=2||Math.min(...ratios)<.25){
    ps.forEach((p,i)=>{
     const threshold=duelChance(p.grade,score[1-i]-score[i],ratios[i],score[0]===3&&score[1]===3)
     if(!awakened[i]&&rolls[i]<threshold){
      awakened[i]=powered[i]=true
      spirits.push(i)
     }
    })
   }
   const {damage,after,ko,draw}=spiritStrike(rpm,base,spirits)
   const winner=after[0]>0?0:1
   const hit=ko?{type:draw?'平手':'旋轉',winner:draw?null:winner,first:winner,cost:[0,0],avoid:false}:collide(ids,after,random,base,powered)
   const next=after.map((v,i)=>Math.max(0,v-hit.cost[i]))
   const duration=(spirits.length===2?3400:spirits.length?3000:0)+(hit.type?2300:850)
   if(hit.type&&!draw){score[hit.winner]+=points[hit.type];next[1-hit.winner]=0}
   events.push({...hit,...(spirits.length?{damage,after,ko,draw}:{}),round,offset,duration,spirits,rpm,next,score:score.slice()})
   offset+=duration
   if(hit.type)break
   rpm=next
  }
 }
 r.phase='fight';r.fight={start:t+2700,events,base,score,winner:score[0]>=4?0:1,end:t+2700+offset}
}
function tick(r,t){
 while(r.phase==='quiz'&&t>=r.start+8000){
  for(const p of r.players)if(!p.answers[r.index])p.answers.push({ok:false,ms:8000})
  advance(r,r.start+8000)
 }
 if(r.phase==='fight'&&t>=r.fight.end)r.phase='result'
 if(t-r.activity>600000||(!['result','fight'].includes(r.phase)&&r.players.some(p=>t-p.seen>60000)))r.phase='closed'
}
function advance(r,t){
 if(++r.index===5)battle(r,t)
 else r.start=t+650
}
function handle(d,t,ip){
 let {action,code,token}=d,r=rooms.get(code)
 if(['join','create'].includes(action)){
  const count=(limits.get(ip)||0)+1;limits.set(ip,count)
  check(count<=40,'請稍後再試')
  check(Number.isInteger(d.avatar)&&d.avatar>=0&&d.avatar<8,'請選擇角色')
  if(action==='create'){
   check(rooms.size<500,'房間已滿')
   do code=String(rand(100000,1000000));while(rooms.has(code))
   r={activity:t,code,players:[],phase:'lobby',fair:d.fair!==false,match:uuid()}
  }
  if(r)tick(r,t)
  check(!r||r.fair||d.owned,'實力賽需要自有陀螺')
  check(r&&r.players.length<2&&r.phase==='lobby','房間不存在或已滿')
  token=uuid()
  const p={token,seen:t,name:String(d.name||'玩家').slice(0,8),avatar:d.avatar,answers:[]}
  pick(r,p,d);r.players.push(p);rooms.set(code,r)
 }
 const me=r?.players.findIndex(p=>p.token===token)
 check(me>=0,'房間已失效')
 tick(r,t)
 const p=r.players[me];p.seen=t;r.last=t
 if(action!=='poll')r.activity=t
 if(action==='leave'){
  if(['result','fight'].includes(r.phase))p.left=true
  else r.phase='closed'
 }
 if(action==='emoji'&&[0,1,2,3].includes(d.icon))p.emoji={icon:d.icon,until:t+2400}
 if(r.phase==='lobby'){
  if(action==='pick'&&!p.ready)pick(r,p,d)
  if(action==='ready')p.ready=!!d.ready
  if(r.players.length===2&&r.players.every(x=>x.ready)){
   r.phase='quiz';r.start=t+3000;r.index=0;r.q=questions()
  }
 }
 if(action==='answer'&&r.phase==='quiz'&&d.match===r.match&&r.index===d.index&&t>=r.start&&!p.answers[r.index]){
  const q=r.q[r.index]
  check(q.options.includes(d.value))
  p.answers.push({ok:q.a*q.b===d.value,ms:t-r.start})
  if(r.players.every(x=>x.answers.length>r.index))advance(r,t)
 }
 if(action==='again'&&r.phase==='result'&&r.match===d.match){
  p.again=true
  if(r.players.every(x=>x.again&&!x.left)){
   for(const x of r.players)Object.assign(x,{answers:[],ready:false,again:false})
   Object.assign(r,{phase:'lobby',match:uuid(),fight:null})
  }
 }
 const {phase,match,fair,fight,index,start}=r
 return {code,token,me,t,phase,match,fair,fight,
  players:r.players.map(x=>({name:x.name,avatar:x.avatar,id:x.id,rpm:x.rpm,ready:x.ready,again:x.again,left:x.left,
   emoji:x.emoji,offline:t-x.seen>4500,count:x.answers.length,
   ...(fight?{grade:x.grade,correct:x.correct,avg:x.avg,power:x.power}:{})})),
  ...(phase==='quiz'?{index,start,q:t>=start?r.q[index]:null}:{})}
}
setInterval(()=>{
 limits.clear()
 for(const [k,r] of rooms)if(Date.now()-r.activity>600000||r.phase==='closed')rooms.delete(k)
},60000).unref()
let lan;try{lan=Object.values(os.networkInterfaces()).flat().find(x=>x.family==='IPv4'&&!x.internal)?.address}catch{}
const port=Number(process.env.PORT||8080)
const server=http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 const path=req.url.split('?')[0]
 if(path==='/api'&&req.method==='POST'){
  res.setHeader('Content-Type','application/json')
  try{
   check(req.headers['content-type']==='application/json','格式錯誤')
   let body='';for await(const chunk of req){body+=chunk;if(body.length>4096)throw Error('過長')}
   const result=handle(JSON.parse(body),Date.now(),req.socket.remoteAddress)
   if(lan&&/^(localhost|127\.0\.0\.1):/.test(req.headers.host))result.invite='http://'+lan+':'+port+'/'
   res.end(JSON.stringify(result))
  }catch(e){res.end(JSON.stringify({error:e.message}))}
  return
 }
 const file=path==='/'?'index.html':path.slice(1)
 if(!/^[\w.-]+\.(html|js|png|webp|webmanifest)$/.test(file)){res.writeHead(404);return res.end()}
 const stream=fs.createReadStream(__dirname+'/'+file)
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',js:'text/javascript',png:'image/png',webp:'image/webp',webmanifest:'application/manifest+json'})[file.split('.').pop()])
 if(file.endsWith('.webp'))res.setHeader('Cache-Control','public,max-age=86400')
 stream.on('error',()=>{res.writeHead(404);res.end()}).pipe(res)
})
if(require.main===module)server.listen(port,'0.0.0.0',()=>console.log('http://localhost:'+port+'   http://'+lan+':'+port))
module.exports={spiritStrike,handle,server,duelChance,battle}
