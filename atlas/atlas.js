const $=s=>document.querySelector(s),map=$('#map'),canvas=$('canvas')
const groups=['卷首','求解','习得','问学','远眺','未探明海域'],colors=['#974329','#2a605a','#674589','#8c532e','#365473','#7a715e']
const articles=[
['许愿的模型，和还没塌的墙','卷首 · 许愿的模型',0,23,'','大三那年，有些题我明明知道答案在哪一页，还是花了很长时间，一道一道地解。如今，连我自己还不知道答案的题，似乎也可以交给大模型去试了。'],
['写出来，和写对','写出来，和写对',1,7,'written-vs-right','最早我把式子写好，让 AI 写代码。后来有几次，改的是我那份模型。'],
['我凭什么说它错了','我凭什么说它错了',1,6,'self-review','三份程序都说十二分钟已经最优。我手里却有一张五分钟就能做完的排程。'],
['为什么总容量够，任务还是排不进去？','总容量够，为什么排不进？',1,3,'why-capacity','明明还有四张空闲的 GPU，为什么四卡任务还得等？'],
['我还没来得及猜','我还没来得及猜',2,4,'before-i-could-guess','现在等我打开报告，方法、结果、解释，已经挨得整整齐齐。'],
['那些没有写进论文里的日子','那些没写进论文的日子',2,4,'days-off-the-page','紫皮书里的算法还值得自己写一遍吗？我想给学弟两个听起来有点拧巴的建议。'],
['我读懂了，但我想不出来','读懂了，却想不出来',2,4,'reading-and-thinking','证明一开始就送了我一样最贵的东西。它替我把那几个点圈好了。'],
['论文里没有写的那九十九次','没写进论文的九十九次',3,4,'ninety-nine-trials','我让它都试一下，别人也让它都试一下。怎么到了别人那里，我就嫌他在炼丹了？'],
['这堵墙可能怎么塌','这堵墙可能怎么塌',4,7,'when-the-wall-falls','我原来以为，墙塌的时候，自己总会听见一点动静。也许那天我只是少回了一条消息。'],
['科研还需要学徒期吗？','未探明 · 学徒期',5,0,'','如果做研究时最初几年那些笨拙的活都有人替我做了，我该到哪里去学会挑它的毛病？'],
['最优解之外的生活','未探明 · 最优解之外',5,0,'','有一天，我不用再为解出一道题证明什么了。那个空出来的下午，我还会拿来做题吗？'],
['当好奇心不再昂贵','当好奇心不再昂贵',2,5,'curiosity','大三那年，老师给我们看了一辆小车。最近看一位同学用 GPT 写 CUDA，我又想起了那堂课。']]
const published=articles.map((entry,i)=>entry[3]?i:null).filter(i=>i!==null)
// 同一件事在两篇文章里有不同的问法。按出发篇目选用荐读语。
const links=[
[11,5,'要是那位同学学的是运筹，我还会劝他把紫皮书里的程序亲手写一遍。为什么？','我劝学弟别省的那段工夫，换成 CUDA，自己倒很乐意省下来。'],
[11,4,'程序一次就跑对了，我还会好奇它为什么慢吗？','要是结果来得再早些，有些问题恐怕连冒头的机会都没有。'],
[11,8,'车往哪儿开，我想自己定。可要是哪天连目的地都有了默认选项呢？','先不谈还有没有人需要我开车。真让我自己选，我想去哪儿？'],
[11,0,'同样是学弟学妹借助 AI，听到他们做出 Benders 分解时，我可没这么高兴。','换成我当年没能接着学的 CUDA，怎么又觉得他们很幸运？'],
[0,5,'书里连程序都有了。要是学弟来问，我还劝他自己写一遍吗？','当初我把这本书一页页做完，图的究竟是什么？'],
[0,1,'我原来只肯把代码交给它。后来，它替我省掉了两个下标。','当我第一次听说，连 Benders 分解也能交给它做，我可没这么坦然。'],
[0,7,'同一句「都试一下吧」，轮到我审稿，怎么就听着不大对了？','假如人人都能把一百次尝试写成一篇论文，谁有工夫把它们读完？'],
[0,8,'我给自己留了个驾驶员的位置。可要是有一天，连那句「可以，接着做」都省了呢？','那盏灯之所以能指路，靠的是我从前也走过弯路。'],
[1,2,'同样写换产，少两个下标有时很巧妙，少问一句「中间还做过什么」却能算错七分钟。','这回再看换产。要是每次换产都一样贵，哪些变量可以省掉？'],
[1,3,'模型能少写两个下标，四张卡的机器编号也能省吗？','机器编号不能省。可换个问题，有两个下标我起初压根没想到可以删。'],
[2,3,'一张排程漏看了中间的乙，一张表漏看了卡在哪台机器上。','四张卡凑不齐，十二分钟却能缩成五分钟。把安排写在纸上，错处就露出来了。'],
[2,8,'万一它圈出了我证明里的一行，反倒是我看不出错呢？','把最后一关留给我，总得先问问，我还把不把得住。'],
[5,2,'只改一行题目，原来能用的办法就错了。三份程序一起算错时呢？','我今天会留意这一行，多半因为从前也在这里栽过跟头。'],
[5,6,'学弟偷偷改一行题目，和把证明里圈好的那几个点擦掉，难处很像。','把书递给学弟，请他改一道题。这回换我做。'],
[6,4,'证明把该圈的点圈好了。实验报告也会替我省掉一次猜错的机会。','报告先给出了结果，证明先给出了提示。都拿开，我能认出什么？'],
[4,7,'我先猜，是想知道自己懂了多少。写论文时先猜，还得让别人看见我猜错的那几次。','要是第七十三次实验还没跑，我会押它赢吗？'],
[4,1,'多添一组约束，求解会快吗？先看看同一道题还能怎么写。','一个更紧的写法，跑起来就一定更快吗？'],
[6,1,'那条漂亮的割，我看懂以后也想问一句，最初是谁想到的？','那句「这也想得出来」，轮到我自己想时，要从哪里下手？'],
[7,5,'论文里略去的九十九次，和写论文以前走过的弯路，哪些值得讲给后来的人听？','走过的弯路，不一定都得写进论文。可要是弯路决定了结论呢？'],
[3,8,'四张卡该留给谁？换成一群同时做实验的 Agent，谁来安排它们？','要替一群 Agent 调度算力，先弄清「还有四张卡」意味着什么。'],
[5,9,'哪些笨功夫值得留给初学者？','我给学弟的两个建议，直到现在听着还有点拧巴。'],
[8,10,'即便不必再点火，我还想给那台机车上点油。','先回到那间研究室，看看最后一个人怎么离开。']]
const coords=[
[50,65,50,55],[35,25,25,23],[26,47,24,33],[20,36,24,44],[65,25,75,23],
[81,37,76,33],[74,48,76,44],[22,58,25,66],[78,58,75,66],
[50,36,50,10],[34,13,35,16],[66,13,65,16],[36,80,35,80],[64,80,65,80]]
const place=(n,[x,y,mx,my])=>{for(const [k,p] of Object.entries({x,y,mx,my}))n.style.setProperty('--'+k,p+'%')}
let picked=0,focus=null,pair=null,all=false,trail=false,visits=[]
try{visits=JSON.parse(localStorage.getItem('atlas.visits')||'[]')}catch{}
const nodes=articles.map(([title,,g],i)=>{
 const n=document.createElement('button');n.style.setProperty('--color',colors[g])
 if(published.includes(i)){
  n.className=i===11?'pin curiosity':i?'pin':'pin origin';place(n,coords[published.indexOf(i)])
  n.innerHTML='<i aria-hidden="true"></i><b>'+title+'</b>';map.append(n)
  n.onpointerenter=e=>{if(e.pointerType==='mouse'){focus=i;draw()}}
  n.onpointerleave=()=>{focus=null;draw()}
 }else{n.textContent=title;$('.unknown div').append(n)}
 n.onclick=()=>select(i,true)
 return n
})
groups.slice(1,5).forEach((title,j)=>{
 const n=document.createElement('div');n.className='zone';place(n,coords[j+published.length]);n.textContent=title
 n.style.setProperty('--color',colors[j+1]);map.append(n)
})
function draw(){
 const w=map.clientWidth,h=map.clientHeight,d=Math.min(2,devicePixelRatio),r=map.getBoundingClientRect()
 const bounds=e=>{const a=e.getBoundingClientRect();return [a.left-r.left-1,a.top-r.top-1,a.width,a.height]}
 const pts=nodes.map(n=>{if(!n.querySelector("i"))return null;let [x,y,b,c]=bounds(n.querySelector('i'));return [x+b/2,y+c/2]})
 const active=focus??picked,near=new Set([active])
 canvas.width=w*d;canvas.height=h*d
 const ctx=canvas.getContext('2d');ctx.scale(d,d)
 function path(a,b,depth){
  if(!pts[a]||!pts[b])return
  let [x,y]=pts[a],[u,z]=pts[b]
  const bend=a===1&&b===4?-.18:a===0&&b===5?.23:a===0&&b===1?-.22:.12
  ctx.beginPath();ctx.moveTo(x,y)
  ctx.quadraticCurveTo((x+u)/2-(z-y)*bend,(y+z)/2+(u-x)*bend,u,z)
  ctx.strokeStyle=['#47746b','#355f59','#a1462c','#aa532c'][depth]
  ctx.globalAlpha=[.37,.86,1,.9][depth];ctx.lineWidth=[1,1.55,2.1,2.4][depth]
  ctx.setLineDash(depth===3?[1,5]:depth===0?[2,5]:[5,5]);ctx.lineCap='round';ctx.stroke()
 }
 const chosen=[]
 for(const [a,b] of links){
  if(a===active||b===active){near.add(a);near.add(b);chosen.push([a,b])}
  else if(all)path(a,b,0)
 }
 for(const [a,b] of chosen)path(a,b,pair===null?1:0)
 if(pair!==null)path(...pair,2)
 if(trail)visits.slice(1).forEach((v,i)=>path(visits[i],v,3))
 map.querySelectorAll('b,.zone').forEach(n=>{const [x,y,w,h]=bounds(n);ctx.clearRect(x-2,y-1,w+4,h+2)})
 nodes.forEach((n,i)=>{n.classList.toggle('faint',focus!==null&&!near.has(i));n.classList.toggle('seen',trail&&visits.includes(i));n.classList.toggle('path',!!pair?.includes(i))})
 $('#hint').textContent=trail?'从海图打开过 '+new Set(visits).size+' 篇文章，航迹仅保存在这台设备上。':!published.includes(picked)?'这道题还没想好，先把它留在海图的空白处。':'点选篇名，沿着一个问题读下去。'
}
function select(i,interact=false){
 picked=i;pair=null;focus=null
 nodes.forEach((n,j)=>n.setAttribute('aria-pressed',i===j))
 const [title,,g,min,slug,q]=articles[i]
 $('.meta').innerHTML='<span>'+groups[g]+(i===3?' · 技术手记':i>0&&min?' · 随笔':'')+'</span><span>'+(min?'约 '+min+' 分钟':'尚未成文')+'</span>'
 $('h2').textContent=title;$('#excerpt').textContent=q
 $('#read').hidden=!min;$('#read').href=slug?'../writing/'+slug+'/':'../foreword/'
 $('#next').textContent=min?'沿此继续':'问题从这里来'
 $('#related').replaceChildren()
 for(const [a,b,forward,back] of links)if((a===i||b===i)&&(!min||articles[a][3]&&articles[b][3])){
  const j=i===a?b:a,btn=document.createElement('button')
  btn.innerHTML=articles[j][0]+' <span>↗</span><small>'+(i===a?forward:back)+'</small>'
  btn.onpointerenter=btn.onfocus=()=>{pair=[a,b];draw()}
  btn.onpointerleave=btn.onblur=()=>{pair=null;draw()}
  btn.onclick=()=>select(j,true);$('#related').append(btn)
 }
 draw();history.replaceState(null,'','#a-'+i)
 if(interact&&matchMedia('(max-width:1060px)').matches)$('aside').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
$('#lines').onclick=e=>{all=!all;e.target.setAttribute('aria-pressed',all);draw()}
$('#random').onclick=()=>{const options=published.filter(i=>i!==picked);select(options[Math.floor(Math.random()*options.length)],true)}
$('#trail').onclick=e=>{trail=!trail;e.target.setAttribute('aria-pressed',trail);draw()}
$('#read').onclick=()=>{if(visits.at(-1)!==picked)visits.push(picked);try{localStorage.setItem('atlas.visits',JSON.stringify(visits))}catch{}draw()}
function openHash(){select(Number(location.hash.match(/^#a-(1[01]|[0-9])$/)?.[1]||0))}
window.onhashchange=openHash;openHash()
new ResizeObserver(draw).observe(map);document.fonts.ready.then(draw)
