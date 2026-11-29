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
SC.coin={title:'Площадка с монетой',ch:'12_optional_stopping.html',chn:'Глава 12. Выборочная остановка',
  st:{p:'0.5',k:10,N:30},
  intro:'Посетитель приходит с <b>начальной суммой k</b> и играет в монетку ±1 вон. Игра останавливается, когда сумма достигает <b>цели N вон</b> или 0 (момент остановки). Честность монеты (зелёный) задаёт правила игрового зала, а начальную сумму и цель (синий) вы рекомендуете посетителю.',
  controls:function(st){return grp('Рыночная среда · вероятность орла','env',btns('p',[['0.5','Честная игра 0.50'],['0.48','Комиссия 0.48'],['0.45','Большая комиссия 0.45']],st.p))+grp('Мое решение · начальная сумма и цель','dec',rngi('k','Начальная сумма k (вон):',1,19,1,st.k)+rngi('N','Цель N (вон):',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'Вероятность достичь цели')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'вон','средние деньги в конце (старт '+r.k+'вон)')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'вон','Средняя прибыль/убыток')+kpi('a',f2(r.dur,0)+'партий','Средняя длина игры');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Вероятность достижения в зависимости от цели');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'Цель N',yl:'Вероятность достижения',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'Честная монета: синяя и зелёная пунктирная (k/N) совпадают':'Синий = эта монета · зелёная пунктирная = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'Пример траектории игры'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'Число партий',yl:'Деньги',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'Монета честная. Какую бы цель вы ни выбрали, средние деньги в конце равны начальной сумме (выборочная остановка).':'Это монета с комиссией. Чем длиннее игра (чем больше цель), тем больше накапливаются потери.'],
    ['asst','report','Цель '+r.N+'Вероятность достичь '+pct(r.P)+', средняя прибыль/убыток '+f2(r.gain,2)+'вон.'],
    ['fly','magnify',r.fair?'Даже при низкой вероятности успеха среднее честное: редкие крупные успехи покрывают частые банкротства.':'Смотрите, насколько синяя линия ниже k/N (зелёная пунктирная). Чем больше цель, тем шире разрыв.'],
    ['robo','calc',r.P<0.3?'Если поднять цель, можно выиграть много! …но вероятность '+pct(r.P)+'Но всего лишь.':'Вероятность успеха '+pct(r.P)+'! Неплохо, правда?']];},
  missions:[{t:'Поиск оптимума: для честной монеты при начальной сумме 10 вон найдите наибольшую цель N, при которой вероятность успеха не ниже 50%',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'Наблюдение-ловушка: в монете с комиссией найдите цель, при которой вероятность успеха ниже k/N для честной монеты более чем на 5 п.п.',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'Изменение условий: для честной монеты поменяйте комбинацию начальной суммы и цели хотя бы в 3 вариантах и проверьте, что сохраняется «средняя сумма в конце = начальная сумма»',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'Фондовая биржа',ch:'09_sde.html',chn:'Глава 09. Стохастические дифференциальные уравнения',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'Клиент хочет вложить 1 млн вон в акции и выбрать <b>срок владения</b>. Считаем, что цена следует dS = μS dt + σS dW (геометрическое броуновское движение). Ожидаемую доходность μ (зелёный) задаёт рынок, а волатильность σ (выбор акции) и срок T (синий) выбираете вы.',
  controls:function(st){return grp('Рыночная среда · ожидаемая годовая доходность μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('Мое решение · волатильность акции и срок владения','dec',rngi('s','Волатильность σ:',0.05,0.6,0.05,st.s)+rngi('T','Срок владения T (лет):',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+'тыс.','Средний результат 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+'тыс.','Медиана 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'Вероятность потери основной суммы')+kpi('a',f2(r.var5,1)+'тыс.','граница худших 5%');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Распределение результата на конце срока владения');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'Результат (тыс. вон)',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'Исходная сумма'],[r.med,C.b,'центр'],[r.mean,C.g,'Среднее']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'Вероятность убытка в зависимости от срока владения'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'Срок владения (лет)',yl:'Вероятность убытка',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'Темп роста медианы μ − σ²/2 = '+f2(r.g,3)+' > 0, поэтому чем дольше держим, тем меньше вероятность убытка.':'μ − σ²/2 = '+f2(r.g,3)+' < 0. Среднее растёт, но большинство клиентов всё равно в убытке (бонус главы 08).'],
    ['asst','report','Среднее '+f2(r.mean,1)+'тыс., центр '+f2(r.med,1)+'만, вероятность убытка '+pct(r.loss)+'— это.'],
    ['fly','magnify','Разница между средним и медианой возникает из-за добавки σ²/2 в формуле Ито. С ростом волатильности разрыв увеличивается.'],
    ['robo','coin',r.mean>130?'Среднее '+f2(r.mean,0)+'10 000 — это джекпот! Так и зарабатывают все!':'Среднее больше исходной суммы, значит это безусловная выгода!']];},
  missions:[{t:'Поиск оптимума: при μ = 8%, σ = 0.2 найдите самый короткий срок владения, при котором вероятность потери основной суммы опускается ниже 20%',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'Наблюдение-ловушка: создайте случай, когда средний результат больше исходной суммы, а медиана меньше неё (μ < σ²/2)',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'Изменение условий: оставьте μ и срок владения неизменными, поменяйте волатильность хотя бы на 3 значения и проверьте, что средний результат не меняется',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'Завод чернил',ch:'10_fokker_planck.html',chn:'Глава 10. Уравнение Фоккера–Планка',
  st:{b:'0.5',s:1,t:3},
  intro:'В точке 0 м канала капают каплю чернил, а концентрацию измеряют <b>датчиком в точке 5 м</b>. Скорость потока b (зелёный) задаёт канал, а сила перемешивания σ и момент измерения t (синий) задаёте вы. Облако чернил расплывается как N(b·t, σ²·t).',
  controls:function(st){return grp('Рыночная среда · скорость потока b (м/мин)','env',btns('b',[['0','Остановка 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('Мое решение · перемешивание и время измерения','dec',rngi('s','Перемешивание σ:',0.2,2,0.1,st.s)+rngi('t','Момент измерения t (мин):',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'Плотность концентрации у датчика (5 м)')+kpi('b',f2(r.mid,1)+'m','центр облака b × t')+kpi('a',f2(r.peak,3),'Высота пика')+kpi('g','1.00','Площадь под кривой (весь «тираж»)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Кривая концентрации чернил и датчик'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'Положение (м)',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'Датчик',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'Концентрация у датчика в зависимости от момента измерения'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'Момент измерения (мин)',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'Подобрано время максимальной концентрации у датчика — момент, когда облако проходит мимо него.':'Облако ещё не пришло или уже прошло. Найдите зелёную точку (самый тёмный момент).'],
    ['asst','report','центр облака '+f2(r.mid,1)+'м, высота пика '+f2(r.peak,3)+', концентрация датчика '+f2(r.c,3)+'— это.'],
    ['fly','point','Пик становится ниже, но площадь всё равно 1. Чернила не исчезли, а просто растеклись.'],
    ['robo','chart',r.b===0?'Без потока чернила никогда не дойдут до датчика!':'Если мешать сильнее, придём быстрее!']];},
  missions:[{t:'Поиск оптимума: при потоке 0.5 и перемешивании σ = 1 найдите момент измерения с максимальной концентрацией у датчика (±0.5 мин)',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'Наблюдение-ловушка: при потоке 0 установите момент измерения 8 мин и 1 и посмотрите, что даже если пик опустился ниже 1/4 от первоначального (0.5 мин), площадь всё равно равна 1',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'Изменение условий: оставьте поток и момент измерения неизменными, поменяйте силу перемешивания хотя бы в 3 вариантах и проверьте, что центр облака (b × t) не меняется',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'Управление кулером для воды',ch:'10_fokker_planck.html',chn:'Глава 10. Фоккер–Планк (равновесное распределение)',
  st:{s:'1',th:1},
  intro:'Уровень воды в баке кулера, отклонившись от цели, возвращается насосом с силой θ: dX = −θX dt + σ dW. Через долгое время уровень колеблется как N(0, σ²/(2θ)) (равновесие). Если уровень выходит за ±1, возникают убытки от переполнения или нехватки (вероятность × 100), а стоимость работы насоса равна 10 × θ. Колебания потребления σ (зелёный) задаёт посетитель, а силу насоса θ (синий) — вы.',
  controls:function(st){return grp('Рыночная среда · колебания потребления σ','env',btns('s',[['0.5','Мало 0.5'],['1','Обычно 1.0'],['1.5','Много 1.5']],st.s))+grp('Мое решение · сила накачки','dec',rngi('th','Сила насоса θ:',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'Равновесное стандартное отклонение σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'вероятность переполнения/недостатка')+kpi('a',f2(r.pump,1),'Стоимость насоса 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'Общая стоимость (минимум '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Распределение равновесного уровня и допустимый диапазон'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'Уровень воды (цель 0)',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'Допустимый диапазон ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'Общая стоимость в зависимости от силы насоса'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'Сила насоса θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'Найдено место, где стоимость насоса и убытки от переполнения уравновешиваются.':'Слишком слабо — переполнение, слишком сильно — дорогая накачка. Найдите зелёную точку.'],
    ['asst','report','Равновесное стандартное отклонение '+f2(r.sd,2)+', вероятность переполнения/недостатка '+pct(r.p)+', общая стоимость '+f2(r.cost,1)+'— это.'],
    ['fly','magnify','Если σ колебаний меняется, меняется и оптимальная мощность насоса. Не доверяй слепо значению, которое однажды подобрал.'],
    ['robo','calc',r.th>3?'Если включить насос на полную, никогда не переполнится! Идеально, правда?':'Насос работает слабо — электричество экономится!']];},
  missions:[{t:'Поиск оптимума: при обычных колебаниях (σ = 1) найдите силу насоса с минимальной общей стоимостью (±0.2)',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'Наблюдение-ловушка: установите силу насоса 0.2 или меньше и посмотрите, что вероятность переполнения или нехватки превышает 50%',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'Изменение условий: меняйте колебания σ хотя бы в 2 вариантах, для каждого находите оптимальную силу насоса (±0.2) и убедитесь, что оптимум меняется',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Миссии</h3><ol class="missions"></ol><p class="note">Повторить пройденное → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Пройдено ✓</b> ':'<span class="note">Испытание</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
