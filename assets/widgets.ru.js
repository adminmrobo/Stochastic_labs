/* 위젯 모음 1: 공용 도우미 + 01~04장 (확률변수 · 확률과정 · 정보 · 브라운 운동) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Иллюстрация'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
function clear(s){while(s.firstChild)s.removeChild(s.firstChild);}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){H('span','glabel',label,par);var r=H('input',null,null,par);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',par);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
/* 난수: 씨앗이 같으면 같은 결과 (설명이 매번 같게) */
function rng(seed){var s=(seed>>>0)||1;return function(){s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function gauss(R){var u=R()||1e-9,v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
/* 브라운 운동 한 경로: n걸음, 끝 시각 T */
function bm(R,n,T){var dt=T/n,w=[0],sd=Math.sqrt(dt);for(var i=0;i<n;i++)w.push(w[i]+sd*gauss(R));return w;}
function walk(R,n){var w=[0];for(var i=0;i<n;i++)w.push(w[i]+(R()<0.5?-1:1));return w;}
function mean(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return s/a.length;}
function vari(a){var m=mean(a),s=0;for(var i=0;i<a.length;i++)s+=(a[i]-m)*(a[i]-m);return s/a.length;}
function npdf(x,m,v){return Math.exp(-(x-m)*(x-m)/(2*v))/Math.sqrt(2*Math.PI*v);}
function Phi(z){var t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p;}
function f2(x,d){return (+x).toFixed(d==null?2:d);}
/* 좌표판: (x0,y0) 왼쪽 위, w×h, 범위 xr·yr */
function plot(s,x0,y0,w,h,xr,yr,o){o=o||{};var X=function(x){return x0+(x-xr[0])/(xr[1]-xr[0])*w;},Y=function(y){return y0+h-(y-yr[0])/(yr[1]-yr[0])*h;};
  E('rect',{x:x0,y:y0,width:w,height:h,fill:'#fff',stroke:C.rule},s);
  if(yr[0]<0&&yr[1]>0)E('line',{x1:x0,x2:x0+w,y1:Y(0),y2:Y(0),stroke:C.rule,'stroke-dasharray':'3 3'},s);
  if(o.xl)tx(s,x0+w-2,y0+h+16,o.xl,{'text-anchor':'end','font-size':12,fill:C.mu});
  if(o.yl)tx(s,x0+4,y0+14,o.yl,{'font-size':12,fill:C.mu});
  if(o.xt)o.xt.forEach(function(v){tx(s,X(v),y0+h+16,String(v),{'text-anchor':'middle','font-size':11,fill:C.mu});});
  if(o.yt)o.yt.forEach(function(v){tx(s,x0-4,Y(v)+4,String(v),{'text-anchor':'end','font-size':11,fill:C.mu});});
  return {X:X,Y:Y};}
function pline(s,P,xs,ys,at){var d='';for(var i=0;i<ys.length;i++)d+=(i?'L':'M')+P.X(xs(i)).toFixed(1)+' '+P.Y(ys[i]).toFixed(1);return E('path',Object.assign({d:d,fill:'none',stroke:C.acc,'stroke-width':1.2},at||{}),s);}
function hist(a,lo,hi,k){var c=[];for(var i=0;i<k;i++)c.push(0);a.forEach(function(v){var j=Math.floor((v-lo)/(hi-lo)*k);if(j>=0&&j<k)c[j]++;});return c;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#d5dbe2',acc:'#2f6f8f',lt:'rgba(47,111,143,.28)'};
window.WC=C;
window.WU={E:E,H:H,svg:svg,clear:clear,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,rng:rng,gauss:gauss,bm:bm,walk:walk,mean:mean,vari:vari,npdf:npdf,Phi:Phi,f2:f2,plot:plot,pline:pline,hist:hist};

/* ── 01장 ── */
/* 주사위: 던질수록 평균이 3.5 근처로 */
W.dice=function(el,o){
  var R=rng(11),cnt=[0,0,0,0,0,0],n=0,sum=0,hist1=[],s=svg(el,640,230,'Столбцы количества выпадений граней кубика и изменение среднего');
  var c=ctrl(el);[1,10,100,1000].forEach(function(k){btn(c,k+'бросков монеты',function(){for(var i=0;i<k;i++){var v=1+Math.floor(R()*6);cnt[v-1]++;n++;sum+=v;if(n<=2000)hist1.push(sum/n);}draw();});});
  btn(c,'С самого начала',function(){cnt=[0,0,0,0,0,0];n=0;sum=0;hist1=[];draw();});
  var ot=out(el);
  function draw(){clear(s);var mx=Math.max(1,Math.max.apply(null,cnt));
    tx(s,20,18,'Количество выпадений по граням',{'font-size':12,fill:C.mu});
    for(var i=0;i<6;i++){var h=150*cnt[i]/mx;E('rect',{x:30+i*44,y:190-h,width:34,height:h,fill:C.acc,rx:3},s);tx(s,47+i*44,208,String(i+1),{'text-anchor':'middle'});tx(s,47+i*44,186-h,String(cnt[i]),{'text-anchor':'middle','font-size':11,fill:C.mu});}
    var P=plot(s,330,24,290,166,[0,Math.max(10,hist1.length)],[1,6],{xl:'Число бросков',yl:'Среднее на данный момент',yt:[1,3.5,6]});
    E('line',{x1:330,x2:620,y1:P.Y(3.5),y2:P.Y(3.5),stroke:C.g,'stroke-dasharray':'5 4'},s);
    if(hist1.length)pline(s,P,function(i){return i+1;},hist1,{stroke:C.r,'stroke-width':1.6});
    ot.innerHTML=n?('Число бросков <b>'+n+'</b> раз · среднее до сих пор <b>'+f2(sum/n)+'</b> · теоретическое среднее (матожидание) <b>3.5</b>'+(n>=100?' — чем больше бросков, тем ближе к 3.5.':' — бросков пока мало, поэтому картина неровная.')):'Нажимайте кнопку, чтобы бросать кубик. Правый график — «среднее до сих пор».';}
  draw();};

/* 같은 평균, 다른 퍼짐 */
W.spread=function(el,o){
  var G={A:{n:'Игра A (призы 4·5·6)',v:[4,5,6]},B:{n:'Игра B (призы 0·5·10)',v:[0,5,10]}},cur=o.g||'B',s=svg(el,640,190,'Точки выигрыша и расстояние от среднего');
  var c=ctrl(el);radio(c,'Игра:',[['A',G.A.n],['B',G.B.n]],cur,function(v){cur=v;draw();});var ot=out(el);
  function draw(){clear(s);var v=G[cur].v,m=mean(v),P=plot(s,30,40,580,60,[0,10],[0,1],{xt:[0,2,4,5,6,8,10]});
    E('line',{x1:P.X(m),x2:P.X(m),y1:30,y2:110,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(m),26,'Среднее '+m,{'text-anchor':'middle',fill:C.g,'font-weight':700});
    var rows=[];v.forEach(function(x,i){E('circle',{cx:P.X(x),cy:70,r:9,fill:C.b},s);var d=x-m;
      E('line',{x1:P.X(m),x2:P.X(x),y1:130+i*18,y2:130+i*18,stroke:C.r,'stroke-width':4},s);tx(s,620,134+i*18,'('+x+'−'+m+')² = '+d*d,{'text-anchor':'end','font-size':12});rows.push(d*d);});
    var va=mean(rows);ot.innerHTML=G[cur].n+': среднее <b>'+m+'</b> · среднее квадрата расстояния (дисперсия) = ('+rows.join(' + ')+') ÷ 3 = <b>'+f2(va)+'</b> · стандартное отклонение √дисперсии = <b>'+f2(Math.sqrt(va))+'</b>. '+(cur==='A'?'Среднее то же, но разброс меньше.':'Среднее то же, но разброс намного больше.');}
  draw();};

/* 동전 걸음 한 경로 */
W.walk1=function(el,o){
  var R=rng(5),w=[0],s=svg(el,640,230,'График положения по шагам монеты');var c=ctrl(el);
  btn(c,'Монета ×1',function(){add(1);});btn(c,'10 раз',function(){add(10);});btn(c,'Новая траектория',function(){w=[0];R=rng(Math.floor(Math.random()*1e9));draw();});
  var ot=out(el),N=o.n||40;
  function add(k){for(var i=0;i<k&&w.length<=N;i++)w.push(w[w.length-1]+(R()<0.5?-1:1));draw();}
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,N],[-12,12],{xl:'Число бросков монеты (время)',yl:'Положение',yt:[-10,0,10],xt:[0,10,20,30,40]});
    pline(s,P,function(i){return i;},w,{stroke:C.r,'stroke-width':2});
    E('circle',{cx:P.X(w.length-1),cy:P.Y(w[w.length-1]),r:5,fill:C.r},s);var n=w.length-1;
    ot.innerHTML=n?('До сих пор <b>'+n+'</b> бросков · текущее положение <b>'+w[n]+'</b> · диапазон, в котором можно было оказаться '+(-n)+' ~ '+n+'. Орёл — +1, решка — −1.'):'Нажмите «Монета ×1», чтобы начать шагать. Орёл +1 (вверх), решка −1 (вниз).';}
  draw();};

/* ── 02장 ── */
/* 경로 묶음: ω 고정(경로) / t 고정(단면 분포) */
W.paths=function(el,o){
  var M=o.m||40,N=o.n||60,R=rng(o.seed||21),P_=[];for(var j=0;j<M;j++)P_.push(walk(R,N));
  var st={w:0,t:o.t||40},mode=o.mode||'both',s=svg(el,640,250,'Несколько траекторий и распределение в выбранный момент');var c=ctrl(el);
  if(mode!=='slice')slider(c,'Выбор траектории (ω):',0,M-1,1,0,function(v){st.w=v;draw();return 'Траектория №'+(v+1);});
  if(mode!=='path')slider(c,'Выбор момента (t):',1,N,1,st.t,function(v){st.t=v;draw();return 't = '+v;});
  var ot=out(el);
  function draw(){clear(s);var P=plot(s,36,14,440,200,[0,N],[-22,22],{xl:'Время t',yl:'Положение X',yt:[-20,0,20]});
    P_.forEach(function(w,j){if(mode==='slice'||j!==st.w)pline(s,P,function(i){return i;},w,{stroke:C.lt,'stroke-width':1});});
    if(mode!=='slice')pline(s,P,function(i){return i;},P_[st.w],{stroke:C.r,'stroke-width':2.4});
    var vals=P_.map(function(w){return w[st.t];});
    if(mode!=='path'){E('line',{x1:P.X(st.t),x2:P.X(st.t),y1:14,y2:214,stroke:C.k,'stroke-dasharray':'4 3'},s);
      vals.forEach(function(v){E('circle',{cx:P.X(st.t),cy:P.Y(v),r:3,fill:C.b},s);});
      var hs=hist(vals,-22,22,22),mx=Math.max.apply(null,hs);tx(s,500,12,'t = '+st.t+'Распределение положения в ',{'font-size':12,fill:C.mu});
      hs.forEach(function(h,i){var y=P.Y(-22+(i+1)*2);E('rect',{x:500,y:y,width:120*h/mx,height:P.Y(-22+i*2)-y-1,fill:C.b,opacity:.7},s);});}
    var m=mean(vals);
    if(mode==='path')ot.innerHTML='Траектория №'+(st.w+1)+'Выбрана строка (ω фиксировано). Эта траектория — <b>одна линия графика</b>, где значение задано для каждого момента времени. Конечное положение = <b>'+P_[st.w][N]+'</b>.';
    else ot.innerHTML='t = '+st.t+'в траектории '+M+'значений дают <b>одно распределение</b> (при фиксированном t — случайная величина). Среднее <b>'+f2(m,1)+'</b>, стандартное отклонение <b>'+f2(Math.sqrt(vari(vals)),1)+'</b> (теория √'+st.t+' ≈ '+f2(Math.sqrt(st.t),1)+')'+(mode==='both'?' · красная линия — выбранная траектория №'+(st.w+1):'')+'.';}
  draw();};

/* X(t, ω) 표: 줄 = 경로, 열 = 확률변수 */
W.xtable=function(el,o){
  var seqs=['ООО','ОРО','РОР','РРР','ООР','РРО','ОРР','РОО'],rows=seqs.map(function(q){var w=[0];for(var i=0;i<3;i++)w.push(w[i]+(q[i]==='О'?1:-1));return w;});
  var sel={r:-1,c:-1},box=H('div','tw',null,el),ot=out(el);
  function draw(){var h='<table class="tb"><thead><tr><th>ω (исход монеты)</th>';for(var t=0;t<=3;t++)h+='<th><button type="button" class="bt" data-c="'+t+'" aria-pressed="'+(sel.c===t)+'">t = '+t+'</button></th>';h+='</tr></thead><tbody>';
    rows.forEach(function(w,r){h+='<tr'+(sel.r===r?' style="background:rgba(201,48,44,.08)"':'')+'><td><button type="button" class="bt" data-r="'+r+'" aria-pressed="'+(sel.r===r)+'">'+seqs[r]+'</button></td>';
      w.forEach(function(v,t){h+='<td style="text-align:center;'+(sel.c===t?'background:rgba(30,85,200,.10);font-weight:700':'')+'">'+v+'</td>';});h+='</tr>';});
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('[data-r]'),function(b){b.onclick=function(){sel.r=+b.dataset.r;sel.c=-1;draw();};});
    [].forEach.call(box.querySelectorAll('[data-c]'),function(b){b.onclick=function(){sel.c=+b.dataset.c;sel.r=-1;draw();};});
    if(sel.r>=0)ot.innerHTML='Выбрана строка (ω = '+seqs[sel.r]+' фиксировано) → положения в моменты 0, 1, 2, 3 <b>'+rows[sel.r].join(' → ')+'</b>. Это <b>траектория</b>.';
    else if(sel.c>=0){var cnt={};rows.forEach(function(w){cnt[w[sel.c]]=(cnt[w[sel.c]]||0)+1;});var ks=Object.keys(cnt).map(Number).sort(function(a,b){return a-b;});
      ot.innerHTML='Выбран столбец (t = '+sel.c+' фиксировано) → из 8 исходов '+ks.map(function(k){return '<b>'+k+'</b> '+cnt[k]+'/8';}).join(', ')+'. Это <b>случайная величина</b> X<sub>'+sel.c+'</sub>.';}
    else ot.innerHTML='Нажмите кнопки строки (траектории) или столбца (момента времени). Если читать таблицу по горизонтали — это траектория, по вертикали — случайная величина.';}
  draw();};

/* ── 03장 ── */
/* 정보가 쌓이는 모습: 동전 4개를 하나씩 공개 */
W.info=function(el,o){
  var truth=['О','решка','О','О'],t=0,s=H('div',null,null,el),c=ctrl(el);
  slider(c,'Текущий момент t (число открытых бросков):',0,4,1,0,function(v){t=v;draw();return 't = '+v;});var ot=out(el);
  var Q=[['Первая монета — орёл?',1,function(q){return q[0]==='О';}],['Выпало ли 2 или больше орлов?',0,function(q){return q.filter(function(x){return x==='О';}).length>=2;}],
    ['Четвёртая (последняя) монета — орёл?',4,function(q){return q[3]==='О';}],['Совпадают ли первые две монеты?',2,function(q){return q[0]===q[1];}]];
  function all(){var a=[];for(var m=0;m<16;m++)a.push([0,1,2,3].map(function(i){return m>>(3-i)&1?'решка':'О';}));return a;}
  function draw(){var A=all().filter(function(q){for(var i=0;i<t;i++)if(q[i]!==truth[i])return false;return true;});
    var h='<div class="ctrl">';truth.forEach(function(v,i){h+='<span class="tag '+(i<t?'nn':'fly')+'" style="font-size:16px;min-width:56px;text-align:center">'+(i<t?v:'?')+'</span>';});h+='</div>';
    h+='<div class="tw"><table class="tb"><thead><tr><th>Вопрос</th><th>Можно ли ответить сейчас</th></tr></thead><tbody>';
    Q.forEach(function(q){var vals=A.map(q[2]),known=vals.every(function(x){return x===vals[0];});h+='<tr><td>'+q[0]+'</td><td>'+(known?'<b style="color:var(--gfp)">Да — '+(vals[0]?'Да':'Нет')+'</b>':'<span style="color:var(--eye)">Пока неизвестно</span>')+'</td></tr>';});
    s.innerHTML=h+'</tbody></table></div>';
    ot.innerHTML='Результаты, совместимые с раскрытой на данный момент информацией: <b>'+A.length+'вариантов</b> (сначала 16). Со временем кандидатов становится 16 → 8 → 4 → 2 → 1. Вопрос, на который однажды можно ответить, больше не становится «неизвестным» — информация только накапливается.';}
  draw();};

/* 미래 엿보기 금지: 세 전략의 누적 수익 */
W.adapted=function(el,o){
  var seed=7,rule=o.rule||'past',s=svg(el,640,230,'Накопленная прибыль трёх стратегий');var c=ctrl(el);
  radio(c,'Стратегия:',[['peek','Купить сегодня, если завтра вырастет'],['past','Если вчера выросло, покупаем сегодня'],['always','Покупать каждый день']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);btn(c2,'Другая погода (новая симуляция)',function(){seed++;draw();});var ot=out(el);
  function run(rl,R){var up=[];for(var i=0;i<201;i++)up.push(R()<0.5?1:-1);var p=[0];for(var d=1;d<200;d++){var buy=rl==='always'?1:rl==='past'?(up[d-1]>0?1:0):(up[d]>0?1:0);p.push(p[d-1]+buy*up[d]);}return p;}
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,200],[-40,110],{xl:'Дата',yl:'Накопленная прибыль (вон)',yt:[-40,0,50,100]}),res={};
    ['peek','past','always'].forEach(function(r){var p=run(r,rng(seed));res[r]=p[p.length-1];pline(s,P,function(i){return i;},p,{stroke:r===rule?C.r:C.lt,'stroke-width':r===rule?2.4:1.2});});
    var nm={peek:'Купить сегодня, если завтра вырастет',past:'Если вчера выросло, покупаем сегодня',always:'Покупать каждый день'};
    ot.innerHTML='「'+nm[rule]+'» Накопленная прибыль за 200 дней <b>'+res[rule]+'вон</b>. '+(rule==='peek'?'<b style="color:var(--eye)">Неподходящая стратегия</b> — решение сегодня опирается на завтрашнюю информацию. В реальности это невозможно, поэтому эта прибыль фиктивна.':'<b style="color:var(--gfp)">Подходящая стратегия</b> — используется только информация до сегодняшнего дня. При честной монете в долгосрочной перспективе результат около 0.');}
  draw();};

/* ── 04장 ── */
/* 걸음 쪼개기: 시간 간격을 잘게 하고 걸음 크기를 1/√n으로 */
W.zoom=function(el,o){
  var st={n:o.n||4,k:o.k||'sqrt'},s=svg(el,640,230,'Траектории мелких случайных шагов');var c=ctrl(el);
  var ns=[1,4,16,64,256];slider(c,'На сколько шагов разбить 1 с, n:',0,4,1,ns.indexOf(st.n),function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  var c2=ctrl(el);radio(c2,'Размер шага:',[['sqrt','1/√n'],['lin','1/n']],st.k,function(v){st.k=v;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=st.n,step=st.k==='sqrt'?1/Math.sqrt(n):1/n,R=rng(3),P=plot(s,40,14,580,180,[0,T],[-5,5],{xl:'Время (с)',yl:'Положение',yt:[-4,0,4],xt:[0,1,2,3,4]}),ends=[];
    for(var j=0;j<400;j++){var w=[0];for(var i=0;i<n*T;i++)w.push(w[i]+(R()<0.5?-step:step));ends.push(w[n]);if(j<6)pline(s,P,function(i){return i/n;},w,{stroke:j?C.lt:C.r,'stroke-width':j?1.2:2});}
    var sd=Math.sqrt(vari(ends));ot.innerHTML='n = '+n+', размер шага '+(st.k==='sqrt'?'1/√'+n:'1/'+n)+' = '+f2(step,3)+' → стандартное отклонение положения через 1 с <b>'+f2(sd)+'</b> (400 траекторий). '+(st.k==='sqrt'?'При изменении n разброс остаётся около 1. Поэтому предельный случай при бесконечно большом n — это броуновское движение.':'При увеличении n разброс стремится к 0, и движение исчезает. Размер шага должен быть 1/√n.');}
  draw();};

/* 독립 증분: W_t − W_s 의 분포 */
W.incr=function(el,o){
  var st={s:1,g:1},s=svg(el,640,230,'Гистограмма распределения приращений и кривая нормального распределения');var c=ctrl(el);
  slider(c,'Старт s:',0,3,0.5,1,function(v){st.s=v;draw();return 's = '+v;});slider(c,'Промежуток t − s:',0.25,4,0.25,1,function(v){st.g=v;draw();return 't − s = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(17),a=[],b=[],n=64;for(var j=0;j<1500;j++){var T=st.s+st.g,w=bm(R,Math.round(T*n),T),i1=Math.round(st.s*n);a.push(w[w.length-1]-w[i1]);b.push(w[i1]);}
    var lim=6,k=40,hs=hist(a,-lim,lim,k),bw=2*lim/k,P=plot(s,40,14,580,180,[-lim,lim],[0,0.85],{xl:'Приращение W(t) − W(s)',xt:[-6,-3,0,3,6]});
    hs.forEach(function(h,i){var d=h/a.length/bw;E('rect',{x:P.X(-lim+i*bw),y:P.Y(d),width:P.X(bw-lim)-P.X(-lim)-1,height:P.Y(0)-P.Y(d),fill:C.acc,opacity:.55},s);});
    var xs=[],ys=[];for(var x=-lim;x<=lim;x+=0.1){xs.push(x);ys.push(npdf(x,0,st.g));}pline(s,P,function(i){return xs[i];},ys,{stroke:C.r,'stroke-width':2});
    var ma=mean(a),mb=mean(b),cov=mean(a.map(function(v,i){return (v-ma)*(b[i]-mb);}))/Math.sqrt(vari(a)*vari(b));
    ot.innerHTML='1500 приращений: среднее <b>'+f2(ma)+'</b>(теория 0), дисперсия <b>'+f2(vari(a))+'</b>(теория t − s = '+st.g+'). Красная кривая — нормальное распределение N(0, '+st.g+'). Корреляция с предыдущим отрезком W(s) <b>'+f2(cov)+'</b> → почти 0, не влияют друг на друга (независимы). Форма зависит только от промежутка, даже если менять начало s.';}
  draw();};

/* 확대해도 삐죽삐죽: 기울기가 정해지지 않음 */
W.jag=function(el,o){
  var R=rng(29),w=bm(R,8192,1),z=1,s=svg(el,640,230,'Увеличение траектории броуновского движения');var c=ctrl(el);
  slider(c,'Коэффициент увеличения:',0,5,1,0,function(v){z=Math.pow(4,v);draw();return z+'раз';});var ot=out(el);
  function draw(){clear(s);var half=0.5/z,a=Math.round((0.5-half)*8192),b=Math.round((0.5+half)*8192),seg=w.slice(a,b+1),step=Math.max(1,Math.floor(seg.length/600)),pts=[];
    for(var i=0;i<seg.length;i+=step)pts.push(seg[i]);var lo=Math.min.apply(null,pts),hi=Math.max.apply(null,pts),pad=(hi-lo)*0.1+1e-6;
    var P=plot(s,40,14,580,180,[0,pts.length-1],[lo-pad,hi+pad],{xl:'Ширина интервала времени '+f2(1/z,4)+'с',yl:'Положение (увеличено)'});pline(s,P,function(i){return i;},pts,{stroke:C.r,'stroke-width':1.4});
    var dt=1/z,dw=Math.abs(seg[seg.length-1]-seg[0]);
    ot.innerHTML=z+'-кратное увеличение (отрезок '+f2(dt,4)+'с): всё ещё зубчатый. Разница высот ÷ время = <b>'+f2(dw/dt,1)+'</b>. При увеличении масштаба этот «наклон» становится всё более неровным и не сходится к одному значению (по теории величина ~ 1/√ширины интервала = '+f2(1/Math.sqrt(dt),1)+'). Линия непрерывна, но не гладкая.';}
  draw();};

/* ── 대결 판정 (01~04장) ── */
function comb(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return r;}
DUELS.coin50=function(){var p=comb(100,50)/Math.pow(2,100);return {fly:true,robo:false,report:'Вероятность ровно 50 орлов из 100 = (число способов выбрать 50 из 100) ÷ 2¹⁰⁰ = <b>'+f2(100*p,1)+'%</b>. Это самый частый исход, но «ровно 50» выпадает реже одного раза из десяти.'};};
DUELS.walk10=function(){var p=comb(10,5)/1024,R=rng(3),hit=0;for(var j=0;j<20000;j++){var x=0;for(var i=0;i<10;i++)x+=R()<0.5?-1:1;if(x===0)hit++;}
  return {fly:false,robo:true,report:'Вероятность оказаться в 0 через 10 шагов = 252 ÷ 1024 = <b>'+f2(100*p,1)+'%</b> (моделирование, 20 000 раз: '+f2(100*hit/20000,1)+'%). 0 — самое частое значение, но до половины далеко.'};};
DUELS.peek=function(){var R=rng(9),a=0,b=0;for(var k=0;k<200;k++){var up=[];for(var i=0;i<201;i++)up.push(R()<0.5?1:-1);for(var d=1;d<200;d++){a+=(up[d]>0?1:0)*up[d];b+=(up[d-1]>0?1:0)*up[d];}}
  return {fly:true,robo:false,report:'Средняя прибыль за 200 симуляций: стратегия с подглядыванием в завтра <b>'+f2(a/200,1)+'вон</b>, стратегия «смотреть только на вчера» <b>'+f2(b/200,1)+'вон</b>. Прибыль стратегии, подглядывающей в будущее, использует информацию, которой сегодня не знаешь, поэтому на практике её не применить.'};};
DUELS.scale=function(){var r1=Math.sqrt(10)*0.1,r2=1;return {fly:false,robo:true,report:'10 шагов за 1 с, размер шага 1/10 — стандартное отклонение через 1 с = √10 × 0.1 = <b>'+f2(r1,3)+'</b> (разброс уменьшился). При размере шага 1/√10 получаем √10 × 1/√10 = <b>'+r2+'</b> — остаётся без изменений.'};};
})();

/* 위젯 모음 2: 05~09장 (√t 법칙 · 이차변동 · 마팅게일 · 이토 적분 · 이토 공식 · 확률미분방정식) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,clear=U.clear,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,rng=U.rng,gauss=U.gauss,bm=U.bm,mean=U.mean,vari=U.vari,f2=U.f2,plot=U.plot,pline=U.pline,Phi=U.Phi;

/* ── 05장 ── */
/* √t 띠: 경로 200개 중 띠 안 비율 */
W.sqrtband=function(el,o){
  var R=rng(41),T=9,n=180,ws=[];for(var j=0;j<200;j++)ws.push(bm(R,n,T));var st={t:4,k:1},s=svg(el,640,250,'Траектория броуновского движения и полоса ±√t');var c=ctrl(el);
  slider(c,'момент t:',1,9,1,4,function(v){st.t=v;draw();return 't = '+v;});var c2=ctrl(el);radio(c2,'Ширина полосы:',[[1,'±1×√t'],[2,'±2×√t']],1,function(v){st.k=v;draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,200,[0,T],[-8,8],{xl:'Время t',yl:'W(t)',xt:[0,1,4,9],yt:[-6,-3,0,3,6]});
    var up=[],dn=[],xs=[];for(var i=0;i<=90;i++){var t=i/10;xs.push(t);up.push(st.k*Math.sqrt(t));dn.push(-st.k*Math.sqrt(t));}
    var d='M'+P.X(0)+' '+P.Y(0);xs.forEach(function(t,i){d+='L'+P.X(t)+' '+P.Y(up[i]);});for(var i=xs.length-1;i>=0;i--)d+='L'+P.X(xs[i])+' '+P.Y(dn[i]);E('path',{d:d+'Z',fill:'rgba(19,115,58,.10)',stroke:'none'},s);
    ws.slice(0,40).forEach(function(w,j){pline(s,P,function(i){return i*T/n;},w,{stroke:j===0?C.r:C.lt,'stroke-width':j===0?2:1});});
    pline(s,P,function(i){return xs[i];},up,{stroke:C.g,'stroke-dasharray':'5 4','stroke-width':1.6});pline(s,P,function(i){return xs[i];},dn,{stroke:C.g,'stroke-dasharray':'5 4','stroke-width':1.6});
    var idx=Math.round(st.t/T*n),vals=ws.map(function(w){return w[idx];}),inside=vals.filter(function(v){return Math.abs(v)<=st.k*Math.sqrt(st.t);}).length;
    E('line',{x1:P.X(st.t),x2:P.X(st.t),y1:14,y2:214,stroke:C.k,'stroke-dasharray':'3 3'},s);
    ot.innerHTML='t = '+st.t+': √t = <b>'+f2(Math.sqrt(st.t))+'</b>, стандартное отклонение по 200 траекториям <b>'+f2(Math.sqrt(vari(vals)))+'</b>. Полоса (±'+st.k+'×√t) — траектории внутри <b>'+inside+'/200 = '+f2(inside/2,1)+'%</b> (теория '+(st.k===1?'68.3':'95.4')+'%). Полоса — не забор, а «область, где находится большинство».';}
  draw();};

/* 이차변동: 조각 제곱의 합 */
W.qv=function(el,o){
  var st={c:o.c||'bm',n:16},R=rng(53),w=bm(R,4096,1),s=svg(el,640,240,'Траектория, разбиение на части, сумма квадратов');var c=ctrl(el);
  radio(c,'Тип линии:',[['bm','Траектория броуновского движения'],['smooth','Гладкая кривая']],st.c,function(v){st.c=v;draw();});
  var ns=[4,16,64,256,1024,4096];slider(c,'Число отрезков n:',0,5,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});var ot=out(el);
  function f(i){return st.c==='bm'?w[i]:0.8*Math.sin(2*Math.PI*i/4096)+0.5*(i/4096);}
  function draw(){clear(s);var P=plot(s,40,14,360,190,[0,1],[-2,2],{xl:'Время 0 ~ 1',yt:[-2,0,2]}),xs=[],ys=[];for(var i=0;i<=4096;i+=8){xs.push(i/4096);ys.push(f(i));}
    pline(s,P,function(i){return xs[i];},ys,{stroke:C.lt,'stroke-width':1.2});var sq=0,ab=0,pts=[];for(var k=0;k<=st.n;k++)pts.push(f(k*4096/st.n));
    for(var k=0;k<st.n;k++){var d=pts[k+1]-pts[k];sq+=d*d;ab+=Math.abs(d);}
    pline(s,P,function(i){return i/st.n;},pts,{stroke:C.r,'stroke-width':1.6});
    var P2=plot(s,440,14,180,190,[0,6],[0,1.4],{xl:'n = 4 … 4096',yl:'Сумма квадратов',yt:[0,1]});var all=[];[4,16,64,256,1024,4096].forEach(function(n,j){var q=0,prev=f(0);for(var k=1;k<=n;k++){var v=f(k*4096/n);q+=(v-prev)*(v-prev);prev=v;}all.push(q);});
    pline(s,P2,function(i){return i+0.5;},all,{stroke:C.b,'stroke-width':2});all.forEach(function(q,i){E('circle',{cx:P2.X(i+0.5),cy:P2.Y(Math.min(q,1.4)),r:ns_(i)===st.n?6:3,fill:ns_(i)===st.n?C.r:C.b},s);});
    ot.innerHTML='Отрезок '+st.n+'шт.: сумма квадратов разностей высот <b>= '+f2(sq,3)+'</b>, сумма модулей = '+f2(ab,1)+'. '+(st.c==='bm'?'По мере измельчения отрезков сумма квадратов стремится к <b>1 (= длине времени t)</b>. Это и есть квадратичная вариация [W]ₜ = t.':'У гладкой кривой при дроблении на всё более мелкие части сумма квадратов уходит в <b>0</b>. Квадратичная вариация равна 0, поэтому обычно работает обычное исчисление.');}
  function ns_(i){return [4,16,64,256,1024,4096][i];}
  draw();};

/* ── 06장 ── */
/* 조건부 기댓값: 동전 3번, 앞에서 몇 개를 알 때 */
W.condexp=function(el,o){
  var known=['О','решка','О'],k=1,s=H('div',null,null,el),c=ctrl(el);
  slider(c,'Число известных бросков s:',0,3,1,1,function(v){k=v;draw();return v+'шт.';});var c2=ctrl(el);
  [0,1,2].forEach(function(i){btn(c2,(i+1)+'Смена на {n}-й раз',function(){known[i]=known[i]==='О'?'решка':'О';draw();});});var ot=out(el);
  function draw(){var rest=[],m=0;for(var i=0;i<k;i++)m+=known[i]==='О'?1:-1;var n=3-k;
    for(var q=0;q<(1<<n);q++){var x=m,seq=known.slice(0,k);for(var j=0;j<n;j++){var h=q>>(n-1-j)&1;x+=h?-1:1;seq.push(h?'решка':'О');}rest.push([seq.join(''),x]);}
    var h='<p class="note">Орёл +1 вона, решка −1 вона. Монеты, результаты которых известны до сих пор: <b>'+(k?known.slice(0,k).join(' '):'Нет')+'</b> → текущий баланс M<sub>s</sub> = <b>'+m+'</b> вон</p><div class="tw"><table class="tb"><thead><tr><th>Оставшиеся возможности (равновероятные)</th><th>Баланс через 3 броска</th></tr></thead><tbody>';
    rest.forEach(function(r){h+='<tr><td>'+r[0]+'</td><td style="text-align:center">'+r[1]+'</td></tr>';});s.innerHTML=h+'</tbody></table></div>';
    var av=mean(rest.map(function(r){return r[1];}));ot.innerHTML='Осталось '+rest.length+'Среднее по вариантам = <b>'+f2(av,1)+'</b> вон = текущий баланс '+m+'вон. Среднее будущее значение с учётом «всего, что известно сейчас» (условное математическое ожидание) совпадает с текущим значением — признак честной игры.';}
  draw();};

/* 마팅게일 부채꼴: 지금부터의 미래 평균 */
W.mart=function(el,o){
  var g=o.g||'fair',s=svg(el,640,240,'Будущие траектории после текущего момента и их среднее');var c=ctrl(el);
  radio(c,'Игра:',[['fair','Честная монета (+1/−1)'],['bias','Монета с 60% орла'],['fee','Честная игра + комиссия 0.1 за раунд']],g,function(v){g=v;draw();});var ot=out(el);
  function draw(){clear(s);var R=rng(61),sN=15,T=45,base=[0];for(var i=0;i<sN;i++)base.push(base[i]+(R()<0.5?1:-1));
    var p=g==='bias'?0.6:0.5,fee=g==='fee'?0.1:0,P=plot(s,40,14,580,190,[0,T],[-25,25],{xl:'Число партий',yl:'Остаток',yt:[-20,0,20]}),ends=[],avgs=[];for(var i=0;i<=T-sN;i++)avgs.push(0);
    for(var j=0;j<300;j++){var w=[base[sN]];for(var i=0;i<T-sN;i++)w.push(w[i]+(R()<p?1:-1)-fee);ends.push(w[w.length-1]);w.forEach(function(v,i){avgs[i]+=v/300;});if(j<30)pline(s,P,function(i){return sN+i;},w,{stroke:C.lt,'stroke-width':1});}
    pline(s,P,function(i){return i;},base,{stroke:C.k,'stroke-width':2.4});E('line',{x1:P.X(sN),x2:P.X(T),y1:P.Y(base[sN]),y2:P.Y(base[sN]),stroke:C.r,'stroke-dasharray':'6 4','stroke-width':1.6},s);
    pline(s,P,function(i){return sN+i;},avgs,{stroke:C.b,'stroke-width':2.4});
    var gap=mean(ends)-base[sN];ot.innerHTML='Сейчас (s = '+sN+') 잔액 <b>'+base[sN]+'</b>, из 300 ветвей будущего '+(T)+'партий, среднее <b>'+f2(mean(ends),1)+'</b> (разница '+f2(gap,1)+'). '+(g==='fair'?'Синяя средняя линия следует за красной пунктирной (текущим значением) → <b>мартингал</b>.':g==='bias'?'Среднее растёт → есть предсказуемый восходящий тренд, поэтому это не мартингал (игра с растущим средним: субмартингал).':'Среднее опускается → игра, в которой каждая партия немного невыгодна (супермартингал).');}
  draw();};

/* W, W², W² − t 의 평균 */
W.wsq=function(el,o){
  var k=o.k||'w2t',s=svg(el,640,230,'Изменение среднего для трёх процессов');var c=ctrl(el);radio(c,'Процесс:',[['w','W(t)'],['w2','W(t)²'],['w2t','W(t)² − t']],k,function(v){k=v;draw();});var ot=out(el);
  var R=rng(71),T=4,n=80,ws=[];for(var j=0;j<600;j++)ws.push(bm(R,n,T));
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,T],[-3,5],{xl:'Время t',yl:'Среднее',xt:[0,1,2,3,4],yt:[-2,0,2,4]}),av=[];
    for(var i=0;i<=n;i++){var t=i*T/n,sm=0;ws.forEach(function(w){var v=k==='w'?w[i]:k==='w2'?w[i]*w[i]:w[i]*w[i]-t;sm+=v;});av.push(sm/ws.length);}
    ws.slice(0,12).forEach(function(w){pline(s,P,function(i){return i*T/n;},w.map(function(v,i){return k==='w'?v:k==='w2'?v*v:v*v-i*T/n;}),{stroke:C.lt,'stroke-width':1});});
    pline(s,P,function(i){return i*T/n;},av,{stroke:C.b,'stroke-width':2.6});E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(0),y2:P.Y(0),stroke:C.r,'stroke-dasharray':'6 4'},s);
    ot.innerHTML='Среднее по 600 траекториям: при t = 4 <b>'+f2(av[n])+'</b>. '+(k==='w2'?'W² непрерывно растёт в среднем на t (около 4) → это не мартингейл.':'Среднее держится около 0 → это мартингал.'+(k==='w2t'?' Если из W² вычесть «растущую долю» t, получится честная игра.':''));}
  draw();};

/* ── 07장 ── */
/* 보통 적분: 왼쪽 끝 · 가운데 넓이 합 */
W.riemann=function(el,o){
  var st={n:4,r:'left'},s=svg(el,640,230,'Приближение площади под y = x прямоугольниками');var c=ctrl(el);
  slider(c,'Число прямоугольников n:',1,40,1,4,function(v){st.n=v;draw();return 'n = '+v;});var c2=ctrl(el);radio(c2,'Точка измерения высоты:',[['left','Левый конец'],['mid','центр']],'left',function(v){st.r=v;draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,1],[0,1],{xt:[0,0.5,1],yt:[0,0.5,1]}),sum=0,dx=1/st.n;
    for(var i=0;i<st.n;i++){var x=i*dx,h=st.r==='left'?x:x+dx/2;sum+=h*dx;E('rect',{x:P.X(x),y:P.Y(h),width:P.X(dx)-P.X(0),height:P.Y(0)-P.Y(h),fill:'rgba(30,85,200,.18)',stroke:C.b},s);}
    E('line',{x1:P.X(0),y1:P.Y(0),x2:P.X(1),y2:P.Y(1),stroke:C.r,'stroke-width':2.4},s);
    ot.innerHTML='Прямоугольник '+st.n+'шт., '+(st.r==='left'?'Левый конец':'центр')+' высота: сумма площадей <b>'+f2(sum,4)+'</b> (правильно 0.5, разница '+f2(Math.abs(sum-0.5),4)+'). На гладкой линии при увеличении n любой выбор высоты даёт один и тот же ответ.';}
  draw();};

/* 이토 합: 왼쪽 · 가운데 · 오른쪽 */
W.itosum=function(el,o){
  var st={n:o.n||64,r:'left',seed:1},s=svg(el,640,230,'Траектория броуновского движения и концы отрезков');var c=ctrl(el);
  var ns=[8,32,128,512,2048];slider(c,'Число отрезков n:',0,4,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  var c2=ctrl(el);radio(c2,'Точка измерения H:',[['left','Левый конец (Ито)'],['mid','Среднее в центре'],['right','Правый конец']],'left',function(v){st.r=v;draw();});
  var c3=ctrl(el);btn(c3,'Новая траектория',function(){st.seed++;draw();});var b1=btn(c3,'Усреднить по 1000 траекториям',function(){avg();});var ot=out(el),o2=out(el);
  function S(w,n,r){var m=w.length-1,step=m/n,sm=0;for(var i=0;i<n;i++){var a=w[i*step],b=w[(i+1)*step],h=r==='left'?a:r==='right'?b:(a+b)/2;sm+=h*(b-a);}return sm;}
  function draw(){clear(s);var w=bm(rng(100+st.seed),2048,1),P=plot(s,40,14,580,180,[0,1],[-2.5,2.5],{xl:'Время 0 ~ 1',yt:[-2,0,2]});
    pline(s,P,function(i){return i/2048;},w.filter(function(v,i){return i%4===0;}).concat([w[2048]]),{stroke:C.acc,'stroke-width':1.2});
    if(st.n<=128){var step=2048/st.n;for(var i=0;i<st.n;i++){var k=st.r==='left'?i*step:st.r==='right'?(i+1)*step:(i+0.5)*step;E('circle',{cx:P.X(k/2048),cy:P.Y(w[Math.round(k)]),r:2.6,fill:C.r},s);}}
    var v=S(w,st.n,st.r),wt=w[2048];ot.innerHTML='Одна эта траектория: сумма = <b>'+f2(v,3)+'</b>. Конечное значение W(1) = '+f2(wt,3)+' → W(1)²/2 = '+f2(wt*wt/2,3)+', (W(1)² − 1)/2 = '+f2((wt*wt-1)/2,3)+'. '+(st.r==='left'?'Сумма левого конца близка к (W² − t)/2.':st.r==='mid'?'Сумма средних в центре близка к W²/2 (обычный ответ матанализа).':'Правый конец использует будущее значение, поэтому получается больше.');}
  function avg(){var R=rng(5),a={left:0,mid:0,right:0};for(var j=0;j<1000;j++){var w=bm(R,256,1);a.left+=S(w,256,'left');a.mid+=S(w,256,'mid');a.right+=S(w,256,'right');}
    o2.innerHTML='Среднее по 1000 траекториям — левый край <b>'+f2(a.left/1000)+'</b> (теория 0), в центре <b>'+f2(a.mid/1000)+'</b> (теория 0.5), правый конец <b>'+f2(a.right/1000)+'</b> (теория 1). Среднее отличается ровно на ½ в зависимости от того, где измерять.';}
  draw();};

/* 이토 등거리 (심화) */
W.iso=function(el,o){
  var k='w',s=H('div',null,null,el),c=ctrl(el);radio(c,'H(t):',[['one','H = 1'],['w','H = W(t)'],['t','H = t']],k,function(v){k=v;run();});var ot=out(el);
  function run(){var R=rng(81),n=200,lhs=0,rhs=0,N=2000;for(var j=0;j<N;j++){var w=bm(R,n,1),I=0,q=0;for(var i=0;i<n;i++){var h=k==='one'?1:k==='w'?w[i]:i/n;I+=h*(w[i+1]-w[i]);q+=h*h/n;}lhs+=I*I;rhs+=q;}
    var th={one:1,w:0.5,t:1/3}[k];s.innerHTML='<div class="kpis"><div class="kpi b"><b>'+f2(lhs/N,3)+'</b><span>E[(∫H dW)²] (моделирование '+N+'раз)</span></div><div class="kpi g"><b>'+f2(rhs/N,3)+'</b><span>E[∫H² dt]</span></div><div class="kpi a"><b>'+f2(th,3)+'</b><span>Теоретическое значение</span></div></div>';
    ot.innerHTML='Два значения почти равны. Это значит, что «среднее квадрата стохастического интеграла» можно вычислить как «один обычный интеграл».';}
  run();};

/* ── 08장 ── */
/* 보통 연쇄법칙: f(x)=x², 남는 조각 (Δx)² */
W.chain=function(el,o){
  var st={d:0.5},s=H('div',null,null,el),c=ctrl(el);slider(c,'Интервал времени Δt:',0,5,1,0,function(v){st.d=[0.5,0.2,0.1,0.05,0.01,0.001][v];draw();return 'Δt = '+st.d;});var ot=out(el);
  function draw(){var x=1,dx=st.d,real=(x+dx)*(x+dx)-x*x,lin=2*x*dx,rest=dx*dx;
    s.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>Гладкий путь x(t) = t, сейчас x = 1</th><th>Значение</th></tr></thead><tbody><tr><td>Фактическое изменение Δf = (1 + Δx)² − 1²</td><td>'+f2(real,6)+'</td></tr><tr><td>Слагаемое 1-го порядка 2x·Δx</td><td>'+f2(lin,6)+'</td></tr><tr><td>Остаток (Δx)²</td><td><b>'+f2(rest,6)+'</b></td></tr><tr><td>Остаток ÷ Δt</td><td><b>'+f2(rest/dx,4)+'</b></td></tr></tbody></table></div>';
    ot.innerHTML='При уменьшении Δt «остаток ÷ Δt» '+f2(rest/dx,4)+' → исчезает. На гладком пути слагаемое 2-го порядка можно отбросить — это и есть обычное правило дифференцирования сложной функции.';}
  draw();};

/* W² 의 변화 = Σ2WΔW + Σ(ΔW)² */
W.ito2=function(el,o){
  var st={n:64,seed:1},s=svg(el,640,200,'Столбики двух слагаемых изменения W²');var c=ctrl(el);var ns=[8,64,512,4096];slider(c,'Число отрезков n:',0,3,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  btn(c,'Новая траектория',function(){st.seed++;draw();});var ot=out(el);
  function draw(){clear(s);var w=bm(rng(300+st.seed),4096,1),step=4096/st.n,a=0,b=0;for(var i=0;i<st.n;i++){var x=w[i*step],y=w[(i+1)*step];a+=2*x*(y-x);b+=(y-x)*(y-x);}
    var tot=w[4096]*w[4096],mx=Math.max(Math.abs(a),Math.abs(b),tot,1.2),Xs=function(v){return 320+v/mx*260;};
    [['Фактическое W(1)²',tot,C.k],['Σ 2W·ΔW (слагаемое 1-го порядка)',a,C.b],['Σ (ΔW)² (слагаемое 2-го порядка)',b,C.r]].forEach(function(r,i){var y=30+i*52;E('rect',{x:Math.min(Xs(0),Xs(r[1])),y:y,width:Math.abs(Xs(r[1])-Xs(0)),height:30,fill:r[2],opacity:.75},s);tx(s,14,y+20,r[0],{'font-size':12});tx(s,Xs(r[1])+(r[1]>=0?6:-6),y+20,f2(r[1],3),{'font-size':12,'text-anchor':r[1]>=0?'start':'end','font-weight':700});});
    E('line',{x1:Xs(0),x2:Xs(0),y1:20,y2:180,stroke:C.mu},s);
    ot.innerHTML='W(1)² = '+f2(tot,3)+' = слагаемое 1-го порядка '+f2(a,3)+' + слагаемое 2-го порядка <b>'+f2(b,3)+'</b>. Слагаемое 2-го порядка не исчезает, а остаётся около <b>1 (= t)</b>. Поэтому d(W²) = 2W dW + <b>dt</b> — это и есть «бонус», который добавляет формула Ито.';}
  draw();};

/* E[e^W] (심화) */
W.expw=function(el,o){
  var t=1,s=H('div',null,null,el),c=ctrl(el);slider(c,'момент t:',0.5,3,0.5,1,function(v){t=v;run();return 't = '+v;});var ot=out(el);
  function run(){var R=rng(91),sm=0,N=20000;for(var j=0;j<N;j++)sm+=Math.exp(Math.sqrt(t)*gauss(R));
    s.innerHTML='<div class="kpis"><div class="kpi r"><b>1</b><span>«Среднее W равно 0, значит e⁰ = 1» (обычная догадка по формуле матанализа)</span></div><div class="kpi b"><b>'+f2(sm/N,3)+'</b><span>Среднее по моделированию E[e^W(t)]</span></div><div class="kpi g"><b>'+f2(Math.exp(t/2),3)+'</b><span>Ответ по формуле Ито e^(t/2)</span></div></div>';
    ot.innerHTML='Формула Ито: d(e^W) = e^W dW + <b>½e^W dt</b>. Из-за добавки ½ e^W dt среднее само растёт каждый год и становится e^(t/2).';}
  run();};

/* ── 09장 ── */
/* 표류와 확산 조절판 */
W.sde=function(el,o){
  var st={b:o.b!=null?o.b:0.5,s:o.s!=null?o.s:1,seed:1},s=svg(el,640,240,'Пучок траекторий стохастического дифференциального уравнения и средняя линия');var c=ctrl(el);
  if(o.lock!=='b')slider(c,'Дрейф b (сила, толкающая каждую секунду):',-1,1,0.25,st.b,function(v){st.b=v;draw();return 'b = '+v;});
  if(o.lock!=='s')slider(c,'Диффузия σ (величина колебаний):',0,2,0.25,st.s,function(v){st.s=v;draw();return 'σ = '+v;});
  var c2=ctrl(el);btn(c2,'Новая траектория',function(){st.seed++;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=160,dt=T/n,R=rng(400+st.seed),P=plot(s,40,14,580,190,[0,T],[-8,8],{xl:'Время t',yl:'X(t)',xt:[0,1,2,3,4],yt:[-6,0,6]}),ends=[];
    for(var j=0;j<300;j++){var x=[0];for(var i=0;i<n;i++)x.push(x[i]+st.b*dt+st.s*Math.sqrt(dt)*gauss(R));ends.push(x[n]);if(j<30)pline(s,P,function(i){return i*dt;},x,{stroke:C.lt,'stroke-width':1});}
    var xs=[],m=[],u=[],d=[];for(var i=0;i<=40;i++){var t=i/10;xs.push(t);m.push(st.b*t);u.push(st.b*t+st.s*Math.sqrt(t));d.push(st.b*t-st.s*Math.sqrt(t));}
    pline(s,P,function(i){return xs[i];},u,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},d,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},m,{stroke:C.r,'stroke-width':2.4,'stroke-dasharray':'8 4'});
    ot.innerHTML='dX = '+st.b+'·dt + '+st.s+'·dW, X(0) = 0 → среднее при t = 4 <b>'+f2(mean(ends))+'</b> (теория b×t = '+f2(st.b*4)+'), стандартное отклонение <b>'+f2(Math.sqrt(vari(ends)))+'</b> (теория σ×√t = '+f2(st.s*2)+'). Красная пунктирная линия = средний путь, созданный дрейфом; зелёная пунктирная линия = разброс, созданный диффузией (±σ√t).';}
  draw();};

/* 오일러-마루야마 한 걸음씩 */
W.euler=function(el,o){
  var b=0.5,sg=1,dt=0.25,R=rng(7),x=[0],lines=[],s=svg(el,640,200,'Траектория, вычисленная шаг за шагом');var c=ctrl(el);
  btn(c,'Вычисление одного шага',function(){if(x.length>16)return;var z=gauss(R),xi=x[x.length-1],nx=xi+b*dt+sg*Math.sqrt(dt)*z;x.push(nx);lines.unshift('X = '+f2(xi)+' + 0.5×0.25 + 1×√0.25×('+f2(z)+') = <b>'+f2(nx)+'</b>');draw();});
  btn(c,'С самого начала',function(){x=[0];lines=[];R=rng(Math.floor(Math.random()*1e9));draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,160,[0,4],[-4,5],{xl:'Время (шаг Δt = 0.25)',xt:[0,1,2,3,4],yt:[-3,0,3]});pline(s,P,function(i){return i*dt;},x,{stroke:C.r,'stroke-width':2});
    x.forEach(function(v,i){E('circle',{cx:P.X(i*dt),cy:P.Y(v),r:3.5,fill:C.r},s);});
    ot.innerHTML=lines.length?('Только что вычислено: '+lines[0]+'<br><span class="note">Новое значение = текущее + дрейф b×Δt + диффузия σ×√Δt×(кубик Z). Z — случайное число со средним 0 и стандартным отклонением 1. ('+(x.length-1)+'/16 шагов)</span>'):'Нажмите «Расчёт одного шага», чтобы увидеть ручной расчёт dX = 0.5 dt + 1 dW с Δt = 0.25 (метод Эйлера–Маруямы).';}
  draw();};

/* 세 가지 대표 모형 */
W.models=function(el,o){
  var m=o.m||'gbm',s=svg(el,640,240,'Траектории типовой модели');var c=ctrl(el);
  radio(c,'Модель:',[['add','Простой (dX = b dt + σ dW)'],['gbm','Цена акции (dS = μS dt + σS dW)'],['ou','Уровень воды (dX = θ(m − X)dt + σ dW)']],m,function(v){m=v;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=200,dt=T/n,R=rng(501),P,yr=m==='gbm'?[0,400]:[-6,6],x0=m==='gbm'?100:m==='ou'?-4:0;
    P=plot(s,40,14,580,190,[0,T],yr,{xl:'Время (лет)',xt:[0,1,2,3,4],yt:m==='gbm'?[0,100,200,300]:[-4,0,4]});var ends=[];
    for(var j=0;j<200;j++){var x=[x0];for(var i=0;i<n;i++){var X=x[i],z=gauss(R)*Math.sqrt(dt),d=m==='add'?0.5*dt+1*z:m==='gbm'?0.1*X*dt+0.3*X*z:2*(0-X)*dt+1*z;x.push(X+d);}ends.push(x[n]);if(j<25)pline(s,P,function(i){return i*dt;},x,{stroke:j?C.lt:C.r,'stroke-width':j?1:2});}
    if(m==='ou')E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(0),y2:P.Y(0),stroke:C.g,'stroke-width':2,'stroke-dasharray':'6 4'},s);
    var srt=ends.slice().sort(function(a,b){return a-b;}),med=srt[100];
    ot.innerHTML=m==='add'?'Дрейф и диффузия всегда одного размера. Среднее растёт по прямой, а разброс — как √t.':m==='gbm'?'Модель цены акции (μ = 0.1, σ = 0.3, старт 100): колебания пропорциональны цене, поэтому распределение сильно вытянуто вверх. Среднее через 4 года <b>'+f2(mean(ends),0)+'</b>(теория 100e^0.4 ≈ 149), медиана <b>'+f2(med,0)+'</b>(теория 100e^((0.1 − 0.045)×4) ≈ 125). Среднее и медиана различаются.':'Модель уровня (θ = 2, цель m = 0, σ = 1, старт −4): чем дальше от цели, тем сильнее его тянет обратно. В итоге он колеблется вокруг цели со стандартным отклонением σ/√(2θ) = <b>0.5</b> (измерение '+f2(Math.sqrt(vari(ends)))+').';}
  draw();};

/* ── 대결 판정 (05~09장) ── */
DUELS.sqrt4=function(){var R=rng(13),a=[],b=[];for(var j=0;j<4000;j++){var w=bm(R,64,4);a.push(w[16]);b.push(w[64]);}var r=Math.sqrt(vari(b))/Math.sqrt(vari(a));
  return {fly:true,robo:false,report:'4000 траекторий: стандартное отклонение при t = 1 '+f2(Math.sqrt(vari(a)))+', стандартное отклонение при t = 4 '+f2(Math.sqrt(vari(b)))+' → <b>'+f2(r)+'раз</b>. Если время в 4 раза больше, разброс в √4 = 2 раза больше.'};};
DUELS.martdouble=function(){var R=rng(17),tot=0,N=20000;for(var j=0;j<N;j++){var m=0,bet=1,lose=0;for(var i=0;i<20;i++){var win=R()<0.5;m+=win?bet:-bet;if(win){lose=0;bet=1;}else{lose++;if(lose===3)bet*=2;}}tot+=m;}
  return {fly:true,robo:false,report:'«Удвоить ставку после 3 проигрышей подряд», 20 раундов, 20 000 симуляций: средняя прибыль <b>'+f2(tot/N,2)+'вон</b>. Как бы ни меняли ставки, если каждая партия честная, среднее равно 0.'};};
DUELS.itoint=function(){var R=rng(23),a=0,N=2000;for(var j=0;j<N;j++){var w=bm(R,256,1),s=0;for(var i=0;i<256;i++)s+=w[i]*(w[i+1]-w[i]);a+=s;}
  return {fly:true,robo:false,report:'Среднее по 2000 повторам суммы левого конца ∫W dW = <b>'+f2(a/N,3)+'</b> (теория 0). Если бы это было «W(1)²/2», среднее было бы 0.5. Интеграл Ито = (W(1)² − 1)/2, поэтому среднее 0 верно.'};};
DUELS.expw=function(){var R=rng(29),s=0,N=40000;for(var j=0;j<N;j++)s+=Math.exp(gauss(R));
  return {fly:true,robo:false,report:'Среднее e^W(1) по 40 000 раз = <b>'+f2(s/N,3)+'</b>. e^(1/2) = '+f2(Math.exp(0.5),3)+'. «e^среднее = e⁰ = 1» неверно. Бонус ½ dt из формулы Ито увеличивает среднее.'};};
DUELS.sigmamean=function(){var res=[];[1,2].forEach(function(sg){var R=rng(31),e=[];for(var j=0;j<4000;j++){var x=0;for(var i=0;i<100;i++)x+=0.5*0.04+sg*0.2*gauss(R);e.push(x);}res.push(mean(e));});
  return {fly:true,robo:false,report:'dX = 0.5 dt + σ dW, t = 4: при σ = 1 среднее <b>'+f2(res[0])+'</b>, при σ = 2 среднее <b>'+f2(res[1])+'</b> (теория: оба равны 2). Диффузия увеличивает только разброс, а средний путь задаёт дрейф.'};};
})();

/* 위젯 모음 3: 10~13장 (포커-플랑크 · 정지시간 · 선택적 정지 · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,clear=U.clear,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,rng=U.rng,gauss=U.gauss,bm=U.bm,mean=U.mean,vari=U.vari,npdf=U.npdf,f2=U.f2,plot=U.plot,pline=U.pline,Phi=U.Phi,hist=U.hist;

/* ── 10장 ── */
/* 입자 2000개의 막대그래프 → 밀도 */
W.particles=function(el,o){
  var st={t:0.5,b:0},N=2000,s=svg(el,640,240,'Гистограмма положения частиц и кривая плотности');var c=ctrl(el);
  slider(c,'момент t:',0.25,4,0.25,0.5,function(v){st.t=v;draw();return 't = '+v;});if(o.drift)slider(c,'Дрейф b:',-1,1,0.5,0,function(v){st.b=v;draw();return 'b = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(77),xs=[];for(var j=0;j<N;j++)xs.push(st.b*st.t+Math.sqrt(st.t)*gauss(R));
    var lo=-6,hi=6,k=48,bw=(hi-lo)/k,hs=hist(xs,lo,hi,k),P=plot(s,40,14,580,190,[lo,hi],[0,0.85],{xl:'Положение x',xt:[-6,-3,0,3,6]});
    hs.forEach(function(h,i){var d=h/N/bw;E('rect',{x:P.X(lo+i*bw),y:P.Y(d),width:P.X(lo+bw)-P.X(lo)-1,height:P.Y(0)-P.Y(d),fill:C.acc,opacity:.5},s);});
    var X=[],Y=[];for(var x=lo;x<=hi;x+=0.05){X.push(x);Y.push(npdf(x,st.b*st.t,st.t));}pline(s,P,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});
    ot.innerHTML='Частица пыли '+N+'шт., стартуя из 0, при t = '+st.t+'раз встряхнули. Столбцы (фактическая доля частиц) и красная кривая (плотность вероятности p(x, t)) совпадают. Высота пика <b>'+f2(npdf(st.b*st.t,st.b*st.t,st.t),3)+'</b> — со временем становится ниже и шире.';}
  draw();};

/* 표류는 옮기고 확산은 퍼뜨린다 */
W.fp=function(el,o){
  var st={b:o.b!=null?o.b:0.5,s:o.s!=null?o.s:1},s=svg(el,640,240,'Кривые плотности вероятности для трёх моментов времени');var c=ctrl(el);
  slider(c,'Дрейф b:',-1,1,0.25,st.b,function(v){st.b=v;draw();return 'b = '+v;});slider(c,'Диффузия σ:',0.25,2,0.25,st.s,function(v){st.s=v;draw();return 'σ = '+v;});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,190,[-6,8],[0,1.2],{xl:'Положение x',xt:[-6,-3,0,3,6]}),ts=[0.3,1.5,4],cols=[C.b,C.acc,C.r],areas=[];
    ts.forEach(function(t,j){var v=0.05+st.s*st.s*t,m=st.b*t,X=[],Y=[],a=0;for(var x=-6;x<=8;x+=0.05){var y=npdf(x,m,v);X.push(x);Y.push(y);a+=y*0.05;}areas.push(a);
      var d='M'+P.X(-6)+' '+P.Y(0);X.forEach(function(x,i){d+='L'+P.X(x).toFixed(1)+' '+P.Y(Math.min(Y[i],1.2)).toFixed(1);});E('path',{d:d+'L'+P.X(8)+' '+P.Y(0)+'Z',fill:cols[j],opacity:.12,stroke:cols[j],'stroke-width':2},s);
      E('line',{x1:P.X(m),x2:P.X(m),y1:P.Y(0),y2:P.Y(Math.min(npdf(m,m,v),1.2)),stroke:cols[j],'stroke-dasharray':'3 3'},s);tx(s,P.X(m)+4,P.Y(Math.min(npdf(m,m,v),1.15))-4,'t = '+t,{'font-size':12,fill:cols[j]});});
    ot.innerHTML='Положение пика (центр) = b × t → '+ts.map(function(t){return f2(st.b*t,1);}).join(', ')+' (<b>дрейф переносит</b>). Дисперсия = σ² × t — растёт, потому что <b>диффузия размывает</b>. Площадь под кривой равна '+areas.map(function(a){return f2(a,2);}).join(', ')+' → всегда равно 1.';}
  draw();};

/* 평균 회귀: 퍼짐과 끌어당김이 맞서 평형 (심화) */
W.ou=function(el,o){
  var st={th:1,t:4},s=svg(el,640,230,'Изменение плотности в процессе возврата к среднему');var c=ctrl(el);
  slider(c,'Притяжение θ:',0.25,3,0.25,1,function(v){st.th=v;draw();return 'θ = '+v;});slider(c,'момент t:',0.25,6,0.25,4,function(v){st.t=v;draw();return 't = '+v;});var ot=out(el);
  function draw(){clear(s);var x0=-3,sg=1,m=x0*Math.exp(-st.th*st.t),v=sg*sg/(2*st.th)*(1-Math.exp(-2*st.th*st.t))+1e-3,vs=sg*sg/(2*st.th),P=plot(s,40,14,580,180,[-6,4],[0,1.4],{xl:'Уровень воды x (цель 0)',xt:[-6,-3,0,3]});
    function cur(mm,vv,col,dash){var X=[],Y=[];for(var x=-6;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,mm,vv),1.4));}pline(s,P,function(i){return X[i];},Y,{stroke:col,'stroke-width':2.2,'stroke-dasharray':dash||''});}
    cur(0,vs,C.g,'6 4');cur(m,v,C.r);E('line',{x1:P.X(x0),x2:P.X(x0),y1:14,y2:194,stroke:C.mu,'stroke-dasharray':'2 3'},s);tx(s,P.X(x0)+4,30,'Старт −3',{'font-size':11,fill:C.mu});
    ot.innerHTML='t = '+st.t+': в центре <b>'+f2(m)+'</b>, стандартное отклонение <b>'+f2(Math.sqrt(v))+'</b>. Зелёная пунктирная линия — равновесное состояние (центр 0, стандартное отклонение 1/√(2θ) = '+f2(Math.sqrt(vs))+'). Диффузия размазывает, а притяжение собирает; там, где они уравновешивают друг друга, форма перестаёт меняться.';}
  draw();};

/* ── 11장 ── */
/* 처음 닿는 시각 */
W.hit=function(el,o){
  var st={a:1.5},T=4,n=200,R=rng(121),ws=[];for(var j=0;j<300;j++)ws.push(bm(R,n,T));var s=svg(el,640,240,'Траектория и первое время достижения');var c=ctrl(el);
  slider(c,'Уровень цели a:',0.5,3,0.25,1.5,function(v){st.a=v;draw();return 'a = '+v;});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,190,[0,T],[-4,4.5],{xl:'Время t',xt:[0,1,2,3,4],yt:[-3,0,3]}),hit=0,taus=[];
    E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(st.a),y2:P.Y(st.a),stroke:C.r,'stroke-dasharray':'6 4','stroke-width':1.6},s);tx(s,P.X(T)-4,P.Y(st.a)-6,'a = '+st.a,{'text-anchor':'end',fill:C.r,'font-size':12});
    ws.forEach(function(w,j){var k=-1;for(var i=0;i<=n;i++)if(w[i]>=st.a){k=i;break;}if(k>=0){hit++;taus.push(k*T/n);}
      if(j<14){pline(s,P,function(i){return i*T/n;},k>=0?w.slice(0,k+1):w,{stroke:k>=0?C.acc:C.lt,'stroke-width':1.4});if(k>=0)E('circle',{cx:P.X(k*T/n),cy:P.Y(w[k]),r:4,fill:C.r},s);}});
    var th=2*(1-Phi(st.a/Math.sqrt(T)));ot.innerHTML='Из 300 траекторий достигли a до t = 4 — <b>'+hit+'шт. ('+f2(hit/3,1)+'%)</b>, среднее время прихода для траекторий, достигших цели '+(taus.length?f2(mean(taus)):'—')+'. Теоретическая вероятность 2 × P(W(4) ≥ a) = '+f2(100*th,1)+'%. Каждая траектория решает, остановиться ли, глядя только на «пройденный путь» — поэтому это время остановки.';}
  draw();};

/* 이 규칙은 정지시간일까? */
W.isstop=function(el,o){
  var rules=[['Остановиться в момент, когда остаток впервые станет 3 вон',1,'По одному лишь текущему остатку можно понять, «это сейчас первые 3 вон?»'],['Остановиться сразу после третьего выпадения орла',1,'Достаточно посчитать количество выпавших орлов.'],['Продаём в день недельного максимума',0,'Чтобы узнать, какой день был максимальным, нужно дождаться пятницы. В сам день этого не знаешь.'],
    ['Продать в день перед завтрашним падением',0,'Нужно знать завтрашний день сегодня — это подглядывание в будущее.'],['Всегда останавливаться ровно в 10:00',1,'Заранее заданный момент не требует никакой информации, поэтому он всегда является моментом остановки.'],['Остановиться в момент последнего пересечения 0',0,'Чтобы узнать, пересечёт ли путь 0 снова, нужно смотреть до конца.']];
  var box=H('div','tw',null,el),ot=out(el),ans={};
  function draw(){var h='<table class="tb"><thead><tr><th>Правило остановки</th><th>Проверьте</th></tr></thead><tbody>';
    rules.forEach(function(r,i){h+='<tr><td>'+r[0]+(ans[i]!=null?'<br><span class="note">'+(ans[i]===r[1]?'<b style="color:var(--gfp)">Верно.</b> ':'<b style="color:var(--eye)">Попробуем ещё раз?</b> ')+r[2]+'</span>':'')+'</td><td><button type="button" class="bt" data-i="'+i+'" data-v="1" aria-pressed="'+(ans[i]===1)+'">Время остановки</button> <button type="button" class="bt" data-i="'+i+'" data-v="0" aria-pressed="'+(ans[i]===0)+'">Нет</button></td></tr>';});
    box.innerHTML=h+'</tbody></table>';[].forEach.call(box.querySelectorAll('button'),function(b){b.onclick=function(){ans[+b.dataset.i]=+b.dataset.v;draw();};});
    var done=Object.keys(ans).length,ok=Object.keys(ans).filter(function(i){return ans[i]===rules[i][1];}).length;
    ot.innerHTML=done?('Вердикт '+done+'/6 шт., угаданные <b>'+ok+'шт.</b>. Критерий один: «Можно ли решить, остановиться ли сейчас, опираясь только на информацию до этого момента?»'):'Для каждого правила выберите: «время остановки» или «нет». Критерий: «Можно ли решить, остановиться ли сейчас, опираясь только на информацию до этого момента?»';}
  draw();};

/* 처음 닿는 시각의 분포 (심화) */
W.reflect=function(el,o){
  var a=1,s=svg(el,640,230,'Накопленная вероятность первого достижения');var c=ctrl(el);slider(c,'Уровень цели a:',0.5,2,0.25,1,function(v){a=v;draw();return 'a = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(131),T=4,n=400,taus=[];for(var j=0;j<1500;j++){var w=0,k=-1,sd=Math.sqrt(T/n);for(var i=1;i<=n;i++){w+=sd*gauss(R);if(w>=a){k=i;break;}}taus.push(k<0?99:k*T/n);}
    var P=plot(s,40,14,580,180,[0,T],[0,1],{xl:'Время t',yl:'вероятность достичь за время t',xt:[0,1,2,3,4],yt:[0,0.5,1]}),X=[],Y=[],Z=[];
    for(var t=0.02;t<=T;t+=0.04){X.push(t);Y.push(taus.filter(function(v){return v<=t;}).length/1500);Z.push(2*(1-Phi(a/Math.sqrt(t))));}
    pline(s,P,function(i){return X[i];},Y,{stroke:C.b,'stroke-width':2.4});pline(s,P,function(i){return X[i];},Z,{stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'});
    ot.innerHTML='Синяя линия = 1500 симуляций, красная пунктирная = формула принципа отражения 2 × P(W(t) ≥ a). При t = 1 '+f2(Y[24])+' vs '+f2(Z[24])+'. (Моделирование немного занижает результат, так как не замечает случаев, когда путь ненадолго выходил за пределы и возвращался между моментами расчёта.)';}
  draw();};

/* ── 12장 ── */
/* 도박사의 파산: 목표 N 또는 0까지 */
W.ruin=function(el,o){
  var st={k:o.k||3,N:o.N||10,p:0.5},s=svg(el,640,230,'Траектории игры и вероятность успеха');var c=ctrl(el);
  slider(c,'Начальная сумма k:',1,19,1,st.k,function(v){st.k=Math.min(v,st.N-1);draw();return 'k = '+st.k;});slider(c,'Цель N:',4,20,1,st.N,function(v){st.N=v;if(st.k>=v)st.k=v-1;draw();return 'N = '+v;});
  if(o.bias)slider(c,'Вероятность выигрыша p:',0.4,0.6,0.01,0.5,function(v){st.p=v;draw();return 'p = '+f2(v);});var ot=out(el);
  function draw(){clear(s);var R=rng(141),win=0,fin=0,len=0,G=3000,P=plot(s,40,14,580,180,[0,120],[0,st.N],{xl:'Число партий',yl:'Деньги',yt:[0,st.N]});
    for(var j=0;j<G;j++){var x=st.k,t=0,w=[x];while(x>0&&x<st.N&&t<5000){x+=R()<st.p?1:-1;t++;if(j<12&&t<=120)w.push(x);}if(x>=st.N)win++;fin+=x;len+=t;if(j<12)pline(s,P,function(i){return i;},w,{stroke:x>=st.N?C.g:C.r,'stroke-width':1.3,opacity:.7});}
    var th=st.p===0.5?st.k/st.N:(Math.pow((1-st.p)/st.p,st.k)-1)/(Math.pow((1-st.p)/st.p,st.N)-1);
    ot.innerHTML=G+'партий симуляции: цель '+st.N+'Достижение цели <b>'+f2(100*win/G,1)+'%</b> (формула '+(st.p===0.5?'k/N = ':'')+f2(100*th,1)+'%), средние деньги в конце <b>'+f2(fin/G,2)+'вон</b> (старт '+st.k+'вон), среднее '+f2(len/G,0)+'партий. '+(Math.abs(st.p-0.5)<1e-9?'В честной игре среднее после остановки равно начальной сумме (выборочная остановка).':'Если игра нечестная, среднее отличается от начальной суммы.');}
  draw();};

/* 배가 전략: 대개 +1, 드물게 큰 손실 */
W.double=function(el,o){
  var m=5,s=svg(el,640,230,'Распределение результатов стратегии удвоения');var c=ctrl(el);slider(c,'Максимум удвоений m:',1,10,1,5,function(v){m=v;draw();return 'm = '+v+'раз (нужные деньги '+(Math.pow(2,v)-1)+'вон)';});var ot=out(el);
  function draw(){clear(s);var R=rng(151),G=20000,res={},sum=0;for(var j=0;j<G;j++){var bet=1,tot=0,k=0;while(k<m){var w=R()<0.5;tot+=w?bet:-bet;k++;if(w)break;bet*=2;}res[tot]=(res[tot]||0)+1;sum+=tot;}
    var ks=Object.keys(res).map(Number).sort(function(a,b){return a-b;}),P=plot(s,40,14,580,180,[0,ks.length],[0,1],{yl:'Доля',yt:[0,0.5,1]});
    ks.forEach(function(k,i){var p=res[k]/G;E('rect',{x:P.X(i+0.15),y:P.Y(p),width:P.X(0.7)-P.X(0),height:P.Y(0)-P.Y(p),fill:k>0?C.g:C.r},s);tx(s,P.X(i+0.5),210,(k>0?'+':'')+k+'вон',{'text-anchor':'middle','font-size':12});tx(s,P.X(i+0.5),P.Y(p)-4,f2(100*p,1)+'%',{'text-anchor':'middle','font-size':11});});
    ot.innerHTML='Если проиграл — ставишь вдвое и продолжаешь, если выиграл — останавливаешься. Максимум '+m+'раз: вероятность закончить с +1 вон <b>'+f2(100*(1-Math.pow(0.5,m)),1)+'%</b>, '+(Math.pow(2,m)-1)+'Вероятность потерять вон <b>'+f2(100*Math.pow(0.5,m),1)+'%</b>. Среднее <b>'+f2(sum/G,3)+'вон</b> (теория 0). Если деньги и время ограничены, бесплатной прибыли не бывает.';}
  draw();};

/* ── 13장 ── */
/* 표지 그림을 움직이기: 경로 → 방정식 → 밀도 */
W.big=function(el,o){
  var st={b:0.5,s:1},s=svg(el,640,250,'Пучок траекторий и плотности в трёх моментах');var c=ctrl(el);
  slider(c,'Дрейф μ:',-1,1,0.25,0.5,function(v){st.b=v;draw();return 'μ = '+v;});slider(c,'Диффузия σ:',0.25,2,0.25,1,function(v){st.s=v;draw();return 'σ = '+v;});var ot=out(el);
  function draw(){clear(s);var T=3,n=120,dt=T/n,R=rng(161),P=plot(s,30,14,300,200,[0,T],[-6,7],{xl:'Время t',xt:[0,1,2,3]});
    for(var j=0;j<24;j++){var x=[0];for(var i=0;i<n;i++)x.push(x[i]+st.b*dt+st.s*Math.sqrt(dt)*gauss(R));pline(s,P,function(i){return i*dt;},x,{stroke:j?C.lt:C.r,'stroke-width':j?1:2});}
    [1,2,3].forEach(function(t){E('line',{x1:P.X(t),x2:P.X(t),y1:14,y2:214,stroke:C.rule,'stroke-dasharray':'3 3'},s);});
    tx(s,345,120,'→',{'font-size':22,fill:C.acc});
    var Q=plot(s,375,14,250,200,[0,0.45],[-6,7],{yl:'',xl:'Плотность p(x, t)'}),cols=[C.b,C.acc,C.r];
    [1,2,3].forEach(function(t,j){var X=[],Y=[];for(var y=-6;y<=7;y+=0.1){Y.push(y);X.push(npdf(y,st.b*t,st.s*st.s*t));}var d='';Y.forEach(function(y,i){d+=(i?'L':'M')+Q.X(Math.min(X[i],0.45)).toFixed(1)+' '+Q.Y(y).toFixed(1);});E('path',{d:d,fill:'none',stroke:cols[j],'stroke-width':2},s);tx(s,Q.X(Math.min(npdf(st.b*t,st.b*t,st.s*st.s*t),0.45))+4,Q.Y(st.b*t),'t = '+t,{'font-size':11,fill:cols[j]});});
    ot.innerHTML='dX = '+st.b+' dt + '+st.s+' dW: слева — отдельные траектории (случайный процесс), справа — плотность, собранная из многих траекторий (Фоккер–Планк). При t = 3 в центре '+f2(st.b*3,1)+', стандартное отклонение '+f2(st.s*Math.sqrt(3))+'.';}
  draw();};

/* 펼치는 카드 */
W.cards=function(el,o){var box=H('div','steps',null,el);(o.cards||[]).forEach(function(c,i){var d=H('div',null,'<b class="n">'+(i+1)+'</b><b>'+c[0]+'</b>',box);var b=H('button','bt','Развернуть',d);b.type='button';var body=H('div',null,c[1],d);body.hidden=true;b.onclick=function(){body.hidden=!body.hidden;b.textContent=body.hidden?'Развернуть':'Свернуть';};});};

/* ── 대결 판정 (10~13장) ── */
DUELS.area=function(){var a=[];[0.5,2,8].forEach(function(t){var s=0;for(var x=-30;x<=30;x+=0.01)s+=U.npdf(x,0,t)*0.01;a.push(s);});
  return {fly:false,robo:true,report:'Сумма площадей под кривой при t = 0.5, 2, 8 напрямую <b>'+a.map(function(v){return f2(v,3);}).join(', ')+'</b>. Пик понижается, но расширяется в стороны, поэтому площадь (полная вероятность) всегда равна 1.'};};
DUELS.maxday=function(){var R=rng(177),early=0,N=5000;for(var j=0;j<N;j++){var p=[100];for(var d=1;d<5;d++)p.push(p[d-1]+(R()<0.5?1:-1));var day=p.indexOf(Math.max.apply(null,p));if(day<4)early++;}
  return {fly:true,robo:false,report:'5-дневные цены, 5000 симуляций: доля случаев, когда недельный максимум пришёлся до пятницы <b>'+f2(100*early/N,1)+'%</b>. В сам день известно только, «максимум ли это пока», а вырастет ли цена дальше — неизвестно. «День недельного максимума» определяется только после пятницы, поэтому это не время остановки.'};};
DUELS.ruin310=function(){var R=rng(181),w=0,N=20000;for(var j=0;j<N;j++){var x=3;while(x>0&&x<10)x+=R()<0.5?1:-1;if(x===10)w++;}
  return {fly:true,robo:false,report:'Старт 3 вон, цель 10 вон, 20 000 симуляций: достижение цели <b>'+f2(100*w/N,1)+'%</b>. Формула k/N = 3/10 = 30%. Даже при честной монете, если старт ближе к 0, легче раньше достичь 0.'};};
DUELS.final=function(){var R=rng(191),e=[];for(var j=0;j<6000;j++){var x=0;for(var i=0;i<100;i++)x+=1*0.04+2*0.2*gauss(R);e.push(x);}
  return {fly:true,robo:false,report:'dX = 1 dt + 2 dW, t = 4, 6000 симуляций: среднее <b>'+f2(mean(e))+'</b>, стандартное отклонение <b>'+f2(Math.sqrt(vari(e)))+'</b>. Теория: среднее b × t = 4, стандартное отклонение σ × √t = 2 × 2 = 4. Это не «σ × t = 8».'};};
})();

