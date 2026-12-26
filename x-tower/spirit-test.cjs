const {battle,duelChance}=require('./server.cjs'),assert=require('node:assert/strict')
;[55,40,30,20,10,5].forEach((rate,g)=>{
 for(const [gap,rpm,dec,bonus] of [[0,.2,false,0],[2,.9,false,10],[3,.9,false,15],[0,.19,false,5],[0,1,true,15],[3,.19,false,20]])
  assert.equal(duelChance(g,gap,rpm,dec),Math.min(70,rate+bonus))
})
let dual=0
for(let n=0;n<1000;n++){
 const r={fair:true,players:[0,1].map(id=>({id,rpm:5000,answers:Array(5).fill({ok:true,ms:900})}))}
 battle(r,0)
 const all=r.fight.events.flatMap(e=>e.spirits)
 assert.equal(new Set(all).size,all.length)
 if(r.fight.events.some(e=>e.spirits.length===2))dual++
}
console.log({dual})
const {spiritStrike}=require('./server.cjs')
assert.deepEqual(spiritStrike([300,600],[2000,5000],[0]).after,[300,100])
assert.deepEqual(spiritStrike([300,600],[2000,5000],[1]).after,[100,600])
assert.deepEqual(spiritStrike([300,600],[2000,5000],[0,1]).after,[200,350])
assert.equal(spiritStrike([100,250],[2000,5000],[0,1]).draw,true)
assert.equal(spiritStrike([300,500],[2000,5000],[0]).ko,true)
assert.deepEqual(spiritStrike([300,600],[2000,5000],[]).damage,[0,0])
