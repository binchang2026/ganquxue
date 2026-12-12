/* 五年級上學期 數學（108 課綱，單元參考康軒五上）：多位小數與加減、因數與公因數、倍數與公倍數、多邊形與扇形、擴分約分通分、異分母分數加減、整數四則運算、線對稱圖形、面積、折線圖 */
GQ_ADD(5, "上", H=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
 const D=(n,p)=>{ const s=String(n).padStart(p+1,"0"), i=s.slice(0,s.length-p), f=s.slice(s.length-p).replace(/0+$/,""); return f?`${i}.${f}`:i; }; /* 整數 n 除以 10^p */
 const F=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; if(n%d===0) return `${n/d}`; const w=Math.floor(n/d), r=n%d; return w?`${w} 又 ${H.fr(r,d)}`:H.fr(r,d); }; /* 最簡、帶分數 */
 const LC=(t,xs,ys)=>{ const mx=Math.max(...ys)+5, W=xs.length*40, pt=ys.map((y,i)=>[24+i*40, 66-y/mx*56]);
   return `<div class="g3-tab"><b>${t}</b><svg viewBox="0 0 ${W+20} 86" class="g3-pic wide"><line x1="10" y1="66" x2="${W+14}" y2="66" stroke="#1E2A3A" stroke-width="1.5"/><polyline points="${pt.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#E63946" stroke-width="2.5"/>${pt.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#E63946"/><text x="${p[0]}" y="${p[1]-6}" font-size="9" text-anchor="middle">${ys[i]}</text><text x="${p[0]}" y="80" font-size="9" text-anchor="middle">${xs[i]}</text>`).join("")}</svg></div>`; };
 return [
 {id:"g5a_dec", nm:"多位小數與加減", tag:"千分位、小數加減、取概數", gen(){ const k=H.rnd(0,3);
   if(k===0){ const n=H.rnd(1001,9999), s=String(n), v=`${s[0]}.${s.slice(1)}`, p=H.rnd(1,3), nm=["","十分位","百分位","千分位"][p], dg=+s[p];
     return {text:`${v} 的「${nm}」數字是多少？`, ans:dg, opts:H.opts(dg,[+s[0],+s[1],+s[2],+s[3],(dg+1)%10,(dg+2)%10,(dg+3)%10,(dg+5)%10]), hint:`小數點後第一位是十分位、第二位是百分位、第三位是千分位。${v} 的${nm}是 ${dg}。`}; }
   if(k===1){ const a=H.rnd(1100,8999), b=H.rnd(110,999), v=a+b*10; /* a 三位小數 + b 兩位小數 */
     return {text:`${D(a,3)} + ${D(b,2)} = ?`, ans:D(v,3), opts:H.opts(D(v,3),[D(a+b,3), D(v+10,3), D(v-10,3), D(v+100,3)]), hint:`小數點對齊再加，${D(b,2)} 後面補 0 變成三位小數：${D(a,3)} + ${D(b,2)} = ${D(v,3)}。`}; }
   if(k===2){ const a=H.rnd(5000,9999), b=H.rnd(100,a-1000), v=a-b;
     return {text:`${D(a,3)} − ${D(b,3)} = ?`, ans:D(v,3), opts:H.opts(D(v,3),[D(v+10,3), D(v-10,3), D(v+100,3), D(v+1,3)]), hint:`小數點對齊，從千分位減起，不夠減就向前一位借：${D(a,3)} − ${D(b,3)} = ${D(v,3)}。`}; }
   const n=H.rnd(1001,9999), r=Math.round(n/100)/10, rs=r.toFixed(1), dn=(Math.floor(n/100)/10).toFixed(1), up=((Math.floor(n/100)+1)/10).toFixed(1);
   return {text:`${D(n,3)} 用四捨五入法取到小數第一位，是多少？`, ans:rs, opts:H.opts(rs,[dn, up, (Math.round(n/10)/100).toFixed(2), (+rs+1).toFixed(1)]), hint:`看小數第二位：${String(n)[2]}，${+String(n)[2]>=5?"5 以上要進位":"4 以下捨去"}，所以是 ${rs}。`}; }},
 {id:"g5a_fac", nm:"因數與公因數", tag:"因數、最大公因數", gen(){ const k=H.rnd(0,3);
   if(k===0){ const n=H.pick([12,18,20,24,28,30,36,40,42,48]), fs=[], no=[]; for(let i=2;i<n;i++) (n%i===0?fs:no).push(i); const a=H.pick(fs), w=H.shuffle(no).slice(0,4);
     return {text:`下面哪一個是 ${n} 的因數？`, ans:a, opts:H.opts(a,w), hint:`${n} ÷ ${a} = ${n/a}，可以整除，所以 ${a} 是 ${n} 的因數。`}; }
   if(k===1){ const n=H.pick([6,8,10,12,15,16,18,20,24,28,30,36]); const fs=[]; for(let i=1;i<=n;i++) if(n%i===0) fs.push(i); const c=fs.length;
     return {text:`${n} 一共有幾個因數？`, ans:`${c} 個`, opts:H.opts(`${c} 個`,[`${c-1} 個`,`${c+1} 個`,`${c+2} 個`,`${c-2} 個`]), hint:`一對一對找：${fs.filter(x=>x*x<=n).map(x=>`${x}×${n/x}`).join("、")}，因數有 ${fs.join("、")}，共 ${c} 個。`}; }
   const g=H.pick([2,3,4,5,6,7,8,9,12]); let a=H.rnd(2,7), b=H.rnd(2,7); while(gcd(a,b)!==1||a===b){ a=H.rnd(2,7); b=H.rnd(2,7); } const A=g*a, B=g*b;
   if(k===2) return {text:`${A} 和 ${B} 的最大公因數是多少？`, ans:g, opts:H.opts(g,[g*2, A>B?A-B:B-A, Math.min(a,b), g+1, 1].filter(x=>x!==g && (A%x!==0||B%x!==0||x<g))), hint:`${A} = ${g} × ${a}，${B} = ${g} × ${b}，${a} 和 ${b} 沒有其他公因數（1 除外），所以最大公因數是 ${g}。`};
   return {text:`有 ${A} 顆糖果和 ${B} 塊餅乾，要分別平分給一些小朋友，都剛好分完。最多可以分給幾位小朋友？`, ans:`${g} 位`, opts:H.opts(`${g} 位`,[`${A+B} 位`,`${g*2} 位`,`${Math.min(A,B)} 位`,`${g+1} 位`]), hint:`人數要同時是 ${A} 和 ${B} 的因數，最多就是最大公因數 ${g}：每人 ${a} 顆糖、${b} 塊餅乾。`}; }},
 {id:"g5a_mul", nm:"倍數與公倍數", tag:"倍數、最小公倍數", gen(){ const k=H.rnd(0,3);
   if(k===0){ const n=H.rnd(3,9), m=n*H.rnd(4,12); return {text:`下面哪一個是 ${n} 的倍數？`, ans:m, opts:H.opts(m,[m+1,m-1,m+2,m+n-1].filter(x=>x%n!==0)), hint:`${m} ÷ ${n} = ${m/n}，可以整除，所以 ${m} 是 ${n} 的倍數。`}; }
   const P=H.pick([[4,6],[6,8],[6,9],[4,10],[8,12],[9,12],[10,15],[6,10],[12,18],[5,6],[3,8],[4,7]]), L=lcm(P[0],P[1]);
   if(k===1) return {text:`${P[0]} 和 ${P[1]} 的最小公倍數是多少？`, ans:L, opts:H.opts(L,[P[0]*P[1]===L?L*2:P[0]*P[1], L+P[0], gcd(P[0],P[1])===1?L+P[1]:gcd(P[0],P[1]), L*2]), hint:`${P[0]} 的倍數：${[1,2,3,4,5,6].map(i=>P[0]*i).join("、")}…；${P[1]} 的倍數：${[1,2,3,4].map(i=>P[1]*i).join("、")}…；第一個一樣的是 ${L}。`};
   if(k===2) return {text:`甲公車每 ${P[0]} 分鐘一班，乙公車每 ${P[1]} 分鐘一班。早上 7 點兩車同時發車，至少再過幾分鐘會再同時發車？`, ans:`${L} 分鐘`, opts:H.opts(`${L} 分鐘`,[`${P[0]+P[1]} 分鐘`,`${P[0]*P[1]===L?L*2:P[0]*P[1]} 分鐘`,`${gcd(P[0],P[1])} 分鐘`,`${L+P[0]} 分鐘`]), hint:`要同時是 ${P[0]} 和 ${P[1]} 的倍數，最小的就是最小公倍數 ${L}。`};
   const n=H.pick([2,3,5]), rule={2:"個位數字是 0、2、4、6、8",3:"各位數字加起來是 3 的倍數",5:"個位數字是 0 或 5"}[n]; const v=n*H.rnd(34,333); let w=[]; while(w.length<3){ const x=H.rnd(100,999); if(x%n!==0&&!w.includes(x)) w.push(x); }
   return {text:`下面哪一個數是 ${n} 的倍數？`, ans:v, opts:H.opts(v,w), hint:`${n} 的倍數：${rule}。${v} ÷ ${n} = ${v/n}。`}; }},
 {id:"g5a_poly", nm:"多邊形與扇形", tag:"內角和、三邊關係、圓心角", gen(){ const k=H.rnd(0,3);
   if(k===0){ const a=H.rnd(30,90), b=H.rnd(20,150-a), c=180-a-b; return {text:`三角形的兩個角是 ${a} 度和 ${b} 度，第三個角是幾度？`, ans:`${c} 度`, opts:H.opts(`${c} 度`,[`${360-a-b} 度`,`${c+10} 度`,`${a+b} 度`,`${c-10} 度`]), hint:`三角形三個內角加起來是 180 度：180 − ${a} − ${b} = ${c}（度）。`}; }
   if(k===1){ const n=H.rnd(4,8), v=(n-2)*180, nm={4:"四",5:"五",6:"六",7:"七",8:"八"}[n]; return {text:`${nm}邊形的內角和是幾度？`, ans:`${v} 度`, opts:H.opts(`${v} 度`,[`${v+180} 度`,`${v-180} 度`,`${n*180} 度`,`360 度`]), hint:`從一個頂點畫對角線，可以分成 ${n} − 2 = ${n-2} 個三角形：180 × ${n-2} = ${v}（度）。`}; }
   if(k===2){ const a=H.rnd(3,9), b=H.rnd(3,9), okc=H.rnd(Math.abs(a-b)+1,a+b-1), badc=a+b+H.rnd(0,3); const good=Math.random()<.5, c=good?okc:badc;
     return {text:`三根吸管長 ${a} 公分、${b} 公分、${c} 公分，可以圍成一個三角形嗎？`, ans:good?"可以":"不可以", opts:[good?"不可以":"可以","不一定"], hint:`三角形任意兩邊的和要大於第三邊。最長的兩邊以外的兩邊：${good?`都比第三邊長，所以可以`:`${a} + ${b} = ${a+b}，沒有大於 ${c}，所以不可以`}。`}; }
   const f=H.pick([[2,"二分之一",180],[4,"四分之一",90],[3,"三分之一",120],[6,"六分之一",60],[8,"八分之一",45]]);
   return {text:`把一個圓平分成 ${f[0]} 個一樣大的扇形，每個扇形的圓心角是幾度？`, ans:`${f[2]} 度`, opts:H.opts(`${f[2]} 度`,[`${f[2]*2} 度`,`${f[2]/2} 度`,`${180/f[0]} 度`,`${f[0]*10} 度`,`${f[2]+10} 度`,`${f[2]+30} 度`]), hint:`一圈是 360 度，平分成 ${f[0]} 份：360 ÷ ${f[0]} = ${f[2]}（度），也就是${f[1]}圓。`, pic:H.pie(f[0],1)}; }},
 {id:"g5a_frs", nm:"擴分、約分和通分", tag:"等值分數、最簡分數、比大小", gen(){ const k=H.rnd(0,2);
   if(k===0){ let n=H.rnd(1,8), d=H.rnd(n+1,9); while(gcd(n,d)!==1){ n=H.rnd(1,8); d=H.rnd(n+1,9); } const m=H.rnd(2,6);
     return {text:`把 ${H.fr(n*m,d*m)} 約成最簡分數是多少？`, ans:H.fr(n,d), opts:H.opts(H.fr(n,d),[H.fr(n+1,d), H.fr(d,n*1+d), H.fr(n,d+1), H.fr(n*2,d*2+1)]), hint:`${n*m} 和 ${d*m} 的最大公因數是 ${m}，分子分母同除以 ${m}：${H.fr(n,d)}。`}; }
   if(k===1){ let n=H.rnd(1,6), d=H.rnd(n+1,8); while(gcd(n,d)!==1){ n=H.rnd(1,6); d=H.rnd(n+1,8); } const m=H.rnd(2,5), D2=d*m;
     return {text:`${H.fr(n,d)} = ${D2} 分之幾？`, ans:H.fr(n*m,D2), opts:H.opts(H.fr(n*m,D2),[H.fr(n,D2), H.fr(n+m,D2), H.fr(n*m+1,D2), H.fr(n*d,D2), H.fr(n*m+m,D2), H.fr(n*m+2,D2)]), hint:`分母 ${d} 乘以 ${m} 變成 ${D2}，分子也要乘以 ${m}：${n} × ${m} = ${n*m}。`}; }
   const P=H.pick([[2,3],[3,4],[4,5],[2,5],[3,5],[4,6],[5,6],[3,8],[6,8]]); let a=H.rnd(1,P[0]-1), b=H.rnd(1,P[1]-1); const L=lcm(P[0],P[1]); if(a*L/P[0]===b*L/P[1]) b=b<P[1]-1?b+1:b-1; if(b<1) return this.gen();
   const x=a*L/P[0], y=b*L/P[1], big=x>y?H.fr(a,P[0]):H.fr(b,P[1]), sm=x>y?H.fr(b,P[1]):H.fr(a,P[0]);
   return {text:`${H.fr(a,P[0])} 和 ${H.fr(b,P[1])}，哪一個比較大？`, ans:big, opts:[sm,"一樣大"], hint:`通分成分母 ${L}：${H.fr(a,P[0])} = ${H.fr(x,L)}，${H.fr(b,P[1])} = ${H.fr(y,L)}，所以 ${big} 比較大。`}; }},
 {id:"g5a_fadd", nm:"異分母分數的加減", tag:"通分後加減", gen(){ const P=H.pick([[2,3],[2,5],[3,4],[3,5],[4,6],[2,7],[4,5],[3,6],[6,8],[5,10],[4,12]]), L=lcm(P[0],P[1]);
   const a=H.rnd(1,P[0]-1), b=H.rnd(1,P[1]-1), x=a*L/P[0], y=b*L/P[1], add=Math.random()<.5||x===y;
   if(add){ const v=F(x+y,L); return {text:`${H.fr(a,P[0])} + ${H.fr(b,P[1])} = ?（答案化成最簡）`, ans:v, opts:H.opts(v,[H.fr(a+b,P[0]+P[1]), F(x+y+1,L), F(x+y>1?x+y-1:x+y+2,L), F(a*P[1]+b,P[0]*P[1]+1), F(x+y+2,L), H.fr(x+y,L*2)]), hint:`先通分成分母 ${L}：${H.fr(x,L)} + ${H.fr(y,L)} = ${H.fr(x+y,L)}${F(x+y,L)!==H.fr(x+y,L)?`，化簡得 ${v}`:""}。分母不能直接相加喔！`}; }
   const big=Math.max(x,y), sm=Math.min(x,y), A=x>y?H.fr(a,P[0]):H.fr(b,P[1]), B=x>y?H.fr(b,P[1]):H.fr(a,P[0]), v=F(big-sm,L);
   return {text:`${A} − ${B} = ?（答案化成最簡）`, ans:v, opts:H.opts(v,[F(big-sm+1,L), F(big+sm,L), H.fr(Math.abs(a-b)||1,Math.abs(P[1]-P[0])||P[0]), F(big-sm+2,L), F(big-sm+3,L), H.fr(big-sm,L*2+1)]), hint:`先通分成分母 ${L}：${H.fr(big,L)} − ${H.fr(sm,L)} = ${H.fr(big-sm,L)}${v!==H.fr(big-sm,L)?`，化簡得 ${v}`:""}。`}; }},
 {id:"g5a_ops", nm:"整數四則運算", tag:"先乘除後加減、括號", gen(){ const k=H.rnd(0,3);
   if(k===0){ const a=H.rnd(10,90), b=H.rnd(3,12), c=H.rnd(3,12), v=a+b*c; return {text:`${a} + ${b} × ${c} = ?`, ans:v, opts:H.opts(v,[(a+b)*c, v+b, v-c, v+10]), hint:`先乘後加：${b} × ${c} = ${b*c}，${a} + ${b*c} = ${v}。`}; }
   if(k===1){ const a=H.rnd(10,40), b=H.rnd(5,30), c=H.rnd(3,9), v=(a+b)*c; return {text:`(${a} + ${b}) × ${c} = ?`, ans:v, opts:H.opts(v,[a+b*c, v+c, v-c, a*c+b]), hint:`括號先算：${a} + ${b} = ${a+b}，${a+b} × ${c} = ${v}。`}; }
   if(k===2){ const c=H.rnd(3,9), q=H.rnd(5,30), b=c*q, a=q+H.rnd(20,200), v=a-q; return {text:`${a} − ${b} ÷ ${c} = ?`, ans:v, opts:H.opts(v,[Math.floor((a-b)/c)>0?Math.floor((a-b)/c):v+c, v+c, v-1, v+q, v+10, v-10]), hint:`先除後減：${b} ÷ ${c} = ${q}，${a} − ${q} = ${v}。`}; }
   const p=H.rnd(12,60), n=H.rnd(3,9), m=H.rnd(2,6), q=H.rnd(10,40), v=p*n+q*m; return {text:`買 ${n} 枝筆，每枝 ${p} 元；再買 ${m} 本筆記本，每本 ${q} 元。一共要付幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,[`${(p+q)*(n+m)} 元`,`${p*n+q} 元`,`${p+q*m} 元`,`${v+10} 元`]), hint:`算式：${p} × ${n} + ${q} × ${m} = ${p*n} + ${q*m} = ${v}（元）。`}; }},
 {id:"g5a_sym", nm:"線對稱圖形", tag:"對稱軸、對稱點", gen(){ const k=H.rnd(0,1);
   if(k===0){ const q=H.pick([["正方形","4 條"],["長方形（不是正方形）","2 條"],["正三角形","3 條"],["等腰三角形（不是正三角形）","1 條"],["圓形","無數條"],["正六邊形","6 條"],["菱形（不是正方形）","2 條"]]);
     return {text:`${q[0]}有幾條對稱軸？`, ans:q[1], opts:H.opts(q[1],["1 條","2 條","3 條","4 條","6 條","無數條"].filter(x=>x!==q[1]).sort(()=>Math.random()-.5)), hint:`沿著對稱軸對摺，兩邊會完全疊在一起。${q[0]}有 ${q[1]}對稱軸。`}; }
   const d=H.rnd(2,9); return {text:`線對稱圖形上，A 點到對稱軸的距離是 ${d} 公分。A 的對稱點 A' 到對稱軸是幾公分？`, ans:`${d} 公分`, opts:H.opts(`${d} 公分`,[`${d*2} 公分`,`${d+1} 公分`,`${Math.max(1,d-1)} 公分`,`0 公分`]), hint:`對稱點到對稱軸的距離一樣長，所以也是 ${d} 公分；A 和 A' 之間相距 ${d*2} 公分。`}; }},
 {id:"g5a_area", nm:"平行四邊形、三角形和梯形的面積", tag:"底×高、÷2", gen(){ const k=H.rnd(0,2);
   if(k===0){ const b=H.rnd(4,20), h=H.rnd(3,15), v=b*h; return {text:`平行四邊形的底是 ${b} 公分，高是 ${h} 公分，面積是多少？`, ans:`${v} 平方公分`, opts:H.opts(`${v} 平方公分`,[`${(b+h)*2} 平方公分`,`${v/2} 平方公分`,`${b+h} 平方公分`,`${v+b} 平方公分`,`${v+h} 平方公分`,`${v*2} 平方公分`]), hint:`平行四邊形可以剪拼成長方形：底 × 高 = ${b} × ${h} = ${v}（平方公分）。`}; }
   if(k===1){ const b=H.rnd(2,12)*2, h=H.rnd(3,15), v=b*h/2; return {text:`三角形的底是 ${b} 公分，高是 ${h} 公分，面積是多少？`, ans:`${v} 平方公分`, opts:H.opts(`${v} 平方公分`,[`${b*h} 平方公分`,`${b+h} 平方公分`,`${v+h} 平方公分`,`${v*3} 平方公分`]), hint:`兩個一樣的三角形可以拼成平行四邊形，所以三角形面積 = 底 × 高 ÷ 2 = ${b} × ${h} ÷ 2 = ${v}（平方公分）。`}; }
   const a=H.rnd(3,12), c=a+H.rnd(2,10), h=H.rnd(2,8)*2, v=(a+c)*h/2; return {text:`梯形的上底 ${a} 公分、下底 ${c} 公分、高 ${h} 公分，面積是多少？`, ans:`${v} 平方公分`, opts:H.opts(`${v} 平方公分`,[`${(a+c)*h} 平方公分`,`${a*c} 平方公分`,`${a+c+h} 平方公分`,`${c*h/2} 平方公分`]), hint:`梯形面積 = (上底 + 下底) × 高 ÷ 2 = (${a} + ${c}) × ${h} ÷ 2 = ${v}（平方公分）。`}; }},
 {id:"g5a_line", nm:"折線圖", tag:"讀圖、變化最多", gen(){ const ms=["一月","二月","三月","四月","五月"], base=H.rnd(10,30); let vals=[base]; for(let i=1;i<5;i++) vals.push(Math.max(1, vals[i-1]+H.rnd(-8,12)));
   const k=H.rnd(0,1); const pic=LC("每月借書本數（本）",ms,vals);
   if(k===0){ let best=1; for(let i=2;i<5;i++) if(vals[i]-vals[i-1]>vals[best]-vals[best-1]) best=i; const inc=vals[best]-vals[best-1]; if(inc<=0) return this.gen();
     if(vals.some((v,i)=>i>0&&i!==best&&v-vals[i-1]===inc)) return this.gen(); const ans=`${ms[best-1]}到${ms[best]}`;
     return {text:`看圖：哪兩個月之間，借書本數增加最多？`, ans, opts:H.opts(ans,[1,2,3,4].filter(i=>i!==best).map(i=>`${ms[i-1]}到${ms[i]}`)), hint:`把相鄰兩個月相減，${ans}增加了 ${inc} 本，是增加最多的。折線越往上陡，增加越多。`, pic}; }
   const i=H.rnd(1,4), d=vals[i]-vals[i-1]; const ans=d>0?`多 ${d} 本`:d<0?`少 ${-d} 本`:"一樣多";
   return {text:`看圖：${ms[i]}比${ms[i-1]}多幾本還是少幾本？`, ans, opts:H.opts(ans,[`多 ${Math.abs(d)+2} 本`,`少 ${Math.abs(d)+1} 本`,d>0?`少 ${d} 本`:`多 ${Math.abs(d)||3} 本`,"一樣多"]), hint:`${ms[i]} ${vals[i]} 本，${ms[i-1]} ${vals[i-1]} 本，${vals[i]} − ${vals[i-1]} 比一比：${ans}。`, pic}; }},
 ]; });
