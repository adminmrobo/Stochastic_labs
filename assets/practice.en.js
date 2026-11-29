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
SC.coin={title:'Coin game arena',ch:'12_optional_stopping.html',chn:'Chapter 12 Optional Stopping',
  st:{p:'0.5',k:10,N:30},
  intro:'A customer comes in with <b>starting money k</b> and plays a ±1 won coin game. The game stops when they reach <b>target N won</b> or 0 won (stopping time). The coin\'s fairness (green) is set by the arcade rules, and you recommend the starting money and target (blue) to the customer.',
  controls:function(st){return grp('Market condition · Coin heads probability','env',btns('p',[['0.5','Fair 0.50'],['0.48','Fee 0.48'],['0.45','Large fee 0.45']],st.p))+grp('My decision · starting money and target','dec',rngi('k','Starting money k (won):',1,19,1,st.k)+rngi('N','Target N (won):',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'Probability of reaching target')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'won','Average money at the end (start '+r.k+'won)')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'won','Average profit/loss')+kpi('a',f2(r.dur,0)+'rounds','Average game length');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Probability of reaching the target by target level');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'Target N',yl:'Probability of reaching',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'Fair coin: blue and green dashed line (k/N) overlap':'Blue = this coin · green dashed = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'Example game paths'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'Number of rounds',yl:'Money',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'It\'s a fair coin. No matter what target you set, the average money at the end stays equal to the starting money (optional stopping).':'This is a coin with a fee. The longer the game (the higher the target), the more losses accumulate.'],
    ['asst','report','Target '+r.N+'Probability of reaching won '+pct(r.P)+', average profit/loss '+f2(r.gain,2)+'won.'],
    ['fly','magnify',r.fair?'Even if the success probability is low, the average is fair. Rare big wins make up for frequent bankruptcies.':'Look at how far the blue line sits below k/N (green dashed). The larger the target, the wider the gap.'],
    ['robo','calc',r.P<0.3?'Raise the target and you can win big! …the probability is '+pct(r.P)+'only, though.':'Success probability '+pct(r.P)+'! This is worth a try, right?']];},
  missions:[{t:'Find the optimum: with a fair coin and starting money of 10 won, find the largest target N with success probability at least 50%',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'Trap observation: with the fee coin, look at targets where the success probability falls more than 5 percentage points below the fair k/N',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'Change conditions: with a fair coin, change the starting money and target combination in at least 3 ways and check whether \'average money at the end = starting money\' still holds',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'Stock exchange',ch:'09_sde.html',chn:'Chapter 09 Stochastic Differential Equations',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'A customer wants to put 1,000,000 won into stocks and decide the <b>holding period</b>. Assume the stock price follows dS = μS dt + σS dW (geometric Brownian motion). The expected return μ (green) is set by the market, while volatility σ (stock selection) and holding period T (blue) are set by you.',
  controls:function(st){return grp('Market condition · Expected annual return μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('My decision · stock volatility and holding period','dec',rngi('s','Volatility σ:',0.05,0.6,0.05,st.s)+rngi('T','Holding period T (years):',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+'10,000 won','Average outcome 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+'10,000 won','Center value 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'Principal loss probability')+kpi('a',f2(r.var5,1)+'10,000 won','Bad-side 5% boundary');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Distribution of outcomes at the end of the holding period');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'Result (10,000 won)',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'Principal'],[r.med,C.b,'center'],[r.mean,C.g,'Mean']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'Loss probability by holding period'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'Holding period (years)',yl:'Loss probability',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'Growth rate of the center value μ − σ²/2 = '+f2(r.g,3)+' > 0, so the longer you hold, the lower the probability of a loss.':'μ − σ²/2 = '+f2(r.g,3)+' < 0이에요. 평균은 올라도 대부분의 고객은 손해를 봐요(08장의 덤).'],
    ['asst','report','Mean '+f2(r.mean,1)+'10,000 won, center '+f2(r.med,1)+'10,000, loss probability '+pct(r.loss)+'is.'],
    ['fly','magnify','The gap between the mean and the median comes from the extra σ²/2 term in Itô\'s formula. It widens as volatility increases.'],
    ['robo','coin',r.mean>130?'Mean '+f2(r.mean,0)+'10,000 would be a jackpot! Everyone makes money like this!':'The average is above the principal, so it\'s always a gain!']];},
  missions:[{t:'Find the optimum: at μ = 8%, σ = 0.2, find the shortest holding period for which the principal loss probability drops below 20%',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'Trap observation: create a case where the mean outcome is above the principal but the median is below it (μ < σ²/2)',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'Change conditions: keep μ and the holding period, change volatility in at least 3 ways, and check whether the average outcome stays the same',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'Ink factory',ch:'10_fokker_planck.html',chn:'Chapter 10 Fokker-Planck Equation',
  st:{b:'0.5',s:1,t:3},
  intro:'A drop of ink is released at the 0 m point of a channel, and its concentration is measured by a <b>sensor at 5 m</b>. The water flow b (green) is set by the channel, while the stirring strength σ and measurement time t (blue) are set by you. The ink cloud spreads as N(b·t, σ²·t).',
  controls:function(st){return grp('Market condition · Water flow b (m/min)','env',btns('b',[['0','Stop 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('My decision · stirring and measurement time','dec',rngi('s','Stirring σ:',0.2,2,0.1,st.s)+rngi('t','Measurement time t (min):',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'Concentration density at sensor (5 m)')+kpi('b',f2(r.mid,1)+'m','Cloud center b × t')+kpi('a',f2(r.peak,3),'Peak height')+kpi('g','1.00','Area under the curve (total ink)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Ink concentration curve and sensor'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'Position (m)',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'Sensor',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'Sensor concentration by measurement time'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'Measurement time (min)',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'Matched the time when the sensor concentration is highest. This is the moment the cloud passes the sensor.':'The cloud has not arrived yet or has already passed. Find the green dot (the darkest moment).'],
    ['asst','report','Cloud center '+f2(r.mid,1)+'m, peak height '+f2(r.peak,3)+', sensor concentration '+f2(r.c,3)+'is.'],
    ['fly','point','Even as the peak gets lower, the area stays 1. The ink hasn\'t disappeared, it has just spread out.'],
    ['robo','chart',r.b===0?'Without flow, the ink never reaches the sensor!':'Stirring harder should get there faster!']];},
  missions:[{t:'Find the optimum: with water flow 0.5 and stirring σ = 1, find the measurement time at which the sensor concentration is highest (±0.5 min)',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'Trap observation: at water flow 0, set the measurement time to 8 min or more and observe that even when the peak drops below 1/4 of its initial (0.5 min) height, the area is still 1',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'Change conditions: keep the water flow and measurement time, change the stirring in at least 3 ways, and check whether the cloud center (b × t) stays the same',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'Water dispenser management office',ch:'10_fokker_planck.html',chn:'Chapter 10 Fokker-Planck (Equilibrium Distribution)',
  st:{s:'1',th:1},
  intro:'When the water tank level strays from the target, the pump pulls it back with strength θ: dX = −θX dt + σ dW. Over time, the level fluctuates as N(0, σ²/(2θ)) (equilibrium). If the level exceeds ±1, overflow or shortage losses occur (probability × 100), and the pump cost is 10 × θ. The usage fluctuation σ (green) is set by the customers, and the pump strength θ (blue) is set by you.',
  controls:function(st){return grp('Market condition · Usage fluctuation σ','env',btns('s',[['0.5','Low 0.5'],['1','Normal 1.0'],['1.5','High 1.5']],st.s))+grp('My decision · pump strength','dec',rngi('th','Pump strength θ:',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'Equilibrium standard deviation σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'Overflow/shortage probability')+kpi('a',f2(r.pump,1),'Pump cost 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'Total cost (minimum '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Equilibrium water level distribution and allowable range'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'Water level (target 0)',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'Allowable range ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'Total cost by pump strength'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'Pump strength θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'Found the point where pump cost and overflow losses balance.':'If too weak, overflow; if too strong, pump cost rises. Find the green dot.'],
    ['asst','report','Equilibrium standard deviation '+f2(r.sd,2)+', overflow/shortage probability '+pct(r.p)+', total cost '+f2(r.cost,1)+'is.'],
    ['fly','magnify','When the jitter σ changes, the optimal pump strength changes too. Don\'t blindly trust a value you set once.'],
    ['robo','calc',r.th>3?'If you run the pump at maximum, it never overflows! Perfect!':'Run the pump weakly to save electricity!']];},
  missions:[{t:'Find the optimum: with normal fluctuation (σ = 1), find the pump strength that minimizes total cost (±0.2)',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'Trap observation: set the pump strength to 0.2 or less and observe the overflow/shortage probability exceed 50%',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'Change conditions: change the fluctuation σ in at least 2 ways, find the optimal pump strength (±0.2) for each, and confirm that the optimum differs',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Missions</h3><ol class="missions"></ol><p class="note">Review where you learned → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Passed ✓</b> ':'<span class="note">In progress</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
