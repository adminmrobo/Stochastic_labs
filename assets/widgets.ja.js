/* 위젯 모음 1: 공용 도우미 + 01~04장 (확률변수 · 확률과정 · 정보 · 브라운 운동) */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'説明図'});s.style.maxWidth=w+'px';el.appendChild(s);return s;}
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
  var R=rng(11),cnt=[0,0,0,0,0,0],n=0,sum=0,hist1=[],s=svg(el,640,230,'サイコロの目ごとの回数の棒グラフと平均の変化');
  var c=ctrl(el);[1,10,100,1000].forEach(function(k){btn(c,k+'回投げる',function(){for(var i=0;i<k;i++){var v=1+Math.floor(R()*6);cnt[v-1]++;n++;sum+=v;if(n<=2000)hist1.push(sum/n);}draw();});});
  btn(c,'最初から',function(){cnt=[0,0,0,0,0,0];n=0;sum=0;hist1=[];draw();});
  var ot=out(el);
  function draw(){clear(s);var mx=Math.max(1,Math.max.apply(null,cnt));
    tx(s,20,18,'目ごとに出た回数',{'font-size':12,fill:C.mu});
    for(var i=0;i<6;i++){var h=150*cnt[i]/mx;E('rect',{x:30+i*44,y:190-h,width:34,height:h,fill:C.acc,rx:3},s);tx(s,47+i*44,208,String(i+1),{'text-anchor':'middle'});tx(s,47+i*44,186-h,String(cnt[i]),{'text-anchor':'middle','font-size':11,fill:C.mu});}
    var P=plot(s,330,24,290,166,[0,Math.max(10,hist1.length)],[1,6],{xl:'投げた回数',yl:'これまでの平均',yt:[1,3.5,6]});
    E('line',{x1:330,x2:620,y1:P.Y(3.5),y2:P.Y(3.5),stroke:C.g,'stroke-dasharray':'5 4'},s);
    if(hist1.length)pline(s,P,function(i){return i+1;},hist1,{stroke:C.r,'stroke-width':1.6});
    ot.innerHTML=n?('投げた回数 <b>'+n+'</b>回 · これまでの平均 <b>'+f2(sum/n)+'</b> · 이론 평균(기댓값) <b>3.5</b>'+(n>=100?' — 投げる回数が増えるほど 3.5 に近づきます。':' — まだ投げた回数が少ないので、ばらつきが大きいです。')):'ボタンを押してサイコロを振ってみてください。右のグラフは「これまでの平均」です。';}
  draw();};

/* 같은 평균, 다른 퍼짐 */
W.spread=function(el,o){
  var G={A:{n:'ゲーム A（賞金 4・5・6）',v:[4,5,6]},B:{n:'ゲーム B（賞金 0・5・10）',v:[0,5,10]}},cur=o.g||'B',s=svg(el,640,190,'賞金の点と平均からの距離');
  var c=ctrl(el);radio(c,'ゲーム:',[['A',G.A.n],['B',G.B.n]],cur,function(v){cur=v;draw();});var ot=out(el);
  function draw(){clear(s);var v=G[cur].v,m=mean(v),P=plot(s,30,40,580,60,[0,10],[0,1],{xt:[0,2,4,5,6,8,10]});
    E('line',{x1:P.X(m),x2:P.X(m),y1:30,y2:110,stroke:C.g,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(m),26,'平均 '+m,{'text-anchor':'middle',fill:C.g,'font-weight':700});
    var rows=[];v.forEach(function(x,i){E('circle',{cx:P.X(x),cy:70,r:9,fill:C.b},s);var d=x-m;
      E('line',{x1:P.X(m),x2:P.X(x),y1:130+i*18,y2:130+i*18,stroke:C.r,'stroke-width':4},s);tx(s,620,134+i*18,'('+x+'−'+m+')² = '+d*d,{'text-anchor':'end','font-size':12});rows.push(d*d);});
    var va=mean(rows);ot.innerHTML=G[cur].n+': 평균 <b>'+m+'</b> · 거리 제곱의 평균(분산) = ('+rows.join(' + ')+') ÷ 3 = <b>'+f2(va)+'</b> · 표준편차 √분산 = <b>'+f2(Math.sqrt(va))+'</b>. '+(cur==='A'?'平均は同じですが、広がりが小さいです。':'平均は同じですが、ずっと広がっています。');}
  draw();};

/* 동전 걸음 한 경로 */
W.walk1=function(el,o){
  var R=rng(5),w=[0],s=svg(el,640,230,'コインの歩みの位置グラフ');var c=ctrl(el);
  btn(c,'コイン 1回目',function(){add(1);});btn(c,'10번',function(){add(10);});btn(c,'新しい経路',function(){w=[0];R=rng(Math.floor(Math.random()*1e9));draw();});
  var ot=out(el),N=o.n||40;
  function add(k){for(var i=0;i<k&&w.length<=N;i++)w.push(w[w.length-1]+(R()<0.5?-1:1));draw();}
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,N],[-12,12],{xl:'コインを投げた回数 (時間)',yl:'位置',yt:[-10,0,10],xt:[0,10,20,30,40]});
    pline(s,P,function(i){return i;},w,{stroke:C.r,'stroke-width':2});
    E('circle',{cx:P.X(w.length-1),cy:P.Y(w[w.length-1]),r:5,fill:C.r},s);var n=w.length-1;
    ot.innerHTML=n?('これまで <b>'+n+'</b>回投げ · 現在位置 <b>'+w[n]+'</b> · 갈 수 있었던 범위 '+(-n)+' ~ '+n+'。表なら +1、裏なら −1 です。'):'「コイン1回」を押して歩みを始めましょう。表 +1（上へ）、裏 −1（下へ）です。';}
  draw();};

/* ── 02장 ── */
/* 경로 묶음: ω 고정(경로) / t 고정(단면 분포) */
W.paths=function(el,o){
  var M=o.m||40,N=o.n||60,R=rng(o.seed||21),P_=[];for(var j=0;j<M;j++)P_.push(walk(R,N));
  var st={w:0,t:o.t||40},mode=o.mode||'both',s=svg(el,640,250,'複数の経路と選んだ時刻の分布');var c=ctrl(el);
  if(mode!=='slice')slider(c,'経路を選ぶ（ω）:',0,M-1,1,0,function(v){st.w=v;draw();return '経路 #'+(v+1);});
  if(mode!=='path')slider(c,'時刻を選ぶ(t)：',1,N,1,st.t,function(v){st.t=v;draw();return 't = '+v;});
  var ot=out(el);
  function draw(){clear(s);var P=plot(s,36,14,440,200,[0,N],[-22,22],{xl:'時間 t',yl:'位置 X',yt:[-20,0,20]});
    P_.forEach(function(w,j){if(mode==='slice'||j!==st.w)pline(s,P,function(i){return i;},w,{stroke:C.lt,'stroke-width':1});});
    if(mode!=='slice')pline(s,P,function(i){return i;},P_[st.w],{stroke:C.r,'stroke-width':2.4});
    var vals=P_.map(function(w){return w[st.t];});
    if(mode!=='path'){E('line',{x1:P.X(st.t),x2:P.X(st.t),y1:14,y2:214,stroke:C.k,'stroke-dasharray':'4 3'},s);
      vals.forEach(function(v){E('circle',{cx:P.X(st.t),cy:P.Y(v),r:3,fill:C.b},s);});
      var hs=hist(vals,-22,22,22),mx=Math.max.apply(null,hs);tx(s,500,12,'t = '+st.t+'での位置分布',{'font-size':12,fill:C.mu});
      hs.forEach(function(h,i){var y=P.Y(-22+(i+1)*2);E('rect',{x:500,y:y,width:120*h/mx,height:P.Y(-22+i*2)-y-1,fill:C.b,opacity:.7},s);});}
    var m=mean(vals);
    if(mode==='path')ot.innerHTML='経路 #'+(st.w+1)+'を選びました（ω固定）。この経路は時間ごとに値が決まった<b>グラフの1本の線</b>です。終点の位置 = <b>'+P_[st.w][N]+'</b>.';
    else ot.innerHTML='t = '+st.t+'での経路 '+M+'個の値を集めると <b>一つの分布</b>になります（t 固定 = 確率変数）。平均 <b>'+f2(m,1)+'</b>, 표준편차 <b>'+f2(Math.sqrt(vari(vals)),1)+'</b> (이론 √'+st.t+' ≈ '+f2(Math.sqrt(st.t),1)+')'+(mode==='both'?' · 赤い線は選んだ経路 #'+(st.w+1):'')+'.';}
  draw();};

/* X(t, ω) 표: 줄 = 경로, 열 = 확률변수 */
W.xtable=function(el,o){
  var seqs=['表表表','表裏表','裏表裏','裏裏裏','表表裏','裏裏表','表裏裏','裏表表'],rows=seqs.map(function(q){var w=[0];for(var i=0;i<3;i++)w.push(w[i]+(q[i]==='表'?1:-1));return w;});
  var sel={r:-1,c:-1},box=H('div','tw',null,el),ot=out(el);
  function draw(){var h='<table class="tb"><thead><tr><th>ω(コインの結果)</th>';for(var t=0;t<=3;t++)h+='<th><button type="button" class="bt" data-c="'+t+'" aria-pressed="'+(sel.c===t)+'">t = '+t+'</button></th>';h+='</tr></thead><tbody>';
    rows.forEach(function(w,r){h+='<tr'+(sel.r===r?' style="background:rgba(201,48,44,.08)"':'')+'><td><button type="button" class="bt" data-r="'+r+'" aria-pressed="'+(sel.r===r)+'">'+seqs[r]+'</button></td>';
      w.forEach(function(v,t){h+='<td style="text-align:center;'+(sel.c===t?'background:rgba(30,85,200,.10);font-weight:700':'')+'">'+v+'</td>';});h+='</tr>';});
    box.innerHTML=h+'</tbody></table>';
    [].forEach.call(box.querySelectorAll('[data-r]'),function(b){b.onclick=function(){sel.r=+b.dataset.r;sel.c=-1;draw();};});
    [].forEach.call(box.querySelectorAll('[data-c]'),function(b){b.onclick=function(){sel.c=+b.dataset.c;sel.r=-1;draw();};});
    if(sel.r>=0)ot.innerHTML='線を選びました（ω = '+seqs[sel.r]+' 固定) → 0, 1, 2, 3 時刻の位置 <b>'+rows[sel.r].join(' → ')+'</b>. 이것이 <b>경로</b>예요.';
    else if(sel.c>=0){var cnt={};rows.forEach(function(w){cnt[w[sel.c]]=(cnt[w[sel.c]]||0)+1;});var ks=Object.keys(cnt).map(Number).sort(function(a,b){return a-b;});
      ot.innerHTML='列を選びました（t = '+sel.c+' 固定) → 8 通りの結果のうち '+ks.map(function(k){return '<b>'+k+'</b>が '+cnt[k]+'/8';}).join(', ')+'。これが <b>確率変数</b> X<sub>'+sel.c+'</sub>の分布です。';}
    else ot.innerHTML='線（経路）のボタンや列（時刻）のボタンを押してみてください。同じ表を横に読めば経路、縦に読めば確率変数です。';}
  draw();};

/* ── 03장 ── */
/* 정보가 쌓이는 모습: 동전 4개를 하나씩 공개 */
W.info=function(el,o){
  var truth=['表','裏','表','表'],t=0,s=H('div',null,null,el),c=ctrl(el);
  slider(c,'今の時刻 t（公開されたコインの数）：',0,4,1,0,function(v){t=v;draw();return 't = '+v;});var ot=out(el);
  var Q=[['最初のコインは表か？',1,function(q){return q[0]==='表';}],['表が2回以上出たか？',0,function(q){return q.filter(function(x){return x==='表';}).length>=2;}],
    ['最後(4回目)のコインは表か?',4,function(q){return q[3]==='表';}],['最初の2枚のコインは同じか？',2,function(q){return q[0]===q[1];}]];
  function all(){var a=[];for(var m=0;m<16;m++)a.push([0,1,2,3].map(function(i){return m>>(3-i)&1?'裏':'表';}));return a;}
  function draw(){var A=all().filter(function(q){for(var i=0;i<t;i++)if(q[i]!==truth[i])return false;return true;});
    var h='<div class="ctrl">';truth.forEach(function(v,i){h+='<span class="tag '+(i<t?'nn':'fly')+'" style="font-size:16px;min-width:56px;text-align:center">'+(i<t?v:'?')+'</span>';});h+='</div>';
    h+='<div class="tw"><table class="tb"><thead><tr><th>質問</th><th>今答えられるか</th></tr></thead><tbody>';
    Q.forEach(function(q){var vals=A.map(q[2]),known=vals.every(function(x){return x===vals[0];});h+='<tr><td>'+q[0]+'</td><td>'+(known?'<b style="color:var(--gfp)">はい — '+(vals[0]?'はい':'違う')+'</b>':'<span style="color:var(--eye)">まだ不明</span>')+'</td></tr>';});
    s.innerHTML=h+'</tbody></table></div>';
    ot.innerHTML='これまで公開された情報と合う結果は <b>'+A.length+'通り</b>（最初は16通り）。時間が経つにつれ候補が 16 → 8 → 4 → 2 → 1 と減っていきます。一度答えられるようになった質問が再び「不明」に戻ることはありません。情報は積み上がるだけです。';}
  draw();};

/* 미래 엿보기 금지: 세 전략의 누적 수익 */
W.adapted=function(el,o){
  var seed=7,rule=o.rule||'past',s=svg(el,640,230,'3つの戦略の累積収益');var c=ctrl(el);
  radio(c,'戦略：',[['peek','明日上がるなら今日買う'],['past','昨日上がったら今日買う'],['always','毎日買う']],rule,function(v){rule=v;draw();});
  var c2=ctrl(el);btn(c2,'別の天気(新しいシミュレーション)',function(){seed++;draw();});var ot=out(el);
  function run(rl,R){var up=[];for(var i=0;i<201;i++)up.push(R()<0.5?1:-1);var p=[0];for(var d=1;d<200;d++){var buy=rl==='always'?1:rl==='past'?(up[d-1]>0?1:0):(up[d]>0?1:0);p.push(p[d-1]+buy*up[d]);}return p;}
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,200],[-40,110],{xl:'日付',yl:'累積収益(円)',yt:[-40,0,50,100]}),res={};
    ['peek','past','always'].forEach(function(r){var p=run(r,rng(seed));res[r]=p[p.length-1];pline(s,P,function(i){return i;},p,{stroke:r===rule?C.r:C.lt,'stroke-width':r===rule?2.4:1.2});});
    var nm={peek:'明日上がるなら今日買う',past:'昨日上がったら今日買う',always:'毎日買う'};
    ot.innerHTML='「'+nm[rule]+'」 200日間の累積収益 <b>'+res[rule]+'円</b>。'+(rule==='peek'?'<b style="color:var(--eye)">不適切な戦略</b> — 今日の決定に明日の情報を使いました。現実では不可能なので、この利益は偽物です。':'<b style="color:var(--gfp)">適切な戦略</b> — 今日までの情報だけを使いました。公正なコインなら長い目で見れば0付近です。');}
  draw();};

/* ── 04장 ── */
/* 걸음 쪼개기: 시간 간격을 잘게 하고 걸음 크기를 1/√n으로 */
W.zoom=function(el,o){
  var st={n:o.n||4,k:o.k||'sqrt'},s=svg(el,640,230,'細かく刻んだランダムな歩みの経路');var c=ctrl(el);
  var ns=[1,4,16,64,256];slider(c,'1초를 몇 걸음으로 쪼갤까 n:',0,4,1,ns.indexOf(st.n),function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  var c2=ctrl(el);radio(c2,'1歩の大きさ：',[['sqrt','1/√n'],['lin','1/n']],st.k,function(v){st.k=v;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=st.n,step=st.k==='sqrt'?1/Math.sqrt(n):1/n,R=rng(3),P=plot(s,40,14,580,180,[0,T],[-5,5],{xl:'時間(秒)',yl:'位置',yt:[-4,0,4],xt:[0,1,2,3,4]}),ends=[];
    for(var j=0;j<400;j++){var w=[0];for(var i=0;i<n*T;i++)w.push(w[i]+(R()<0.5?-step:step));ends.push(w[n]);if(j<6)pline(s,P,function(i){return i/n;},w,{stroke:j?C.lt:C.r,'stroke-width':j?1.2:2});}
    var sd=Math.sqrt(vari(ends));ot.innerHTML='n = '+n+', 歩幅 '+(st.k==='sqrt'?'1/√'+n:'1/'+n)+' = '+f2(step,3)+' → 1秒後の位置の標準偏差 <b>'+f2(sd)+'</b> (경로 400개). '+(st.k==='sqrt'?'nを変えても広がりは約1のままです。そのためnを限りなく大きくした姿がブラウン運動です。':'nを大きくするほど広がりは0に縮み、動きが消えます。歩幅は 1/√n でなければなりません。');}
  draw();};

/* 독립 증분: W_t − W_s 의 분포 */
W.incr=function(el,o){
  var st={s:1,g:1},s=svg(el,640,230,'増分の分布の棒グラフと正規分布曲線');var c=ctrl(el);
  slider(c,'開始 s：',0,3,0.5,1,function(v){st.s=v;draw();return 's = '+v;});slider(c,'間隔 t − s:',0.25,4,0.25,1,function(v){st.g=v;draw();return 't − s = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(17),a=[],b=[],n=64;for(var j=0;j<1500;j++){var T=st.s+st.g,w=bm(R,Math.round(T*n),T),i1=Math.round(st.s*n);a.push(w[w.length-1]-w[i1]);b.push(w[i1]);}
    var lim=6,k=40,hs=hist(a,-lim,lim,k),bw=2*lim/k,P=plot(s,40,14,580,180,[-lim,lim],[0,0.85],{xl:'増分 W(t) − W(s)',xt:[-6,-3,0,3,6]});
    hs.forEach(function(h,i){var d=h/a.length/bw;E('rect',{x:P.X(-lim+i*bw),y:P.Y(d),width:P.X(bw-lim)-P.X(-lim)-1,height:P.Y(0)-P.Y(d),fill:C.acc,opacity:.55},s);});
    var xs=[],ys=[];for(var x=-lim;x<=lim;x+=0.1){xs.push(x);ys.push(npdf(x,0,st.g));}pline(s,P,function(i){return xs[i];},ys,{stroke:C.r,'stroke-width':2});
    var ma=mean(a),mb=mean(b),cov=mean(a.map(function(v,i){return (v-ma)*(b[i]-mb);}))/Math.sqrt(vari(a)*vari(b));
    ot.innerHTML='増分 1500個：平均 <b>'+f2(ma)+'</b>(이론 0), 분산 <b>'+f2(vari(a))+'</b>(이론 t − s = '+st.g+'）。赤い曲線が正規分布 N(0, '+st.g+'）。前の区間 W(s) との相関 <b>'+f2(cov)+'</b> → 거의 0, 서로 영향을 안 줘요(독립). 시작 s를 바꿔도 모양은 간격에만 달려 있어요.';}
  draw();};

/* 확대해도 삐죽삐죽: 기울기가 정해지지 않음 */
W.jag=function(el,o){
  var R=rng(29),w=bm(R,8192,1),z=1,s=svg(el,640,230,'ブラウン運動の経路（拡大）');var c=ctrl(el);
  slider(c,'拡大倍率：',0,5,1,0,function(v){z=Math.pow(4,v);draw();return z+'倍';});var ot=out(el);
  function draw(){clear(s);var half=0.5/z,a=Math.round((0.5-half)*8192),b=Math.round((0.5+half)*8192),seg=w.slice(a,b+1),step=Math.max(1,Math.floor(seg.length/600)),pts=[];
    for(var i=0;i<seg.length;i+=step)pts.push(seg[i]);var lo=Math.min.apply(null,pts),hi=Math.max.apply(null,pts),pad=(hi-lo)*0.1+1e-6;
    var P=plot(s,40,14,580,180,[0,pts.length-1],[lo-pad,hi+pad],{xl:'時間区間の幅 '+f2(1/z,4)+'秒',yl:'位置（拡大）'});pline(s,P,function(i){return i;},pts,{stroke:C.r,'stroke-width':1.4});
    var dt=1/z,dw=Math.abs(seg[seg.length-1]-seg[0]);
    ot.innerHTML=z+'倍に拡大（区間 '+f2(dt,4)+'秒）：それでもギザギザです。高さの差 ÷ 時間 = <b>'+f2(dw/dt,1)+'</b>。拡大するほどこの「傾き」はギザギザと大きくなり、一つの値に定まりません(理論上の大きさは約 1/√区間幅 = '+f2(1/Math.sqrt(dt),1)+'）。つながってはいますが、滑らかではない線です。';}
  draw();};

/* ── 대결 판정 (01~04장) ── */
function comb(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return r;}
DUELS.coin50=function(){var p=comb(100,50)/Math.pow(2,100);return {fly:true,robo:false,report:'100번 중 앞면이 정확히 50번일 확률 = (100개 중 50개 고르는 경우의 수) ÷ 2¹⁰⁰ = <b>'+f2(100*p,1)+'%</b>。最も多い結果ではありますが、「ちょうど 50」は十回に一回もありません。'};};
DUELS.walk10=function(){var p=comb(10,5)/1024,R=rng(3),hit=0;for(var j=0;j<20000;j++){var x=0;for(var i=0;i<10;i++)x+=R()<0.5?-1:1;if(x===0)hit++;}
  return {fly:false,robo:true,report:'10걸음 뒤 위치가 0일 확률 = 252 ÷ 1024 = <b>'+f2(100*p,1)+'%</b>（シミュレーション 2 万回：'+f2(100*hit/20000,1)+'%)。0 が最も多い値ですが、半分にはまったく届きません。'};};
DUELS.peek=function(){var R=rng(9),a=0,b=0;for(var k=0;k<200;k++){var up=[];for(var i=0;i<201;i++)up.push(R()<0.5?1:-1);for(var d=1;d<200;d++){a+=(up[d]>0?1:0)*up[d];b+=(up[d-1]>0?1:0)*up[d];}}
  return {fly:true,robo:false,report:'200번 시뮬레이션 평균 수익: 내일을 엿본 전략 <b>'+f2(a/200,1)+'円</b>、昨日だけ見た戦略 <b>'+f2(b/200,1)+'円</b>。のぞき見た戦略の収益は、今日はわからない情報を使った結果なので、実際には使えません。'};};
DUELS.scale=function(){var r1=Math.sqrt(10)*0.1,r2=1;return {fly:false,robo:true,report:'1초에 10걸음, 걸음 크기 1/10이면 1초 뒤 표준편차 = √10 × 0.1 = <b>'+f2(r1,3)+'</b> (퍼짐이 줄어듦). 걸음 크기 1/√10이면 √10 × 1/√10 = <b>'+r2+'</b>のまま変わりません。'};};
})();

/* 위젯 모음 2: 05~09장 (√t 법칙 · 이차변동 · 마팅게일 · 이토 적분 · 이토 공식 · 확률미분방정식) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,clear=U.clear,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,rng=U.rng,gauss=U.gauss,bm=U.bm,mean=U.mean,vari=U.vari,f2=U.f2,plot=U.plot,pline=U.pline,Phi=U.Phi;

/* ── 05장 ── */
/* √t 띠: 경로 200개 중 띠 안 비율 */
W.sqrtband=function(el,o){
  var R=rng(41),T=9,n=180,ws=[];for(var j=0;j<200;j++)ws.push(bm(R,n,T));var st={t:4,k:1},s=svg(el,640,250,'ブラウン運動の経路と±√tの帯');var c=ctrl(el);
  slider(c,'時刻 t：',1,9,1,4,function(v){st.t=v;draw();return 't = '+v;});var c2=ctrl(el);radio(c2,'帯の幅:',[[1,'±1×√t'],[2,'±2×√t']],1,function(v){st.k=v;draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,200,[0,T],[-8,8],{xl:'時間 t',yl:'W(t)',xt:[0,1,4,9],yt:[-6,-3,0,3,6]});
    var up=[],dn=[],xs=[];for(var i=0;i<=90;i++){var t=i/10;xs.push(t);up.push(st.k*Math.sqrt(t));dn.push(-st.k*Math.sqrt(t));}
    var d='M'+P.X(0)+' '+P.Y(0);xs.forEach(function(t,i){d+='L'+P.X(t)+' '+P.Y(up[i]);});for(var i=xs.length-1;i>=0;i--)d+='L'+P.X(xs[i])+' '+P.Y(dn[i]);E('path',{d:d+'Z',fill:'rgba(19,115,58,.10)',stroke:'none'},s);
    ws.slice(0,40).forEach(function(w,j){pline(s,P,function(i){return i*T/n;},w,{stroke:j===0?C.r:C.lt,'stroke-width':j===0?2:1});});
    pline(s,P,function(i){return xs[i];},up,{stroke:C.g,'stroke-dasharray':'5 4','stroke-width':1.6});pline(s,P,function(i){return xs[i];},dn,{stroke:C.g,'stroke-dasharray':'5 4','stroke-width':1.6});
    var idx=Math.round(st.t/T*n),vals=ws.map(function(w){return w[idx];}),inside=vals.filter(function(v){return Math.abs(v)<=st.k*Math.sqrt(st.t);}).length;
    E('line',{x1:P.X(st.t),x2:P.X(st.t),y1:14,y2:214,stroke:C.k,'stroke-dasharray':'3 3'},s);
    ot.innerHTML='t = '+st.t+': √t = <b>'+f2(Math.sqrt(st.t))+'</b>, 경로 200개의 표준편차 <b>'+f2(Math.sqrt(vari(vals)))+'</b>. 띠(±'+st.k+'×√t) の中にある経路 <b>'+inside+'/200 = '+f2(inside/2,1)+'%</b>（理論 '+(st.k===1?'68.3':'95.4')+'%)。帯は囲いではなく「大部分がある場所」です。';}
  draw();};

/* 이차변동: 조각 제곱의 합 */
W.qv=function(el,o){
  var st={c:o.c||'bm',n:16},R=rng(53),w=bm(R,4096,1),s=svg(el,640,240,'経路と欠片への分割、二乗の和');var c=ctrl(el);
  radio(c,'線の種類：',[['bm','ブラウン運動の経路'],['smooth','なめらかな曲線']],st.c,function(v){st.c=v;draw();});
  var ns=[4,16,64,256,1024,4096];slider(c,'区間数 n：',0,5,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});var ot=out(el);
  function f(i){return st.c==='bm'?w[i]:0.8*Math.sin(2*Math.PI*i/4096)+0.5*(i/4096);}
  function draw(){clear(s);var P=plot(s,40,14,360,190,[0,1],[-2,2],{xl:'時間 0 ～ 1',yt:[-2,0,2]}),xs=[],ys=[];for(var i=0;i<=4096;i+=8){xs.push(i/4096);ys.push(f(i));}
    pline(s,P,function(i){return xs[i];},ys,{stroke:C.lt,'stroke-width':1.2});var sq=0,ab=0,pts=[];for(var k=0;k<=st.n;k++)pts.push(f(k*4096/st.n));
    for(var k=0;k<st.n;k++){var d=pts[k+1]-pts[k];sq+=d*d;ab+=Math.abs(d);}
    pline(s,P,function(i){return i/st.n;},pts,{stroke:C.r,'stroke-width':1.6});
    var P2=plot(s,440,14,180,190,[0,6],[0,1.4],{xl:'n = 4 … 4096',yl:'二乗和',yt:[0,1]});var all=[];[4,16,64,256,1024,4096].forEach(function(n,j){var q=0,prev=f(0);for(var k=1;k<=n;k++){var v=f(k*4096/n);q+=(v-prev)*(v-prev);prev=v;}all.push(q);});
    pline(s,P2,function(i){return i+0.5;},all,{stroke:C.b,'stroke-width':2});all.forEach(function(q,i){E('circle',{cx:P2.X(i+0.5),cy:P2.Y(Math.min(q,1.4)),r:ns_(i)===st.n?6:3,fill:ns_(i)===st.n?C.r:C.b},s);});
    ot.innerHTML='区間 '+st.n+'個：高さの差の <b>二乗の和 = '+f2(sq,3)+'</b>, 절댓값의 합 = '+f2(ab,1)+'. '+(st.c==='bm'?'区間を細かくするほど二乗和は<b>1（= 時間の長さ t）</b>に集まります。これが二次変動 [W]ₜ = t です。':'なめらかな曲線は細かく刻むほど二乗和が<b>0</b>に消えていきます。二次変動が0になるので、ふつうの微積分が通用します。');}
  function ns_(i){return [4,16,64,256,1024,4096][i];}
  draw();};

/* ── 06장 ── */
/* 조건부 기댓값: 동전 3번, 앞에서 몇 개를 알 때 */
W.condexp=function(el,o){
  var known=['表','裏','表'],k=1,s=H('div',null,null,el),c=ctrl(el);
  slider(c,'わかっているコインの数 s：',0,3,1,1,function(v){k=v;draw();return v+'個';});var c2=ctrl(el);
  [0,1,2].forEach(function(i){btn(c2,(i+1)+'回目の入れ替え',function(){known[i]=known[i]==='表'?'裏':'表';draw();});});var ot=out(el);
  function draw(){var rest=[],m=0;for(var i=0;i<k;i++)m+=known[i]==='表'?1:-1;var n=3-k;
    for(var q=0;q<(1<<n);q++){var x=m,seq=known.slice(0,k);for(var j=0;j<n;j++){var h=q>>(n-1-j)&1;x+=h?-1:1;seq.push(h?'裏':'表');}rest.push([seq.join(''),x]);}
    var h='<p class="note">表 +1ウォン、裏 −1ウォン。これまでにわかっているコイン: <b>'+(k?known.slice(0,k).join(' '):'なし')+'</b> → 지금 잔액 M<sub>s</sub> = <b>'+m+'</b>ウォン</p><div class="tw"><table class="tb"><thead><tr><th>残りの可能性(同じくらいもっともらしい)</th><th>3回後の残高</th></tr></thead><tbody>';
    rest.forEach(function(r){h+='<tr><td>'+r[0]+'</td><td style="text-align:center">'+r[1]+'</td></tr>';});s.innerHTML=h+'</tbody></table></div>';
    var av=mean(rest.map(function(r){return r[1];}));ot.innerHTML='残り '+rest.length+'通りの平均 = <b>'+f2(av,1)+'</b>ウォン = 今の残高 '+m+'円。「今までにわかっていること」から出した未来の平均（条件付き期待値）が現在の値と同じです──公平なゲームのしるしです。';}
  draw();};

/* 마팅게일 부채꼴: 지금부터의 미래 평균 */
W.mart=function(el,o){
  var g=o.g||'fair',s=svg(el,640,240,'現在以降の未来の経路と平均');var c=ctrl(el);
  radio(c,'ゲーム:',[['fair','公正なコイン (+1/−1)'],['bias','表が60%出るコイン'],['fee','公正 + 1ゲームごとに手数料 0.1']],g,function(v){g=v;draw();});var ot=out(el);
  function draw(){clear(s);var R=rng(61),sN=15,T=45,base=[0];for(var i=0;i<sN;i++)base.push(base[i]+(R()<0.5?1:-1));
    var p=g==='bias'?0.6:0.5,fee=g==='fee'?0.1:0,P=plot(s,40,14,580,190,[0,T],[-25,25],{xl:'回数',yl:'残高',yt:[-20,0,20]}),ends=[],avgs=[];for(var i=0;i<=T-sN;i++)avgs.push(0);
    for(var j=0;j<300;j++){var w=[base[sN]];for(var i=0;i<T-sN;i++)w.push(w[i]+(R()<p?1:-1)-fee);ends.push(w[w.length-1]);w.forEach(function(v,i){avgs[i]+=v/300;});if(j<30)pline(s,P,function(i){return sN+i;},w,{stroke:C.lt,'stroke-width':1});}
    pline(s,P,function(i){return i;},base,{stroke:C.k,'stroke-width':2.4});E('line',{x1:P.X(sN),x2:P.X(T),y1:P.Y(base[sN]),y2:P.Y(base[sN]),stroke:C.r,'stroke-dasharray':'6 4','stroke-width':1.6},s);
    pline(s,P,function(i){return sN+i;},avgs,{stroke:C.b,'stroke-width':2.4});
    var gap=mean(ends)-base[sN];ot.innerHTML='今（s = '+sN+'）残高 <b>'+base[sN]+'</b>, 미래 300갈래의 '+(T)+'回の平均 <b>'+f2(mean(ends),1)+'</b> (차이 '+f2(gap,1)+'). '+(g==='fair'?'青い平均線が赤い点線（今の値）に沿います → <b>マルチンゲール</b>。':g==='bias'?'平均が上がります → 予測できる上昇傾向があるのでマルチンゲールではありません（平均が上がるゲーム：サブマルチンゲール）。':'平均が下がります → 1回ごとに少しずつ損をするゲーム（スーパーマルチンゲール）です。');}
  draw();};

/* W, W², W² − t 의 평균 */
W.wsq=function(el,o){
  var k=o.k||'w2t',s=svg(el,640,230,'3つの過程の平均の変化');var c=ctrl(el);radio(c,'過程:',[['w','W(t)'],['w2','W(t)²'],['w2t','W(t)² − t']],k,function(v){k=v;draw();});var ot=out(el);
  var R=rng(71),T=4,n=80,ws=[];for(var j=0;j<600;j++)ws.push(bm(R,n,T));
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,T],[-3,5],{xl:'時間 t',yl:'平均',xt:[0,1,2,3,4],yt:[-2,0,2,4]}),av=[];
    for(var i=0;i<=n;i++){var t=i*T/n,sm=0;ws.forEach(function(w){var v=k==='w'?w[i]:k==='w2'?w[i]*w[i]:w[i]*w[i]-t;sm+=v;});av.push(sm/ws.length);}
    ws.slice(0,12).forEach(function(w){pline(s,P,function(i){return i*T/n;},w.map(function(v,i){return k==='w'?v:k==='w2'?v*v:v*v-i*T/n;}),{stroke:C.lt,'stroke-width':1});});
    pline(s,P,function(i){return i*T/n;},av,{stroke:C.b,'stroke-width':2.6});E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(0),y2:P.Y(0),stroke:C.r,'stroke-dasharray':'6 4'},s);
    ot.innerHTML='経路 600 本の平均：t = 4 で <b>'+f2(av[n])+'</b>. '+(k==='w2'?'W² は平均が t とともに上がり続けます(4付近)→ マルチンゲールではありません。':'平均が0の近くにとどまります → マルチンゲールです。'+(k==='w2t'?' W² から「上がる分」t を引けば、公正なゲームになります。':''));}
  draw();};

/* ── 07장 ── */
/* 보통 적분: 왼쪽 끝 · 가운데 넓이 합 */
W.riemann=function(el,o){
  var st={n:4,r:'left'},s=svg(el,640,230,'y = x の下の面積を長方形で近似');var c=ctrl(el);
  slider(c,'長方形の数 n：',1,40,1,4,function(v){st.n=v;draw();return 'n = '+v;});var c2=ctrl(el);radio(c2,'高さを測る場所:',[['left','左端'],['mid','真ん中']],'left',function(v){st.r=v;draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,180,[0,1],[0,1],{xt:[0,0.5,1],yt:[0,0.5,1]}),sum=0,dx=1/st.n;
    for(var i=0;i<st.n;i++){var x=i*dx,h=st.r==='left'?x:x+dx/2;sum+=h*dx;E('rect',{x:P.X(x),y:P.Y(h),width:P.X(dx)-P.X(0),height:P.Y(0)-P.Y(h),fill:'rgba(30,85,200,.18)',stroke:C.b},s);}
    E('line',{x1:P.X(0),y1:P.Y(0),x2:P.X(1),y2:P.Y(1),stroke:C.r,'stroke-width':2.4},s);
    ot.innerHTML='長方形 '+st.n+'個、'+(st.r==='left'?'左端':'真ん中')+' 高さ：面積の合計 <b>'+f2(sum,4)+'</b> (정답 0.5, 차이 '+f2(Math.abs(sum-0.5),4)+'）。滑らかな線では n を大きくすれば、どちらの高さを使っても同じ答えに収束します。';}
  draw();};

/* 이토 합: 왼쪽 · 가운데 · 오른쪽 */
W.itosum=function(el,o){
  var st={n:o.n||64,r:'left',seed:1},s=svg(el,640,230,'ブラウン運動の経路と区間の終点');var c=ctrl(el);
  var ns=[8,32,128,512,2048];slider(c,'区間数 n：',0,4,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  var c2=ctrl(el);radio(c2,'Hを測る場所:',[['left','左端（伊藤）'],['mid','真ん中の平均'],['right','右端']],'left',function(v){st.r=v;draw();});
  var c3=ctrl(el);btn(c3,'新しい経路',function(){st.seed++;draw();});var b1=btn(c3,'経路 1000 本の平均を出す',function(){avg();});var ot=out(el),o2=out(el);
  function S(w,n,r){var m=w.length-1,step=m/n,sm=0;for(var i=0;i<n;i++){var a=w[i*step],b=w[(i+1)*step],h=r==='left'?a:r==='right'?b:(a+b)/2;sm+=h*(b-a);}return sm;}
  function draw(){clear(s);var w=bm(rng(100+st.seed),2048,1),P=plot(s,40,14,580,180,[0,1],[-2.5,2.5],{xl:'時間 0 ～ 1',yt:[-2,0,2]});
    pline(s,P,function(i){return i/2048;},w.filter(function(v,i){return i%4===0;}).concat([w[2048]]),{stroke:C.acc,'stroke-width':1.2});
    if(st.n<=128){var step=2048/st.n;for(var i=0;i<st.n;i++){var k=st.r==='left'?i*step:st.r==='right'?(i+1)*step:(i+0.5)*step;E('circle',{cx:P.X(k/2048),cy:P.Y(w[Math.round(k)]),r:2.6,fill:C.r},s);}}
    var v=S(w,st.n,st.r),wt=w[2048];ot.innerHTML='この経路1本：和 = <b>'+f2(v,3)+'</b>. 끝 값 W(1) = '+f2(wt,3)+' → W(1)²/2 = '+f2(wt*wt/2,3)+', (W(1)² − 1)/2 = '+f2((wt*wt-1)/2,3)+'. '+(st.r==='left'?'左端の和は (W² − t)/2 に近づきます。':st.r==='mid'?'真ん中の平均の和は W²/2 に近づきます（通常の微積分の答え）。':'右端は未来の値を使うので大きくなります。');}
  function avg(){var R=rng(5),a={left:0,mid:0,right:0};for(var j=0;j<1000;j++){var w=bm(R,256,1);a.left+=S(w,256,'left');a.mid+=S(w,256,'mid');a.right+=S(w,256,'right');}
    o2.innerHTML='経路 1000 本の平均 — 左端 <b>'+f2(a.left/1000)+'</b> (이론 0), 가운데 <b>'+f2(a.mid/1000)+'</b> (이론 0.5), 오른쪽 끝 <b>'+f2(a.right/1000)+'</b> (이론 1). 어디서 재느냐에 따라 평균이 정확히 ½씩 달라져요.';}
  draw();};

/* 이토 등거리 (심화) */
W.iso=function(el,o){
  var k='w',s=H('div',null,null,el),c=ctrl(el);radio(c,'H(t):',[['one','H = 1'],['w','H = W(t)'],['t','H = t']],k,function(v){k=v;run();});var ot=out(el);
  function run(){var R=rng(81),n=200,lhs=0,rhs=0,N=2000;for(var j=0;j<N;j++){var w=bm(R,n,1),I=0,q=0;for(var i=0;i<n;i++){var h=k==='one'?1:k==='w'?w[i]:i/n;I+=h*(w[i+1]-w[i]);q+=h*h/n;}lhs+=I*I;rhs+=q;}
    var th={one:1,w:0.5,t:1/3}[k];s.innerHTML='<div class="kpis"><div class="kpi b"><b>'+f2(lhs/N,3)+'</b><span>E[(∫H dW)²](シミュレーション '+N+'回）</span></div><div class="kpi g"><b>'+f2(rhs/N,3)+'</b><span>E[∫H² dt]</span></div><div class="kpi a"><b>'+f2(th,3)+'</b><span>理論値</span></div></div>';
    ot.innerHTML='二つの値がほぼ同じです。「確率積分の二乗平均」を「通常の積分一つ」で計算できるという意味です。';}
  run();};

/* ── 08장 ── */
/* 보통 연쇄법칙: f(x)=x², 남는 조각 (Δx)² */
W.chain=function(el,o){
  var st={d:0.5},s=H('div',null,null,el),c=ctrl(el);slider(c,'時間間隔 Δt：',0,5,1,0,function(v){st.d=[0.5,0.2,0.1,0.05,0.01,0.001][v];draw();return 'Δt = '+st.d;});var ot=out(el);
  function draw(){var x=1,dx=st.d,real=(x+dx)*(x+dx)-x*x,lin=2*x*dx,rest=dx*dx;
    s.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>滑らかな道 x(t) = t、今 x = 1</th><th>値</th></tr></thead><tbody><tr><td>実際の変化 Δf = (1 + Δx)² − 1²</td><td>'+f2(real,6)+'</td></tr><tr><td>1次の断片 2x·Δx</td><td>'+f2(lin,6)+'</td></tr><tr><td>残りの断片 (Δx)²</td><td><b>'+f2(rest,6)+'</b></td></tr><tr><td>残りの断片 ÷ Δt</td><td><b>'+f2(rest/dx,4)+'</b></td></tr></tbody></table></div>';
    ot.innerHTML='Δt を小さくすると「残る欠片 ÷ Δt」が '+f2(rest/dx,4)+' → 0 に消えます。滑らかな道では 2 次の項を捨ててもよい — これが通常の連鎖律です。';}
  draw();};

/* W² 의 변화 = Σ2WΔW + Σ(ΔW)² */
W.ito2=function(el,o){
  var st={n:64,seed:1},s=svg(el,640,200,'W² の変化の二つの断片バー');var c=ctrl(el);var ns=[8,64,512,4096];slider(c,'区間数 n：',0,3,1,1,function(v){st.n=ns[v];draw();return 'n = '+st.n;});
  btn(c,'新しい経路',function(){st.seed++;draw();});var ot=out(el);
  function draw(){clear(s);var w=bm(rng(300+st.seed),4096,1),step=4096/st.n,a=0,b=0;for(var i=0;i<st.n;i++){var x=w[i*step],y=w[(i+1)*step];a+=2*x*(y-x);b+=(y-x)*(y-x);}
    var tot=w[4096]*w[4096],mx=Math.max(Math.abs(a),Math.abs(b),tot,1.2),Xs=function(v){return 320+v/mx*260;};
    [['実際の W(1)²',tot,C.k],['Σ 2W·ΔW (1次の欠片)',a,C.b],['Σ (ΔW)² (2次の欠片)',b,C.r]].forEach(function(r,i){var y=30+i*52;E('rect',{x:Math.min(Xs(0),Xs(r[1])),y:y,width:Math.abs(Xs(r[1])-Xs(0)),height:30,fill:r[2],opacity:.75},s);tx(s,14,y+20,r[0],{'font-size':12});tx(s,Xs(r[1])+(r[1]>=0?6:-6),y+20,f2(r[1],3),{'font-size':12,'text-anchor':r[1]>=0?'start':'end','font-weight':700});});
    E('line',{x1:Xs(0),x2:Xs(0),y1:20,y2:180,stroke:C.mu},s);
    ot.innerHTML='W(1)² = '+f2(tot,3)+' = 1次の項 '+f2(a,3)+' + 2차 조각 <b>'+f2(b,3)+'</b>. 2차 조각이 사라지지 않고 <b>1(= t)</b> 근처에 남아요. 그래서 d(W²) = 2W dW + <b>dt</b> — 이토 공식이 붙이는 「덤」이에요.';}
  draw();};

/* E[e^W] (심화) */
W.expw=function(el,o){
  var t=1,s=H('div',null,null,el),c=ctrl(el);slider(c,'時刻 t：',0.5,3,0.5,1,function(v){t=v;run();return 't = '+v;});var ot=out(el);
  function run(){var R=rng(91),sm=0,N=20000;for(var j=0;j<N;j++)sm+=Math.exp(Math.sqrt(t)*gauss(R));
    s.innerHTML='<div class="kpis"><div class="kpi r"><b>1</b><span>「平均Wは0だからe⁰ = 1」(普通の微積分的な推測)</span></div><div class="kpi b"><b>'+f2(sm/N,3)+'</b><span>シミュレーションの平均 E[e^W(t)]</span></div><div class="kpi g"><b>'+f2(Math.exp(t/2),3)+'</b><span>伊藤の公式が与える答え e^(t/2)</span></div></div>';
    ot.innerHTML='伊藤の公式：d(e^W) = e^W dW + <b>½e^W dt</b>。おまけの ½ e^W dt のせいで、平均は毎年自然に増え、e^(t/2) になります。';}
  run();};

/* ── 09장 ── */
/* 표류와 확산 조절판 */
W.sde=function(el,o){
  var st={b:o.b!=null?o.b:0.5,s:o.s!=null?o.s:1,seed:1},s=svg(el,640,240,'確率微分方程式の経路の束と平均線');var c=ctrl(el);
  if(o.lock!=='b')slider(c,'ドリフト b（毎秒押す力）：',-1,1,0.25,st.b,function(v){st.b=v;draw();return 'b = '+v;});
  if(o.lock!=='s')slider(c,'拡散 σ（揺らぎの大きさ）：',0,2,0.25,st.s,function(v){st.s=v;draw();return 'σ = '+v;});
  var c2=ctrl(el);btn(c2,'新しい経路',function(){st.seed++;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=160,dt=T/n,R=rng(400+st.seed),P=plot(s,40,14,580,190,[0,T],[-8,8],{xl:'時間 t',yl:'X(t)',xt:[0,1,2,3,4],yt:[-6,0,6]}),ends=[];
    for(var j=0;j<300;j++){var x=[0];for(var i=0;i<n;i++)x.push(x[i]+st.b*dt+st.s*Math.sqrt(dt)*gauss(R));ends.push(x[n]);if(j<30)pline(s,P,function(i){return i*dt;},x,{stroke:C.lt,'stroke-width':1});}
    var xs=[],m=[],u=[],d=[];for(var i=0;i<=40;i++){var t=i/10;xs.push(t);m.push(st.b*t);u.push(st.b*t+st.s*Math.sqrt(t));d.push(st.b*t-st.s*Math.sqrt(t));}
    pline(s,P,function(i){return xs[i];},u,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},d,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},m,{stroke:C.r,'stroke-width':2.4,'stroke-dasharray':'8 4'});
    ot.innerHTML='dX = '+st.b+'·dt + '+st.s+'·dW, X(0) = 0 → t = 4 での平均 <b>'+f2(mean(ends))+'</b> (이론 b×t = '+f2(st.b*4)+'）、標準偏差 <b>'+f2(Math.sqrt(vari(ends)))+'</b> (이론 σ×√t = '+f2(st.s*2)+'）。赤い点線 = ドリフトがつくる平均的な道筋、緑の点線 = 拡散がつくる広がり（±σ√t）。';}
  draw();};

/* 오일러-마루야마 한 걸음씩 */
W.euler=function(el,o){
  var b=0.5,sg=1,dt=0.25,R=rng(7),x=[0],lines=[],s=svg(el,640,200,'1歩ずつ計算した経路');var c=ctrl(el);
  btn(c,'1歩の計算',function(){if(x.length>16)return;var z=gauss(R),xi=x[x.length-1],nx=xi+b*dt+sg*Math.sqrt(dt)*z;x.push(nx);lines.unshift('X = '+f2(xi)+' + 0.5×0.25 + 1×√0.25×('+f2(z)+') = <b>'+f2(nx)+'</b>');draw();});
  btn(c,'最初から',function(){x=[0];lines=[];R=rng(Math.floor(Math.random()*1e9));draw();});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,160,[0,4],[-4,5],{xl:'時間（1歩 Δt = 0.25）',xt:[0,1,2,3,4],yt:[-3,0,3]});pline(s,P,function(i){return i*dt;},x,{stroke:C.r,'stroke-width':2});
    x.forEach(function(v,i){E('circle',{cx:P.X(i*dt),cy:P.Y(v),r:3.5,fill:C.r},s);});
    ot.innerHTML=lines.length?('今計算した値：'+lines[0]+'<br><span class="note">新しい値 = 今の値 + ドリフト b×Δt + 拡散 σ×√Δt×(サイコロ Z)。Zは平均0、標準偏差1の乱数です。('+(x.length-1)+'/16걸음)</span>'):'「1歩の計算」を押してみてください。dX = 0.5 dt + 1 dW を Δt = 0.25 ずつ手計算する方法（オイラー・丸山法）です。';}
  draw();};

/* 세 가지 대표 모형 */
W.models=function(el,o){
  var m=o.m||'gbm',s=svg(el,640,240,'代表的なモデルの経路');var c=ctrl(el);
  radio(c,'モデル：',[['add','単純 (dX = b dt + σ dW)'],['gbm','株価 (dS = μS dt + σS dW)'],['ou','水位 (dX = θ(m − X)dt + σ dW)']],m,function(v){m=v;draw();});var ot=out(el);
  function draw(){clear(s);var T=4,n=200,dt=T/n,R=rng(501),P,yr=m==='gbm'?[0,400]:[-6,6],x0=m==='gbm'?100:m==='ou'?-4:0;
    P=plot(s,40,14,580,190,[0,T],yr,{xl:'時間(年)',xt:[0,1,2,3,4],yt:m==='gbm'?[0,100,200,300]:[-4,0,4]});var ends=[];
    for(var j=0;j<200;j++){var x=[x0];for(var i=0;i<n;i++){var X=x[i],z=gauss(R)*Math.sqrt(dt),d=m==='add'?0.5*dt+1*z:m==='gbm'?0.1*X*dt+0.3*X*z:2*(0-X)*dt+1*z;x.push(X+d);}ends.push(x[n]);if(j<25)pline(s,P,function(i){return i*dt;},x,{stroke:j?C.lt:C.r,'stroke-width':j?1:2});}
    if(m==='ou')E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(0),y2:P.Y(0),stroke:C.g,'stroke-width':2,'stroke-dasharray':'6 4'},s);
    var srt=ends.slice().sort(function(a,b){return a-b;}),med=srt[100];
    ot.innerHTML=m==='add'?'ドリフトと拡散がいつも同じ大きさ。平均は直線で、広がりは√tで大きくなります。':m==='gbm'?'株価モデル（μ = 0.1、σ = 0.3、開始 100）：揺れは価格に比例して上に長く伸びます。4年後の平均 <b>'+f2(mean(ends),0)+'</b>(이론 100e^0.4 ≈ 149), 가운데 값 <b>'+f2(med,0)+'</b>(이론 100e^((0.1 − 0.045)×4) ≈ 125). 평균과 가운데 값이 달라요.':'水位モデル（θ = 2、目標 m = 0、σ = 1、開始 −4）：目標から遠いほど強く引き戻されます。結局、目標の周りで標準偏差 σ/√(2θ) = <b>0.5</b> 程度で揺れます（測定 '+f2(Math.sqrt(vari(ends)))+').';}
  draw();};

/* ── 대결 판정 (05~09장) ── */
DUELS.sqrt4=function(){var R=rng(13),a=[],b=[];for(var j=0;j<4000;j++){var w=bm(R,64,4);a.push(w[16]);b.push(w[64]);}var r=Math.sqrt(vari(b))/Math.sqrt(vari(a));
  return {fly:true,robo:false,report:'経路 4000 本：t = 1 の標準偏差 '+f2(Math.sqrt(vari(a)))+', t = 4 の標準偏差 '+f2(Math.sqrt(vari(b)))+' → <b>'+f2(r)+'倍</b>。時間が4倍なら広がりは√4 = 2倍です。'};};
DUELS.martdouble=function(){var R=rng(17),tot=0,N=20000;for(var j=0;j<N;j++){var m=0,bet=1,lose=0;for(var i=0;i<20;i++){var win=R()<0.5;m+=win?bet:-bet;if(win){lose=0;bet=1;}else{lose++;if(lose===3)bet*=2;}}tot+=m;}
  return {fly:true,robo:false,report:'「3回連続で負けたら賭け金を2倍」で20ゲーム、2万回のシミュレーション：平均収益 <b>'+f2(tot/N,2)+'円</b>。賭け金をどう変えても、毎回のゲームが公平なら平均は0です。'};};
DUELS.itoint=function(){var R=rng(23),a=0,N=2000;for(var j=0;j<N;j++){var w=bm(R,256,1),s=0;for(var i=0;i<256;i++)s+=w[i]*(w[i+1]-w[i]);a+=s;}
  return {fly:true,robo:false,report:'左端の和 ∫W dW の2000回平均 = <b>'+f2(a/N,3)+'</b> (이론 0). 「W(1)²/2」라면 평균이 0.5여야 해요. 이토 적분 = (W(1)² − 1)/2 이므로 평균 0이 맞아요.'};};
DUELS.expw=function(){var R=rng(29),s=0,N=40000;for(var j=0;j<N;j++)s+=Math.exp(gauss(R));
  return {fly:true,robo:false,report:'e^W(1) 4万回の平均 = <b>'+f2(s/N,3)+'</b>. e^(1/2) = '+f2(Math.exp(0.5),3)+'。「e^平均 = e⁰ = 1」は誤りです。伊藤の公式のおまけ ½ dt が平均を押し上げます。'};};
DUELS.sigmamean=function(){var res=[];[1,2].forEach(function(sg){var R=rng(31),e=[];for(var j=0;j<4000;j++){var x=0;for(var i=0;i<100;i++)x+=0.5*0.04+sg*0.2*gauss(R);e.push(x);}res.push(mean(e));});
  return {fly:true,robo:false,report:'dX = 0.5 dt + σ dW, t = 4: σ = 1のときの平均 <b>'+f2(res[0])+'</b>, σ = 2일 때 평균 <b>'+f2(res[1])+'</b> (이론 둘 다 2). 확산은 퍼짐만 키우고 평균 길은 표류가 정해요.'};};
})();

/* 위젯 모음 3: 10~13장 (포커-플랑크 · 정지시간 · 선택적 정지 · 종합) */
(function(){
'use strict';
var U=window.WU,C=window.WC,E=U.E,H=U.H,svg=U.svg,clear=U.clear,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,rng=U.rng,gauss=U.gauss,bm=U.bm,mean=U.mean,vari=U.vari,npdf=U.npdf,f2=U.f2,plot=U.plot,pline=U.pline,Phi=U.Phi,hist=U.hist;

/* ── 10장 ── */
/* 입자 2000개의 막대그래프 → 밀도 */
W.particles=function(el,o){
  var st={t:0.5,b:0},N=2000,s=svg(el,640,240,'粒子位置の棒グラフと密度曲線');var c=ctrl(el);
  slider(c,'時刻 t：',0.25,4,0.25,0.5,function(v){st.t=v;draw();return 't = '+v;});if(o.drift)slider(c,'ドリフト b：',-1,1,0.5,0,function(v){st.b=v;draw();return 'b = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(77),xs=[];for(var j=0;j<N;j++)xs.push(st.b*st.t+Math.sqrt(st.t)*gauss(R));
    var lo=-6,hi=6,k=48,bw=(hi-lo)/k,hs=hist(xs,lo,hi,k),P=plot(s,40,14,580,190,[lo,hi],[0,0.85],{xl:'位置 x',xt:[-6,-3,0,3,6]});
    hs.forEach(function(h,i){var d=h/N/bw;E('rect',{x:P.X(lo+i*bw),y:P.Y(d),width:P.X(lo+bw)-P.X(lo)-1,height:P.Y(0)-P.Y(d),fill:C.acc,opacity:.5},s);});
    var X=[],Y=[];for(var x=lo;x<=hi;x+=0.05){X.push(x);Y.push(npdf(x,st.b*st.t,st.t));}pline(s,P,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});
    ot.innerHTML='ちりの粒子 '+N+'個を 0 から出発させ、t = '+st.t+'まで揺らしました。棒(実際の粒子の割合)と赤い曲線(確率密度 p(x, t))が重なります。山の高さ <b>'+f2(npdf(st.b*st.t,st.b*st.t,st.t),3)+'</b> — 시간이 갈수록 낮고 넓어져요.';}
  draw();};

/* 표류는 옮기고 확산은 퍼뜨린다 */
W.fp=function(el,o){
  var st={b:o.b!=null?o.b:0.5,s:o.s!=null?o.s:1},s=svg(el,640,240,'3つの時刻の確率密度曲線');var c=ctrl(el);
  slider(c,'ドリフト b：',-1,1,0.25,st.b,function(v){st.b=v;draw();return 'b = '+v;});slider(c,'拡散 σ：',0.25,2,0.25,st.s,function(v){st.s=v;draw();return 'σ = '+v;});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,190,[-6,8],[0,1.2],{xl:'位置 x',xt:[-6,-3,0,3,6]}),ts=[0.3,1.5,4],cols=[C.b,C.acc,C.r],areas=[];
    ts.forEach(function(t,j){var v=0.05+st.s*st.s*t,m=st.b*t,X=[],Y=[],a=0;for(var x=-6;x<=8;x+=0.05){var y=npdf(x,m,v);X.push(x);Y.push(y);a+=y*0.05;}areas.push(a);
      var d='M'+P.X(-6)+' '+P.Y(0);X.forEach(function(x,i){d+='L'+P.X(x).toFixed(1)+' '+P.Y(Math.min(Y[i],1.2)).toFixed(1);});E('path',{d:d+'L'+P.X(8)+' '+P.Y(0)+'Z',fill:cols[j],opacity:.12,stroke:cols[j],'stroke-width':2},s);
      E('line',{x1:P.X(m),x2:P.X(m),y1:P.Y(0),y2:P.Y(Math.min(npdf(m,m,v),1.2)),stroke:cols[j],'stroke-dasharray':'3 3'},s);tx(s,P.X(m)+4,P.Y(Math.min(npdf(m,m,v),1.15))-4,'t = '+t,{'font-size':12,fill:cols[j]});});
    ot.innerHTML='山の位置（中央）= b × t → '+ts.map(function(t){return f2(st.b*t,1);}).join(', ')+' (<b>ドリフトが運ぶ</b>)。分散(ばらつき)＝σ² × t だけ増える（<b>拡散が広げる</b>）。曲線の下の面積は '+areas.map(function(a){return f2(a,2);}).join(', ')+' → 常に 1 です。';}
  draw();};

/* 평균 회귀: 퍼짐과 끌어당김이 맞서 평형 (심화) */
W.ou=function(el,o){
  var st={th:1,t:4},s=svg(el,640,230,'平均回帰過程の密度の変化');var c=ctrl(el);
  slider(c,'引き寄せ θ:',0.25,3,0.25,1,function(v){st.th=v;draw();return 'θ = '+v;});slider(c,'時刻 t：',0.25,6,0.25,4,function(v){st.t=v;draw();return 't = '+v;});var ot=out(el);
  function draw(){clear(s);var x0=-3,sg=1,m=x0*Math.exp(-st.th*st.t),v=sg*sg/(2*st.th)*(1-Math.exp(-2*st.th*st.t))+1e-3,vs=sg*sg/(2*st.th),P=plot(s,40,14,580,180,[-6,4],[0,1.4],{xl:'水位 x（目標0）',xt:[-6,-3,0,3]});
    function cur(mm,vv,col,dash){var X=[],Y=[];for(var x=-6;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,mm,vv),1.4));}pline(s,P,function(i){return X[i];},Y,{stroke:col,'stroke-width':2.2,'stroke-dasharray':dash||''});}
    cur(0,vs,C.g,'6 4');cur(m,v,C.r);E('line',{x1:P.X(x0),x2:P.X(x0),y1:14,y2:194,stroke:C.mu,'stroke-dasharray':'2 3'},s);tx(s,P.X(x0)+4,30,'出発 −3',{'font-size':11,fill:C.mu});
    ot.innerHTML='t = '+st.t+': 가운데 <b>'+f2(m)+'</b>, 표준편차 <b>'+f2(Math.sqrt(v))+'</b>。緑の点線は平衡状態(中心0、標準偏差 1/√(2θ) = '+f2(Math.sqrt(vs))+'）。拡散は広げ、引き寄せは集めますが、両者が釣り合う場所では形がそれ以上変わらなくなります。';}
  draw();};

/* ── 11장 ── */
/* 처음 닿는 시각 */
W.hit=function(el,o){
  var st={a:1.5},T=4,n=200,R=rng(121),ws=[];for(var j=0;j<300;j++)ws.push(bm(R,n,T));var s=svg(el,640,240,'経路と初めて到達する時刻');var c=ctrl(el);
  slider(c,'目標線 a：',0.5,3,0.25,1.5,function(v){st.a=v;draw();return 'a = '+v;});var ot=out(el);
  function draw(){clear(s);var P=plot(s,40,14,580,190,[0,T],[-4,4.5],{xl:'時間 t',xt:[0,1,2,3,4],yt:[-3,0,3]}),hit=0,taus=[];
    E('line',{x1:P.X(0),x2:P.X(T),y1:P.Y(st.a),y2:P.Y(st.a),stroke:C.r,'stroke-dasharray':'6 4','stroke-width':1.6},s);tx(s,P.X(T)-4,P.Y(st.a)-6,'a = '+st.a,{'text-anchor':'end',fill:C.r,'font-size':12});
    ws.forEach(function(w,j){var k=-1;for(var i=0;i<=n;i++)if(w[i]>=st.a){k=i;break;}if(k>=0){hit++;taus.push(k*T/n);}
      if(j<14){pline(s,P,function(i){return i*T/n;},k>=0?w.slice(0,k+1):w,{stroke:k>=0?C.acc:C.lt,'stroke-width':1.4});if(k>=0)E('circle',{cx:P.X(k*T/n),cy:P.Y(w[k]),r:4,fill:C.r},s);}});
    var th=2*(1-Phi(st.a/Math.sqrt(T)));ot.innerHTML='経路 300 本のうち t = 4 までに a に到達した経路 <b>'+hit+'個 ('+f2(hit/3,1)+'%)</b>、到達した経路の平均到着時刻 '+(taus.length?f2(mean(taus)):'—')+'. 이론 확률 2 × P(W(4) ≥ a) = '+f2(100*th,1)+'%。各経路は「これまでの道筋」だけを見て止めるかを決めます — だから停止時間です。';}
  draw();};

/* 이 규칙은 정지시간일까? */
W.isstop=function(el,o){
  var rules=[['残高が初めて3円になった瞬間に止まる',1,'これまでの残高だけ見れば「今が最初の3円か」がわかります。'],['3回目の表が出た直後に止まる',1,'これまでに出た表の数だけ数えればいいです。'],['今週の最高値の日に売る',0,'金曜日まで全部見て初めて、どの日が最高だったか分かります。その日当日には分かりません。'],
    ['明日下がる直前の日に売る',0,'明日の出来事を今日知る必要があります — 未来を覗き見ることになります。'],['無条件に10時ちょうどに止まる',1,'決まった時刻は情報がまったく要らないので、いつでも停止時間です。'],['最後に0を通過した瞬間に止める',0,'その後に再び0を通るかどうかは、最後まで見届けないと分かりません。']];
  var box=H('div','tw',null,el),ot=out(el),ans={};
  function draw(){var h='<table class="tb"><thead><tr><th>停止規則</th><th>判定してみる</th></tr></thead><tbody>';
    rules.forEach(function(r,i){h+='<tr><td>'+r[0]+(ans[i]!=null?'<br><span class="note">'+(ans[i]===r[1]?'<b style="color:var(--gfp)">正解です。</b> ':'<b style="color:var(--eye)">もう一度見てみましょうか?</b> ')+r[2]+'</span>':'')+'</td><td><button type="button" class="bt" data-i="'+i+'" data-v="1" aria-pressed="'+(ans[i]===1)+'">停止時間</button> <button type="button" class="bt" data-i="'+i+'" data-v="0" aria-pressed="'+(ans[i]===0)+'">いいえ</button></td></tr>';});
    box.innerHTML=h+'</tbody></table>';[].forEach.call(box.querySelectorAll('button'),function(b){b.onclick=function(){ans[+b.dataset.i]=+b.dataset.v;draw();};});
    var done=Object.keys(ans).length,ok=Object.keys(ans).filter(function(i){return ans[i]===rules[i][1];}).length;
    ot.innerHTML=done?('判定 '+done+'/6개, 맞힌 것 <b>'+ok+'個</b>。基準は一つです：「その時点までの情報だけで、今止めるかどうかを決められるか？」'):'各ルールについて「停止時刻」か「ちがう」かを選んでみてください。基準は「これまでの情報だけで、今止めるかどうかを決められるか?」です。';}
  draw();};

/* 처음 닿는 시각의 분포 (심화) */
W.reflect=function(el,o){
  var a=1,s=svg(el,640,230,'初めて到達する時刻の累積確率');var c=ctrl(el);slider(c,'目標線 a：',0.5,2,0.25,1,function(v){a=v;draw();return 'a = '+v;});var ot=out(el);
  function draw(){clear(s);var R=rng(131),T=4,n=400,taus=[];for(var j=0;j<1500;j++){var w=0,k=-1,sd=Math.sqrt(T/n);for(var i=1;i<=n;i++){w+=sd*gauss(R);if(w>=a){k=i;break;}}taus.push(k<0?99:k*T/n);}
    var P=plot(s,40,14,580,180,[0,T],[0,1],{xl:'時間 t',yl:'tまでに到達する確率',xt:[0,1,2,3,4],yt:[0,0.5,1]}),X=[],Y=[],Z=[];
    for(var t=0.02;t<=T;t+=0.04){X.push(t);Y.push(taus.filter(function(v){return v<=t;}).length/1500);Z.push(2*(1-Phi(a/Math.sqrt(t))));}
    pline(s,P,function(i){return X[i];},Y,{stroke:C.b,'stroke-width':2.4});pline(s,P,function(i){return X[i];},Z,{stroke:C.r,'stroke-width':2,'stroke-dasharray':'6 4'});
    ot.innerHTML='青い線 = シミュレーション1500回、赤い点線 = 反射原理の公式 2 × P(W(t) ≥ a)。t = 1で '+f2(Y[24])+' vs '+f2(Z[24])+'。（シミュレーションでは、計算する時刻の間に一瞬越えて戻ったケースを見逃すため、やや小さく出ます。）';}
  draw();};

/* ── 12장 ── */
/* 도박사의 파산: 목표 N 또는 0까지 */
W.ruin=function(el,o){
  var st={k:o.k||3,N:o.N||10,p:0.5},s=svg(el,640,230,'ゲームの経路と成功確率');var c=ctrl(el);
  slider(c,'開始金額 k：',1,19,1,st.k,function(v){st.k=Math.min(v,st.N-1);draw();return 'k = '+st.k;});slider(c,'目標 N：',4,20,1,st.N,function(v){st.N=v;if(st.k>=v)st.k=v-1;draw();return 'N = '+v;});
  if(o.bias)slider(c,'勝つ確率 p：',0.4,0.6,0.01,0.5,function(v){st.p=v;draw();return 'p = '+f2(v);});var ot=out(el);
  function draw(){clear(s);var R=rng(141),win=0,fin=0,len=0,G=3000,P=plot(s,40,14,580,180,[0,120],[0,st.N],{xl:'回数',yl:'お金',yt:[0,st.N]});
    for(var j=0;j<G;j++){var x=st.k,t=0,w=[x];while(x>0&&x<st.N&&t<5000){x+=R()<st.p?1:-1;t++;if(j<12&&t<=120)w.push(x);}if(x>=st.N)win++;fin+=x;len+=t;if(j<12)pline(s,P,function(i){return i;},w,{stroke:x>=st.N?C.g:C.r,'stroke-width':1.3,opacity:.7});}
    var th=st.p===0.5?st.k/st.N:(Math.pow((1-st.p)/st.p,st.k)-1)/(Math.pow((1-st.p)/st.p,st.N)-1);
    ot.innerHTML=G+'回のシミュレーション：目標 '+st.N+'円到達 <b>'+f2(100*win/G,1)+'%</b>（公式 '+(st.p===0.5?'k/N = ':'')+f2(100*th,1)+'%), 終了時の平均金額 <b>'+f2(fin/G,2)+'円</b>（開始 '+st.k+'円）、平均 '+f2(len/G,0)+'回。'+(Math.abs(st.p-0.5)<1e-9?'公正なゲームは、止めた後も平均が開始時の金額と同じになります（任意停止）。':'不公平だと平均が開始金額と変わってしまいます。');}
  draw();};

/* 배가 전략: 대개 +1, 드물게 큰 손실 */
W.double=function(el,o){
  var m=5,s=svg(el,640,230,'倍賭け戦略の結果分布');var c=ctrl(el);slider(c,'最大何回まで倍賭けするか m：',1,10,1,5,function(v){m=v;draw();return 'm = '+v+'回（必要なお金 '+(Math.pow(2,v)-1)+'円)';});var ot=out(el);
  function draw(){clear(s);var R=rng(151),G=20000,res={},sum=0;for(var j=0;j<G;j++){var bet=1,tot=0,k=0;while(k<m){var w=R()<0.5;tot+=w?bet:-bet;k++;if(w)break;bet*=2;}res[tot]=(res[tot]||0)+1;sum+=tot;}
    var ks=Object.keys(res).map(Number).sort(function(a,b){return a-b;}),P=plot(s,40,14,580,180,[0,ks.length],[0,1],{yl:'割合',yt:[0,0.5,1]});
    ks.forEach(function(k,i){var p=res[k]/G;E('rect',{x:P.X(i+0.15),y:P.Y(p),width:P.X(0.7)-P.X(0),height:P.Y(0)-P.Y(p),fill:k>0?C.g:C.r},s);tx(s,P.X(i+0.5),210,(k>0?'+':'')+k+'円',{'text-anchor':'middle','font-size':12});tx(s,P.X(i+0.5),P.Y(p)-4,f2(100*p,1)+'%',{'text-anchor':'middle','font-size':11});});
    ot.innerHTML='負けたら倍をかけてもう一度、勝ったらやめる。最大 '+m+'回：+1円で終わる確率 <b>'+f2(100*(1-Math.pow(0.5,m)),1)+'%</b>, '+(Math.pow(2,m)-1)+'円を失う確率 <b>'+f2(100*Math.pow(0.5,m),1)+'%</b>。平均 <b>'+f2(sum/G,3)+'円</b>（理論値 0）。お金と時間に限りがあれば、ただで儲かることはありません。';}
  draw();};

/* ── 13장 ── */
/* 표지 그림을 움직이기: 경로 → 방정식 → 밀도 */
W.big=function(el,o){
  var st={b:0.5,s:1},s=svg(el,640,250,'経路の束と三つの時刻の密度');var c=ctrl(el);
  slider(c,'ドリフト μ：',-1,1,0.25,0.5,function(v){st.b=v;draw();return 'μ = '+v;});slider(c,'拡散 σ：',0.25,2,0.25,1,function(v){st.s=v;draw();return 'σ = '+v;});var ot=out(el);
  function draw(){clear(s);var T=3,n=120,dt=T/n,R=rng(161),P=plot(s,30,14,300,200,[0,T],[-6,7],{xl:'時間 t',xt:[0,1,2,3]});
    for(var j=0;j<24;j++){var x=[0];for(var i=0;i<n;i++)x.push(x[i]+st.b*dt+st.s*Math.sqrt(dt)*gauss(R));pline(s,P,function(i){return i*dt;},x,{stroke:j?C.lt:C.r,'stroke-width':j?1:2});}
    [1,2,3].forEach(function(t){E('line',{x1:P.X(t),x2:P.X(t),y1:14,y2:214,stroke:C.rule,'stroke-dasharray':'3 3'},s);});
    tx(s,345,120,'→',{'font-size':22,fill:C.acc});
    var Q=plot(s,375,14,250,200,[0,0.45],[-6,7],{yl:'',xl:'密度 p(x, t)'}),cols=[C.b,C.acc,C.r];
    [1,2,3].forEach(function(t,j){var X=[],Y=[];for(var y=-6;y<=7;y+=0.1){Y.push(y);X.push(npdf(y,st.b*t,st.s*st.s*t));}var d='';Y.forEach(function(y,i){d+=(i?'L':'M')+Q.X(Math.min(X[i],0.45)).toFixed(1)+' '+Q.Y(y).toFixed(1);});E('path',{d:d,fill:'none',stroke:cols[j],'stroke-width':2},s);tx(s,Q.X(Math.min(npdf(st.b*t,st.b*t,st.s*st.s*t),0.45))+4,Q.Y(st.b*t),'t = '+t,{'font-size':11,fill:cols[j]});});
    ot.innerHTML='dX = '+st.b+' dt + '+st.s+' dW：左は経路ひとつひとつ（確率過程）、右は同じ経路を多く集めた密度（フォッカー・プランク）。t = 3 で真ん中の '+f2(st.b*3,1)+', 標準偏差 '+f2(st.s*Math.sqrt(3))+'.';}
  draw();};

/* 펼치는 카드 */
W.cards=function(el,o){var box=H('div','steps',null,el);(o.cards||[]).forEach(function(c,i){var d=H('div',null,'<b class="n">'+(i+1)+'</b><b>'+c[0]+'</b>',box);var b=H('button','bt','開く',d);b.type='button';var body=H('div',null,c[1],d);body.hidden=true;b.onclick=function(){body.hidden=!body.hidden;b.textContent=body.hidden?'開く':'閉じる';};});};

/* ── 대결 판정 (10~13장) ── */
DUELS.area=function(){var a=[];[0.5,2,8].forEach(function(t){var s=0;for(var x=-30;x<=30;x+=0.01)s+=U.npdf(x,0,t)*0.01;a.push(s);});
  return {fly:false,robo:true,report:'t = 0.5, 2, 8 で曲線の下の面積を直接足し合わせると <b>'+a.map(function(v){return f2(v,3);}).join(', ')+'</b>. 봉우리는 낮아지지만 옆으로 넓어져 넓이(전체 확률)는 늘 1이에요.'};};
DUELS.maxday=function(){var R=rng(177),early=0,N=5000;for(var j=0;j<N;j++){var p=[100];for(var d=1;d<5;d++)p.push(p[d-1]+(R()<0.5?1:-1));var day=p.indexOf(Math.max.apply(null,p));if(day<4)early++;}
  return {fly:true,robo:false,report:'5일 가격 5000번 모의실험: 주간 최고가 날이 금요일 전에 온 경우 <b>'+f2(100*early/N,1)+'%</b>。その日の時点では「これまでで最高か」しかわからず、後でさらに上がるかは知りようがありません。「週の最高値の日」は金曜日を過ぎないと決まらないので、停止時間ではありません。'};};
DUELS.ruin310=function(){var R=rng(181),w=0,N=20000;for(var j=0;j<N;j++){var x=3;while(x>0&&x<10)x+=R()<0.5?1:-1;if(x===10)w++;}
  return {fly:true,robo:false,report:'開始3円、目標10円、2万回のシミュレーション：目標到達 <b>'+f2(100*w/N,1)+'%</b>。公式 k/N = 3/10 = 30%。コインが公正でも、出発点が 0 に近いほど 0 に先に到達しやすくなります。'};};
DUELS.final=function(){var R=rng(191),e=[];for(var j=0;j<6000;j++){var x=0;for(var i=0;i<100;i++)x+=1*0.04+2*0.2*gauss(R);e.push(x);}
  return {fly:true,robo:false,report:'dX = 1 dt + 2 dW, t = 4, 6000回のシミュレーション: 平均 <b>'+f2(mean(e))+'</b>, 표준편차 <b>'+f2(Math.sqrt(vari(e)))+'</b>. 이론: 평균 b × t = 4, 표준편차 σ × √t = 2 × 2 = 4. 「σ × t = 8」이 아니에요.'};};
})();

