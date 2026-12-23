const {handle}=require('./server.cjs'),assert=require('node:assert/strict')
let t=1000000
function call(action,p={},data={}){
 return handle({action,token:p.token,code:p.code,match:p.match,...data},t,'test')
}
const user={avatar:1,id:2,xp:0,owned:true}
for(const fair of [true,false]){
 let a=call('create',{}, {...user,fair}),b=call('join',{code:a.code},{...user,id:4,xp:5000})
 assert.notEqual(a.token,b.token)
 assert.equal(b.players[1].rpm,fair?5000:12000)
 assert.throws(()=>call('join',{code:a.code},user))
 assert.throws(()=>call('poll',{code:a.code,token:'no'}))
 call('ready',a,{ready:true});let q=call('ready',b,{ready:true})
 assert.equal(q.q,null)
 const keys=new Set()
 for(let i=0;i<5;i++){
  t=q.start+1200
  q=call('poll',a)
  assert.equal(q.index,i)
  assert.deepEqual(q.q,call('poll',b).q)
  assert.equal(new Set(q.q.options).size,6)
  keys.add([q.q.a,q.q.b].join('x'))
  let ans={index:i,value:q.q.a*q.q.b}
  call('answer',a,ans)
  assert.equal(call('answer',a,ans).players[0].count,i+1)
  assert.equal(call('poll',b).players[0].correct,undefined)
  t=q.start+8001
  q=call('poll',b)
 }
 assert.equal(keys.size,5)
 assert.equal(q.players[0].grade,0);assert.equal(q.players[1].grade,5)
 assert.deepEqual(q.fight,call('poll',a).fight)
 t=q.fight.end+1
 assert.equal(call('poll',a).phase,'result')
 call('leave',a)
 assert.equal(call('poll',b).phase,'result')
 assert.equal(call('poll',b).players[0].left,true)
}
console.log('PASS')
