/* 看電影、釣魚、浮潛、挖冰、婆婆聊天：畫面以外的內容都在這裡 */
window.Fun=G=>{const{$,R,cl,TAU,el,ln,pa,at,body,circ,blob,mug,DR,SP,VS,tone,note,toast,esc,draw}=G,S=()=>G.S;
const cc=()=>G.c,A=()=>G.isl3.act,st=()=>G.isl3.st;
const noise=(n=3,f=900,v=.05)=>{for(let i=0;i<n;i++)tone(f*(.7+R()*.8),.03,'square',v*(.5+R()*.5),i*.035,f*.4)};
const pearl=(a,b)=>{const g=Math.max(a*G.mult(),G.rate()*b);G.earn(g);return G.fmt(g)};
const save=()=>{G.local();G.cloud()};
/* ---------- 魚的畫法：臉朝右 ---------- */
const fsh=(k,o={})=>{const{l=44,h=26,tail='f',e=26,ey=-5,s=.85,mid,dor=1}=o;
 at(-l+4,0,0,()=>pa(tail==='r'?'M8 0C-6 -20 -22 -16 -20 0C-22 16 -6 20 8 0Z':tail==='s'?'M8 0L-26 -26Q-14 0 -26 26Z':'M8 0C-6 -8 -14 -22 -24 -22C-20 -8 -20 8 -24 22C-14 22 -6 8 8 0Z',k[1]));
 if(dor)pa(`M${-l*.45} ${-h*.7}C${-l*.3} ${-h-14} ${l*.3} ${-h-12} ${l*.42} ${-h*.62}Z`,k[1]);pa(`M${-l*.35} ${h*.7}C${-l*.25} ${h+11} ${l*.02} ${h+9} ${l*.1} ${h*.75}Z`,k[1]);
 body(`M${-l} 0C${-l*.55} ${-h*1.25} ${l*.5} ${-h*1.35} ${l} 2C${l*.5} ${h*1.3} ${-l*.55} ${h*1.2} ${-l} 0Z`,k,l*.1,-h*.6,()=>{el(4,h*.95,l*.9,h*.62,k[2]);mid?.()});
 at(2,6,.45,()=>el(-7,2,11,6.5,k[1]));mug2(e,ey,s)};
const mug2=(x,y,s=1)=>{for(const q of[-1,1]){el(x+q*7*s,y,4.6*s,5.8*s,'#24262f');el(x+q*7*s-1.4*s,y-2*s,1.7*s,2*s,'#fff');el(x+q*13*s,y+7*s,3.8*s,2.3*s,'#ff9f98')}ln(`M${x-3*s} ${y+5.5*s}q${3*s} ${3.6*s} ${6*s} 0`,'#24262f',1.9*s)};
const dots=(n,c,r=3,w=30,h=16)=>{for(let i=0;i<n;i++)el(-w+(i*17)%(w*2),-h+(i*11)%(h*2-4),r,r*.85,c)};
/* 岸邊釣得到的。w 是出現的比重，n 是晚上加成 */
const FISH=[
 {n:'臭肚魚',f:'背鰭的刺有毒，釣到要先放鬆再小心解鉤。',w:10,z:[16,30],p:.7,d:()=>fsh(['#b9b06a','#837b41','#ece6b8'],{mid:()=>dots(22,'#f3ecc0',2.2)})},
 {n:'黑毛',f:'大名叫瓜子鱲，冬天最肥，磯釣的人最想遇見牠。',w:8,z:[22,42],p:1,d:()=>fsh(['#4d6378','#2f4052','#9fb4c2'],{h:29,mid:()=>{for(let i=-2;i<3;i++)ln(`M-34 ${i*8}H28`,'#3a4f62',1.6)}})},
 {n:'石斑魚',f:'很多石斑年輕時是女生，長大以後才變成男生。',w:6,z:[25,60],p:1.2,d:()=>fsh(['#c98a5a','#93592f','#f1d3ae'],{tail:'r',h:27,mid:()=>dots(18,'#7a4522',4)})},
 {n:'花身鯻',f:'台語叫花身仔，會用魚鰾發出咕咕的聲音。',w:10,z:[15,28],p:.7,d:()=>fsh(['#dfe7e4','#93a5a5','#ffffff'],{mid:()=>{for(const y of[-20,-10,1])ln(`M-40 ${y+4}Q0 ${y-9} 38 ${y+3}`,'#3b454c',4)}})},
 {n:'鸚哥魚',f:'會啃珊瑚礁，排出來的細沙，變成白色的沙灘。',w:6,z:[25,45],p:1,d:()=>fsh(['#45c0ae','#24897f','#ffb3c4'],{tail:'r',mid:()=>{for(let i=0;i<4;i++)for(let j=0;j<6;j++)ln(`M${-34+j*11+i%2*5} ${-18+i*10}q5 6 0 9`,'#ff9db4',2)}})},
 {n:'小管',f:'夏天夜裡，船把燈打開，牠們就成群聚過來。',w:7,nt:2.2,z:[12,30],p:.6,d:()=>{for(let i=0;i<6;i++)ln(`M30 ${-8+i*3.4}Q44 ${-16+i*7} ${56-Math.abs(i-2.5)*3} ${-20+i*8}`,'#e58ba0',4);pa('M-54 0L-24 -26L-16 0L-24 26Z','#e58ba0');body('M-56 0C-36 -16 0 -19 22 -15C32 -10 32 10 22 15C0 19 -36 16 -56 0Z',['#ffd3da','#e58ba0'],-14,-8,()=>dots(16,'#e8748f',2.2,38,12));mug2(20,-1,.8)}},
 {n:'花枝',f:'身體裡有一塊白白的硬殼，中藥行叫它海螵蛸。',w:5,nt:1.5,z:[15,30],p:.9,d:()=>{for(let i=0;i<6;i++)ln(`M28 ${-10+i*4}Q42 ${-14+i*6} 50 ${-14+i*7}`,'#a3744e',6);body(circ(-10,0,44,29),['#f1dcc0','#c99f74'],-22,-18);body(circ(-8,0,34,22),['#d5a679','#a3744e'],-20,-12,()=>{for(let i=0;i<6;i++)ln(`M${-34+i*10} -24q6 24 0 48`,'#f4e2c8',3)});mug2(20,-2,.85)}},
 {n:'紅甘',f:'會成群追著小魚跑，是釣友心裡的大力士。',w:3,rare:1,z:[45,95],p:1.6,d:()=>fsh(['#b7c4cf','#7d8f9f','#f4f7f8'],{l:52,h:23,tail:'s',e:32,mid:()=>{ln('M-50 0Q0 -6 50 -2','#f0b440',6);ln('M18 -24L40 -4','#7b6a4a',5)}})},
 {n:'土魠魚',f:'澎湖冬天的名產，游起來像一支銀色的箭。',w:2.4,rare:1,z:[60,110],p:1.8,d:()=>fsh(['#9fb9cc','#5f7f97','#f3f8fa'],{l:58,h:18,tail:'s',e:38,ey:-3,s:.75,mid:()=>{for(let i=0;i<11;i++)ln(`M${-44+i*8} -15v12`,'#5f7f97',2.4)}})},
 {n:'白帶魚',f:'休息的時候，會頭朝上，直直站在水裡。',w:2.6,nt:3,rare:1,z:[60,110],p:1.3,d:()=>{ln('M-54 26C-38 0 -26 34 -8 14C8 -6 12 -2 30 -10','#9fb0bd',15);ln('M-54 24C-38 -2 -26 32 -8 12C8 -8 12 -4 30 -12','#eef5f8',11);ln('M-44 6C-34 4 -26 20 -14 6C-2 -10 6 -14 24 -20','#c3d3dd',3);body('M18 -24C34 -32 50 -20 60 -10C46 0 30 4 18 -4Z',['#f4f9fb','#a9bac6'],26,-22);mug2(34,-16,.62)}},
 {n:'刺河豚',f:'生氣會鼓成一顆刺球，澎湖人叫牠刺規。',w:5,z:[18,35],p:.9,d:()=>{for(let i=0;i<20;i++)at(0,0,i/20*TAU,()=>pa('M32 -4L51 0L32 4Z','#a9844a'));at(-40,0,0,()=>el(-8,0,11,9,'#e9d08a'));body(circ(0,0,38,35),['#f0d795','#c5a05c'],-16,-20,()=>{el(4,28,36,22,'#fffbee');dots(12,'#8a6a3a',3.4,28,20)});mug2(10,-4,1.25)}},
 {n:'丁香魚',f:'小小一隻，曬乾就是澎湖有名的丁香魚乾。',w:9,z:[6,10],p:.45,d:()=>{for(const[x,y,q]of[[-8,-20,.55],[12,2,.68],[-14,22,.55]])at(x,y,0,()=>{cc().scale(q,q);fsh(['#cfe3ee','#8fb0c4','#ffffff'],{l:50,h:13,tail:'s',e:32,ey:-1,s:.9,dor:0,mid:()=>ln('M-46 -1H46','#eef8fc',5)})})}}];
/* 浮潛看得到的 */
const dr=(k,i,a)=>()=>DR[k]((a?VS:SP)[i].c,1.5);
const REEF=[
 {n:'小丑魚',f:'身上有一層黏液，所以不怕海葵的刺。',d:dr('clown',5)},
 {n:'綠蠵龜',f:'澎湖的望安島，是牠們回來生蛋的地方。',d:dr('turtle',0)},
 {n:'海馬',f:'睡覺的時候，用尾巴捲住海草，就不會漂走。',d:dr('horse',3)},
 {n:'魟魚',f:'喜歡把自己埋在沙裡，只露出兩隻眼睛。',d:dr('ray',8)},
 {n:'章魚',f:'可以在一秒之內，換成跟石頭一樣的顏色。',d:dr('octo',7)},
 {n:'藍倒吊',f:'尾巴兩側藏著小刀，平常會收起來。',d:()=>fsh(['#3f7fe8','#2352b0','#6fa6f7'],{h:29,tail:'s',mid:()=>{ln('M-40 -4C-20 -26 14 -26 22 -14C10 -12 0 4 -16 6','#1d2748',8);pa('M-60 -12L-34 0L-60 12Z','#ffd23f')}})},
 {n:'角蝶魚',f:'常常成雙成對一起游，像約好了一樣。',d:()=>{pa('M-10 -24C-14 -50 -30 -62 -44 -64C-28 -48 -26 -30 -26 -16Z','#fff');at(-38,2,0,()=>pa('M6 0L-18 -16Q-10 0 -18 16Z','#ffcf3f'));body('M-40 0C-26 -34 8 -36 26 -14L48 0L26 14C8 34 -26 34 -40 0Z',['#ffffff','#d5dfe2'],-6,-16,()=>{ln('M-26 -34Q-14 0 -26 34','#24262f',11);ln('M8 -36Q18 0 8 36','#24262f',13);ln('M-10 -36Q2 0 -10 36','#ffe27a',7)});mug2(28,-3,.62)}},
 {n:'獅子魚',f:'身上的長鰭很美，刺卻有毒，看看就好。',d:()=>{for(let i=0;i<8;i++)ln(`M${-24+i*7} -14Q${-32+i*8} -40 ${-40+i*10} ${-54+Math.abs(i-4)*3}`,i%2?'#f6e3cf':'#c2503a',5);for(let i=0;i<5;i++)ln(`M-4 10Q${-26+i*8} 26 ${-40+i*13} 48`,i%2?'#f6e3cf':'#c2503a',5);fsh(['#e9785c','#b0432f','#ffe7d6'],{h:23,tail:'r',dor:0,mid:()=>{for(let i=0;i<7;i++)ln(`M${-34+i*11} -30v60`,'#fff1e3',3.6)}})}},
 {n:'裸胸鯙',f:'一直張嘴不是在生氣，牠只是在呼吸。',d:()=>{ln('M-52 40C-54 6 -20 38 -10 10C-4 -10 6 -14 20 -14','#8a6a2e',26);ln('M-52 38C-54 4 -20 36 -10 8C-4 -12 6 -16 20 -16','#dcb653',21);body('M4 -28C22 -40 48 -34 56 -18C58 -8 40 2 22 4C8 2 -2 -14 4 -28Z',['#e8c566','#a9843a'],18,-28,()=>dots(12,'#7a5a22',2.6,40,30));ln('M34 -8Q46 -6 55 -14','#6a3a22',3);mug2(30,-18,.6)}},
 {n:'水母',f:'身體有九成以上都是水。',d:dr('jelly',10)},
 {n:'鯨鯊',rare:1,f:'背上的白點，每一隻都不一樣，像指紋。',d:dr('shark',1,1)},
 {n:'中華白海豚',rare:1,f:'會用哨音互相打招呼，每隻都有自己的聲音。',d:dr('dolphin',0,1)}];
const paint=k=>{if(k.startsWith('sx')){G.eggs.paint(k);return}if(k.startsWith('fib')){bottle();return}const i=parseInt(k.slice(2),10),t=k[0]==='f'?FISH:REEF;cc().scale(1.02,1.02);t[i].d()};

/* ---------- 面板 ---------- */
const B=(a,t,q)=>`<button data-x="${a}"${q?' class="q"':''}>${t}</button>`,panel=(h,b)=>{const e=$('#pray');e.innerHTML=(h?`<p>${h}</p>`:'')+`<div>${b||''}</div>`;e.classList.toggle('on',!!(h||b))},say=m=>{const p=$('#pray p');if(p&&p.textContent!==m)p.textContent=m};
let zone='',tok=0;
/* ---------- 釣魚 ---------- */
const F={ph:'',t:0,hold:false,ten:0,d:1,sg:0,fish:null};
const fishUI=k=>{F.ph=k;F.t=0;if(k==='idle')panel('海面很平靜，拋一竿看看。',B('cast','拋竿')+B('fdex','魚類圖鑑',1)+B('quit','收竿',1));
 if(k==='cast')panel('','');if(k==='wait'){F.w=2.4+R()*4.2;F.nib=R()<.6?F.w*.55:0;panel('浮標漂著，聽一下海。',B('back1','收回來',1))}
 if(k==='bite'){panel('<b>咬了！</b>',B('hook','拉竿'));tone(note(7),.16,'triangle',.14);tone(note(9),.2,'triangle',.14,.12);navigator.vibrate?.(60)}
 if(k==='reel'){F.ten=.25;F.d=1;F.sg=0;F.sT=1.2+R();F.hold=false;panel('按住收線，藍色標記到最右邊就釣到了。','<i id="ten"><b></b><u></u></i><button data-x="reel" id="reel">按住收線</button>')}};
const pickFish=()=>{const n=G.sky()==='night',w=FISH.map(f=>f.w*(n?f.nt||1:1));let q=R()*w.reduce((a,b)=>a+b,0);return Math.max(0,w.findIndex(v=>(q-=v)<0))};
const LET=['給撿到的你：今天有好好吃飯嗎？沒有的話，現在去。','我把煩惱寫在紙上，丟進海裡，然後它就變成你的瓶中信了。對不起，不過它已經泡爛了，讀不出來。','寫這封信的時候，我家寶寶終於睡了。我看著海，覺得自己很厲害。你也是。','海會把東西帶走，也會把東西送回來。慢慢等。','如果你正在懷疑自己，請把這個瓶子倒過來。沒有東西掉出來，對吧？因為你什麼都沒有少。','我學會了一件事：累的時候坐下來，不叫做放棄。','祝你今天遇到一隻肯讓你摸的貓。'];
const landed=async()=>{G.walk();const me=++tok,s=S(),D=s.fi,ok=()=>me===tok&&zone==='fish';F.ph='land';panel('','');
 if(F.fish===-2){await A().land('sxslip',1.4);if(!ok())return;G.eggs.fire(10);G.reveals.push({dr:()=>{cc().scale(1.2,1.2);G.eggs.paint('sxslip')},em:'咦？',title:'藍白拖一隻',text:'有人在海邊走丟了它。另一隻，可能正在另一片海裡找它。',btn:'放到岸邊等主人'});if(!G.hero)G.next();fishUI('idle');A().drop();return}if(F.fish<0){await A().land('fib',1.3);if(!ok())return;D.msg=G.today();const i=(D.ml=(D.ml??-1)+1)%LET.length;G.isl3.pop('瓶中信　+'+pearl(60,120));save();G.reveals.push({dr:()=>bottle(),em:'撿到瓶中信',title:'一封信',text:LET[i],btn:'收好'});if(!G.hero)G.next();fishUI('idle');return}
 const f=FISH[F.fish],r=R()**1.6,cm=+(f.z[0]+(f.z[1]-f.z[0])*r).toFixed(1);[3,5,8].forEach((n,i)=>tone(note(n),.28,'triangle',.11,.75+i*.1));await A().land('fi'+F.fish,1.1+Math.min(1.5,cm/50));if(!ok())return;
 const o=D.dex[F.fish],first=!o,rec=o&&cm>o.b;D.dex[F.fish]={n:(o?.n||0)+1,b:Math.max(cm,o?.b||0)};D.k++;G.isl3.pop(`${f.n}　+${pearl(f.rare?70:24,f.rare?130:45)}`);save();
 if(first)G.reveals.push({dr:()=>{cc().scale(1.3,1.3);f.d()},em:f.rare?'難得一見':'釣到新朋友',title:f.n,text:`${cm} 公分。${f.f}`,btn:'好可愛'});
 if(Object.keys(D.dex).length===12&&!D.all){D.all=1;s.glass+=3;G.reveals.push({dr:()=>{cc().scale(1.3,1.3);FISH[7].d()},em:'12 種都釣過了',title:'魚類圖鑑完成',text:'得到 3 片海玻璃，下一隻寶寶更容易異色。',btn:'太棒了'})}
 if(first&&!G.hero)G.next();F.ph='got';panel(`${f.n}，${cm} 公分${rec?'，破紀錄了':''}。`,B('free','放回海裡')+(D.bag<6?B('keep','留給婆婆煮湯',1):''))};
const bottle=()=>{at(0,4,.5,()=>{cc().globalAlpha=.35;el(0,46,40,8,'#0b3a45');cc().globalAlpha=1;body('M-9 -46H9V-26C22 -18 24 -8 24 4V36C24 44 18 48 0 48C-18 48 -24 44 -24 36V4C-24 -8 -22 -18 -9 -26Z',['#bfeee6','#6fbcb4'],-12,2,()=>{pa('M-13 0H13V36H-13Z','#fff3d6');for(const y of[8,15,22,29])ln(`M-8 ${y}H8`,'#c99a62',2);ln('M-15 18H15','#e8503a',4)});pa('M-8 -58H8V-44H-8Z','#b98a55')})};
const fishTick=dt=>{F.t+=dt;const f=st().fs;if(F.ph==='wait'){if(F.nib&&F.t>F.nib&&F.nib>0){F.nib=0;f.dip=.35;tone(note(2),.08,'sine',.06)}if(F.t>F.w){S().fi.c=(S().fi.c||0)+1;F.fish=!S().eg[10]&&S().fi.c>=12||S().fi.c>3&&R()<.05?-2:S().fi.msg!==G.today()&&S().fi.k>1&&R()<.3?-1:pickFish();f.dip=2.4;fishUI('bite')}}
 else if(F.ph==='bite'){if(F.t>2.5){fishUI('wait');say('吃完餌就走了，沒關係，再等一下。')}}
 else if(F.ph==='reel'){const p=F.fish<0?.3:FISH[F.fish].p;if((F.sT-=dt)<0){F.sg=F.sg?0:1;F.sT=F.sg?.7+R()*.8:1.3+R()*1.6;if(F.fish<0)F.sg=0;say(F.sg?'牠在衝，先放手。':'現在可以收線。')}f.surge=F.sg;f.ph='reel';F.ten=cl(F.ten+(F.hold?(F.sg?1.15:.34)*(.65+p*.35):-.85)*dt,0,1);if(F.hold&&!F.sg){F.d-=dt*(.34/(.75+p*.45));if((F.ck=(F.ck||0)-dt)<0){F.ck=.11;tone(1150,.025,'square',.018)}}else if(F.sg&&!F.hold)F.d=Math.min(1,F.d+dt*.035);f.d=cl(F.d,0,1);
  const b=$('#ten b'),u=$('#ten u');if(b){b.style.width=F.ten*100+'%';b.style.background=F.ten>.75?'#e8503a':F.ten>.5?'#f2a93b':'#4fae7b';u.style.left=(1-F.d)*100+'%'}
  if(F.ten>=1){f.surge=0;A().reelIn();tone(note(1),.3,'sine',.1);fishUI('idle');say('線鬆了，牠游走了。沒關係，海裡還有很多。')}else if(F.d<=0)landed()}};
addEventListener('pointerdown',e=>{if(e.target.closest?.('#reel')){F.hold=true;$('#reel').classList.add('dn')}});for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{F.hold=false;$('#reel')?.classList.remove('dn')});
addEventListener('keydown',e=>{if(zone==='fish'&&F.ph==='reel'&&e.key===' '){F.hold=true;e.preventDefault()}});addEventListener('keyup',e=>{if(e.key===' ')F.hold=false});

/* ---------- 浮潛 ---------- */
let nearI=-1,shot={};const diveUI=()=>panel(nearI>=0?`${REEF[nearI].n}在前面，按「拍照」。`:'慢慢游，靠近海裡的朋友。',B('up2','往上')+B('dn2','往下')+B('rdex','海底圖鑑',1));
const near2=i=>{if(i===nearI)return;nearI=i;if(zone==='dive')say(i>=0?`${REEF[i].n}在前面，按「拍照」。`:'慢慢游，靠近海裡的朋友。')};
const photo=()=>{if(zone!=='dive')return;G.walk();const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');tone(2100,.03,'square',.05);tone(1500,.04,'square',.05,.07);const i=nearI;if(i<0){G.isl3.pop('拍到一片藍藍的海');return}const s=S(),D=s.rf,o=REEF[i],first=!D.dex[i];D.dex[i]=(D.dex[i]||0)+1;A().snap(i);if(!shot[i]){shot[i]=1;G.isl3.pop(`${o.n}　+${pearl(o.rare?60:26,o.rare?120:50)}`)}else G.isl3.pop('又拍到'+o.n);[4,6,9].forEach((n,k)=>tone(note(n),.2,'sine',.08,.1+k*.08));
 if(first)G.reveals.push({dr:()=>{cc().scale(1.25,1.25);o.d()},em:o.rare?'難得一見':'拍到新朋友',title:o.n,text:o.f,btn:'收進相簿'});if(Object.keys(D.dex).length===12&&!D.all){D.all=1;s.glass+=3;G.reveals.push({dr:()=>{cc().scale(1.25,1.25);REEF[10].d()},em:'12 種都拍到了',title:'海底圖鑑完成',text:'得到 3 片海玻璃，下一隻寶寶更容易異色。',btn:'太棒了'})}
 save();G.ihud();if(!G.hero&&G.reveals.length)G.next()};

/* ---------- 家庭電影院 ---------- */
const W=640,H=360,bgG=(a,b)=>{const g=cc().createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);cc().fillStyle=g;cc().fillRect(0,0,W,H)},rect=(x,y,w,h,f)=>{cc().fillStyle=f;cc().fillRect(x,y,w,h)};
const starsD=(n,t,h=200)=>{for(let i=0;i<n;i++){cc().globalAlpha=.4+.6*Math.abs(Math.sin(t*.7+i*1.7));el((i*97)%W,(i*53)%h,1.7,1.7,'#fff')}cc().globalAlpha=1};
const spr=(k,x,y,s,t,f=1,col)=>{const c=cc();c.save();c.translate(x,y);c.scale(s*f,s);const o=SP.find(q=>q.k===k)||VS.find(q=>q.k===k);DR[k](col||o.c,t);c.restore()};
const moonD=(x,y,r,m,t)=>{const c=cc();c.globalAlpha=.18;el(x,y,r*1.45,r*1.45,'#fff3c4');c.globalAlpha=1;el(x,y,r,r,'#ffeeb0');el(x-r*.35,y+r*.4,r*.16,r*.12,'#f0d78a');el(x+r*.5,y-r*.35,r*.13,r*.1,'#f0d78a');const s=r/38;c.save();c.translate(x,y);c.scale(s,s);if(m==='z'||t%4<.15)for(const q of[-1,1])ln(`M${q*12-5} 0q5 5 10 0`,'#5a4a2a',2.4);else for(const q of[-1,1])el(q*12,-1,3.6,5,'#3a3226');if(m==='s')ln('M-5 13q5 -5 10 0','#5a4a2a',2.4);else ln('M-5 10q5 5 10 0','#5a4a2a',2.4);for(const q of[-1,1])el(q*20,8,4,2.5,'#ffb38a');c.restore()};
const waveD=(y,c1,t,a=8)=>{const c=cc();c.fillStyle=c1;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=20)c.lineTo(x,y+Math.sin(x*.02+t)*a);c.lineTo(W,H);c.fill()};
const catD=(x,y,s,t,z=0,col='#f2a04c')=>{const c=cc();c.save();c.translate(x,y);c.scale(s,s);ln(`M26 30Q52 ${22+Math.sin(t*2)*8} 46 ${-4+Math.sin(t*2)*6}`,col,9);el(0,26,30,28,col);el(0,34,18,18,'#fff1de');pa('M-26 -22L-22 -46L-6 -32Z',col);pa('M26 -22L22 -46L6 -32Z',col);el(0,-14,29,25,col);if(z)for(const q of[-1,1])ln(`M${q*11-5} -14q5 5 10 0`,'#24262f',2.4);else for(const q of[-1,1]){el(q*11,-15,4,5.4,'#24262f');el(q*11-1.4,-17,1.4,1.8,'#fff')}el(0,-6,3,2,'#d9705a');ln('M-6 -3q3 4 6 0q3 4 6 0','#24262f',1.8);for(const q of[-1,1])el(q*19,-7,4.4,2.7,'#ff9f8a');for(let i=-1;i<2;i++)ln(`M${i*7} -36v7`,'#c9762a',3);c.restore()};
const lite=(x,y,s,on,t)=>{const c=cc();if(on){c.globalAlpha=.25;c.fillStyle='#fff3b0';for(const q of[0,Math.PI]){const a=t*.5+q;c.beginPath();c.moveTo(x,y-118*s);c.lineTo(x+Math.cos(a-.12)*700,y-118*s+Math.sin(a-.12)*180);c.lineTo(x+Math.cos(a+.12)*700,y-118*s+Math.sin(a+.12)*180);c.fill()}c.globalAlpha=1}rect(x-15*s,y-105*s,30*s,105*s,'#fbfaf4');rect(x-16*s,y-70*s,32*s,18*s,'#e8503a');rect(x-17*s,y-35*s,34*s,18*s,'#e8503a');rect(x-12*s,y-128*s,24*s,22*s,on?'#ffe98a':'#cfe0e6');el(x,y-128*s,15*s,10*s,'#d9483a')};
const bowl=(x,y,s,t)=>{const c=cc();c.save();c.translate(x,y);c.scale(s,s);for(let i=0;i<3;i++){c.globalAlpha=.4;ln(`M${-14+i*14} -20q${Math.sin(t*2+i)*8} -12 0 -26`,'#fff',5)}c.globalAlpha=1;el(0,-6,32,10,'#fff');el(0,-6,28,7.5,'#e8b05a');for(let i=0;i<5;i++)ln(`M${-20+i*8} -6q6 -5 12 0`,'#fff0c4',3);el(9,-9,7,4,'#ff8f7a');pa('M-32 -6C-30 22 30 22 32 -6C20 6 -20 6 -32 -6Z','#e8503a');c.restore()};
const FILM=[
 {n:'小海龜回家',c:'#5fc3a6',sub:['夜裡的望安沙灘，有一顆蛋動了一下。','小海龜聽見海的聲音，牠不認得路，可是牠知道方向。','路上有腳印那麼深的坑，也有很大的浪。','有人問牠：「你這麼小，怎麼敢？」牠說：「我也怕，可是我邊怕邊走。」','後來牠看過很深的海，也看過很多的星星。','三十年後的一個晚上，牠回到同一片沙灘。','原來走得慢的，也會到。'],d:(i,u,t)=>{
  if(i<3){bgG('#16305c','#3f6f9c');starsD(50,t);moonD(520,70,30,'',t);waveD(210,'#1f7587',t);waveD(222,'#e5cf9c',.4,8);if(i===0){el(320,270,70,14,'#cbb27c');at(320,244,u>.35?Math.sin(t*14)*.1:0,()=>{el(0,0,27,33,'#fff6e2');if(u>.55)ln('M-14 -10l8 9l-7 8l11 7','#8a6a4a',3)});if(u>.75)spr('turtle',320,220,.42,t)}else spr('turtle',130+(i-1+u)*170,240-Math.abs(Math.sin(t*4))*4,.5,t*2)}
  else if(i===3){bgG('#1f86a0','#0c3a55');for(let k=0;k<14;k++)el((k*71)%W,(H-(t*30+k*50)%H),4,4,'#ffffff55');spr('turtle',230+u*30,190+Math.sin(t)*10,.75,t);spr('whale',480,170+Math.sin(t*.7)*8,1.5,t,-1)}
  else if(i===4){bgG('#0c2348','#1d5f7f');starsD(40,t,130);waveD(140,'#1a6e86',t);spr('turtle',120+u*400,230+Math.sin(t)*14,1,t);spr('jelly',480-u*60,280,.55,t);spr('jelly',90,300,.4,t+2)}
  else{bgG('#2a2f63','#e39a7c');starsD(24,t,110);moonD(130,84,34,'',t);waveD(214,'#2f7f94',t);waveD(266,'#e5cf9c',.4,10);spr('turtle',i===5?620-u*280:340,284,1.15,i===5?t:1.5,-1);if(i===6)for(let k=0;k<4;k++)spr('turtle',180-k*36,316+k%2*12,.3,t*2+k)}}},
 {n:'月亮請假的那天',c:'#ffd98a',sub:['月亮上班很多年了，從來沒有請過假。','她每天晚上照著大家睡覺，自己卻一直沒睡。','有一天，她小小聲說：「我今天，可以休息嗎？」','全世界安靜了一下。星星說：「當然可以啊。」','那天晚上，星星站得比較近，燈塔也轉得比較亮。','月亮睡了很長、很長的一覺。','醒來才發現：她休息了，天也沒有塌下來。'],d:(i,u,t)=>{
  const n=i===6;bgG(n?'#f6a988':'#101f45',n?'#ffe2b0':'#35608c');if(!n)starsD(i>=3?90:30,t,i>=3?250:170);waveD(280,n?'#4fa9ac':'#1a5a74',t);
  if(i<3)moonD(320,130+Math.sin(t)*5,i===2?50:62,i?'s':'',t);else if(i===3){moonD(320,140,52,'',t);for(let k=0;k<7;k++){const a=k/7*TAU+t*.12;at(320+Math.cos(a)*(170-u*60),140+Math.sin(a)*(100-u*26),t*.3+k,()=>pa('M0 -13l4 8l9 1l-7 6l2 9l-8 -4l-8 4l2 -9l-7 -6l9 -1Z','#ffe98a'))}}
  else if(i<6){lite(130,286,1,true,t);moonD(420,190+Math.sin(t*.8)*4,58,'z',t);body('M330 218C360 186 480 186 512 218C516 262 326 262 330 218Z',['#8fb7e8','#5f86c4'],380,212,()=>{for(let k=0;k<8;k++)el(350+k*21,226+k%2*12,5,5,'#fff')});for(let k=0;k<3;k++){cc().globalAlpha=1-((t*.4+k*.33)%1);cc().fillStyle='#fff';cc().font='26px Huninn,sans-serif';cc().fillText('z',486+k*16+(t*.4+k*.33)%1*20,150-(t*.4+k*.33)%1*50)}cc().globalAlpha=1}
  else{moonD(320,130,64,'',t);lite(130,286,.9,false,t);for(let k=0;k<5;k++)at(70+k*125,66+k%2*30,0,()=>{el(0,0,34,15,'#ffffffcc');el(-22,5,20,11,'#ffffffcc');el(22,5,22,11,'#ffffffcc')})}}},
 {n:'橘貓的麵線店',c:'#f2a04c',sub:['巷子裡有一間麵線店，老闆是一隻橘貓。','第一天，沒有客人。橘貓自己吃了一碗，好吃。','第二天，來了一隻寄居蟹，牠說：「可以外帶嗎？我家在背上。」','第三天，章魚來了，一次點了八碗。','第四天，客人排到海邊，橘貓煮著煮著，睡著了。','大家互相看了看，就自己動手煮了起來。','從那天起，店門口多了一塊牌子：老闆會累，請多包涵。'],d:(i,u,t)=>{
  bgG(i===4||i===5?'#7d7fc0':'#ffd9a0','#ffeccb');rect(0,270,W,90,'#d9a76a');rect(0,270,W,8,'#b98048');rect(60,60,300,210,'#c2603f');for(let k=0;k<9;k++)pa(`M${50+k*36} 60h36l-6 34h-30Z`,k%2?'#fff1e0':'#e8503a');rect(84,112,252,96,'#5a3a2a');rect(74,206,272,66,'#e6b36a');at(210,40,0,()=>{pa('M-74 -18H74V18H-74Z','#fff1d6');cc().fillStyle='#7a2a1a';cc().font='26px Huninn,sans-serif';cc().textAlign='center';cc().fillText('橘貓麵線',0,9)});
  catD(150,i===4||i===5?182:172,.98,t,i===4||i===5);bowl(250,204,.9,t);if(i===1)catD(470,250,.9,t);if(i===1)bowl(530,290,.9,t);if(i===2)spr('crab',640-Math.min(1,u*1.6)*170,262,.95,t,-1);if(i===3){spr('octo',480,236,1.15,t);for(let k=0;k<8;k++)bowl(400+k%4*56,308+(k>>2)*34,.55,t+k)}
  if(i>=4){spr('crab',420,262,.7,t,-1);spr('octo',500,250,.8,t,-1);spr('puff',580,246,.75,t,-1);if(i===5){spr('horse',290,170,.6,t,-1);bowl(470,320,.7,t);bowl(560,320,.7,t+1)}}
  if(i===6){at(520,130,Math.sin(t)*.03,()=>{pa('M-86 -44H86V44H-86Z','#b98048');pa('M-79 -37H79V37H-79Z','#fff1d6');cc().fillStyle='#7a2a1a';cc().font='25px Huninn,sans-serif';cc().textAlign='center';cc().fillText('老闆會累',0,-6);cc().fillText('請多包涵',0,26)})}}}];
const SV=[['Netflix','https://www.netflix.com/tw/'],['YouTube','https://www.youtube.com/'],['Disney+','https://www.disneyplus.com/zh-tw']];
const SN=[['爆米花','#fff3cf','喀滋'],['花生酥','#e8b86a','酥酥的'],['黑糖糕','#7a4a2e','QQ 的'],['仙人掌冰','#ee5d92','好冰']];
const TV={m:'menu',f:0,t:0,last:0,n:0};
const tvUI=()=>{if(TV.m==='menu')panel('今天想看什麼？',FILM.map((f,i)=>B('film'+i,f.n)).join('')+SV.map(([n,u],i)=>`<a class="q" href="${u}" target="_blank" rel="noopener noreferrer" data-x="sv${i}">${n}</a>`).join('')+B('quit','不看了',1));
 else panel('',SN.map((s,i)=>B('sn'+i,s[0])).join('')+B('tvm',TV.m==='end'?'看別部':'換一部',1)+B('quit','起來',1))};
const wrapT=(s,n)=>{const o=[];while(s.length>n){let k=n;const m=Math.max(s.lastIndexOf('，',n-1),s.lastIndexOf('。',n-1),s.lastIndexOf('：',n-1),s.lastIndexOf('？',n-1));if(m>n*.4)k=m+1;o.push(s.slice(0,k));s=s.slice(k)}if(s)o.push(s);return o};
const tv=x=>{const now=performance.now()/1e3,dt=Math.min(.3,now-(TV.last||now));TV.last=now;TV.t+=dt;const t=TV.t;draw(x,()=>{const c=cc();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.textAlign='center';c.textBaseline='alphabetic';
 if(TV.m==='film'){const f=FILM[TV.f],L=7,i=Math.floor((t-2.6)/L),u=((t-2.6)%L)/L;if(t<2.6){bgG('#1b2436','#33424f');c.fillStyle=f.c;c.font='52px Huninn,sans-serif';c.fillText(f.n,W/2,176);c.fillStyle='#fff';c.font='22px Huninn,sans-serif';c.fillText('心心石滬電影院',W/2,232);return}
  if(i>=f.sub.length){TV.m='end';const k=S().mv;const first=!k[TV.f];k[TV.f]=(k[TV.f]||0)+1;G.isl3.pop(`看完了　+${pearl(first?80:20,first?150:30)}`);[2,4,7].forEach((n,q)=>tone(note(n),.5,'sine',.08,q*.16));save();tvUI();return}
  c.save();f.d(i,u,t);c.restore();c.textAlign='center';const l=wrapT(f.sub[i],19),h=l.length*34;c.font='28px Huninn,sans-serif';c.lineJoin='round';l.forEach((s,q)=>{const y=H-18-h+q*34+30;c.strokeStyle='#1b1a24';c.lineWidth=7;c.strokeText(s,W/2,y);c.fillStyle='#fff';c.fillText(s,W/2,y)});const k=Math.max(0,1-u*L/.5,1-(1-u)*L/.5);if(k>0){c.globalAlpha=Math.min(1,k);rect(0,0,W,H,'#0c1018');c.globalAlpha=1}}
 else if(TV.m==='sv'){bgG('#1b2436','#0f151f');for(let i=0;i<9;i++){c.globalAlpha=.12;el((i*83+t*9)%700-30,70+(i*47)%230,40+i*4,40+i*4,['#ffd98a','#8fcbd8','#f7a8b8'][i%3])}c.globalAlpha=1;c.fillStyle='#fff';c.font='46px Huninn,sans-serif';c.fillText(SV[TV.s][0],W/2,158);c.font='25px Huninn,sans-serif';c.fillStyle='#ffd98a';c.fillText('在另一個分頁打開了',W/2,212);c.fillStyle='#cfe0e6';c.fillText('看完再回來，我留了零食給你',W/2,250)}
 else if(TV.m==='end'){bgG('#1b2436','#33424f');c.fillStyle='#ffd98a';c.font='46px Huninn,sans-serif';c.fillText('謝謝觀賞',W/2,176);c.fillStyle='#fff';c.font='24px Huninn,sans-serif';c.fillText('休息一下，喝口水吧',W/2,226)}
 else{bgG('#26324a','#1a2233');c.fillStyle='#ffd98a';c.font='34px Huninn,sans-serif';c.fillText('今天想看什麼？',W/2,62);FILM.forEach((f,i)=>{const x0=36+i*194;c.save();c.beginPath();c.rect(x0,92,180,150);c.clip();c.translate(x0-24,92);c.scale(.42,.42);f.d([4,3,0][i],.5,t);c.restore();c.fillStyle='#fff';c.font='23px Huninn,sans-serif';c.textAlign='center';c.fillText(f.n,x0+90,276)});c.fillStyle='#cfe0e6';c.font='21px Huninn,sans-serif';c.fillText('Netflix、YouTube、Disney+ 會另外開分頁',W/2,328)}})};

/* ---------- 婆婆 ---------- */
const STORY=[['我爸爸年輕的時候，一顆一顆把石頭搬到海裡，疊成石滬。','疊了好幾年喔。他說，石頭不用挑漂亮的，要挑肯互相卡住的。'],['小時候等退潮，我們就拿水桶下去撿魚。','有一次我撿到一隻小章魚，牠噴得我整臉都黑黑的。我媽笑到坐在地上。'],['冬天東北季風很大，大到晾的衣服會自己跑去隔壁家。','所以我跟隔壁阿好變成好朋友，一輩子的那種。'],['我生第一個的時候，也覺得自己什麼都不會。','半夜抱著她在門口走來走去，天快亮了，我婆婆出來，沒講話，煮了一碗麵線給我。我到現在都記得那碗的味道。'],['後來我就想，以後我也要當那個煮麵線的人。','所以開了這間冰店。你不要笑，夏天沒有人要吃麵線啦。'],['仙人掌果要戴手套摘，小刺很多。','可是做成冰，是最漂亮的桃紅色。很多東西都是這樣，刺的裡面是甜的。'],['我先生以前在燈塔顧燈。他話很少。','只有颱風天會打電話回來，說：「燈還亮著。」我就知道，他平安。'],['人家問我，一輩子都在這個小島，會不會無聊。','我說不會啊。海每天都不一樣，來吃冰的人也不一樣。像今天，就來了一個你。']];
const TALK={
 hi:()=>{const h=new Date().getHours(),g=S().gr;return[h<5?'這麼晚還沒睡喔？來，坐一下。':h<11?'早啊，吃飽沒？':h<17?'日頭這麼大，來坐，這裡有風。':h<21?'天黑了，風涼涼的，剛好講話。':'還沒睡啊？婆婆也睡不著，剛好作伴。',[['tired','我今天好累'],['baby','寶寶一直哭'],...(g.day===G.today()?[['told','再說一個故事']]:[['story','聽婆婆說故事']]),...(S().fi.bag>0?[['soup',`送魚給婆婆（${S().fi.bag}）`]]:[]),['me','婆婆，你好嗎'],['bye','我先走了',1]]]},
 tired:['累就對了，表示你很認真在過日子。是身體累，還是心裡累？',[['t1','身體累'],['t2','心裡累'],['t3','兩個都累']]],
 t1:['那今天就不要當超人。碗放著，它不會跑掉。你先去躺，十分鐘也好。',[['ice','想吃一口冰'],['hi','跟婆婆聊別的',1],['bye','我去躺一下',1]]],
 t2:['心裡累，最難的是沒有人看得到。婆婆看到了。你想講就講，不想講，坐著也可以。',[['t4','我怕自己做不好'],['t5','想坐一下就好']]],
 t3:['哎喲，那要抱一個。來。（婆婆拍拍你的背）你已經撐很久了，辛苦了。',[['t5','想坐一下就好'],['t6','謝謝婆婆']]],
 t4:['會怕做不好的人，通常都做得很好。做不好的人，才不會怕咧。你今天有沒有做一件小事？有起床、有喝水，都算。',[['t6','好像有'],['t7','今天真的什麼都沒做']]],
 t5:['好，婆婆不講話，我們聽海。……嗯，浪很慢喔。你的呼吸也可以慢慢的。',[['t6','好多了'],['hi','聊點別的',1]]],
 t6:['這樣就好。如果每天都很想哭、都睡不著，要跟家裡的人說，也可以去找醫生聊聊。那不丟臉，跟感冒看醫生一樣。',[['bye','我記住了'],['hi','再聊一下',1]]],
 t7:['有啊，你走來跟婆婆講話了，這就是一件。走這麼遠，很厲害。',[['t6','被你發現了'],['ice','那我可以吃冰嗎']]],
 baby:['哭起來很大聲對不對？我以前也是，抱著她一起哭。你先深呼吸，寶寶聽得到你的心跳。',[['b1','我是不是不會帶'],['b2','我都試過了，還是哭'],['b3','半夜特別難熬']]],
 b1:['沒有人一開始就會。寶寶也是第一次當寶寶，你們在互相認識，慢慢來。',[['b4','聽了好一點'],['hi','聊點別的',1]]],
 b2:['有時候他就是要哭一下，不是你的錯。真的受不了，把他放在安全的小床上，你去門口吹兩分鐘風，再回來。',[['b5','這樣可以嗎'],['b4','好，我試試看']]],
 b3:['半夜的時間特別長。可是你知道嗎，那個時候，全世界有好多媽媽都醒著，你不是一個人。',[['b4','聽了好一點'],['ice','給我一點甜的']]],
 b4:['有事就找人幫忙，不要自己硬撐。寶寶如果發燒、不吃，或是你覺得哪裡怪怪的，就去看醫生，媽媽的感覺很準。',[['bye','謝謝婆婆'],['hi','再聊一下',1]]],
 b5:['可以啊。你好了，他才會好。這不是自私，這是順序。',[['b4','我記住了'],['hi','聊點別的',1]]],
 me:['我喔？膝蓋下雨天會痠，其他都很好。有人問我好不好，我就又更好了一點。',[['m1','你一個人顧店不累嗎'],['m2','你最喜歡哪一種冰'],['hi','聊點別的',1]]],
 me3:['一直問我好不好……好啦，跟你講一個祕密。婆婆年輕的時候，是全島最會跳舞的人。你看！',[['hi','婆婆好厲害！'],['bye','下次教我跳',1]]],
 m1:['累了就打瞌睡啊。那隻橘貓會幫我顧，雖然牠也在睡。',[['m2','你最喜歡哪一種冰'],['bye','婆婆要保重',1]]],
 m2:['花生的。加一點點鹽，比較像人生。你要不要自己挖挖看？',[['ice','我要自己挖'],['hi','聊點別的',1]]],
 told:['今天講完了啦，留一點明天講，你才會再來啊。',[['hi','聊點別的',1],['bye','好，明天見']]]};
const talk=k=>{const g=S().gr;let h,b;if(k==='bye'){leave();return}if(k==='ice'){tok++;A().rest();openIce();return}
 if(k==='story'){G.walk();const i=g.ch%STORY.length;g.day=G.today();g.ch++;g.n++;G.isl3.pop('聽了故事　+'+pearl(50,90));save();h=STORY[i][0];b=[['s2','然後呢']];TK=i}
 else if(k==='s2'){h=STORY[TK][1];b=[['s3','真好'],['hi','聊點別的',1]]}else if(k==='s3'){h=g.ch%STORY.length===0?'故事講完一輪了，明天從頭講給你聽，老人家就是會重複。':'明天再來，後面還有。';b=[['hi','聊點別的',1],['bye','明天見']]}
 else if(k==='soup'){const n=S().fi.bag;S().fi.bag=0;S().gr.s=(S().gr.s||0)+n;G.isl3.pop('婆婆的謝禮　+'+pearl(45*n,80*n));save();[2,4,6,9].forEach((n,i)=>tone(note(n),.3,'triangle',.09,i*.1));h=`${n} 條，好新鮮！晚上煮魚湯，多放一點薑絲。喝湯的時候，把碗捧好，暖一暖手。`;b=[['hi','再聊一下'],['bye','我先走了',1]]}
 else{if(k==='me'&&++meN>=3){meN=0;k='me3';setTimeout(()=>G.eggs.fire(8),500)}const v=TALK[k];[h,b]=typeof v==='function'?v():v}
 panel(h,b.map(([a,t,q])=>B('tk-'+a,t,q)).join(''));tone(note(3+(R()*3|0)),.12,'sine',.06)};let TK=0,meN=0;

/* ---------- 挖冰 ---------- */
const FL=[['仙人掌','#ee5d92','#c23a70','#ff9cc0'],['花生','#e2b577','#b88748','#f7dcae'],['黑糖','#8a5a3c','#5f3a24','#b98562'],['芋頭','#b99ad6','#8d6db0','#dcc8ef'],['哈密瓜','#a9d98a','#78b05a','#d6f2bf'],['海鹽牛奶','#f4f8fa','#c3d5de','#ffffff']];
const TP=[['花生粉','#d9a55c'],['彩色糖','#ff7a9a'],['煉乳','#fff8e4'],['芒果乾','#ffb52e']];
const WHO=[['v0','中華白海豚'],['v5','翻車魚'],['7','章魚'],['5','小丑魚'],['0','綠蠵龜'],['3','海馬'],['6','河豚'],['v3','燕鷗']];
let I=null;const openIce=()=>{if(I)return;const e=$('#ice'),k=$('#ice canvas');document.body.classList.add('icing');e.classList.add('on');const n=2+(R()<.45?1:0),want=Array.from({length:n},()=>R()*6|0);I={on:true,s:[],top:[],drop:[],bits:[],cone:0,sc:null,want,who:WHO[R()*WHO.length|0],t:0,ph:'make',bite:[],tub:FL.map(()=>null),hx:0,msg:'',mt:0};G.open=true;iceBtns();size();cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)};
const closeIce=()=>{if(!I)return;if(I.rb&&I.ph==='end')G.eggs.later(7);I=null;cancelAnimationFrame(raf);$('#ice').classList.remove('on');document.body.classList.remove('icing');G.open=false;st().zk=''};
let raf=0,last=0,X,Dp=1,w=0,h=0,L={};
const size=()=>{if(!I)return;const k=$('#ice canvas');Dp=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;k.width=w*Dp;k.height=h*Dp;X=k.getContext('2d');const bh=$('#iceb').offsetHeight+10,cw=Math.min(w-24,560),gx=(w-cw)/2,land=w>h*1.05;
 if(land){const tw=Math.min(w*.5,(h-bh-40)*1.35);const u=Math.min((h-bh-50)/7.4,w*.07);L={land,u,cx:(w*.53+170)/2,cy:h-bh-u*2.45,tx:w*.53,ty:70,tw:Math.min(tw,w*.44),th:h-bh-90}}else{const th=Math.min(h*.36,cw*.62);L={u:Math.min(w*.125,(h-bh-th-130)*.155),tx:gx,ty:h-bh-th,tw:cw,th,cx:w/2};L.cy=L.ty-L.u*2.35}
 L.c=L.tw/3;L.r=L.th/2;I.tub=FL.map((f,i)=>{const q=document.createElement('canvas');q.width=Math.max(2,(L.c-10)*Dp);q.height=Math.max(2,(L.r-10)*Dp);const c=q.getContext('2d');c.scale(Dp,Dp);tubFill(c,f,L.c-10,L.r-10,1);return q})};
addEventListener('resize',size);
const tubFill=(c,f,a,b,al)=>{c.globalAlpha=al;c.fillStyle=f[1];c.fillRect(0,0,a,b);let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<46;i++){c.fillStyle=i%2?f[2]:f[3];c.globalAlpha=al*.4;c.beginPath();c.ellipse(r()*a,r()*b,2+r()*9,1.5+r()*3,r()*3,0,TAU);c.fill()}c.globalAlpha=1};
const tubAt=(x,y)=>{const i=Math.floor((x-L.tx)/L.c),j=Math.floor((y-L.ty)/L.r);return x>L.tx&&i<3&&j>=0&&j<2?j*3+i:-1};
const iceBtns=()=>{const e=$('#iceb');if(!I)return;e.innerHTML=I.ph==='make'?`<div>${TP.map((t,i)=>`<button data-i="t${i}">${t[0]}</button>`).join('')}</div><div><button data-i="cone">${I.cone?'換甜筒':'換杯子'}</button><button data-i="undo">拿掉一球</button><button data-i="ok" class="go">完成</button><button data-i="x">離開</button></div>`:I.ph==='done'?`<div><button data-i="eat" class="go">自己吃</button><button data-i="give" class="go">送給${I.who[1]}</button></div>`:`<div><button data-i="again" class="go">再做一支</button><button data-i="x">離開</button></div>`;const f=$('#iceb .go');if(f&&I.ph==='make')f.disabled=!I.s.length};
const imsg=(m,l=2.6)=>{I.msg=m;I.mt=l};
const topY=()=>L.cy-I.s.length*L.u*1.12;
const iceAct=a=>{if(!I)return;tone(note(4),.08,'sine',.05);if(a==='x'){closeIce();return}if(a==='cone'){I.cone^=1;iceBtns();return}if(a==='undo'){if(I.s.pop()){I.top=I.top.filter(t=>t.k<I.s.length);tone(300,.12,'sine',.1,0,180)}iceBtns();return}
 if(a[0]==='t'){if(!I.s.length){imsg('先挖一球冰吧');return}for(let i=0;i<(a==='t2'?14:22);i++)I.drop.push({x:L.cx+(R()-.5)*L.u*2.1,y:topY()-L.u*(1.4+R()*1.6),v:0,k:+a[1],c:a==='t1'?['#ff7a9a','#ffd35a','#5fc3e0','#7fd08a','#c79ae8'][R()*5|0]:TP[+a[1]][1],a:R()*3});noise(4,1700,.02);return}
 if(a==='ok'){I.rb=new Set(I.s.map(s=>s.f)).size===4&&new Set(I.top.map(t=>t.t)).size===4;I.ph='done';iceBtns();imsg('好漂亮！要自己吃，還是送出去？',9);[2,4,7].forEach((n,i)=>tone(note(n),.3,'triangle',.1,i*.1));return}
 if(a==='eat'){I.ph='eat';$('#iceb').innerHTML='';imsg('點冰淇淋，一口一口吃',9);return}
 if(a==='give'){const c=I.want.slice();let m=0;for(const s of I.s){const i=c.indexOf(s.f);if(i>=0){c.splice(i,1);m++}}const full=m===I.want.length&&I.s.length===m;I.ph='end';S().ic.n++;G.walk();S().ic.g++;const p=pearl(30+25*m+(full?30:0),40+40*m+(full?40:0));imsg(full?'就是這個！你怎麼知道我在想什麼。':m?'好好吃！還多了驚喜的口味。':'沒吃過這種組合，我喜歡。',99);I.got='+'+p;[4,6,8,9].forEach((n,i)=>tone(note(n),.28,'sine',.1,i*.1));for(let i=0;i<26;i++)I.bits.push({x:L.cx,y:topY(),vx:(R()-.5)*420,vy:-R()*420,l:1.2,c:['#ffd35a','#ff9cc0','#fff'][i%3],r:5});save();iceBtns();return}
 if(a==='again'){const o=I.cone;closeIce();openIce();I.cone=o}};
const put=()=>{const s=I.sc;I.sc=null;if(!s)return;if(s.g<.5){imsg('再多挖一點，來回刮刮看');return}if(I.s.length>=4){imsg('疊不上去了，再高會倒');return}I.fly={f:s.f,g:Math.max(.86,Math.min(1.08,s.g)),x:s.x,y:s.y,t:0};tone(520,.16,'sine',.09,0,760)};
const scrape=(x,y)=>{const s=I.sc;if(!s)return;const i=tubAt(x,y),d=Math.hypot(x-s.x,y-s.y);if(i===s.f&&d>2&&s.g<1.08){const q=I.tub[i].getContext('2d'),f=FL[i],ox=L.tx+(i%3)*L.c+5,oy=L.ty+(i/3|0)*L.r+5,wd=L.r*.34*(.6+s.g*.4);q.lineCap='round';for(const[c,o,b]of[[f[3],-2.5,1.12],[f[2],1.5,1],[f[1],2.5,.72]]){q.strokeStyle=c;q.lineWidth=wd*b;q.beginPath();q.moveTo(s.x-ox,s.y-oy+o);q.lineTo(x-ox,y-oy+o);q.stroke()}s.g+=d/(L.c*3.1);s.a+=d*.03;if((s.n=(s.n||0)+d)>16){s.n=0;tone(240+R()*160,.05,'triangle',.05,0,150);if(R()<.5)I.bits.push({x,y,vx:(R()-.5)*90,vy:-60-R()*70,l:.5,c:f[3],r:2.5})}if(s.g>=1.08&&!s.full){s.full=1;tone(note(6),.14,'sine',.1);imsg('滿滿一球，放開就會疊上去')}}s.x=x;s.y=y};
const bite=(x,y)=>{if(!I.s.length||Math.abs(x-L.cx)>L.u*2.4||y<topY()-L.u*1.6||y>L.cy+L.u*2.6)return;const s=I.s[I.s.length-1];s.b=(s.b||0)+1;noise(2,700,.03);tone(330+R()*90,.09,'sine',.09,0,200);for(let i=0;i<7;i++)I.bits.push({x,y,vx:(R()-.5)*220,vy:-R()*160,l:.6,c:FL[s.f][i%2?1:3],r:3.5});imsg(['好冰！','嗯～','再一口','甜甜的','舌頭麻麻的'][R()*5|0],1.1);if(s.b>=3){I.s.pop();I.top=I.top.filter(t=>t.k<I.s.length)}
 if(!I.s.length){I.ph='end';S().ic.n++;G.walk();I.got='+'+pearl(30,50);imsg('吃光光，心情好多了。',99);[3,5,7].forEach((n,i)=>tone(note(n),.3,'sine',.1,i*.12));save();iceBtns()}};
const drawScoop=(x,y,r,f,b=0,sq=0)=>{const c=cc();c.save();c.translate(x,y);c.scale(1+sq*.13,1-sq*.15);if(b){c.beginPath();c.rect(-r*2,-r*2,r*4,r*4);for(let i=0;i<b;i++){const a=[-.5,-2.3,-1.4][i],q=r*.42;c.moveTo(Math.cos(a)*r*.86+q,Math.sin(a)*r*.86);c.arc(Math.cos(a)*r*.86,Math.sin(a)*r*.86,q,0,TAU,true)}c.clip('evenodd')}const k=FL[f];c.fillStyle=k[2];c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=r*(1.03+(Math.sin(a)>.25?.07*Math.abs(Math.sin(a*7)):.012*Math.sin(a*9)));c.lineTo(Math.cos(a)*q,Math.sin(a)*q*.96+r*.05)}c.fill();const g=c.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.05);g.addColorStop(0,k[3]);g.addColorStop(.5,k[1]);g.addColorStop(1,k[1]);c.fillStyle=g;c.beginPath();c.arc(-r*.03,-r*.05,r*.97,0,TAU);c.fill();for(let i=0;i<16;i++){const a=i*2.4,q=Math.sqrt(i/16)*r*.85;c.globalAlpha=.4;el(Math.cos(a)*q,Math.sin(a)*q,r*(.03+i%3*.02),r*.03,i%2?k[2]:k[3],a)}c.globalAlpha=.6;el(-r*.38,-r*.5,r*.24,r*.13,'#fff',-.6);c.globalAlpha=1;c.restore()};
const drawTop=(t,r)=>{const c=cc();c.save();c.translate(t.x,t.y);c.rotate(t.a);if(t.k===1){c.fillStyle=t.c;c.fillRect(-r*.1,-r*.035,r*.2,r*.07)}else if(t.k===2)el(0,0,r*.17,r*.12,t.c);else if(t.k===3){c.fillStyle=t.c;c.fillRect(-r*.09,-r*.09,r*.18,r*.18);c.fillStyle='#ffd98a';c.fillRect(-r*.09,-r*.09,r*.18,r*.05)}else el(0,0,r*.05,r*.04,t.c);c.restore()};
function loop(now){if(!I)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1e3);last=now;iceStep(dt);draw(X,iceDraw)}
const iceStep=dt=>{I.t+=dt;if(I.mt>0)I.mt-=dt;const u=L.u;if(I.fly){const f=I.fly;f.t+=dt*2.4;if(f.t>=1){I.fly=null;I.s.push({f:f.f,g:f.g,q:1});tone(190,.12,'sine',.16,0,120);iceBtns();if(I.s.length===1)imsg('可以再疊一球，或撒點配料')}}
 for(const s of I.s)if(s.q>0)s.q=Math.max(0,s.q-dt*3);for(const d of[...I.drop]){d.v+=dt*900;d.y+=d.v*dt;let hit=-1,hy=0;for(let k=I.s.length;k--;){const cy=L.cy-(k+.5)*u*1.12-u*.1,r=u*I.s[k].g,dx=d.x-L.cx;if(Math.abs(dx)<r*.98){const y=cy-Math.sqrt(r*r-dx*dx)+r*(.05+.5*((d.a*7)%1));if(d.y>=y){hit=k;hy=y}break}}if(hit>=0){d.y=hy;d.k2=d.k;I.top.push({x:(d.x-L.cx)/u,y:(d.y-L.cy)/u,k:hit,t:d.k,c:d.c,a:d.a});I.drop.splice(I.drop.indexOf(d),1)}else if(d.y>L.cy+u*3)I.drop.splice(I.drop.indexOf(d),1)}if(I.top.length>260)I.top.splice(0,I.top.length-260);
 for(const b of[...I.bits]){b.l-=dt;b.vy+=dt*620;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.l<=0)I.bits.splice(I.bits.indexOf(b),1)}
 if((I.heal=(I.heal||0)+dt)>.5){I.heal=0;I.tub.forEach((q,i)=>{if(I.sc?.f!==i)tubFill(q.getContext('2d'),FL[i],L.c-10,L.r-10,.07)})}};
const txt=(s,x,y,z,f,al='center')=>{const c=cc();c.font=z+'px Huninn,sans-serif';c.textAlign=al;c.textBaseline='middle';c.fillStyle=f;c.fillText(s,x,y)};
const iceDraw=()=>{const c=cc(),u=L.u;c.setTransform(Dp,0,0,Dp,0,0);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffd7e4');g.addColorStop(1,'#fff1d9');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<Math.ceil(w/46);i++){c.fillStyle=i%2?'#fff8ec':'#ee5d92';c.beginPath();c.moveTo(i*46,0);c.lineTo(i*46+46,0);c.lineTo(i*46+46,20);c.arc(i*46+23,20,23,0,Math.PI);c.fill()}
 /* 客人和想吃的口味 */
 {const ld=L.land,x=ld?12:Math.max(12,(w-560)/2),y=54;c.fillStyle='#fffaf0';c.beginPath();c.roundRect(x,y,ld?158:Math.min(w-24,I.want.length>2?346:300),ld?72+I.want.length*25:62,18);c.fill();if(!I.av){I.av=document.createElement('canvas');I.av.dataset.w=56;G.thumb(I.av,I.who[0]+':c')}c.drawImage(I.av,x+6,y+4,54,54);if(ld){txt(I.who[1],x+66,y+22,15,'#4b6c70','left');txt('想吃',x+66,y+43,15,'#4b6c70','left');I.want.forEach((f,i)=>{el(x+24,y+76+i*25,8,8,FL[f][2]);el(x+23.5,y+75+i*25,7,7,FL[f][1]);txt(FL[f][0],x+40,y+76+i*25,15,'#12393f','left')})}else{txt(I.who[1]+'想吃',x+68,y+19,15,'#4b6c70','left');{let q=x+77;for(const f of I.want){el(q,y+43,8,8,FL[f][2]);el(q-.5,y+42,7,7,FL[f][1]);txt(FL[f][0],q+12,y+43,15,'#12393f','left');q+=26+c.measureText(FL[f][0]).width}}}}
 /* 杯子或甜筒 */
 const cx=L.cx,cy=L.cy;c.globalAlpha=.14;el(cx,cy+u*2.32,u*1.05,u*.17,'#7a3b1f');c.globalAlpha=1;const cup=()=>{if(I.cone){pa(`M${cx-u*1.08} ${cy-u*.1}L${cx-u*.72} ${cy+u*1.5}H${cx+u*.72}L${cx+u*1.08} ${cy-u*.1}Z`,'#8fd6e0');pa(`M${cx-u*1.08} ${cy-u*.1}L${cx-u*.72} ${cy+u*1.5}H${cx-u*.3}L${cx-u*.45} ${cy-u*.1}Z`,'#bdebf0');c.fillStyle='#fff';c.fillRect(cx-u*1.15,cy-u*.2,u*2.3,u*.2);el(cx,cy+u*1.5,u*.72,u*.1,'#6fbcc8')}
  else{c.save();const p=new Path2D(`M${cx-u*.94} ${cy-u*.05}L${cx} ${cy+u*2.3}L${cx+u*.94} ${cy-u*.05}Z`);c.fillStyle='#e6a95a';c.fill(p);c.clip(p);c.strokeStyle='#c07f36';c.lineWidth=u*.055;for(let i=-9;i<10;i++){c.beginPath();c.moveTo(cx+i*u*.3-u,cy-u*.2);c.lineTo(cx+i*u*.3+u*.6,cy+u*2.4);c.moveTo(cx+i*u*.3+u,cy-u*.2);c.lineTo(cx+i*u*.3-u*.6,cy+u*2.4);c.stroke()}c.globalAlpha=.25;c.fillStyle='#fff';c.fillRect(cx-u,cy,u*.7,u*2.4);c.restore();c.fillStyle='#d99544';c.beginPath();c.roundRect(cx-u*1.02,cy-u*.2,u*2.04,u*.26,u*.1);c.fill()}};
 if(!(I.ph==='end'&&!I.s.length)){if(!I.cone)cup();I.s.forEach((s,k)=>{drawScoop(cx,cy-(k+.5)*u*1.12-u*.1,u*s.g,s.f,s.b||0,Math.sin(s.q*Math.PI*2)*s.q);I.top.forEach(t=>{if(t.k===k)drawTop({x:cx+t.x*u,y:cy+t.y*u,k:t.t,c:t.c,a:t.a},u)})});if(I.cone)cup()}
 if(!I.s.length&&!I.fly&&I.ph==='make'){c.globalAlpha=.55+.25*Math.sin(I.t*3);txt('在冰桶裡來回刮，挖一球',cx,cy-u*1.1,17,'#b5305f');c.globalAlpha=1}
 if(I.ph==='end')
 for(const d of I.drop)drawTop(d,u);
 /* 冰桶 */
 c.save();if(I.ph!=='make')c.globalAlpha=.35;c.fillStyle='#b98048';c.beginPath();c.roundRect(L.tx-6,L.ty-6,L.tw+12,L.th+12,20);c.fill();c.fillStyle='#e6b36a';c.beginPath();c.roundRect(L.tx-6,L.ty-6,L.tw+12,L.th+6,20);c.fill();FL.forEach((f,i)=>{const x=L.tx+(i%3)*L.c+5,y=L.ty+(i/3|0)*L.r+5,a=L.c-10,b=L.r-10;c.save();c.beginPath();c.roundRect(x,y,a,b,14);c.fillStyle='#dfe7ea';c.fill();c.beginPath();c.roundRect(x+3,y+3,a-6,b-6,12);c.clip();if(I.tub[i])c.drawImage(I.tub[i],x,y,a,b);c.fillStyle='#00000022';c.fillRect(x,y,a,7);c.restore();c.fillStyle='#fffaf0e8';c.beginPath();c.roundRect(x+a/2-38,y+b-27,76,22,10);c.fill();txt(f[0],x+a/2,y+b-15.5,15,'#12393f')});c.restore();
 if(I.fly){const f=I.fly,e=f.t,ty=cy-(I.s.length+.5)*u*1.12-u*.1;drawScoop(f.x+(cx-f.x)*e,f.y+(ty-f.y)*e-Math.sin(e*Math.PI)*u*1.6,u*(.8+.2*e)*f.g,f.f)}
 if(I.sc){const s=I.sc,r=u*.34+u*.5*Math.min(1,s.g);c.save();c.translate(s.x,s.y-10);ln('M10 -8L58 -66','#8fa0a8',11);ln('M34 -37L60 -68','#e8503a',14);el(0,0,u*.62,u*.56,'#aebdc4');el(-3,-4,u*.55,u*.48,'#dbe5e9');c.restore();if(s.g>.06)drawScoop(s.x,s.y-14,r*.8,s.f)}
 for(const b of I.bits){c.globalAlpha=Math.min(1,b.l*2);el(b.x,b.y,b.r,b.r,b.c)}c.globalAlpha=1;
 if(I.mt>0&&I.msg){c.font='18px Huninn,sans-serif';const m=c.measureText(I.msg).width+32,mk=I.ph==='make',y=mk?L.land?32:138:L.ty+L.th*.36,mx=mk&&!L.land?w/2:L.tx+L.tw/2;if(I.ph==='end')txt(I.got||'',mx,y+46,28,'#b5305f');c.font='18px Huninn,sans-serif';c.globalAlpha=Math.min(1,I.mt*3);c.fillStyle='#12393f';c.beginPath();c.roundRect(mx-m/2,y-19,m,38,16);c.fill();txt(I.msg,mx,y,18,'#fff');c.globalAlpha=1}};
{const k=$('#ice canvas');k.addEventListener('pointerdown',e=>{if(!I)return;const x=e.clientX,y=e.clientY;if(I.ph==='eat'){bite(x,y);return}if(I.ph!=='make'||I.fly)return;const i=tubAt(x,y);if(i<0)return;I.sc={f:i,g:0,x,y,a:0,id:e.pointerId};try{k.setPointerCapture(e.pointerId)}catch{}});k.addEventListener('pointermove',e=>{if(I?.sc&&I.sc.id===e.pointerId)for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])scrape(q.clientX,q.clientY)});for(const n of['pointerup','pointercancel'])k.addEventListener(n,e=>{if(I?.sc&&I.sc.id===e.pointerId)put()});$('#iceb').addEventListener('click',e=>{const b=e.target.closest('button');if(b)iceAct(b.dataset.i)})}

/* ---------- 對外 ---------- */
const leave=()=>{tok++;F.hold=false;F.ph='';A().rest();st().zk=''};
const act=async a=>{
 if(a==='fish')A().fish();else if(a==='dive'){shot={};nearI=-1;await A().dive(G.loadReef);if(zone==='dive')diveUI()}
 else if(a==='cast'){const me=++tok;fishUI('cast');await A().cast();if(me===tok&&zone==='fish')fishUI('wait')}else if(a==='back1'){A().reelIn();fishUI('idle')}else if(a==='hook'){if(F.ph!=='bite')return;st().fs.dip=0;fishUI('reel');tone(300,.14,'triangle',.1,0,520)}
 else if(a==='free'||a==='keep'){const me=++tok;panel('','');if(a==='keep'){S().fi.bag++;save();A().reelIn();toast('放進水桶了，拿去給冰店婆婆');A().drop()}else{await A().free2();if(me!==tok||zone!=='fish')return}fishUI('idle')}
 else if(a==='fdex')G.sheet('fish');else if(a==='rdex')G.sheet('reef');else if(a==='quit')leave();
 else if(a==='up2'||a==='dn2'){A().depth(a==='up2'?1.9:-1.9);tone(note(a==='up2'?6:3),.12,'sine',.06)}
 else if(a==='movie'){TV.m='menu';TV.t=0;TV.last=0;TV.sn=new Set;A().tv()}else if(a.startsWith('film')){TV.m='film';TV.f=+a[4];TV.t=0;tvUI()}else if(a==='tvm'){TV.m='menu';TV.t=0;tvUI()}else if(a.startsWith('sv')){TV.m='sv';TV.s=+a[2];TV.t=0;setTimeout(tvUI,60)}
 else if(a.startsWith('sn')){const s=SN[+a[2]];A().eat(s[1]);TV.sn.add(a);if(TV.sn.size===4){TV.sn.clear();setTimeout(()=>G.eggs.fire(9),700)}setTimeout(()=>{noise(5,a==='sn2'?300:1100,.035);G.isl3.pop(s[2])},330);TV.n++}
 else if(a==='ice')openIce();else if(a==='gran'){meN=0;panel('','');const me=++tok;await A().talk();if(me===tok&&st().rail==='talk')talk('hi')}else if(a.startsWith('tk-'))talk(a.slice(3))
 else if(a==='low'||a==='high'){G.tideTo(a);toast(a==='low'?'潮水慢慢退了':'潮水慢慢漲上來')}};
const onZone=z=>{if(zone!==z&&(zone==='fish'||zone==='tv'||zone==='talk'))tok++;zone=z;if(z==='fish'){fishUI('idle');return true}if(z==='dive'){diveUI();return true}if(z==='tv'){tvUI();return true}if(z==='talk')return true;return false};
const dexS=(t,D,k)=>`<div class="dex">${t.map((o,i)=>{const e=D[i];return`<div><canvas data-d="${k}${i}${e?'':'x'}"></canvas>${e?o.n:'？？？'}<small>${e?(k==='fi'?`最大 ${e.b} 公分。`:'')+o.f:o.rare?'很少見':'還沒遇到'}</small></div>`}).join('')}</div>`;
return{cat:s=>catD(0,0,s,1),act,zone:onZone,photo,near2,tv,paint,fishTick,whoosh:()=>tone(700,.22,'sine',.07,0,240),stop(){tok++;closeIce();F.ph='';zone=''},closeIce,
 sheetFish:()=>['魚類圖鑑 '+Object.keys(S().fi.dex).length+' / 12','<p>在碼頭或沙灘水邊就能釣。小管和白帶魚，晚上比較容易遇到。</p>'+dexS(FISH,S().fi.dex,'fi')],sheetReef:()=>['海底圖鑑 '+Object.keys(S().rf.dex).length+' / 12','<p>游近一點再拍照。鯨鯊會在比較高的地方慢慢繞圈。</p>'+dexS(REEF,S().rf.dex,'rf')],
 get F(){return F},get TV(){return TV},get I(){return I},get L(){return L},FISH,REEF,FILM,iceAct,TALK}};
