/* 六年級上學期 數學（108 課綱，單元參考康軒六上）：質數與最大公因數、分數的除法、數量關係、小數的除法、比與比值、圓周長、圓面積與扇形、縮圖與比例尺、未知數 */
GQ_ADD(6, "上", H=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const D=(n,p)=>{ const s=String(n).padStart(p+1,"0"), i=s.slice(0,s.length-p), f=s.slice(s.length-p).replace(/0+$/,""); return f?`${i}.${f}`:i; };
 const F=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; if(n%d===0) return `${n/d}`; const w=Math.floor(n/d), r=n%d; return w?`${w} 又 ${H.fr(r,d)}`:H.fr(r,d); };
 const CP=[[2,3],[2,5],[3,4],[3,5],[2,7],[4,5],[3,7],[5,6],[4,7],[5,7],[2,9],[4,9],[5,8],[7,8]];
 const PR=[2,3,5,7];
 return [
 {id:"g6a_prime", nm:"質數與最大公因數、最小公倍數", tag:"質因數分解、短除法", gen(){ const k=H.rnd(0,3);
   if(k===0){ const p=H.pick([2,3,5,7,11,13,17,19]), c=H.shuffle([4,6,8,9,10,12,14,15,16,18]); return {text:`下面哪一個是質數？`, ans:`${p}`, opts:H.opts(`${p}`,c.map(String)), hint:`質數只有 1 和自己兩個因數。${p} 只能被 1 和 ${p} 整除，所以是質數；其他的數都還有別的因數。`}; }
   if(k===1){ const n=H.rnd(2,3), fs=[]; for(let i=0;i<n;i++) fs.push(H.pick([2,2,3,3,5,7])); fs.sort((a,b)=>a-b); const v=fs.reduce((a,b)=>a*b,1), ans=fs.join(" × ");
     const cand=[]; fs.forEach((f,i)=>PR.forEach(q=>{ if(q!==f){ const g=fs.slice(); g[i]=q; g.sort((a,b)=>a-b); cand.push(g.join(" × ")); } }));
     return {text:`${v} 的質因數分解是哪一個？`, ans, opts:H.opts(ans,H.shuffle(cand)), hint:`用短除法一直用質數去除：${v} = ${ans}，乘起來剛好是 ${v}。`}; }
   const [x,y]=H.pick(CP), g=H.rnd(2,9), a=g*x, b=g*y, L=g*x*y;
   if(k===2) return {text:`${a} 和 ${b} 的最大公因數是多少？`, ans:g, opts:H.opts(g,[L, g*2, g+1, x*y, g-1>1?g-1:g+2]), hint:`${a} = ${g} × ${x}，${b} = ${g} × ${y}，${x} 和 ${y} 沒有共同的因數了，所以最大公因數是 ${g}。`};
   return {text:`${a} 和 ${b} 的最小公倍數是多少？`, ans:L, opts:H.opts(L,[a*b===L?L*2:a*b, g, L+g, a+b, L*2]), hint:`最小公倍數 = 最大公因數 × 剩下的 = ${g} × ${x} × ${y} = ${L}。`}; }},
 {id:"g6a_fdiv", nm:"分數的除法", tag:"除以一個數＝乘以它的倒數", gen(){ const k=H.rnd(0,2);
   if(k===0){ const b=H.rnd(2,9), a=H.rnd(1,b-1), d=H.rnd(2,9), c=H.rnd(1,d-1), v=F(a*d,b*c); return {text:`${H.fr(a,b)} ÷ ${H.fr(c,d)} = ?（答案化成最簡）`, ans:v, opts:H.opts(v,[F(a*c,b*d), F(b*c,a*d), F(a*d+1,b*c), F(a*d,b*c+1), F(a*d+2,b*c)]), hint:`除以 ${H.fr(c,d)} 就是乘以倒數 ${H.fr(d,c)}：${H.fr(a,b)} × ${H.fr(d,c)} = ${H.fr(a*d,b*c)}${v!==H.fr(a*d,b*c)?`，化簡得 ${v}`:""}。`}; }
   if(k===1){ const n=H.rnd(2,12), d=H.rnd(2,9), c=H.rnd(1,d-1), v=F(n*d,c); return {text:`${n} ÷ ${H.fr(c,d)} = ?`, ans:v, opts:H.opts(v,[F(n*c,d), F(n*d+1,c), F(n,c*d), F(n*d+c,c), F(n*d+2,c)]), hint:`${n} ÷ ${H.fr(c,d)} = ${n} × ${H.fr(d,c)} = ${v}。`}; }
   const d=H.pick([2,3,4,5]), n=H.pick([1,2,3,4].filter(x=>x<d&&gcd(x,d)===1)), m=H.rnd(2,6), L=n*m, v=m*d; return {text:`一條緞帶長 ${L} 公尺，每 ${H.fr(n,d)} 公尺剪成一段，可以剪成幾段？`, ans:`${v} 段`, opts:H.opts(`${v} 段`,[`${m} 段`,`${v+1} 段`,`${v-1} 段`,`${L*d+1} 段`,`${v*2} 段`]), hint:`${L} ÷ ${H.fr(n,d)} = ${L} × ${H.fr(d,n)} = ${v}（段）。`}; }},
 {id:"g6a_rel", nm:"數量關係", tag:"和差、商不變、積不變、年齡", gen(){ const k=H.rnd(0,3);
   if(k===0){ const s=H.rnd(8,40), b=s+H.rnd(2,30), S=b+s, Df=b-s; return {text:`兩個數的和是 ${S}，差是 ${Df}，比較大的數是多少？`, ans:b, opts:H.opts(b,[s, b+1, b-1, S-s+Df, b+2]), hint:`大數 = (和 + 差) ÷ 2 = (${S} + ${Df}) ÷ 2 = ${b}。`}; }
   if(k===1){ const q=H.rnd(3,12), bb=H.rnd(2,9), a=q*bb, m=H.rnd(2,5); return {text:`${a} ÷ ${bb} = ${q}，那麼 ${a*m} ÷ ${bb*m} = ?`, ans:q, opts:H.opts(q,[q*m, q*m*m, q+m, q+1]), hint:`被除數和除數同時乘以 ${m}，商不變，還是 ${q}。`}; }
   if(k===2){ const m=H.rnd(2,4), a=H.rnd(3,15), b=m*H.rnd(2,9), P=a*b; return {text:`${a} × ${b} = ${P}。如果 ${a} 乘以 ${m}，${b} 除以 ${m}，積是多少？`, ans:P, opts:H.opts(P,[P*m, P*m*m, P+m, P*2===P*m?P*3:P*2]), hint:`一個數乘以 ${m}、另一個數除以 ${m}，積不變：(${a}×${m}) × (${b}÷${m}) = ${a*m} × ${b/m} = ${P}。`}; }
   const c=H.rnd(6,12), y=H.rnd(2,15), A=2*c+y; return {text:`今年爸爸 ${A} 歲，小明 ${c} 歲。幾年後爸爸的年齡是小明的 2 倍？`, ans:`${y} 年後`, opts:H.opts(`${y} 年後`,[`${y+1} 年後`,`${y+2} 年後`,`${A-c} 年後`,`${y+3} 年後`]), hint:`兩人永遠差 ${A-c} 歲。爸爸是小明 2 倍時，小明剛好 ${A-c} 歲，${A-c} − ${c} = ${y}（年後）。`}; }},
 {id:"g6a_ddiv", nm:"小數的除法", tag:"小數÷小數、商取概數", gen(){ const k=H.rnd(0,3);
   if(k===0){ const q=H.rnd(2,30), bb=H.rnd(2,49), a=q*bb; return {text:`${D(a,1)} ÷ ${D(bb,1)} = ?`, ans:q, opts:H.opts(q,[q*10, D(q,1), q+1, q-1>0?q-1:q+2]), hint:`被除數和除數都乘以 10：${a} ÷ ${bb} = ${q}，商不變。`}; }
   if(k===1){ const bb=H.pick([2,4,5,8]), m=H.rnd(2,9), n=m*bb, q=m*10; return {text:`${n} ÷ ${D(bb,1)} = ?`, ans:q, opts:H.opts(q,[m, m*100, q+10, n*bb]), hint:`兩邊都乘以 10：${n*10} ÷ ${bb} = ${q}。除以比 1 小的數，商會變大。`}; }
   if(k===2){ const a=H.rnd(10,99), b=H.pick([3,6,7,9,11]), t=Math.floor(a*100/b), r=Math.floor((t+5)/10), tr=Math.floor(t/10); return {text:`${a} ÷ ${b} 的商，用四捨五入取到小數第一位是多少？`, ans:D(r,1), opts:H.opts(D(r,1),[D(r+1,1), r>1?D(r-1,1):D(r+3,1), D(tr,1), D(r+2,1)]), hint:`先算到小數第二位：${a} ÷ ${b} ≈ ${D(t,2)}，看第二位四捨五入，得 ${D(r,1)}。`}; }
   const q=H.rnd(3,20), b=H.pick([2,3,4,5,6,8]), L=q*b; return {text:`有 ${D(L,1)} 公升果汁，每瓶裝 ${D(b,1)} 公升，可以裝滿幾瓶？`, ans:`${q} 瓶`, opts:H.opts(`${q} 瓶`,[`${q*10} 瓶`,`${q+1} 瓶`,`${q-1} 瓶`,`${L} 瓶`]), hint:`${D(L,1)} ÷ ${D(b,1)} = ${L} ÷ ${b} = ${q}（瓶）。`}; }},
 {id:"g6a_ratio", nm:"比與比值", tag:"比值、最簡整數比、相等的比", gen(){ const k=H.rnd(0,3);
   const [x0,y0]=H.pick(CP), sw=H.rnd(0,1), x=sw?y0:x0, y=sw?x0:y0, g=H.rnd(2,9);
   if(k===0){ const a=g*x, b=g*y, v=F(a,b); return {text:`${a}：${b} 的比值是多少？`, ans:v, opts:H.opts(v,[F(b,a), F(a+1,b), F(a,b+1), `${a-b>0?a-b:b-a}`]), hint:`比值 = 前項 ÷ 後項 = ${a} ÷ ${b} = ${v}。`}; }
   if(k===1){ const a=g*x, b=g*y, v=`${x}：${y}`; return {text:`${a}：${b} 化成最簡整數比是多少？`, ans:v, opts:H.opts(v,[`${y}：${x}`,`${x+1}：${y}`,`${x}：${y+1}`,`${a}：${b}`]), hint:`前後項同時除以最大公因數 ${g}：${a}÷${g}＝${x}，${b}÷${g}＝${y}，得 ${v}。`}; }
   if(k===2){ const a=x*g, v=y*g; return {text:`${x}：${y} = ${a}：□，□ 是多少？`, ans:v, opts:H.opts(v,[v+g, y+g, a*y, v-1, v+1]), hint:`${x} 乘以 ${g} 得 ${a}，後項 ${y} 也要乘以 ${g}：${y} × ${g} = ${v}。`}; }
   const u=H.rnd(5,30), T=(x+y)*u; return {text:`哥哥和弟弟的零用錢比是 ${x}：${y}，兩人一共 ${T} 元，哥哥有幾元？`, ans:`${x*u} 元`, opts:H.opts(`${x*u} 元`,[`${y*u} 元`,`${x*u+u} 元`,`${u} 元`,`${T-x} 元`]), hint:`一共 ${x+y} 份，一份是 ${T} ÷ ${x+y} = ${u} 元，哥哥 ${x} 份：${x} × ${u} = ${x*u}（元）。`}; }},
 {id:"g6a_circ", nm:"圓周長與扇形周長", tag:"圓周率 3.14", gen(){ const k=H.rnd(0,3);
   if(k===0){ const d=H.rnd(2,20), v=`${D(314*d,2)} 公分`; return {text:`一個圓的直徑是 ${d} 公分，圓周長是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(628*d,2)} 公分`,`${D(157*d,2)} 公分`,`${D(314*d+100,2)} 公分`,`${D(314*d*d,2)} 公分`]), hint:`圓周長 = 直徑 × 3.14 = ${d} × 3.14 = ${D(314*d,2)}（公分）。`}; }
   if(k===1){ const r=H.rnd(2,15), v=`${D(628*r,2)} 公分`; return {text:`一個圓的半徑是 ${r} 公分，圓周長是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(314*r,2)} 公分`,`${D(314*r*r,2)} 公分`,`${D(628*r+314,2)} 公分`,`${D(628*r+100,2)} 公分`]), hint:`圓周長 = 半徑 × 2 × 3.14 = ${r} × 2 × 3.14 = ${D(628*r,2)}（公分）。`}; }
   if(k===2){ const r=H.rnd(2,12), v=`${D(514*r,2)} 公分`; return {text:`半徑 ${r} 公分的半圓形，周長是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(314*r,2)} 公分`,`${D(628*r,2)} 公分`,`${D(828*r,2)} 公分`,`${D(414*r,2)} 公分`]), hint:`半圓周長 = 圓周長的一半 + 直徑 = ${r} × 3.14 + ${r*2} = ${D(314*r,2)} + ${r*2} = ${D(514*r,2)}（公分）。`}; }
   const d=H.rnd(2,20); return {text:`一個圓的圓周長是 ${D(314*d,2)} 公分，直徑是幾公分？（圓周率用 3.14）`, ans:`${d} 公分`, opts:H.opts(`${d} 公分`,[`${d*2} 公分`,`${d+1} 公分`,`${d+2} 公分`,`${d*3} 公分`]), hint:`直徑 = 圓周長 ÷ 3.14 = ${D(314*d,2)} ÷ 3.14 = ${d}（公分）。`}; }},
 {id:"g6a_area", nm:"圓面積與扇形面積", tag:"半徑×半徑×3.14", gen(){ const k=H.rnd(0,3);
   if(k===0){ const r=H.rnd(2,12), v=`${D(314*r*r,2)} 平方公分`; return {text:`半徑 ${r} 公分的圓，面積是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(628*r,2)} 平方公分`,`${D(314*r,2)} 平方公分`,`${D(1256*r*r,2)} 平方公分`,`${D(314*r*r+314,2)} 平方公分`]), hint:`圓面積 = 半徑 × 半徑 × 3.14 = ${r} × ${r} × 3.14 = ${D(314*r*r,2)}（平方公分）。`}; }
   if(k===1){ const r=H.rnd(1,10), d=r*2, v=`${D(314*r*r,2)} 平方公分`; return {text:`直徑 ${d} 公分的圓，面積是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(314*d*d,2)} 平方公分`,`${D(314*d,2)} 平方公分`,`${D(314*r*r*2,2)} 平方公分`,`${D(314*r*r+100,2)} 平方公分`]), hint:`先算半徑 ${d} ÷ 2 = ${r}，面積 = ${r} × ${r} × 3.14 = ${D(314*r*r,2)}（平方公分）。`}; }
   if(k===2){ const deg=H.pick([90,180,120,60]), r=deg===90?H.pick([2,4,6,8,10]):deg===180?H.rnd(2,10):H.pick([3,6,9]), val=314*r*r*deg/360, nm=deg===90?"四分之一圓":deg===180?"半圓":deg===120?"三分之一圓":"六分之一圓", v=`${D(val,2)} 平方公分`;
     return {text:`半徑 ${r} 公分、圓心角 ${deg} 度的扇形（${nm}），面積是多少？（圓周率用 3.14）`, ans:v, opts:H.opts(v,[`${D(314*r*r,2)} 平方公分`,`${D(val*2,2)} 平方公分`,`${D(Math.round(val/2),2)} 平方公分`,`${D(val+314,2)} 平方公分`]), hint:`扇形面積 = 圓面積 × ${deg}/360 = ${r} × ${r} × 3.14 × ${deg}/360 = ${D(val,2)}（平方公分）。`}; }
   const r=H.rnd(2,12); return {text:`一個圓的面積是 ${D(314*r*r,2)} 平方公分，半徑是幾公分？（圓周率用 3.14）`, ans:`${r} 公分`, opts:H.opts(`${r} 公分`,[`${r*2} 公分`,`${r+1} 公分`,`${r*r} 公分`,`${r+2} 公分`,`${r+3} 公分`]), hint:`${D(314*r*r,2)} ÷ 3.14 = ${r*r}，${r} × ${r} = ${r*r}，所以半徑是 ${r} 公分。`}; }},
 {id:"g6a_scale", nm:"放大圖、縮圖與比例尺", tag:"比例尺換算", gen(){ const k=H.rnd(0,2);
   if(k===0){ const s=H.pick([1000,5000,10000,20000,50000]), c=H.rnd(2,15), v=c*s/100; return {text:`地圖的比例尺是 1：${s}，圖上 ${c} 公分，實際距離是幾公尺？`, ans:`${v} 公尺`, opts:H.opts(`${v} 公尺`,[`${v*10} 公尺`,`${v/10} 公尺`,`${c*s} 公尺`,`${v+s/100} 公尺`]), hint:`實際 = ${c} × ${s} = ${c*s} 公分 = ${v} 公尺（100 公分 = 1 公尺）。`}; }
   if(k===1){ const m=H.rnd(2,5), a=H.rnd(2,9), b=H.rnd(2,9); if(H.rnd(0,1)) return {text:`長方形長 ${a} 公分、寬 ${b} 公分，放大成 ${m} 倍的放大圖，面積變成原來的幾倍？`, ans:`${m*m} 倍`, opts:H.opts(`${m*m} 倍`,[`${m} 倍`,`${m*2} 倍`,`${m*m*m} 倍`,`${m*m+1} 倍`]), hint:`長和寬都變 ${m} 倍，面積變 ${m} × ${m} = ${m*m} 倍。`};
     return {text:`長方形長 ${a} 公分、寬 ${b} 公分，放大成 ${m} 倍的放大圖，長變成幾公分？`, ans:`${a*m} 公分`, opts:H.opts(`${a*m} 公分`,[`${a+m} 公分`,`${a*m*m} 公分`,`${b*m} 公分`===`${a*m} 公分`?`${a*m+m} 公分`:`${b*m} 公分`,`${a*m+1} 公分`,`${a*m+2} 公分`]), hint:`放大 ${m} 倍，每一邊都乘以 ${m}：${a} × ${m} = ${a*m}（公分）。`}; }
   const s=H.pick([100000,200000,500000]), c=H.rnd(2,15), R=c*s/100000; return {text:`兩地實際相距 ${R} 公里，畫在比例尺 1：${s} 的地圖上是幾公分？`, ans:`${c} 公分`, opts:H.opts(`${c} 公分`,[`${c*10} 公分`,`${c*100} 公分`,`${c+1} 公分`,`${c*2} 公分`]), hint:`${R} 公里 = ${R*100000} 公分，${R*100000} ÷ ${s} = ${c}（公分）。`}; }},
 {id:"g6a_eq", nm:"未知數與等量公理", tag:"用 x 列式求解", gen(){ const k=H.rnd(0,3), a=H.rnd(3,30);
   if(k===0){ const x=H.rnd(2,60), b=x+a; return {text:`x + ${a} = ${b}，x = ?`, ans:x, opts:H.opts(x,[b+a, x+1, x-1>0?x-1:x+2, a]), hint:`等號兩邊同時減 ${a}：x = ${b} − ${a} = ${x}。`}; }
   if(k===1){ const m=H.rnd(2,12), x=H.rnd(2,15), b=m*x; return {text:`x × ${m} = ${b}，x = ?`, ans:x, opts:H.opts(x,[b*m, b-m, x+1, x+m]), hint:`等號兩邊同時除以 ${m}：x = ${b} ÷ ${m} = ${x}。`}; }
   if(k===2){ const m=H.rnd(2,9), b=H.rnd(2,15), x=m*b; return {text:`x ÷ ${m} = ${b}，x = ?`, ans:x, opts:H.opts(x,[b+m, x+m, x-m, x*m]), hint:`等號兩邊同時乘以 ${m}：x = ${b} × ${m} = ${x}。`}; }
   const b=H.rnd(2,50), x=a+b; return {text:`x − ${a} = ${b}，x = ?`, ans:x, opts:H.opts(x,[b>a?b-a:x+a, x+1, x-1, x+a]), hint:`等號兩邊同時加 ${a}：x = ${b} + ${a} = ${x}。`}; }},
 ];
});
