/* 六年級下學期 數學（108 課綱，單元參考康軒六下）：分數與小數的計算、速率、怎樣解題、柱體的體積與表面積、正比、圓形圖、基準量與比較量、用文字符號列式 */
GQ_ADD(6, "下", H=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const D=(n,p)=>{ const s=String(n).padStart(p+1,"0"), i=s.slice(0,s.length-p), f=s.slice(s.length-p).replace(/0+$/,""); return f?`${i}.${f}`:i; };
 const F=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; if(n%d===0) return `${n/d}`; const w=Math.floor(n/d), r=n%d; return w?`${w} 又 ${H.fr(r,d)}`:H.fr(r,d); };
 return [
 {id:"g6b_mix", nm:"分數與小數的計算", tag:"四則混合、先乘除後加減", gen(){ const k=H.rnd(0,2);
   if(k===0){ const b=H.pick([2,4,5]), a=H.rnd(1,b-1), c=H.rnd(1,9), v=F(10*a+b*c,10*b); return {text:`${H.fr(a,b)} + ${D(c,1)} = ?（用分數回答）`, ans:v, opts:H.opts(v,[F(a+c,b+10), F(10*a+b*c+10,10*b), F(10*a+b*c,10*b+10), F(a*c+1,10*b), F(10*a+b*c+5,10*b)]), hint:`把 ${D(c,1)} 化成 ${H.fr(c,10)}，通分後相加：${H.fr(10*a,10*b)} + ${H.fr(b*c,10*b)} = ${H.fr(10*a+b*c,10*b)}${v!==H.fr(10*a+b*c,10*b)?` = ${v}`:""}。`}; }
   if(k===1){ const d=H.rnd(2,6), c=H.rnd(1,d-1), b=d*H.rnd(2,8), a=H.rnd(2,30), v=a+b*c/d; return {text:`${a} + ${b} × ${H.fr(c,d)} = ?`, ans:v, opts:H.opts(v,[F((a+b)*c,d), a+b, v+c, v+d, v-1]), hint:`先乘後加：${b} × ${H.fr(c,d)} = ${b*c/d}，再加 ${a}：${a} + ${b*c/d} = ${v}。`}; }
   const m=H.rnd(2,9), x=H.rnd(11,59), y=H.rnd(1,x*m-1), v=x*m-y; return {text:`${D(x,1)} × ${m} − ${D(y,1)} = ?`, ans:D(v,1), opts:H.opts(D(v,1),[D(x*m+y,1), D(v+10,1), D(v,2), D(x*(m)-y+1,1), D(v+20,1)]), hint:`先乘：${D(x,1)} × ${m} = ${D(x*m,1)}，再減：${D(x*m,1)} − ${D(y,1)} = ${D(v,1)}。`}; }},
 {id:"g6b_speed", nm:"速率", tag:"距離＝速率×時間", gen(){ const k=H.rnd(0,3);
   if(k===0){ const s=H.rnd(3,90), t=H.rnd(2,6), d=s*t; return {text:`汽車 ${t} 小時走了 ${d} 公里，平均時速是多少公里？`, ans:`時速 ${s} 公里`, opts:H.opts(`時速 ${s} 公里`,[`時速 ${d*t} 公里`,`時速 ${s+t} 公里`,`時速 ${s*2} 公里`,`時速 ${s+1} 公里`]), hint:`速率 = 距離 ÷ 時間 = ${d} ÷ ${t} = ${s}（公里／小時）。`}; }
   if(k===1){ const s=H.rnd(3,90), t=H.rnd(2,6), d=s*t; return {text:`腳踏車以時速 ${s} 公里騎了 ${t} 小時，一共騎了幾公里？`, ans:`${d} 公里`, opts:H.opts(`${d} 公里`,[`${s+t} 公里`,`${d+s} 公里`,`${d-s} 公里`,`${d*2} 公里`]), hint:`距離 = 速率 × 時間 = ${s} × ${t} = ${d}（公里）。`}; }
   if(k===2){ const s=H.rnd(40,90), t=H.rnd(2,6), d=s*t; return {text:`火車時速 ${s} 公里，要走 ${d} 公里，需要幾小時？`, ans:`${t} 小時`, opts:H.opts(`${t} 小時`,[`${t+1} 小時`,`${t+2} 小時`,`${t-1} 小時`,`${t*2} 小時`]), hint:`時間 = 距離 ÷ 速率 = ${d} ÷ ${s} = ${t}（小時）。`}; }
   const s=3*H.rnd(2,30), v=s*50/3; return {text:`時速 ${s} 公里，等於分速幾公尺？`, ans:`分速 ${v} 公尺`, opts:H.opts(`分速 ${v} 公尺`,[`分速 ${s*1000} 公尺`,`分速 ${s*60} 公尺`,`分速 ${v*10} 公尺`,`分速 ${v+50} 公尺`]), hint:`${s} 公里 = ${s*1000} 公尺，1 小時 = 60 分：${s*1000} ÷ 60 = ${v}（公尺／分）。`}; }},
 {id:"g6b_solve", nm:"怎樣解題", tag:"雞兔同籠、植樹、找規律", gen(){ const k=H.rnd(0,2);
   if(k===0){ const r=H.rnd(1,12), c=H.rnd(1,15), h=r+c, L=2*c+4*r; return {text:`籠子裡有雞和兔子共 ${h} 隻，腳一共 ${L} 隻。兔子有幾隻？`, ans:`${r} 隻`, opts:H.opts(`${r} 隻`,[`${c} 隻`===`${r} 隻`?`${r+3} 隻`:`${c} 隻`,`${r+1} 隻`,`${r+2} 隻`,`${L-h} 隻`]), hint:`假設全部是雞，腳有 ${h} × 2 = ${2*h} 隻，少了 ${L-2*h} 隻；每把一隻雞換成兔子多 2 隻腳：${L-2*h} ÷ 2 = ${r}（隻）。`}; }
   if(k===1){ const g=H.pick([2,3,4,5,10]), n=H.rnd(4,20), L=g*n; return {text:`一條路長 ${L} 公尺，從頭到尾每隔 ${g} 公尺種一棵樹，兩端都要種，一共種幾棵？`, ans:`${n+1} 棵`, opts:H.opts(`${n+1} 棵`,[`${n} 棵`,`${n+2} 棵`,`${n-1} 棵`,`${L} 棵`]), hint:`${L} ÷ ${g} = ${n} 個間隔，兩端都種要再加 1：${n} + 1 = ${n+1}（棵）。`}; }
   const a=H.rnd(1,20), d=H.rnd(2,9), s=[a,a+d,a+2*d,a+3*d], v=a+4*d; return {text:`找規律：${s.join("、")}、□，□ 是多少？`, ans:v, opts:H.opts(v,[v+d, v+1, v-1, a+3*d+1, v+2]), hint:`每次多 ${d}：${a+3*d} + ${d} = ${v}。`}; }},
 {id:"g6b_prism", nm:"柱體的體積與表面積", tag:"底面積×高", gen(){ const k=H.rnd(0,3);
   if(k===0){ const b=H.rnd(2,10)*2, h=H.rnd(2,9), Hh=H.rnd(3,12), v=b*h/2*Hh; return {text:`三角柱的底面是三角形（底 ${b} 公分、高 ${h} 公分），柱高 ${Hh} 公分，體積是多少？`, ans:`${v} 立方公分`, opts:H.opts(`${v} 立方公分`,[`${b*h*Hh} 立方公分`,`${b*h/2+Hh} 立方公分`,`${b*h/2} 立方公分`,`${v+Hh} 立方公分`]), hint:`底面積 = ${b} × ${h} ÷ 2 = ${b*h/2}，體積 = 底面積 × 高 = ${b*h/2} × ${Hh} = ${v}（立方公分）。`}; }
   if(k===1){ const r=H.rnd(1,6), h=H.rnd(2,10), v=`${D(314*r*r*h,2)} 立方公分`; return {text:`圓柱的底面半徑 ${r} 公分、高 ${h} 公分，體積是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(628*r*h,2)} 立方公分`,`${D(314*r*h,2)} 立方公分`,`${D(1256*r*r*h,2)} 立方公分`,`${D(314*r*r*h+314,2)} 立方公分`]), hint:`底面積 = ${r} × ${r} × 3.14 = ${D(314*r*r,2)}，體積 = ${D(314*r*r,2)} × ${h} = ${D(314*r*r*h,2)}（立方公分）。`}; }
   if(k===2){ const l=H.rnd(3,12), w=H.rnd(2,9), h=H.rnd(2,9), S=2*(l*w+w*h+l*h); return {text:`長方體長 ${l} 公分、寬 ${w} 公分、高 ${h} 公分，表面積是多少？`, ans:`${S} 平方公分`, opts:H.opts(`${S} 平方公分`,[`${l*w*h} 平方公分`===`${S} 平方公分`?`${S+l*w} 平方公分`:`${l*w*h} 平方公分`,`${S/2} 平方公分`,`${S+l*w} 平方公分`,`${S-w*h} 平方公分`,`${S+2} 平方公分`]), hint:`6 個面兩兩一樣：2 × (${l}×${w} + ${w}×${h} + ${l}×${h}) = 2 × ${S/2} = ${S}（平方公分）。`}; }
   const a=H.rnd(2,12), S=6*a*a; return {text:`正方體每邊 ${a} 公分，表面積是多少？`, ans:`${S} 平方公分`, opts:H.opts(`${S} 平方公分`,[`${a*a*a} 平方公分`,`${4*a*a} 平方公分`,`${6*a} 平方公分`,`${S+a} 平方公分`]), hint:`6 個一樣大的正方形：${a} × ${a} × 6 = ${S}（平方公分）。`}; }},
 {id:"g6b_prop", nm:"正比", tag:"一個變、另一個跟著同倍變", gen(){ const k=H.rnd(0,2);
   if(k===0){ const m=H.rnd(2,15), a=H.rnd(2,9), c=H.rnd(2,12), v=c*m; return {text:`y 和 x 成正比。x = ${a} 時 y = ${a*m}，那麼 x = ${c} 時 y = ?`, ans:v, opts:H.opts(v,[v+m, c+m, a*m+c, v-1, v+1]), hint:`y 一直是 x 的 ${a*m} ÷ ${a} = ${m} 倍，所以 y = ${c} × ${m} = ${v}。`}; }
   if(k===1){ const A=["正方形的邊長和周長","買同一種筆，枝數和總價","速度固定時，走的時間和距離","每盒 6 顆蛋，盒數和蛋的總數"], B=["正方形的邊長和面積","一個人的年齡和身高","總路程固定，速度和時間","長方形周長固定，長和寬","一天中的時刻和氣溫"], v=H.pick(A); return {text:`下面哪一組是「正比」的關係？`, ans:v, opts:H.opts(v,H.shuffle(B)), hint:`正比：一個量變成 2 倍、3 倍，另一個量也跟著變成 2 倍、3 倍。「${v}」就是這樣。`}; }
   const f=H.rnd(2,5), e=H.rnd(1,4), m=H.rnd(2,6); return {text:`做鬆餅時，${f} 杯麵粉要配 ${e} 顆蛋。用 ${f*m} 杯麵粉，要幾顆蛋？`, ans:`${e*m} 顆`, opts:H.opts(`${e*m} 顆`,[`${e+m} 顆`,`${e*m+1} 顆`,`${f*m-f+e} 顆`===`${e*m} 顆`?`${e*m+2} 顆`:`${f*m-f+e} 顆`,`${e*m+e} 顆`,`${e*m+3} 顆`,`${e*m+4} 顆`]), hint:`麵粉變成 ${m} 倍（${f} → ${f*m}），蛋也變 ${m} 倍：${e} × ${m} = ${e*m}（顆）。`}; }},
 {id:"g6b_pie", nm:"圓形圖與百分率", tag:"百分率、圓心角", gen(){ const k=H.rnd(0,2);
   if(k===0){ const N=H.pick([20,25,40,50]), ps=[10,20,25,30,40,50,60,75,80].filter(p=>N*p%100===0), p=H.pick(ps.length?ps:[20]), v=N*p/100; return {text:`全班 ${N} 人，喜歡打躲避球的占 ${p}%，有幾人？`, ans:`${v} 人`, opts:H.opts(`${v} 人`,[`${p} 人`===`${v} 人`?`${v+2} 人`:`${p} 人`,`${N-v} 人`===`${v} 人`?`${v+3} 人`:`${N-v} 人`,`${v+1} 人`,`${v*2} 人`]), hint:`${N} × ${p}% = ${N} × ${p} ÷ 100 = ${v}（人）。`}; }
   const p=5*H.rnd(1,18), a=18*p/5;
   if(k===1) return {text:`畫圓形圖時，占全部 ${p}% 的部分，扇形的圓心角是幾度？`, ans:`${a} 度`, opts:H.opts(`${a} 度`,[`${p} 度`,`${a+18} 度`,`${a*2} 度`,`${360-a} 度`===`${a} 度`?`${a+36} 度`:`${360-a} 度`]), hint:`整個圓是 360 度：360 × ${p}% = ${a}（度）。`};
   return {text:`圓形圖中，某個扇形的圓心角是 ${a} 度，它占全部的百分之幾？`, ans:`${p}%`, opts:H.opts(`${p}%`,[`${a}%`===`${p}%`?`${p+10}%`:`${a}%`,`${p+5}%`,`${p+10}%`,`${100-p}%`===`${p}%`?`${p+15}%`:`${100-p}%`]), hint:`${a} ÷ 360 = ${p} ÷ 100，也就是 ${p}%。`}; }},
 {id:"g6b_base", nm:"基準量與比較量", tag:"打折、增加百分之幾", gen(){ const k=H.rnd(0,2);
   if(k===0){ const P=10*H.rnd(5,60), z=H.rnd(5,9), v=P*z/10; return {text:`一件衣服原價 ${P} 元，打 ${z} 折，要付幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,[`${P-v} 元`,`${P-z} 元`,`${v+10} 元`,`${P*z} 元`]), hint:`打 ${z} 折是原價的 ${D(z,1)}：${P} × ${D(z,1)} = ${v}（元）。`}; }
   if(k===1){ const q=H.rnd(3,8), p=H.rnd(1,q-1), m=H.rnd(5,30), S=q*m, a=p*m; return {text:`小明有 ${a} 元，是姐姐的 ${H.fr(p,q)}。姐姐有幾元？`, ans:`${S} 元`, opts:H.opts(`${S} 元`,[`${a*q} 元`===`${S} 元`?`${S+2*m} 元`:`${a*q} 元`,`${S+m} 元`,`${S-m} 元`,`${a+S} 元`]), hint:`姐姐是基準量：${a} ÷ ${H.fr(p,q)} = ${a} × ${H.fr(q,p)} = ${S}（元）。`}; }
   const A=100*H.pick([2,3,4,5,8,10,12]), p=H.pick([5,10,15,20,25,50]), inc=A*p/100, v=A+inc; return {text:`去年參加園遊會的有 ${A} 人，今年增加了 ${p}%，今年有幾人？`, ans:`${v} 人`, opts:H.opts(`${v} 人`,[`${inc} 人`,`${A-inc} 人`,`${A+p} 人`,`${v+inc} 人`]), hint:`增加 ${A} × ${p}% = ${inc} 人，今年 ${A} + ${inc} = ${v}（人）。`}; }},
 {id:"g6b_alg", nm:"用文字符號列式", tag:"含 x 的式子", gen(){ const k=H.rnd(0,2);
   if(k===0){ const a=H.rnd(2,9), v=`${a} × x 元`; return {text:`一枝鉛筆 x 元，買 ${a} 枝要付幾元？`, ans:v, opts:H.opts(v,[`x + ${a} 元`,`x ÷ ${a} 元`,`${a} ÷ x 元`,`x × x 元`]), hint:`每枝 x 元，${a} 枝就是 ${a} 個 x：${a} × x 元。`}; }
   if(k===1){ const m=H.rnd(2,9), a=H.rnd(2,12), b=H.rnd(1,20), v=m*a+b; return {text:`當 x = ${a} 時，${m} × x + ${b} 是多少？`, ans:v, opts:H.opts(v,[m*(a+b), m+a+b, v+m, v-1, v+1]), hint:`把 x 換成 ${a}：${m} × ${a} + ${b} = ${m*a} + ${b} = ${v}。`}; }
   const m=H.rnd(2,9), x=H.rnd(2,15), b=H.rnd(1,30), c=m*x+b; return {text:`一個數 x 的 ${m} 倍再加 ${b}，等於 ${c}。x 是多少？`, ans:x, opts:H.opts(x,[c-b, x+1, x*2, x+m, x+2, x+3]), hint:`${m} × x + ${b} = ${c}，先減 ${b}：${m} × x = ${c-b}，再除以 ${m}：x = ${x}。`}; }},
 ];
});
