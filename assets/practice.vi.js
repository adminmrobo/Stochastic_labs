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
SC.coin={title:'Sân chơi tung xu',ch:'12_optional_stopping.html',chn:'Chương 12 Dừng có chọn lọc',
  st:{p:'0.5',k:10,N:30},
  intro:'Khách mang theo <b>số tiền ban đầu k</b> đến chơi trò tung đồng xu ±1 won. Trò chơi dừng khi đạt <b>mục tiêu N won</b> hoặc về 0 won (thời điểm dừng). Độ công bằng của đồng xu (xanh lá) do luật chơi quyết định, còn số tiền ban đầu và mục tiêu (xanh dương) là do bạn gợi ý cho khách.',
  controls:function(st){return grp('Môi trường thị trường · Xác suất mặt sấp của đồng xu','env',btns('p',[['0.5','Công bằng 0,50'],['0.48','Phí 0.48'],['0.45','Phí lớn 0.45']],st.p))+grp('Quyết định của tôi · Số tiền ban đầu và mục tiêu','dec',rngi('k','Số tiền ban đầu k (won):',1,19,1,st.k)+rngi('N','Mục tiêu N (won):',2,40,1,st.N));},
  calc:function(st){var p=+st.p,k=Math.min(st.k,st.N-1),P=ruinP(p,k,st.N);return {p:p,k:k,N:st.N,P:P,fin:st.N*P,gain:st.N*P-k,dur:ruinD(p,k,st.N),fair:Math.abs(p-0.5)<1e-9};},
  track:function(st,r,h){if(r.fair){h.Ns=h.Ns||{};h.Ns[r.k+'_'+r.N]=1;}},
  scores:function(r){return kpi(r.P>=0.5?'g':'a',pct(r.P),'Xác suất đạt mục tiêu')+kpi(Math.abs(r.fin-r.k)<0.01?'g':'r',f2(r.fin,2)+'won','Tiền trung bình khi kết thúc (bắt đầu '+r.k+'won)')+kpi(r.gain>-0.01?'g':'r',(r.gain>=0?'+':'')+f2(r.gain,2)+'won','Lãi lỗ trung bình')+kpi('a',f2(r.dur,0)+'ván','Độ dài trò chơi trung bình');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Xác suất đạt được theo mục tiêu');var P=plot(s,36,14,270,160,[2,40],[0,1],{xl:'Mục tiêu N',yl:'Xác suất đạt tới',xt:[10,20,30],yt:[0,0.5,1]}),xs=[],ys=[],y2=[];
    for(var N=r.k+1;N<=40;N++){xs.push(N);ys.push(ruinP(r.p,r.k,N));y2.push(r.k/N);}
    pline(s,P,function(i){return xs[i];},y2,{stroke:C.g,'stroke-dasharray':'5 4'});pline(s,P,function(i){return xs[i];},ys,{stroke:C.b,'stroke-width':2.2});E('circle',{cx:P.X(r.N),cy:P.Y(r.P),r:6,fill:C.r},s);
    tx(s,300,32,r.fair?'Đồng xu công bằng: đường xanh dương và đường chấm xanh lá (k/N) chồng khít lên nhau':'Xanh dương = đồng xu này · Đường chấm xanh lá = k/N',{'font-size':11,fill:C.mu,'text-anchor':'end'});
    var s2=svg(g2,320,210,'Ví dụ đường đi của trò chơi'),Q=plot(s2,36,14,270,160,[0,150],[0,r.N],{xl:'Số ván',yl:'Tiền',yt:[0,r.N]}),R=rng(7);
    for(var j=0;j<8;j++){var x=r.k,w=[x],t=0;while(x>0&&x<r.N&&t<150){x+=R()<r.p?1:-1;t++;w.push(x);}pline(s2,Q,function(i){return i;},w,{stroke:x>=r.N?C.g:x<=0?C.r:C.lt,'stroke-width':1.4});}},
  talk:function(r,st){return [['doc',r.fair?'judge':'think',r.fair?'Đây là đồng xu công bằng. Bất kể đặt mục tiêu thế nào, số tiền trung bình khi kết thúc vẫn bằng số tiền ban đầu (dừng có chọn lọc).':'Đây là đồng xu có phí. Ván càng dài (mục tiêu càng lớn) thì thiệt hại càng tích lũy.'],
    ['asst','report','Mục tiêu '+r.N+'Xác suất đạt won '+pct(r.P)+', lãi/lỗ trung bình '+f2(r.gain,2)+'won.'],
    ['fly','magnify',r.fair?'Dù xác suất thành công thấp, trung bình vẫn công bằng. Vì những thành công lớn hiếm hoi bù đắp cho những lần phá sản thường xuyên.':'Hãy xem đường xanh dương thấp hơn đường chấm k/N (xanh lá) bao nhiêu. Mục tiêu càng lớn thì khoảng cách càng rộng.'],
    ['robo','calc',r.P<0.3?'Nâng mục tiêu lên thì có thể kiếm được nhiều! …xác suất là '+pct(r.P)+'thôi.':'Xác suất thành công '+pct(r.P)+'! Thế này thì đáng thử rồi chứ?']];},
  missions:[{t:'Tìm tối ưu: với đồng xu công bằng và số tiền ban đầu 10 won, tìm mục tiêu N lớn nhất mà xác suất thành công từ 50% trở lên',chk:function(st,r){return r.fair&&r.k===10&&r.N===20;}},
    {t:'Quan sát bẫy: với đồng xu có phí, xem các mục tiêu mà xác suất thành công thấp hơn k/N của trường hợp công bằng hơn 5%p',chk:function(st,r){return !r.fair&&r.P<r.k/r.N-0.05;}},
    {t:'Đổi điều kiện: với đồng xu công bằng, thay đổi tổ hợp số tiền ban đầu và mục tiêu ít nhất 3 lần để kiểm tra xem “số tiền trung bình khi kết thúc = số tiền ban đầu” có được giữ nguyên không',chk:function(st,r,h){return r.fair&&Object.keys(h.Ns||{}).length>=3;}}]};

/* ② 주식 거래소 — 08~09장 이토 공식·기하 브라운 운동 */
function stockCalc(mu,sg,T){var g=mu-sg*sg/2;return {mean:100*Math.exp(mu*T),med:100*Math.exp(g*T),loss:Phi(-g*Math.sqrt(T)/sg),var5:100*Math.exp(g*T-1.645*sg*Math.sqrt(T)),g:g};}
SC.stock={title:'Sàn giao dịch chứng khoán',ch:'09_sde.html',chn:'Chương 09 Phương trình vi phân ngẫu nhiên',
  st:{mu:'0.08',s:0.2,T:5},
  intro:'Khách hàng muốn đầu tư 1 triệu won vào cổ phiếu và quyết định <b>thời gian nắm giữ</b>. Giả sử giá cổ phiếu tuân theo dS = μS dt + σS dW (chuyển động Brown hình học). Lợi suất kỳ vọng μ (xanh lá) do thị trường quyết định, còn độ biến động σ (lựa chọn cổ phiếu) và thời gian nắm giữ T (xanh dương) do bạn quyết định.',
  controls:function(st){return grp('Môi trường thị trường · Lợi suất kỳ vọng hằng năm μ','env',btns('mu',[['0.02','2%'],['0.08','8%']],st.mu))+grp('Quyết định của tôi · Độ biến động cổ phiếu và thời gian nắm giữ','dec',rngi('s','Độ biến động σ:',0.05,0.6,0.05,st.s)+rngi('T','Thời gian nắm giữ T (năm):',1,20,1,st.T));},
  calc:function(st){var mu=+st.mu,r=stockCalc(mu,st.s,st.T);r.mu=mu;r.s=st.s;r.T=st.T;return r;},
  track:function(st,r,h){var k=r.mu+'_'+r.T;h.sg=h.sg||{};h.sg[k]=h.sg[k]||{};h.sg[k][f2(r.s)]=1;},
  scores:function(r){return kpi('g',f2(r.mean,1)+' vạn','Kết quả trung bình 100e^(μT)')+kpi(r.med>=100?'g':'r',f2(r.med,1)+' vạn','Giá trị ở giữa 100e^((μ − σ²/2)T)')+kpi(r.loss<0.2?'g':'r',pct(r.loss),'Xác suất mất vốn gốc')+kpi('a',f2(r.var5,1)+' vạn','Ngưỡng 5% phía xấu');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Phân bố kết quả khi kết thúc thời gian nắm giữ');var hi=Math.max(250,r.mean*1.8),P=plot(s,36,14,270,160,[0,hi],[0,1],{xl:'Kết quả (vạn won)',xt:[0,100,Math.round(hi/2/50)*50]}),xs=[],ys=[],m=Math.log(100)+r.g*r.T,v=r.s*r.s*r.T,mx=0;
    for(var x=1;x<=hi;x+=hi/200){var d=Math.exp(-(Math.log(x)-m)*(Math.log(x)-m)/(2*v))/(x*Math.sqrt(2*Math.PI*v));xs.push(x);ys.push(d);if(d>mx)mx=d;}
    pline(s,P,function(i){return xs[i];},ys.map(function(d){return d/mx*0.95;}),{stroke:C.acc,'stroke-width':2});
    [[100,C.k,'Vốn gốc'],[r.med,C.b,'ở giữa'],[r.mean,C.g,'Trung bình']].forEach(function(a,i){if(a[0]>hi)return;E('line',{x1:P.X(a[0]),x2:P.X(a[0]),y1:14,y2:174,stroke:a[1],'stroke-dasharray':i?'5 4':'2 2','stroke-width':1.6},s);tx(s,P.X(a[0])+3,26+i*14,a[2],{'font-size':11,fill:a[1]});});
    var s2=svg(g2,320,210,'Xác suất thua lỗ theo thời gian nắm giữ'),Q=plot(s2,36,14,270,160,[1,20],[0,0.6],{xl:'Thời gian nắm giữ (năm)',yl:'Xác suất thua lỗ',xt:[1,5,10,15,20],yt:[0,0.2,0.4]}),X=[],Y=[];
    for(var T=1;T<=20;T++){X.push(T);Y.push(stockCalc(r.mu,r.s,T).loss);}
    E('line',{x1:Q.X(1),x2:Q.X(20),y1:Q.Y(0.2),y2:Q.Y(0.2),stroke:C.g,'stroke-dasharray':'5 4'},s2);pline(s2,Q,function(i){return X[i];},Y,{stroke:C.r,'stroke-width':2.2});E('circle',{cx:Q.X(r.T),cy:Q.Y(Math.min(r.loss,0.6)),r:6,fill:C.b},s2);},
  talk:function(r){return [['doc',r.g>0?'judge':'think',r.g>0?'Tốc độ tăng trưởng của giá trị ở giữa μ − σ²/2 = '+f2(r.g,3)+' > 0, nên giữ càng lâu thì xác suất thua lỗ càng giảm.':'μ − σ²/2 = '+f2(r.g,3)+' < 0. Trung bình có thể tăng, nhưng phần lớn khách hàng vẫn thua lỗ (phần thêm của Chương 08).'],
    ['asst','report','Trung bình '+f2(r.mean,1)+' vạn, ở giữa '+f2(r.med,1)+'vạn, xác suất thua lỗ '+pct(r.loss)+'là.'],
    ['fly','magnify','Sự khác biệt giữa trung bình và giá trị giữa là do phần thêm σ²/2 của công thức Itô. Khi tăng độ biến động thì khoảng cách này càng lớn.'],
    ['robo','coin',r.mean>130?'Trung bình '+f2(r.mean,0)+'Được một vạn thì phát tài rồi! Ai cũng kiếm được như vậy!':'Trung bình lớn hơn vốn gốc nên chắc chắn có lợi!']];},
  missions:[{t:'Tìm tối ưu: với μ = 8%, σ = 0.2, tìm thời gian nắm giữ ngắn nhất để xác suất mất vốn gốc xuống dưới 20%',chk:function(st,r){return Math.abs(r.mu-0.08)<1e-9&&Math.abs(r.s-0.2)<1e-9&&r.T===8;}},
    {t:'Quan sát bẫy: tạo trường hợp kết quả trung bình lớn hơn vốn gốc nhưng giá trị giữa lại nhỏ hơn vốn gốc (μ < σ²/2)',chk:function(st,r){return r.mean>100&&r.med<100;}},
    {t:'Đổi điều kiện: giữ nguyên μ và thời gian nắm giữ, thay đổi độ biến động ít nhất 3 lần để kiểm tra xem kết quả trung bình có giữ nguyên không',chk:function(st,r,h){var k=r.mu+'_'+r.T;return h.sg&&h.sg[k]&&Object.keys(h.sg[k]).length>=3;}}]};

/* ③ 잉크 공장 — 10장 포커-플랑크 */
function sensor(b,s,t){return npdf(5,b*t,s*s*t);}
function bestT(b,s){var bt=0.5,bv=-1;for(var t=0.5;t<=10.0001;t+=0.05){var v=sensor(b,s,t);if(v>bv){bv=v;bt=t;}}return bt;}
SC.ink={title:'Nhà máy mực',ch:'10_fokker_planck.html',chn:'Chương 10 Phương trình Fokker-Planck',
  st:{b:'0.5',s:1,t:3},
  intro:'Nhỏ một giọt mực tại vị trí 0m của kênh và đo nồng độ bằng <b>cảm biến ở vị trí 5m</b>. Dòng chảy b (xanh lá) do kênh quyết định, còn cường độ khuấy σ và thời điểm đo t (xanh dương) do bạn chọn. Đám mực lan ra theo N(b·t, σ²·t).',
  controls:function(st){return grp('Môi trường thị trường · Dòng chảy b (m/phút)','env',btns('b',[['0','Dừng 0'],['0.5','0.5'],['1','1.0']],st.b))+grp('Quyết định của tôi · Khuấy và thời điểm đo','dec',rngi('s','Độ khuấy σ:',0.2,2,0.1,st.s)+rngi('t','Thời điểm đo t (phút):',0.5,10,0.5,st.t));},
  calc:function(st){var b=+st.b,s=st.s,t=st.t;return {b:b,s:s,t:t,c:sensor(b,s,t),peak:npdf(b*t,b*t,s*s*t),peak0:npdf(0,0,s*s*0.5),mid:b*t,best:bestT(b,s)};},
  track:function(st,r,h){var k=r.b+'_'+r.t;h.ss=h.ss||{};h.ss[k]=h.ss[k]||{};h.ss[k][f2(r.s,1)]=1;},
  scores:function(r){return kpi(Math.abs(r.t-r.best)<=0.5?'g':'a',f2(r.c,3),'Mật độ nồng độ tại cảm biến (5m)')+kpi('b',f2(r.mid,1)+'m','Tâm đám mây b × t')+kpi('a',f2(r.peak,3),'Chiều cao đỉnh')+kpi('g','1.00','Diện tích dưới đường cong (toàn bộ mực)');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Đường nồng độ mực và cảm biến'),P=plot(s,36,14,270,160,[-6,14],[0,1.2],{xl:'Vị trí (m)',xt:[-5,0,5,10]}),X=[],Y=[];
    for(var x=-6;x<=14;x+=0.05){X.push(x);Y.push(Math.min(npdf(x,r.mid,r.s*r.s*r.t),1.2));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    E('line',{x1:P.X(5),x2:P.X(5),y1:14,y2:174,stroke:C.r,'stroke-width':2,'stroke-dasharray':'5 4'},s);tx(s,P.X(5)+4,28,'Cảm biến',{'font-size':11,fill:C.r});
    var s2=svg(g2,320,210,'Nồng độ tại cảm biến theo thời điểm đo'),Q=plot(s2,36,14,270,160,[0.5,10],[0,0.45],{xl:'Thời điểm đo (phút)',xt:[1,5,10]}),T=[],V=[];
    for(var t=0.5;t<=10.0001;t+=0.1){T.push(t);V.push(Math.min(sensor(r.b,r.s,t),0.45));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(sensor(r.b,r.s,r.best),0.45)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.t),cy:Q.Y(Math.min(r.c,0.45)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.t-r.best)<=0.5?'judge':'think',Math.abs(r.t-r.best)<=0.5?'Đã chỉnh về thời điểm nồng độ tại cảm biến cao nhất. Đây là khoảnh khắc đám mây đi qua cảm biến.':'Đám mây chưa đến hoặc đã đi qua. Hãy tìm chấm xanh lá (lúc đậm nhất).'],
    ['asst','report','Tâm đám mây '+f2(r.mid,1)+'m, chiều cao đỉnh '+f2(r.peak,3)+', nồng độ cảm biến '+f2(r.c,3)+'là.'],
    ['fly','point','Dù đỉnh thấp xuống, diện tích vẫn là 1. Mực không biến mất mà chỉ lan rộng ra.'],
    ['robo','chart',r.b===0?'Nếu không có dòng chảy, mực sẽ không bao giờ tới được cảm biến!':'Khuấy mạnh hơn thì sẽ đến nhanh hơn chứ!']];},
  missions:[{t:'Tìm tối ưu: với dòng chảy 0.5 và khuấy σ = 1, tìm thời điểm đo mà nồng độ tại cảm biến cao nhất (±0.5 phút)',chk:function(st,r){return r.b===0.5&&Math.abs(r.s-1)<1e-9&&Math.abs(r.t-r.best)<=0.5;}},
    {t:'Quan sát bẫy: với dòng chảy 0, đặt thời điểm đo từ 8 phút trở lên, và xem dù đỉnh giảm xuống dưới 1/4 so với ban đầu (0.5 phút) thì diện tích vẫn là 1',chk:function(st,r){return r.b===0&&r.t>=8&&r.peak<r.peak0/4;}},
    {t:'Đổi điều kiện: giữ nguyên dòng chảy và thời điểm đo, thay đổi cường độ khuấy ít nhất 3 lần để kiểm tra xem tâm đám mây (b × t) có giữ nguyên không',chk:function(st,r,h){var k=r.b+'_'+r.t;return h.ss&&h.ss[k]&&Object.keys(h.ss[k]).length>=3;}}]};

/* ④ 정수기 관리소 — 09~10장 평균 회귀와 정상 분포 */
function waterCalc(s,th){var sd=s/Math.sqrt(2*th),p=2*(1-Phi(1/sd)),pump=10*th,loss=100*p;return {sd:sd,p:p,pump:pump,loss:loss,cost:pump+loss};}
function bestTh(s){var bt=0.1,bc=1e9;for(var th=0.1;th<=5.0001;th+=0.05){var c=waterCalc(s,th).cost;if(c<bc){bc=c;bt=th;}}return bt;}
SC.water={title:'Trạm quản lý máy lọc nước',ch:'10_fokker_planck.html',chn:'Chương 10 Fokker-Planck (phân phối cân bằng)',
  st:{s:'1',th:1},
  intro:'Nếu mực nước trong bình lọc nước lệch khỏi mục tiêu, bơm sẽ kéo nó trở lại với cường độ θ: dX = −θX dt + σ dW. Sau một thời gian dài, mực nước dao động theo N(0, σ²/(2θ)) (cân bằng). Nếu mực nước vượt quá ±1 thì xảy ra thiệt hại tràn·thiếu (xác suất × 100), và chi phí bơm là 10 × θ. Dao động lượng dùng σ (xanh lá) do khách quyết định, còn cường độ bơm θ (xanh dương) do bạn chọn.',
  controls:function(st){return grp('Môi trường thị trường · Dao động lượng dùng σ','env',btns('s',[['0.5','Ít 0.5'],['1','Trung bình 1.0'],['1.5','Nhiều 1.5']],st.s))+grp('Quyết định của tôi · Cường độ bơm','dec',rngi('th','Cường độ bơm θ:',0.1,5,0.05,st.th));},
  calc:function(st){var s=+st.s,r=waterCalc(s,st.th);r.s=s;r.th=st.th;r.best=bestTh(s);r.bestc=waterCalc(s,r.best).cost;return r;},
  track:function(st,r,h){if(Math.abs(r.th-r.best)<=0.2){h.opt=h.opt||{};h.opt[r.s]=1;}},
  scores:function(r){return kpi('b',f2(r.sd,2),'Độ lệch chuẩn cân bằng σ/√(2θ)')+kpi(r.p<0.1?'g':'r',pct(r.p),'Xác suất tràn·thiếu')+kpi('a',f2(r.pump,1),'Chi phí bơm 10θ')+kpi(Math.abs(r.th-r.best)<=0.2?'g':'a',f2(r.cost,1),'Tổng chi phí (tối thiểu '+f2(r.bestc,1)+')');},
  graphs:function(r,st,g1,g2){var s=svg(g1,320,210,'Phân bố mực nước cân bằng và phạm vi cho phép'),P=plot(s,36,14,270,160,[-4,4],[0,1.3],{xl:'Mực nước (mục tiêu 0)',xt:[-3,-1,0,1,3]}),X=[],Y=[];
    E('rect',{x:P.X(-1),y:14,width:P.X(1)-P.X(-1),height:160,fill:'rgba(19,115,58,.08)'},s);
    for(var x=-4;x<=4;x+=0.04){X.push(x);Y.push(Math.min(npdf(x,0,r.sd*r.sd),1.3));}pline(s,P,function(i){return X[i];},Y,{stroke:C.acc,'stroke-width':2.2});
    tx(s,P.X(0),30,'Phạm vi cho phép ±1',{'font-size':11,fill:C.g,'text-anchor':'middle'});
    var s2=svg(g2,320,210,'Tổng chi phí theo cường độ bơm'),Q=plot(s2,36,14,270,160,[0.1,5],[0,80],{xl:'Cường độ bơm θ',xt:[1,2,3,4,5],yt:[0,40,80]}),T=[],V=[];
    for(var th=0.1;th<=5.0001;th+=0.05){T.push(th);V.push(Math.min(waterCalc(r.s,th).cost,80));}pline(s2,Q,function(i){return T[i];},V,{stroke:C.b,'stroke-width':2.2});
    E('circle',{cx:Q.X(r.best),cy:Q.Y(Math.min(r.bestc,80)),r:5,fill:C.g},s2);E('circle',{cx:Q.X(r.th),cy:Q.Y(Math.min(r.cost,80)),r:6,fill:C.r},s2);},
  talk:function(r){return [['doc',Math.abs(r.th-r.best)<=0.2?'judge':'think',Math.abs(r.th-r.best)<=0.2?'Đã tìm được điểm mà chi phí bơm và thiệt hại tràn cân bằng nhau.':'Nếu quá yếu thì tràn, nếu quá mạnh thì chi phí bơm tăng cao. Hãy tìm chấm xanh lá.'],
    ['asst','report','Độ lệch chuẩn cân bằng '+f2(r.sd,2)+', xác suất tràn·thiếu '+pct(r.p)+', tổng chi phí '+f2(r.cost,1)+'là.'],
    ['fly','magnify','Khi σ của độ dao động thay đổi, cường độ bơm tối ưu cũng thay đổi theo. Đừng tin tuyệt đối vào giá trị đã điều chỉnh một lần.'],
    ['robo','calc',r.th>3?'Bơm chạy hết công suất thì không bao giờ tràn! Hoàn hảo đúng không!':'Bơm chạy yếu để tiết kiệm điện!']];},
  missions:[{t:'Tìm tối ưu: với dao động trung bình (σ = 1), tìm cường độ bơm có tổng chi phí thấp nhất (±0.2)',chk:function(st,r){return r.s===1&&Math.abs(r.th-r.best)<=0.2;}},
    {t:'Quan sát bẫy: đặt cường độ bơm từ 0.2 trở xuống và xem xác suất tràn·thiếu vượt 50%',chk:function(st,r){return r.th<=0.2001&&r.p>0.5;}},
    {t:'Đổi điều kiện: thay đổi dao động σ ít nhất 2 lần, tìm cường độ bơm tối ưu (±0.2) cho từng trường hợp, rồi xác nhận giá trị tối ưu thay đổi',chk:function(st,r,h){return h.opt&&Object.keys(h.opt).length>=2;}}]};

var ORDER=['coin','stock','ink','water'],cur=null,touched={},done={},hist={};
var tabs=H('div','ctrl',null,root);tabs.setAttribute('role','tablist');
ORDER.forEach(function(k){var b=H('button','bt',SC[k].title,tabs);b.type='button';b.setAttribute('role','tab');b.dataset.t=k;b.onclick=function(){open(k);};});
var body=H('div',null,null,root);
function open(k){cur=k;[].forEach.call(tabs.children,function(b){b.setAttribute('aria-pressed',b.dataset.t===k);b.setAttribute('aria-selected',b.dataset.t===k);});
  try{history.replaceState(null,'','#'+k);}catch(e){}
  var S=SC[k];body.innerHTML='<h2>'+S.title+'</h2><div class="sitbox">'+S.intro+'</div><div class="simgrid"><div class="simctl">'+S.controls(S.st)+'</div><div class="simout"><div class="kpis"></div><div class="graphs"><div class="g1"></div><div class="g2"></div></div></div></div><div class="talkbox"></div><h3>Nhiệm vụ</h3><ol class="missions"></ol><p class="note">Xem lại phần đã học → <a href="../'+S.ch+'">'+S.chn+'</a></p>';
  [].forEach.call(body.querySelectorAll('[data-k] button'),function(b){b.onclick=function(){var key=b.parentNode.dataset.k;S.st[key]=b.dataset.v;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b);});touched[k]=1;update();};});
  [].forEach.call(body.querySelectorAll('input[data-k]'),function(r){r.oninput=function(){S.st[r.dataset.k]=+r.value;touched[k]=1;update();};});
  update();}
function update(){var S=SC[cur],st=S.st,r=S.calc(st);hist[cur]=hist[cur]||{};if(touched[cur]&&S.track)S.track(st,r,hist[cur]);
  [].forEach.call(body.querySelectorAll('.val[data-v]'),function(v){v.textContent=st[v.dataset.v];});
  body.querySelector('.kpis').innerHTML=S.scores(r,st);var g1=body.querySelector('.g1'),g2=body.querySelector('.g2');g1.innerHTML='';g2.innerHTML='';S.graphs(r,st,g1,g2);
  body.querySelector('.talkbox').innerHTML=S.talk(r,st).map(function(t){return sayH(t[0],t[1],t[2]);}).join('');Cast.fill(body);
  done[cur]=done[cur]||{};var ml=body.querySelector('.missions');ml.innerHTML='';
  S.missions.forEach(function(m,i){var ok=touched[cur]&&m.chk(st,r,hist[cur]);if(ok)done[cur][i]=1;var li=document.createElement('li');li.innerHTML=(done[cur][i]?'<b style="color:var(--gfp)">Đạt ✓</b> ':'<span class="note">Đang thử thách</span> ')+m.t;ml.appendChild(li);});}
window.PRACTICE={open:open,set:function(k,st){if(cur!==k)open(k);Object.assign(SC[k].st,st);touched[k]=1;update();return SC[k].missions.map(function(m,i){return !!done[k][i];});},status:function(k){return SC[k].missions.map(function(m,i){return !!(done[k]||{})[i];});},calc:function(k){return SC[k].calc(SC[k].st);}};
var h=(location.hash||'').slice(1);open(SC[h]?h:'coin');
})();
