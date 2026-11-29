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
SC.coin={title:'Tanga o\'yin maydoni',ch:'12_optional_stopping.html',chn:'12-bob. Tanlab to‘xtatish',
  st:{p:'0.5',k:10,N:30},
  intro:'Mijoz <b>boshlang\'ich pul k</b> bilan kelib, ±1 so\'mlik tanga o\'yinini o\'ynaydi. <b>maqsad N so\'m</b>ga yetsa yoki 0 so\'mga tushsa to\'xtaydi (to\'xtash vaqti). Tanganing adolatliligi (yashil) o\'yin qoidalari bilan belgilanadi, boshlang\'ich pul va maqsad (ko\'k) esa mijozga siz tavsiya qilasiz.',
  controls:function(st){return grp('Bozor sharoiti · tanga gerb chiqish ehtimoli','env',btns('p',[['0.5','adolatli 0.50'],['0.48','Komissiya 0.48'],['0.45','Komissiya katta 0.45']],st.p))+grp('Mening qarorim · Boshlang\'ich pul va maqsad','dec',rngi('k','Boshlang\'ich pul k (so\'m):',1,19,1,st.k)+rngi('N','Maqsad N (so\'m):',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'Maqsadga erishish ehtimoli')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'so\'m','Tugagandagi o\'rtacha pul (boshlang\'ich '+r.k+'so\'m)')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'so\'m','O\'rtacha foyda/zarar')+kpi('a',f2(r.dur,0)+'o\'yin','O\'rtacha o\'yin uzunligi');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Maqsadga qarab erishish ehtimoli');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'Maqsad N',yl:'Yetib borish ehtimoli',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'Adolatli tanga: ko‘k va yashil nuqtali chiziqlar (k/N) ustma-ust tushadi':'Ko\'k = bu tanga · yashil nuqtali chiziq = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'O‘yin yo‘li namunasi'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'o\'yinlar soni',yl:'Pul',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'Bu adolatli tanga. Maqsadni qanday qo‘ymaylik, tugaganda o‘rtacha pul boshlang‘ich pulga teng bo‘ladi (tanlab to‘xtatish).':'Bu komissiyali tanga. O\'yin qanchalik uzun bo\'lsa (maqsad qanchalik katta bo\'lsa), zarar shunchalik to\'planadi.'],
    ['asst','report','Maqsad '+r.N+'so\'m ga erishish ehtimoli '+pct(r.P)+', o‘rtacha foyda/zarar '+f2(r.gain,2)+'so\'m.'],
    ['fly','magnify',r.fair?'Muvaffaqiyat ehtimoli past bo\'lsa ham o\'rtacha adolatli: kamdan-kam katta yutuqlar tez-tez bo\'ladigan bankrotlikni qoplaydi.':'k/N (yashil nuqtali chiziq)dan ko‘k chiziq qanchalik pastligiga qarang. Maqsad qancha katta bo‘lsa, farq shuncha ortadi.'],
    ['robo','calc',r.P<0.3?'Maqsadni oshirsangiz katta foyda olishingiz mumkin! …ehtimoli '+pct(r.P)+'xolos, lekin.':'Muvaffaqiyat ehtimoli '+pct(r.P)+'! Bu yetarlicha qiziqarli, shunday emasmi?']];},
  missions:[{t:'Optimal topish: adolatli tanga, boshlang\'ich pul 10 so\'m bo\'lganda muvaffaqiyat ehtimoli 50% dan yuqori bo\'lgan eng katta maqsad N ni toping',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'Tuzoqni kuzating: komissiyali tangada muvaffaqiyat ehtimoli adolatli holatdagi k/N dan 5 foiz punkt ko\'proq pasayadigan maqsadlarni ko\'ring',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'Shartni o\'zgartiring: adolatli tangada boshlang\'ich pul va maqsad juftliklarini kamida 3 marta o\'zgartirib, «oxirida o\'rtacha pul = boshlang\'ich pul» saqlanishini tekshiring',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'Fond birjasi',ch:'09_sde.html',chn:'9-bob. Stoxastik differensial tenglamalar',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'Mijoz 100 ming won ni aktsiyaga kiritib, <b>ushlab turish muddati</b>ni belgilamoqchi. Aksiya narxi dS = μS dt + σS dW (geometrik broun harakati) ga bo‘ysunadi deb faraz qilinadi. Kutilayotgan daromad darajasi μ (yashil) bozor tomonidan belgilanadi, volatillik σ (aktiv tanlovi) va ushlab turish muddati T (ko‘k) esa siz tomonidan belgilanadi.',
  controls:function(st){return grp('Bozor sharoiti · yillik kutilgan daromad μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('Mening qarorim · Aktiv volatilligi va ushlab turish muddati','dec',rngi('s','Volatillik σ:',0.05,0.6,0.05,st.s)+rngi('T','Ushlab turish muddati T (yil):',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+'Ming','O\'rtacha natija 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+'Ming','o‘rtadagi qiymat 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'Asl mablag\'ni yo\'qotish ehtimoli')+kpi('a',f2(r.var5,1)+'Ming','Yomon tomon 5% chegarasi');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Ushlab turish muddati oxiridagi natijalar taqsimoti');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'natija (ming won)',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'Asl mablag\''],[r.med,C.b,'o‘rtada'],[r.mean,C.g,'O\'rtacha']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'Ushlab turish muddatiga qarab yo\'qotish ehtimoli'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'Ushlab turish muddati (yil)',yl:'Yo\'qotish ehtimoli',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'o‘rtadagi qiymatning o‘sish sur’ati μ − σ²/2 = '+f2(r.g,3)+' > 0, shuning uchun uzoqroq o‘ynasangiz, zarar ehtimoli kamayadi.':'μ − σ²/2 = '+f2(r.g,3)+' < 0. O‘rtacha ortsa ham, mijozlarning ko‘pchiligi zarar ko‘radi (08-bobning qo‘shimchasi).'],
    ['asst','report','O\'rtacha '+f2(r.mean,1)+'Ming, o\'rtasida '+f2(r.med,1)+'ming, yo\'qotish ehtimoli '+pct(r.loss)+'dir.'],
    ['fly','magnify','O\'rtacha va mediananing farqi Itô formulasidagi qo\'shimcha σ²/2 tufayli. Volatillikni oshirsangiz, farq kengayadi.'],
    ['robo','coin',r.mean>130?'O\'rtacha '+f2(r.mean,0)+'Ming bo\'lsa — zo\'r-ku! Hamma shunday topadi!':'O\'rtacha asl mablag\'dan katta, demak albatta foyda!']];},
  missions:[{t:'Optimal topish: μ = 8%, σ = 0.2 da asl mablag\'ni yo\'qotish ehtimoli 20% dan past bo\'ladigan eng qisqa ushlab turish muddatini toping',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'Tuzoqni kuzating: o\'rtacha natija asl mablag\'dan katta, lekin mediana asl mablag\'dan kichik bo\'lgan holatni yarating (μ < σ²/2)',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'Shartni o\'zgartiring: μ va ushlab turish muddatini o\'zgartirmasdan, volatillikni kamida 3 marta o\'zgartirib, o\'rtacha natija o\'zgarmasligini tekshiring',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'Siyoh zavodi',ch:'10_fokker_planck.html',chn:'10-bob. Fokker-Plank tenglamasi',
  st:{b:'0.5',s:1,t:3},
  intro:'Kanalning 0 m nuqtasiga bir tomchi siyoh tomiziladi va <b>5 m nuqtadagi sensor</b> bilan konsentratsiya o\'lchanadi. Suv oqimi b (yashil) kanal tomonidan belgilanadi, aralashtirish kuchi σ va o\'lchash vaqti t (ko\'k) esa siz tomonidan tanlanadi. Siyoh buluti N(b·t, σ²·t) bo\'yicha tarqaladi.',
  controls:function(st){return grp('Bozor sharoiti · suv oqimi b (m/daq)','env',btns('b',[['0','To\'xtash 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('Mening qarorim · Aralashtirish va o\'lchash vaqti','dec',rngi('s','Aralashtirish σ:',0.2,2,0.1,st.s)+rngi('t','O\'lchash vaqti t (daq):',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'Sensor (5 m) konsentratsiya zichligi')+kpi('b',f2(r.mid,1)+'m','Bulut o\'rtasida b × t')+kpi('a',f2(r.peak,3),'Cho\'qqi balandligi')+kpi('g','1.00','egri chiziq ostidagi maydon (umumiy siyoh)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Siyoh konsentratsiyasi egri chizig\'i va sensor'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'O\'rin (m)',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'Sensor',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'O\'lchash vaqtiga qarab sensor konsentratsiyasi'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'O\'lchash vaqti (daq)',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'Sensor konsentratsiyasi eng yuqori bo\'lgan paytga moslashtirildi. Bu bulut sensordan o\'tayotgan lahza.':'Bulut hali kelmagan yoki allaqachon o\'tib ketgan. Yashil nuqtani (eng to\'q payt) toping.'],
    ['asst','report','Bulut o\'rtasida '+f2(r.mid,1)+'m, cho‘qqi balandligi '+f2(r.peak,3)+', sensor konsentratsiyasi '+f2(r.c,3)+'dir.'],
    ['fly','point','Cho\'qqi pasaysa ham maydoni 1 bo\'lib qoladi. Siyoh yo\'qolmadi, faqat tarqaldi.'],
    ['robo','chart',r.b===0?'Oqim bo‘lmasa, siyoh sensorgacha hech qachon yetib bormaydi!':'Kuchliroq aralashtirsangiz, tezroq yetib borasiz!']];},
  missions:[{t:'Optimal topish: suv oqimi 0.5, aralashtirish σ = 1 da sensor konsentratsiyasi eng yuqori bo\'ladigan o\'lchash vaqtini toping (±0.5 daq)',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'Tuzoqni kuzating: suv oqimi 0 da o\'lchash vaqtini 8 daqiqadan oshiring va cho\'qqi dastlabkisining (0.5 daq) 1/4 qismigacha pasayganda ham maydoni 1 ekanini ko\'ring',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'Shartni o\'zgartiring: suv oqimi va o\'lchash vaqtini o\'zgartirmasdan, aralashtirishni kamida 3 marta o\'zgartirib, bulut markazi (b × t) o\'zgarmasligini tekshiring',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'Suv filtri boshqaruvi',ch:'10_fokker_planck.html',chn:'10-bob. Fokker-Plank (muvozanat taqsimoti)',
  st:{s:'1',th:1},
  intro:'Suv filtri bakining sathi maqsaddan chetga chiqsa, nasos θ kuchi bilan uni qaytaradi: dX = −θX dt + σ dW. Uzoq vaqt o\'tgach sath N(0, σ²/(2θ)) bo\'yicha tebranadi (muvozanat). Sath ±1 dan oshsa, to\'lib ketish yoki kamayish yo\'qotishi (ehtimollik × 100) yuzaga keladi, nasos xarajati 10 × θ. Iste\'mol tebranishi σ (yashil) mijoz tomonidan, nasos kuchi θ (ko\'k) esa siz tomonidan belgilanadi.',
  controls:function(st){return grp('Bozor sharoiti · iste\'mol tebranishi σ','env',btns('s',[['0.5','Kam 0.5'],['1','O\'rtacha 1.0'],['1.5','Ko\'p 1.5']],st.s))+grp('Mening qarorim · Nasos kuchi','dec',rngi('th','Nasos kuchi θ:',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'Muvozanat standart og\'ishi σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'To\'lib ketish · yetishmaslik ehtimoli')+kpi('a',f2(r.pump,1),'Nasos xarajati 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'Umumiy xarajat (minimal '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Muvozanat suv sathi taqsimoti va ruxsat etilgan diapazon'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'Suv sathi (maqsad 0)',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'Ruxsat etilgan diapazon ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'Nasos kuchiga qarab umumiy xarajat'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'Nasos kuchi θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'Nasos xarajati va to\'lib ketish yo\'qotishi o\'zaro teng keladigan nuqtani topdingiz.':'Juda kuchsiz bo\'lsa to\'lib ketish, juda kuchli bo\'lsa nasos xarajati oshadi. Yashil nuqtani toping.'],
    ['asst','report','Muvozanat standart og\'ishi '+f2(r.sd,2)+', ortiqcha yoki yetishmaslik ehtimoli '+pct(r.p)+', umumiy xarajat '+f2(r.cost,1)+'dir.'],
    ['fly','magnify','Tebranish σ o‘zgarsa, optimal nasos kuchi ham o‘zgaradi. Bir marta sozlangan qiymatga ko‘r-ko‘rona ishonma.'],
    ['robo','calc',r.th>3?'Nasosni maksimal ishlatsangiz hech qachon to\'lib ketmaydi! Mukammal-ku!':'Nasos sust ishlatilsa, elektr tejaladi!']];},
  missions:[{t:'Optimal topish: tebranish o\'rtacha (σ = 1) bo\'lganda umumiy xarajat eng kam bo\'ladigan nasos kuchini toping (±0.2)',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'Tuzoqni kuzating: nasos kuchini 0.2 dan past qilib qo\'ying va to\'lib ketish/kamayish ehtimoli 50% dan oshishini ko\'ring',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'Shartni o\'zgartiring: tebranish σ ni kamida 2 marta o\'zgartirib, har biri uchun optimal nasos kuchini (±0.2) toping va optimal qiymat o\'zgarishini tekshiring',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Missiyalar</h3><ol class="missions"></ol><p class="note">O‘rganilgan joyni qayta ko‘rish → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">O‘tdi ✓</b> ':'<span class="note">Sinovda</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
