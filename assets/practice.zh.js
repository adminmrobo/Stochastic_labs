/* 실전 연습장: 확률해석 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,tx=U.tx,plot=U.plot,pline=U.pline,Phi=U.Phi,npdf=U.npdf,f2=U.f2,rng=U.rng,gauss=U.gauss;
var root=document.getElementById('sim');if(!root)return;
var SC={};
function kpi(cls,val,label){return '<div class="kpi '+cls+'"><b>'+val+'</b><span>'+label+'</span></div>';}
function sayH(who,mood,text){return '<div class="say" data-who="'+who+'"><img class="who" data-who="'+who+'" data-mood="'+mood+'" alt="" aria-hidden="true"><div><b class="name">'+Cast.names[who]+'</b><p>'+text+'</p></div></div>';}
function grp(title,cls,inner){return '<div class="cgrp '+cls+'"><div class="ct">'+title+'</div>'+inner+'</div>';}
function btns(id,opts,cur){return '<div class="ctrl" data-k="'+id+'">'+opts.map(function(o){return '<button type="button" class="bt" data-v="'+o[0]+'" aria-pressed="'+(String(o[0])===String(cur))+'">'+o[1]+'</button>';}).join('')+'</div>';}
function rngi(id,label,min,max,step,val){return '<div class="ctrl"><span class="glabel">'+label+'</span><input type="range" data-k="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" aria-label="'+label+'"><span class="val" data-v="'+id+'"></span></div>';}
function pct(x){return f2(100*x,1)+'%';}

/* ① 동전 게임장 — 11~12장 정지시간·선택적 정지 */
function ruinP(p,k,N){if(Math.abs(p-0.5)<1e-9)return k/N;var r=(1-p)/p;return (Math.pow(r,k)-1)/(Math.pow(r,N)-1);}
function ruinD(p,k,N){if(Math.abs(p-0.5)<1e-9)return k*(N-k);var q=1-p,P=ruinP(p,k,N);return (k-N*P)/(q-p);}
SC.coin={title:'硬币游戏场',ch:'12_optional_stopping.html',chn:'第12章 选择性停止',
  st:{p:'0.5',k:10,N:30},
  intro:'顾客带着 <b>初始资金 k</b> 来玩一局 ±1 元的掷币游戏。资金达到 <b>目标 N 元</b>或归零时停止（停时）。硬币的公平性（绿色）由游戏场规则决定，初始资金和目标（蓝色）由你向顾客推荐。',
  controls:function(st){return grp('市场环境 · 硬币正面概率','env',btns('p',[['0.5','公平 0.50'],['0.48','手续费 0.48'],['0.45','手续费较大 0.45']],st.p))+grp('我的决定 · 起始金额与目标','dec',rngi('k','初始资金 k（元）：',1,19,1,st.k)+rngi('N','目标 N（元）：',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'达到目标的概率')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'元','结束时的平均金额（起始 '+r.k+'元）')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'元','平均盈亏')+kpi('a',f2(r.dur,0)+'局','平均游戏长度');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'随目标变化的到达概率');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'目标 N',yl:'到达概率',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'公平硬币：蓝色与绿色虚线 (k/N) 重叠':'蓝色 = 这枚硬币 · 绿色虚线 = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'游戏路径示例'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'局数',yl:'金额',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'这是一枚公平硬币。无论目标如何设定，结束时的平均资金仍等于初始资金（可选停止）。':'这是一枚有手续费的硬币。局数越多（目标越大），损失累积越多。'],
    ['asst','report','目标 '+r.N+'达到元的概率 '+pct(r.P)+', 平均损益 '+f2(r.gain,2)+'元。'],
    ['fly','magnify',r.fair?'即使成功概率较低，平均值仍然公平。罕见的大成功会弥补频繁的破产。':'看看蓝线比 k/N（绿色虚线）低多少。目标越大，差距越明显。'],
    ['robo','calc',r.P<0.3?'提高目标就能赚大钱！……概率为 '+pct(r.P)+'而已。':'成功概率 '+pct(r.P)+'！这个难度应该值得一试吧？']];},
  missions:[{t:'寻找最优值：在公平硬币、初始资金 10 元的条件下，找出成功概率不低于 50% 的最大目标 N',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'陷阱观察：在有手续费的硬币上，查看成功概率比公平时的 k/N 低 5 个百分点以上的目标',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'改变条件：在公平的硬币上改变 3 种以上的初始资金与目标组合，确认「结束时平均资金 = 初始资金」是否始终成立',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'股票交易所',ch:'09_sde.html',chn:'第09章 随机微分方程',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'客户打算将 100 万韩元投入股票，并决定<b>持有期限</b>。假设股价遵循 dS = μS dt + σS dW（几何布朗运动）。预期收益率 μ（绿色）由市场决定，波动率 σ（选股）和持有期 T（蓝色）由您决定。',
  controls:function(st){return grp('市场环境 · 年预期收益率 μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('我的决定 · 股票波动率与持有期','dec',rngi('s','波动率 σ：',0.05,0.6,0.05,st.s)+rngi('T','持有期 T（年）：',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+'万','平均结果 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+'万','中间值 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'本金亏损概率')+kpi('a',f2(r.var5,1)+'万','不利一侧的5%边界');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'持有期末结果分布');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'结果（万韩元）',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'本金'],[r.med,C.b,'中间'],[r.mean,C.g,'平均']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'随持有期变化的亏损概率'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'持有期（年）',yl:'亏损概率',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'中间值的增长率 μ − σ²/2 = '+f2(r.g,3)+' > 0,因此持有时间越长,亏损概率越低。':'μ − σ²/2 = '+f2(r.g,3)+' < 0。平均值虽会上升,但大多数客户仍会亏损(第08章附加内容)。'],
    ['asst','report','平均 '+f2(r.mean,1)+'万，中间 '+f2(r.med,1)+'万，亏损概率 '+pct(r.loss)+'。'],
    ['fly','magnify','平均值与中位数的差异来自伊藤公式多出的 σ²/2 项。波动率越大，差距越明显。'],
    ['robo','coin',r.mean>130?'平均 '+f2(r.mean,0)+'一万就是大赚！大家都是这样赚的！':'平均值大于本金，无论如何都是赚的！']];},
  missions:[{t:'寻找最优值：在 μ = 8%，σ = 0.2 下，找出使本金亏损概率低于 20% 的最短持有期',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'陷阱观察：构造平均结果大于本金、但中位数小于本金的情况（μ < σ²/2）',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'改变条件：保持 μ 和持有期不变，改变 3 种以上的波动率，确认平均结果是否保持不变',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'墨水工厂',ch:'10_fokker_planck.html',chn:'第10章 福克-普朗克方程',
  st:{b:'0.5',s:1,t:3},
  intro:'在水渠 0m 处滴入一滴墨水，并用 <b>5m 处的传感器</b>测量浓度。水流 b（绿色）由水渠决定，搅动强度 σ 和测量时刻 t（蓝色）由你决定。墨云按 N(b·t, σ²·t) 扩散。',
  controls:function(st){return grp('市场环境 · 水流 b（m/分）','env',btns('b',[['0','停止 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('我的决定 · 搅拌与测量时刻','dec',rngi('s','搅拌 σ：',0.2,2,0.1,st.s)+rngi('t','测量时刻 t（分）：',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'传感器（5m）浓度密度')+kpi('b',f2(r.mid,1)+'m','云中 b × t')+kpi('a',f2(r.peak,3),'峰高')+kpi('g','1.00','曲线下方面积（总墨水量）');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'墨水浓度曲线与传感器'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'位置（m）',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'传感器',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'随测量时刻变化的传感器浓度'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'测量时刻（分）',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'已对准传感器浓度最高的时刻。这是烟云经过传感器的瞬间。':'云还没来，或者已经散去了。找找绿点（颜色最深的时刻）。'],
    ['asst','report','云中 '+f2(r.mid,1)+'m，峰高 '+f2(r.peak,3)+', 传感器浓度 '+f2(r.c,3)+'。'],
    ['fly','point','峰变低，但面积仍为 1。墨水并没有消失，只是扩散开了。'],
    ['robo','chart',r.b===0?'没有水流的话，墨水永远到不了传感器！':'搅拌得更用力，应该能更快到达！']];},
  missions:[{t:'寻找最优值：在水流 0.5、搅动 σ = 1 时，找出传感器浓度最高的测量时刻（±0.5 分）',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'陷阱观察：水流为 0 时将测量时刻设为 8 分钟以上，观察即使峰值降至最初（0.5 分）的 1/4 以下，面积仍为 1',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'改变条件：保持水流与测量时刻不变，改变 3 种以上的搅动强度，确认烟云中心（b × t）是否保持不变',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'净水器管理站',ch:'10_fokker_planck.html',chn:'第10章 福克-普朗克（平衡分布）',
  st:{s:'1',th:1},
  intro:'净水器水桶的水位偏离目标时，水泵会以强度 θ 将其拉回：dX = −θX dt + σ dW。时间久了，水位会在 N(0, σ²/(2θ)) 附近波动（平衡）。水位超过 ±1 时会产生溢出或缺水损失（概率 × 100），水泵成本为 10 × θ。用量波动 σ（绿色）由顾客决定，水泵强度 θ（蓝色）由你决定。',
  controls:function(st){return grp('市场环境 · 用量波动 σ','env',btns('s',[['0.5','少 0.5'],['1','普通 1.0'],['1.5','多 1.5']],st.s))+grp('我的决定 · 泵的强度','dec',rngi('th','水泵强度 θ：',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'平衡标准差 σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'溢出·不足的概率')+kpi('a',f2(r.pump,1),'水泵成本 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'总成本（最小 '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'平衡水位分布与允许范围'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'水位（目标 0）',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'允许范围 ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'随水泵强度变化的总成本'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'水泵强度 θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'找到了水泵成本与溢出损失相互抗衡的平衡点。':'太弱会溢出，太强则泵的成本会增加。找找绿点。'],
    ['asst','report','平衡标准差 '+f2(r.sd,2)+', 溢出·不足概率 '+pct(r.p)+', 总成本 '+f2(r.cost,1)+'。'],
    ['fly','magnify','抖动 σ 一变，最佳泵强度也会跟着变。别只相信一次校准的数值。'],
    ['robo','calc',r.th>3?'水泵全力运转，绝对不会溢出！完美吧！':'水泵弱力运转，节省电费！']];},
  missions:[{t:'寻找最优值：在用量波动一般（σ = 1）时，找出总成本最低的水泵强度（±0.2）',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'陷阱观察：将水泵强度设为 0.2 以下，观察溢出与缺水概率超过 50% 的情况',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'改变条件：改变 2 种以上的波动 σ，分别找出最优水泵强度（±0.2），确认最优值会随之变化',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>任务</h3><ol class="missions"></ol><p class="note">回顾所学内容 → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">通过 ✓</b> ':'<span class="note">挑战中</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
