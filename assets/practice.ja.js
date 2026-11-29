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
SC.coin={title:'コインゲーム場',ch:'12_optional_stopping.html',chn:'12장 선택적 정지',
  st:{p:'0.5',k:10,N:30},
  intro:'お客さんが<b>開始金額k</b>を持ってきて、±1円のコインゲームをします。<b>目標N円</b>に達するか0円になったら止まります（停止時間）。コインの公平さ（緑）はゲーム場のルールが決め、開始金額と目標（青）はあなたがお客さんに勧めます。',
  controls:function(st){return grp('市場環境 · コインの表が出る確率','env',btns('p',[['0.5','公正 0.50'],['0.48','手数料 0.48'],['0.45','手数料大 0.45']],st.p))+grp('私の決定 · 開始金額と目標','dec',rngi('k','開始金額 k(円)：',1,19,1,st.k)+rngi('N','目標 N(円)：',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'目標到達確率')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'円','終了時の平均のお金 (開始 '+r.k+'円)')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'円','平均損益')+kpi('a',f2(r.dur,0)+'回','平均ゲーム時間');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'目標ごとの到達確率');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'目標 N',yl:'到達確率',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'公正なコイン：青と緑の破線（k/N）が重なる':'青 = このコイン · 緑の点線 = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'ゲームの経路の例'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'回数',yl:'お金',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'公正なコインです。目標をどう設定しても、終わったときの平均金額は開始時の金額のままです（任意停止）。':'手数料のかかるコインです。ゲームが長くなるほど（目標が大きいほど）損が積み重なります。'],
    ['asst','report','目標 '+r.N+'円到達確率 '+pct(r.P)+', 平均損益 '+f2(r.gain,2)+'円です。'],
    ['fly','magnify',r.fair?'成功確率が低くても平均は公平です。たまの大きな成功が、頻繁な破産を埋め合わせるからです。':'k/N(緑の点線)より青い線がどれだけ低いかを見てください。目標が大きいほど差が広がります。'],
    ['robo','calc',r.P<0.3?'目標を上げると大きく稼げます！…確率が '+pct(r.P)+'だけですけどね。':'成功確率 '+pct(r.P)+'！このくらいなら挑戦してみたくなりますよね？']];},
  missions:[{t:'最適探し：公平なコイン、開始金額10円で成功確率50%以上になる最大の目標Nを探す',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'罠の観察：手数料のあるコインで、成功確率が公平なときの k/N より5%p以上低くなる目標を見る',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'条件を変える：公平なコインで、開始金額・目標の組み合わせを3通り以上変えても「終わるときの平均金額 = 開始金額」が保たれるかを確認',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'株式取引所',ch:'09_sde.html',chn:'09장 확률미분방정식',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'お客様が100万円を株式に投資し、<b>保有期間</b>を決めようとしています。株価は dS = μS dt + σS dW（幾何ブラウン運動）に従うと考えます。期待収益率 μ（緑）は市場が決め、ボラティリティ σ（銘柄選び）と保有期間 T（青）はあなたが決めます。',
  controls:function(st){return grp('市場環境 · 年間期待収益率 μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('私の決定 · 銘柄のボラティリティと保有期間','dec',rngi('s','変動性 σ：',0.05,0.6,0.05,st.s)+rngi('T','保有期間 T(年)：',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+'万','平均の結果 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+'万','真ん中の値 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'元本割れの確率')+kpi('a',f2(r.var5,1)+'万','悪い方5%の境界');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'保有期間末の結果分布');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'結果（万円）',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'元本'],[r.med,C.b,'真ん中'],[r.mean,C.g,'平均']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'保有期間ごとの損失確率'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'保有期間(年)',yl:'損失確率',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'真ん中の値の成長率 μ − σ²/2 = '+f2(r.g,3)+' > 0なので、長く保有するほど損失の確率は下がります。':'μ − σ²/2 = '+f2(r.g,3)+' < 0です。平均は上がっても、ほとんどのお客様は損をします（08章のおまけ）。'],
    ['asst','report','平均 '+f2(r.mean,1)+'万、中心 '+f2(r.med,1)+'万、損失確率 '+pct(r.loss)+'です。'],
    ['fly','magnify','平均と中央値の差は、伊藤の公式のおまけ σ²/2 のせいです。変動性を大きくするほど開きます。'],
    ['robo','coin',r.mean>130?'平均 '+f2(r.mean,0)+'1万なら大当たりですよね！みんなこうやって稼いでいます！':'平均が元本より大きいので、無条件にお得です！']];},
  missions:[{t:'最適探し：μ = 8%、σ = 0.2で元本割れの確率が20%未満になる最も短い保有期間を探す',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'罠の観察：平均の結果は元本より大きいのに、中央値は元本より小さい場合を作る（μ < σ²/2）',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'条件を変える：μと保有期間をそのままにして、変動性を3通り以上変えても平均の結果は同じかを確認',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'インク工場',ch:'10_fokker_planck.html',chn:'10장 포커-플랑크 방정식',
  st:{b:'0.5',s:1,t:3},
  intro:'水路の0m地点にインクを一滴落とし、<b>5m地点のセンサー</b>で濃度を測ります。水の流れb（緑）は水路が決め、かき混ぜの強さσと測定時刻t（青）はあなたが決めます。インクの雲はN(b·t, σ²·t)で広がります。',
  controls:function(st){return grp('市場環境 · 水の流れ b (m/分)','env',btns('b',[['0','停止 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('私の決定 · かき混ぜと測定時刻','dec',rngi('s','撹拌 σ：',0.2,2,0.1,st.s)+rngi('t','測定時刻 t(分)：',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'センサー(5m)の濃度密度')+kpi('b',f2(r.mid,1)+'m','雲の中心 b × t')+kpi('a',f2(r.peak,3),'山の高さ')+kpi('g','1.00','曲線の下の面積（全体のインク）');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'インク濃度曲線とセンサー'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'位置(m)',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'センサー',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'測定時刻ごとのセンサーの濃度'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'測定時刻(分)',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'センサーの濃度が最も高いときに合わせました。雲がセンサーを通過する瞬間です。':'雲がまだ来ていないか、もう過ぎ去っています。緑の点(最も濃いとき)を探してみてください。'],
    ['asst','report','雲の中心 '+f2(r.mid,1)+'m、山の高さ '+f2(r.peak,3)+', センサー濃度 '+f2(r.c,3)+'です。'],
    ['fly','point','山が低くなっても面積は1のままです。インクが消えたのではなく、広がっただけです。'],
    ['robo','chart',r.b===0?'流れがないと、インクはセンサーまで永遠に届きません！':'もっと強くかき混ぜれば、もっと早く着くはずですよね!']];},
  missions:[{t:'最適探し：水の流れ0.5、かき混ぜσ = 1でセンサーの濃度が最も高くなる測定時刻を探す（±0.5分）',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'罠の観察：水の流れ0で測定時刻を8分以上にして、山が最初（0.5分）の1/4より低くなっても面積は1のままであることを見る',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'条件を変える：水の流れと測定時刻をそのままにして、かき混ぜを3通り以上変えても雲の中央（b × t）は同じかを確認',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'浄水器管理所',ch:'10_fokker_planck.html',chn:'10장 포커-플랑크 (평형 분포)',
  st:{s:'1',th:1},
  intro:'浄水器のタンクの水位は、目標からずれるとポンプが強さθで戻します：dX = −θX dt + σ dW。時間がたつと水位は N(0, σ²/(2θ)) で揺れます（平衡）。水位が±1を超えると溢れ・不足の損失（確率 × 100）、ポンプの費用は 10 × θ です。使用量の揺れσ（緑）はお客さんが、ポンプの強さθ（青）はあなたが決めます。',
  controls:function(st){return grp('市場環境 · 使用量の揺れ σ','env',btns('s',[['0.5','少ない 0.5'],['1','ふつう 1.0'],['1.5','多い 1.5']],st.s))+grp('私の決定 · ポンプの強さ','dec',rngi('th','ポンプの強さ θ：',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'平衡の標準偏差 σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'あふれ・不足の確率')+kpi('a',f2(r.pump,1),'ポンプ費用 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'総費用（最小 '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'平衡水位の分布と許容範囲'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'水位（目標0）',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'許容範囲 ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'ポンプの強さごとの総費用'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'ポンプの強さ θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'ポンプの費用と溢れの損失がつり合うところを見つけました。':'弱すぎるとあふれが、強すぎるとポンプのコストが大きくなります。緑の点を探してみてください。'],
    ['asst','report','平衡の標準偏差 '+f2(r.sd,2)+', 超過・不足の確率 '+pct(r.p)+', 総コスト '+f2(r.cost,1)+'です。'],
    ['fly','magnify','揺らぎ σ が変わると最適なポンプの強さも変わります。一度合わせた値をそのまま信じないでください。'],
    ['robo','calc',r.th>3?'ポンプを最大で回せば絶対に溢れません！完璧ですね！':'ポンプは弱めに回して電気を節約しましょう！']];},
  missions:[{t:'最適探し：揺れふつう（σ = 1）で総費用が最も少ないポンプの強さを探す（±0.2）',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'罠の観察：ポンプの強さを0.2以下にして、溢れ・不足の確率が50%を超えるのを見る',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'条件を変える：揺れσを2通り以上変えて、それぞれの最適なポンプの強さ（±0.2）を探し、最適値が変わることを確認',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>ミッション</h3><ol class="missions"></ol><p class="note">学んだ箇所を見直す → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">合格 ✓</b> ':'<span class="note">挑戦中</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
