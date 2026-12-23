const models=[["蒼龍神劍", "BX-01", "3-60", "F", "攻擊", 1, [[55, 25, 20], [15, 9, 6], [40, 15, 10]], 35, 80, 60], ["惡魔紅鐮", "BX-02", "4-60", "T", "平衡", 1, [[30, 35, 35], [11, 13, 6], [35, 20, 20]], 25, 80, 60], ["魔導幻箭", "BX-03", "4-80", "B", "持久", 1, [[15, 30, 55], [11, 11, 8], [15, 25, 50]], 10, 30, 80], ["騎士重盾", "BX-04", "3-80", "N", "防禦", 1, [[20, 55, 25], [15, 7, 8], [10, 50, 30]], 10, 30, 80], ["鳳凰飛翼", "BX-23", "9-60", "GF", "攻擊", 1, [[65, 30, 20], [13, 10, 7], [50, 5, 5]], 40, 80, 60], ["蒼穹龍騎士", "BX-34", "2-60", "C", "攻擊", -1, [[60, 15, 25], [16, 8, 6], [40, 5, 10]], 45, 80, 60], ["蒼龍爆刃", "UX-01", "1-60", "A", "攻擊", 1, [[70, 20, 10], [17, 9, 4], [40, 10, 10]], 40, 80, 60], ["惡魔重錘", "UX-02", "3-70", "H", "平衡", 1, [[50, 25, 25], [15, 8, 7], [30, 35, 20]], 15, 80, 70], ["魔導神杖", "UX-03", "5-70", "DB", "持久", 1, [[15, 25, 60], [12, 8.5, 9.5], [15, 20, 55]], 10, 30, 70], ["雄獅巔峰", "UX-06", "7-60", "GN", "防禦", 1, [[15, 70, 15], [8, 14, 8], [20, 40, 10]], 30, 30, 60]]
models[6]=['蒼龍爆刃','BX-20','4-60','R','攻擊',1,[[50,25,25],[11,13,6],[40,10,20]],30,80,60]
models[7]=['惡魔重錘','BX-21','5-60','HT','平衡',1,[[35,40,25],[12,9,9],[30,25,20]],25,80,60]
const colors=['71edff1965e7','ffdd72cd243c','fff194df9413','88ffba098763','ffbd57ed173f','90f4ff302994','cafaff1741bb','ff9bce97185d','fff78be38820','88ffca008779']
const extras=`騎士長槍 BX-13 4-80HN D 3 009b99
鮫鯊鋒鰭 BX-14 3-60LF A 3 134599
雄獅獵爪 BX-15 5-60P B 5 c99020
王蛇鞭尾 BX-16 5-80O S 5 812983
戰犀號角 BX-19 3-80S D 8 687435
飛龍旋翼·5-80GB BX-24 5-80GB S 6 9952ae
獨角刺心 BX-26 5-60GP B 4 27a0c6
幻神護甲 BX-27 9-80GN D 8 53355e
暴龍霹擊 BX-31 4-70Q A 4 d32118
皓戰猛虎 BX-33 3-60U B 6 e8c24f
玄冥戰甲 BX-35 4-60D D 4 465354
巨鯨怒濤 BX-36 5-80E B 5 037bae
熊熊護盾 BX-37 5-60F D 6 965434
赫燃天鳳 BX-38 4-70TP B 6 dc2616
護城龍神 BX-39 7-80GP B 4 653395
三角強襲 BX-44 M-85BS D 3 229946
武士魂斬 BX-45 6-70M B 4 762c75
蒼穹龍神 BX-46 4-60F A 3 2246aa
戰羊阻截 BX-46 7-70T D 3 906849
蒼龍突擊 BX-49 4-50FF A 3 006cca
天堂日輪 BX-50 0-80DS S 6 f5a416
輝耀龍騎士 BX-52 6-60LC A 6 2559a3
蒼龍神劍V2 BX-53 3-60F A 3 015acc
惡魔紅鐮V2 BX-53 4-60T B 12 d01826
魔導幻箭V2 BX-53 4-80B S 3 e3b706
騎士重盾V2 BX-53 3-80N D 6 037b43
凱旋極神 BX-54 0-70LP A 6 6561c1
猛獁獠牙 BX-00 2-80E B 4 875540
巨鱷碾碎 BX-00 3-60Q A 3 189652
雷霆天龍 BX-00 1-60F A 3 cc3039
神力聖劍 BXG-13 3-60GF A 4 134cb5
暴風巨神 BXG-21 2-70M B 3 dc2823
惡魔戰鎚 UX-02 3-70H B 3 971336
忍者闇影 UX-05 1-80MN D 4 502f87
鳳凰尾翼 UX-07 9-70G A 3 e12416
飛龍旋翼·2-60S UX-07 2-60S S 4 008f91
魔獸護甲 UX-07 1-80GF D 8 204b8a
霜輝銀狼 UX-08 3-80FB S 8 718c98
武士星劍 UX-09 2-70L A 4 d52119
騎士圓甲 UX-10 3-85BS D 6 086b3b
虎頭蜂碉堡 CX-00 R7-60T B 6 e18b04
海妖里格爾 CX-00 S3-70O S 5 1563bc
暴風天馬 BX-00 3-70RA A 3 1253b6
暴風龍騎士 BX-00 4-60RA A 4 2178c6
烈焰飛鳳S BX-00 3-80T B 4 132eaa
銀牙烈虎S BX-00 4-80P B 4 608fc1
堅甲戰龜S BX-00 7-60D D 8 009444
鋼鐵人×薩諾斯 BXG-29 - B 4 98236a
柯博文×密卡登 BXG-36 - A 4 682891
暴龍×滄龍 BXG-40 - B 4 008799
暴龍霸擊 UX-10 1-60RA A 4 b21b1b
翼龍神翼 UX-10 7-70B S 6 822582
衝擊龍神 UX-11 9-60LR A 3 09459e
幽靈元魂 UX-12 0-80GB S 5 b84695
魔像奇岩 UX-13 1-60UN D 8 087641
天蠍長矛 UX-14 0-70Z B 3 592484
鮫鯊狂鱗 UX-15 4-50UF A 3 017693
暴龍咆哮 UX-15 1-70L A 4 d54a15
時鐘幻象 UX-16 9-65B S 12 e1a125
隕星龍騎士 UX-17 3-70J A 6 25439e
古屍詛咒 UX-18 7-55W D 6 078b89
子彈獅鷲 UX-19 H D 6 834e2a
榮耀戰神 UX-20 LF A 3 1046ad
惡魔幽冥 UX-21 - B 6 791433
消逝路西法 UX-22 WW D 6 62258b
空力天馬 UX-00 3-70A A 3 038da7
大蛇星叢 UX-00 - A 8 323e94
飛龍颶風 UX-00 - S 6 119255
蒼龍勇氣 CX-01 S6-60V A 3 0e62b2
魔導至尊 CX-02 R4-55LO S 3 dfab0e
英仙幽冥 CX-03 B6-80W D 3 4c3375
惡魔獵魂 CX-05 T4-70K B 4 9b1835
極狐九尾 CX-06 J9-70GR B 9 d8cfbd
天馬爆擊 CX-07 ATr A 3 2688be
魔犬烈焰 CX-08 W5-80WB S 6 dd5d0f
焰神滅世 CX-09 S5-70TK B 5 ab2616
銀狼狩獵 CX-10 F0-60DB S 12 73b3c8
帝王威能 CX-11 HOp B 6 bf8517
鮫鯊撕裂 CX-11 5-60FB S 3 0b60b5
鳳凰閃焰 CX-12 Z9-80WW D 3 ca1919
龍王閃擊 CX-13 1-50I A 6 1757b4
騎士堡壘 CX-14 8-70UN D 6 078e45
邪神狂怒 CX-15 4-55Y B 6 6a2671
獨角獸三角 CX-17 PO3-60GU B 3 6c73ba
腕龍鞭打 CX-18 5-70Nr D 3 017a80
巨鱷碾壓 CX-19 TQ5-50GN D 3 108244
鳳凰戰壓 CX-20 WHM-65MT B 3 cf1b21
惡魔紅鐮2.0 CX-20 - B 12 c11c1a
迪卡狂怒 CX-00 - A 4 3c337f
戰神伏特 CX-00 S4-70V A 3 0269ba
`.trim().split('\n').map((line,k)=>{
 const [name,key,parts,type,count,color]=line.split(' '),n=+count
 const [,r,t]=parts.match(/^(.+-\d+)([A-Za-z]+)$/)||['',k<50?'聯名':'',k<50?'特製':parts==='-'?'':parts]
 const h=parseInt(r.split('-')[1])||65
 const [style,blade,bit,dash,tip,orbit]={A:['攻擊',[57,24,19],[44,12,10],38,12,.99],D:['防禦',[21,56,23],[13,44,26],15,3,.48],S:['持久',[17,28,55],[15,24,49],12,4,.56],B:['平衡',[36,34,30],[31,26,23],26,7,.82]}[type]
 const weight=({LF:2,GF:6,FF:7,Q:5,DB:4,GN:3,BS:5,RA:6}[t]||0)
 const vals=[blade.map((v,i)=>v+((n*3+h+k*(i+2))%9)-4+weight),[10+n%6,8+h%7,8+n%3],bit]
 models.push([name,key,r,t,style,[31,39,53,54].includes(k+10)?-1:1,vals,dash+n%5,/[FQTHL]$/.test(t)?80:40,h])
 colors.push(color+'dfe6f0')
 return {n,body:parseInt(color,16),tip,orbit,type,book:k<40?1+Math.floor(k/10):k<50?9:Math.floor(k/10)}
})
const ladder=[{"i":8,"w":1173,"rate":39.5},{"i":15,"w":1174,"rate":39.5},{"i":77,"w":1188,"rate":40},{"i":61,"w":1226,"rate":41.3},{"i":68,"w":1249,"rate":42.1},{"i":84,"w":1251,"rate":42.1},{"i":63,"w":1255,"rate":42.3},{"i":2,"w":1262,"rate":42.5},{"i":30,"w":1281,"rate":43.1},{"i":47,"w":1282,"rate":43.2},{"i":13,"w":1289,"rate":43.4},{"i":51,"w":1295,"rate":43.6},{"i":34,"w":1310,"rate":44.1},{"i":45,"w":1310,"rate":44.1},{"i":88,"w":1318,"rate":44.4},{"i":79,"w":1334,"rate":44.9},{"i":89,"w":1367,"rate":46},{"i":86,"w":1376,"rate":46.3},{"i":35,"w":1378,"rate":46.4},{"i":1,"w":1382,"rate":46.5},{"i":74,"w":1396,"rate":47},{"i":65,"w":1402,"rate":47.2},{"i":3,"w":1403,"rate":47.2},{"i":22,"w":1405,"rate":47.3},{"i":80,"w":1409,"rate":47.4},{"i":71,"w":1412,"rate":47.5},{"i":70,"w":1420,"rate":47.8},{"i":94,"w":1421,"rate":47.8},{"i":73,"w":1424,"rate":47.9},{"i":5,"w":1428,"rate":48.1},{"i":50,"w":1431,"rate":48.2},{"i":7,"w":1439,"rate":48.5},{"i":37,"w":1439,"rate":48.5},{"i":21,"w":1444,"rate":48.6},{"i":91,"w":1444,"rate":48.6},{"i":97,"w":1445,"rate":48.7},{"i":23,"w":1447,"rate":48.7},{"i":33,"w":1450,"rate":48.8},{"i":55,"w":1450,"rate":48.8},{"i":64,"w":1450,"rate":48.8},{"i":41,"w":1455,"rate":49},{"i":42,"w":1459,"rate":49.1},{"i":9,"w":1462,"rate":49.2},{"i":92,"w":1467,"rate":49.4},{"i":85,"w":1468,"rate":49.4},{"i":14,"w":1478,"rate":49.8},{"i":93,"w":1479,"rate":49.8},{"i":49,"w":1488,"rate":50.1},{"i":20,"w":1489,"rate":50.1},{"i":19,"w":1492,"rate":50.2},{"i":26,"w":1494,"rate":50.3},{"i":57,"w":1494,"rate":50.3},{"i":87,"w":1494,"rate":50.3},{"i":56,"w":1503,"rate":50.6},{"i":43,"w":1505,"rate":50.7},{"i":28,"w":1506,"rate":50.7},{"i":16,"w":1509,"rate":50.8},{"i":59,"w":1516,"rate":51},{"i":17,"w":1517,"rate":51.1},{"i":82,"w":1519,"rate":51.1},{"i":12,"w":1522,"rate":51.2},{"i":96,"w":1522,"rate":51.2},{"i":90,"w":1525,"rate":51.3},{"i":54,"w":1534,"rate":51.6},{"i":66,"w":1539,"rate":51.8},{"i":10,"w":1542,"rate":51.9},{"i":95,"w":1546,"rate":52.1},{"i":67,"w":1553,"rate":52.3},{"i":6,"w":1558,"rate":52.5},{"i":36,"w":1560,"rate":52.5},{"i":69,"w":1565,"rate":52.7},{"i":25,"w":1567,"rate":52.8},{"i":24,"w":1568,"rate":52.8},{"i":81,"w":1575,"rate":53},{"i":62,"w":1578,"rate":53.1},{"i":32,"w":1584,"rate":53.3},{"i":75,"w":1584,"rate":53.3},{"i":44,"w":1585,"rate":53.4},{"i":48,"w":1586,"rate":53.4},{"i":99,"w":1587,"rate":53.4},{"i":46,"w":1596,"rate":53.7},{"i":39,"w":1600,"rate":53.9},{"i":76,"w":1600,"rate":53.9},{"i":0,"w":1602,"rate":53.9},{"i":83,"w":1607,"rate":54.1},{"i":58,"w":1625,"rate":54.7},{"i":4,"w":1630,"rate":54.9},{"i":27,"w":1630,"rate":54.9},{"i":31,"w":1641,"rate":55.3},{"i":11,"w":1658,"rate":55.8},{"i":72,"w":1678,"rate":56.5},{"i":52,"w":1679,"rate":56.5},{"i":78,"w":1681,"rate":56.6},{"i":98,"w":1684,"rate":56.7},{"i":38,"w":1692,"rate":57},{"i":40,"w":1706,"rate":57.4},{"i":53,"w":1706,"rate":57.4},{"i":18,"w":1743,"rate":58.7},{"i":29,"w":1752,"rate":59},{"i":60,"w":1757,"rate":59.2}]
function rivalAt(f){
 const zone=Math.floor((f-1)/10),slot=(f-1)%10,regular=ladder.length-10
 return slot===9?ladder[regular+zone]:ladder[(zone*9+slot)%regular]
}
const unlockFloor=[]
for(let f=1;f<=100;f++)unlockFloor[rivalAt(f).i]=f
function initialRPM(i){
 const f=unlockFloor[i]||0
 if(!f)return 2000
 if(f===100)return 5500
 if(f%10===0)return [3500,3700,3900,4100,4300,4500,4700,4850,5000][f/10-1]
 const [first,last,start]=f<30?[1,29,2000]:f<60?[31,59,2500]:[61,99,3000]
 return start+10*Math.round(50*(f-first)/(last-first))
}
function growth(i,xp){
 
 const marks=[[0,1],[300,5],[1000,10],[2000,15],[3500,20],[5000,25]]
 const start=initialRPM(i)
 // Each training milestone earns one fifth of the remaining range from start to cap.
 for(let j=1;j<marks.length;j++){
 const [x,l]=marks[j-1],[y,k]=marks[j]
 if(xp<y){
 const fraction=(xp-x)/(y-x)
 return [Math.floor(l+fraction*(k-l)),Math.round(start+(12000-start)*(j-1+fraction)/5),y]
 }
 }
 return [25,12000,5000]
}
const attributes=models.map(m=>[0,1,2].map(i=>m[6].reduce((n,v)=>n+v[i],0)))
function collide(ids,rpm,random,initial,powered=false){
 let first=random()<(rpm[0]/(rpm[0]+rpm[1]))?0:1,other=1-first
 const [at,,st]=attributes[ids[first]],[,def,sta]=attributes[ids[other]]
 let boost=at>=100&&random()<.36,ratio=rpm[first]/rpm[other]
 const avoid=random()<.06+models[ids[other]][7]/500+(powered[other]?.1:0)
 let cost=[0,0]
 cost[first]=Math.ceil(rpm[first]*(.095-st*.00045))
 cost[other]=Math.ceil(rpm[other]*((.095-sta*.00045)+(avoid?0:(.22+at*.0012-def*.00095)*(powered[first]?1.25:1)*(boost?1.35:1)*Math.min(2,ratio))))
 for(let i=0;i<2;i++)cost[i]+=Math.ceil(initial[i]*.065)
 let type='',winner=first
 if(!avoid&&random()<Math.min(.44,(.045+at*.0009)*ratio*(boost?1.6:1)*80/def)){
 let roll=random()
 type=boost&&roll<.5?'極限':roll>.6+models[ids[other]][8]*.002?'爆裂':'出界'
 }else if(Math.min(...rpm.map((v,i)=>v-cost[i]))<=0){
 type='旋轉';winner=rpm[0]-cost[0]>rpm[1]-cost[1]?0:rpm[0]-cost[0]===rpm[1]-cost[1]?first:1
 }
 return {first,cost,type,winner,avoid,boost}
}
const points={旋轉:1,出界:2,爆裂:2,極限:3}
function chance(l,g){
 return l<5?0:[0,3,6,10,15,20][Math.floor(l/5)]+[10,5,2,0,0][g]
}
module.exports={growth,collide,points,chance}