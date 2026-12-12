/* 五年級下學期 數學（108 課綱，單元參考康軒五下）：分數的乘法、小數的乘法、長方體和正方體的體積、容積、比率與百分率、時間的乘除、分數除以整數、生活中的大單位、柱體和錐體 */
GQ_ADD(5, "下", H=>{
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const D=(n,p)=>{ const neg=n<0; n=Math.abs(n); const s=String(n).padStart(p+1,"0"), i=s.slice(0,s.length-p), f=s.slice(s.length-p).replace(/0+$/,""); return (neg?"-":"")+(f?`${i}.${f}`:i); };
 const F=(n,d)=>{ const g=gcd(n,d); n/=g; d/=g; if(n%d===0) return `${n/d}`; const w=Math.floor(n/d), r=n%d; return w?`${w} 又 ${H.fr(r,d)}`:H.fr(r,d); };
 const HM=m=>{ const h=Math.floor(m/60), r=m%60; return h?(r?`${h} 小時 ${r} 分`:`${h} 小時`):`${r} 分`; };
 return [
 {id:"g5b_fmul", nm:"分數的乘法", tag:"整數×分數、分數×分數", gen(){ const k=H.rnd(0,2);
   if(k===0){ const d=H.rnd(3,9), n=H.rnd(1,d-1), each=H.rnd(2,9), w=d*each, v=n*each; return {text:`${w} × ${H.fr(n,d)} = ?`, ans:v, opts:H.opts(v,[w*n, each, v+each, v+n, w-v]), hint:`${w} 的 ${H.fr(n,d)}：先算 ${w} ÷ ${d} = ${each}，再乘 ${n}：${each} × ${n} = ${v}。`, pic:H.bar(d,n)}; }
   if(k===1){ const a=H.rnd(1,4), b=H.rnd(a+1,6), c=H.rnd(1,4), d=H.rnd(c+1,7), v=F(a*c,b*d); return {text:`${H.fr(a,b)} × ${H.fr(c,d)} = ?（答案化成最簡）`, ans:v, opts:H.opts(v,[F(a*d,b*c), H.fr(a+c,b+d), F(a*c+1,b*d), F(a*c,b+d)]), hint:`分子乘分子、分母乘分母：${H.fr(a*c,b*d)}${v!==H.fr(a*c,b*d)?`，約分得 ${v}`:""}。`}; }
   const d=H.pick([2,3,4,5,6,8]), n=H.rnd(1,d-1), L=d*H.rnd(2,9), v=L*n/d; return {text:`一條繩子長 ${L} 公尺，用掉了全長的 ${H.fr(n,d)}，用掉幾公尺？`, ans:`${v} 公尺`, opts:H.opts(`${v} 公尺`,[`${L-v} 公尺`,`${L/d} 公尺`,`${L*n} 公尺`,`${v+1} 公尺`,`${v+2} 公尺`,`${v*2} 公尺`,`${v+3} 公尺`]), hint:`${L} × ${H.fr(n,d)} = ${L} ÷ ${d} × ${n} = ${v}（公尺）。`}; }},
 {id:"g5b_dmul", nm:"小數的乘法", tag:"小數×整數、小數×小數", gen(){ const k=H.rnd(0,2);
   if(k===0){ const a=H.rnd(11,99), b=H.rnd(3,19), v=a*b; return {text:`${D(a,1)} × ${b} = ?`, ans:D(v,1), opts:H.opts(D(v,1),[String(v), D(v,2), D(v+b,1), D(v-b,1)]), hint:`先當整數算 ${a} × ${b} = ${v}，${D(a,1)} 有 1 位小數，答案也點 1 位：${D(v,1)}。`}; }
   if(k===1){ const a=H.rnd(11,99), b=H.rnd(2,9), v=a*b; return {text:`${D(a,1)} × ${D(b,1)} = ?`, ans:D(v,2), opts:H.opts(D(v,2),[D(v,1), String(v), D(v+a,2), D(v-1,2)]), hint:`先算 ${a} × ${b} = ${v}，兩個數各有 1 位小數，一共 2 位：${D(v,2)}。`}; }
   const p=H.rnd(21,89), kg=H.rnd(12,48), c=p*kg; if(c%10!==0) return this.gen(); return {text:`一公斤香蕉 ${p} 元，買 ${D(kg,1)} 公斤要幾元？`, ans:`${c/10} 元`, opts:H.opts(`${c/10} 元`,[`${c} 元`,`${c/100} 元`,`${c/10+p} 元`,`${c/10-p} 元`]), hint:`${p} × ${D(kg,1)} = ${p} × ${kg} ÷ 10 = ${c} ÷ 10 = ${c/10}（元）。`}; }},
 {id:"g5b_vol", nm:"長方體和正方體的體積", tag:"長×寬×高", gen(){ const k=H.rnd(0,2);
   if(k===0){ const l=H.rnd(3,15), w=H.rnd(2,10), h=H.rnd(2,10), v=l*w*h; return {text:`長方體長 ${l} 公分、寬 ${w} 公分、高 ${h} 公分，體積是多少？`, ans:`${v} 立方公分`, opts:H.opts(`${v} 立方公分`,[`${l+w+h} 立方公分`,`${2*(l*w+w*h+l*h)} 立方公分`,`${l*w} 立方公分`,`${v+l*w} 立方公分`]), hint:`長方體體積 = 長 × 寬 × 高 = ${l} × ${w} × ${h} = ${v}（立方公分）。`}; }
   if(k===1){ const a=H.rnd(2,12), v=a*a*a; return {text:`正方體每邊長 ${a} 公分，體積是多少？`, ans:`${v} 立方公分`, opts:H.opts(`${v} 立方公分`,[`${a*a} 立方公分`,`${a*3} 立方公分`,`${a*a*6} 立方公分`,`${v+a} 立方公分`]), hint:`正方體體積 = 邊長 × 邊長 × 邊長 = ${a} × ${a} × ${a} = ${v}（立方公分）。`}; }
   const l=H.rnd(3,9), w=H.rnd(2,6), v=l*w*H.rnd(2,8), h=v/(l*w); return {text:`一個長方體的體積是 ${v} 立方公分，底面長 ${l} 公分、寬 ${w} 公分，高是幾公分？`, ans:`${h} 公分`, opts:H.opts(`${h} 公分`,[`${h+1} 公分`,`${h*2} 公分`,`${v-l-w} 公分`,`${l*w} 公分`]), hint:`高 = 體積 ÷ (長 × 寬) = ${v} ÷ ${l*w} = ${h}（公分）。`}; }},
 {id:"g5b_cap", nm:"容積", tag:"公升與立方公分、排水法", gen(){ const k=H.rnd(0,2);
   if(k===0){ const L=H.rnd(2,9); return {text:`${L} 公升等於幾立方公分？`, ans:`${L*1000} 立方公分`, opts:H.opts(`${L*1000} 立方公分`,[`${L*100} 立方公分`,`${L*10} 立方公分`,`${L*10000} 立方公分`]), hint:`1 公升 = 1000 立方公分，${L} 公升 = ${L*1000} 立方公分。`}; }
   if(k===1){ const l=H.pick([10,20,25,40,50]), w=H.pick([10,20,40]), h=H.rnd(1,6)*10, cc=l*w*h; if(cc%1000!==0) return this.gen(); const v=cc/1000; return {text:`一個水箱裡面長 ${l} 公分、寬 ${w} 公分、深 ${h} 公分，最多可以裝幾公升的水？`, ans:`${v} 公升`, opts:H.opts(`${v} 公升`,[`${cc} 公升`,`${cc/100} 公升`,`${v*10} 公升`,`${v+1} 公升`]), hint:`容積 = ${l} × ${w} × ${h} = ${cc} 立方公分；1000 立方公分 = 1 公升，所以是 ${v} 公升。`}; }
   const l=H.rnd(10,20), w=H.rnd(8,15), up=H.rnd(1,4), v=l*w*up; return {text:`長方體水缸底面長 ${l} 公分、寬 ${w} 公分。放進一顆石頭後，水面上升了 ${up} 公分，石頭的體積是多少？`, ans:`${v} 立方公分`, opts:H.opts(`${v} 立方公分`,[`${l*w} 立方公分`,`${l+w+up} 立方公分`,`${v*2} 立方公分`,`${l*up} 立方公分`]), hint:`水面上升的那一層就是石頭的體積：${l} × ${w} × ${up} = ${v}（立方公分）。`}; }},
 {id:"g5b_rate", nm:"比率與百分率", tag:"比率、百分率、折扣", gen(){ const k=H.rnd(0,2);
   if(k===0){ const p=H.rnd(1,99), dec=D(p,2); return {text:`比率 ${dec} 寫成百分率是多少？`, ans:`${p}%`, opts:H.opts(`${p}%`,[`${p*10}%`,`${dec}%`,`${p<10?p*10+1:Math.floor(p/10)}%`,`${100-p}%`]), hint:`百分率就是「每 100 份裡有幾份」：${dec} × 100 = ${p}，寫成 ${p}%。`}; }
   if(k===1){ const t=H.pick([20,25,40,50]), r=H.rnd(1,t-1), p=r*100/t; if(p%1) return this.gen(); return {text:`考卷有 ${t} 題，小明答對 ${r} 題，答對的百分率是多少？`, ans:`${p}%`, opts:H.opts(`${p}%`,[`${r}%`,`${100-p}%`,`${p+5}%`,`${p>5?p-5:p+10}%`]), hint:`答對比率 = ${r} ÷ ${t} = ${D(p,2)}，乘以 100 就是 ${p}%。`}; }
   const pr=H.rnd(2,30)*50, z=H.pick([9,8,7,75,85,6]), pct=z<10?z*10:z, v=pr*pct/100; if(v%1) return this.gen(); const zh={9:"九折",8:"八折",7:"七折",75:"七五折",85:"八五折",6:"六折"}[z];
   return {text:`一件衣服原價 ${pr} 元，打${zh}，要付幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,[`${pr-v} 元`,`${pr-pct} 元`,`${pr} 元`,`${v+50} 元`]), hint:`打${zh}就是付原價的 ${pct}%：${pr} × ${D(pct,2)} = ${v}（元）。`}; }},
 {id:"g5b_time", nm:"時間的乘除", tag:"時分的乘法和除法", gen(){ const k=H.rnd(0,2);
   if(k===0){ const m=H.rnd(1,2)*60+H.rnd(1,11)*5, n=H.rnd(2,5), v=m*n; return {text:`做一個模型要 ${HM(m)}，做 ${n} 個一共要多少時間？`, ans:HM(v), opts:H.opts(HM(v),[HM(v+60), HM(Math.floor(m/60)*n*60+m%60), HM(v+10), HM(v-5)]), hint:`${HM(m)} × ${n}：${m%60} 分 × ${n} = ${m%60*n} 分，${Math.floor(m/60)} 小時 × ${n} = ${Math.floor(m/60)*n} 小時，合起來是 ${HM(v)}。`}; }
   if(k===1){ const n=H.rnd(2,6), each=H.rnd(3,12)*5, tot=each*n; return {text:`${HM(tot)}平均分成 ${n} 段，每段多久？`, ans:HM(each), opts:H.opts(HM(each),[HM(each+5), HM(each+10), HM(Math.max(5,each-5)), HM(tot)]), hint:`先換成分：${HM(tot)} = ${tot} 分，${tot} ÷ ${n} = ${each} 分${each>=60?`，也就是 ${HM(each)}`:""}。`}; }
   const d=H.rnd(2,4), h=H.rnd(2,23), v=d*24+h; return {text:`${d} 天 ${h} 小時是幾小時？`, ans:`${v} 小時`, opts:H.opts(`${v} 小時`,[`${d*12+h} 小時`,`${d*10+h} 小時`,`${v+24} 小時`,`${d+h} 小時`]), hint:`1 天 = 24 小時：24 × ${d} + ${h} = ${v}（小時）。`}; }},
 {id:"g5b_fdiv", nm:"分數除以整數", tag:"整數相除、分數÷整數", gen(){ const k=H.rnd(0,2);
   if(k===0){ let a=H.rnd(1,8), b=H.rnd(2,9); while(a%b===0) a=H.rnd(1,8); const v=F(a,b); return {text:`${a} ÷ ${b} = ?（用分數表示，化成最簡）`, ans:v, opts:H.opts(v,[F(b,a), H.fr(1,a*b), F(a+1,b), F(a,b+1)]), hint:`${a} 個東西平分給 ${b} 人，每人得到 ${H.fr(a,b)} 個${v!==H.fr(a,b)?`，也就是 ${v}`:""}。被除數當分子、除數當分母。`}; }
   if(k===1){ const d=H.rnd(2,7), n=H.rnd(1,d-1), m=H.rnd(2,5), v=F(n,d*m); return {text:`${H.fr(n,d)} ÷ ${m} = ?（答案化成最簡）`, ans:v, opts:H.opts(v,[F(n*m,d), H.fr(n,d+m), F(n,d), F(n+1,d*m), F(n,d*m+1), F(n+2,d*m)]), hint:`把 ${H.fr(n,d)} 再平分成 ${m} 份，分母乘以 ${m}：${H.fr(n,d*m)}${v!==H.fr(n,d*m)?`，約分得 ${v}`:""}。`}; }
   const m=H.rnd(2,5), d=H.rnd(2,6), n=m*H.rnd(1,3); const v=F(n/m,d); return {text:`${H.fr(n,d)} 公升的果汁平分給 ${m} 個人，每人幾公升？`, ans:`${v} 公升`, opts:H.opts(`${v} 公升`,[`${F(n*m,d)} 公升`,`${F(n,d*m+1)} 公升`,`${F(n,d)} 公升`,`${F(n/m+1,d)} 公升`]), hint:`${H.fr(n,d)} ÷ ${m}：分子 ${n} 剛好可以除以 ${m}，得 ${H.fr(n/m,d)}${v!==H.fr(n/m,d)?`＝${v}`:""} 公升。`}; }},
 {id:"g5b_big", nm:"生活中的大單位", tag:"公畝、公頃、平方公里、公噸", gen(){ const k=H.rnd(0,3);
   if(k===0){ const n=H.rnd(2,9); return {text:`${n} 公頃等於幾平方公尺？`, ans:`${n*10000} 平方公尺`, opts:H.opts(`${n*10000} 平方公尺`,[`${n*100} 平方公尺`,`${n*1000} 平方公尺`,`${n*100000} 平方公尺`]), hint:`1 公頃 = 100 公尺 × 100 公尺 = 10000 平方公尺，${n} 公頃 = ${n*10000} 平方公尺。`}; }
   if(k===1){ const n=H.rnd(2,9); return {text:`${n} 公畝等於幾平方公尺？`, ans:`${n*100} 平方公尺`, opts:H.opts(`${n*100} 平方公尺`,[`${n*10} 平方公尺`,`${n*1000} 平方公尺`,`${n*10000} 平方公尺`]), hint:`1 公畝 = 10 公尺 × 10 公尺 = 100 平方公尺，${n} 公畝 = ${n*100} 平方公尺。`}; }
   if(k===2){ const n=H.rnd(2,9); return {text:`${n} 平方公里等於幾公頃？`, ans:`${n*100} 公頃`, opts:H.opts(`${n*100} 公頃`,[`${n*10} 公頃`,`${n*1000} 公頃`,`${n*10000} 公頃`]), hint:`1 平方公里 = 100 公頃，${n} 平方公里 = ${n*100} 公頃。`}; }
   const t=H.rnd(1,9), kg=H.rnd(1,9)*100, v=t*1000+kg; return {text:`一輛卡車載了 ${t} 公噸 ${kg} 公斤的貨，是幾公斤？`, ans:`${v} 公斤`, opts:H.opts(`${v} 公斤`,[`${t*100+kg} 公斤`,`${t*10000+kg} 公斤`,`${t+kg} 公斤`]), hint:`1 公噸 = 1000 公斤：${t} × 1000 + ${kg} = ${v}（公斤）。`}; }},
 {id:"g5b_solid", nm:"柱體和錐體", tag:"面、邊、頂點", gen(){ const n=H.rnd(3,8), nm={3:"三",4:"四",5:"五",6:"六",7:"七",8:"八"}[n], col=Math.random()<.5, what=H.pick(["面","邊","頂點"]);
   const val=col?{面:n+2,邊:3*n,頂點:2*n}[what]:{面:n+1,邊:2*n,頂點:n+1}[what], body=col?`${nm}角柱`:`${nm}角錐`;
   const why=col?{面:`上下 2 個底面，加上 ${n} 個側面：${n} + 2 = ${val}`,邊:`上底 ${n} 條、下底 ${n} 條、側邊 ${n} 條：${n} × 3 = ${val}`,頂點:`上底 ${n} 個、下底 ${n} 個：${n} × 2 = ${val}`}[what]
     :{面:`1 個底面，加上 ${n} 個三角形側面：${n} + 1 = ${val}`,邊:`底面 ${n} 條、往尖頂的 ${n} 條：${n} × 2 = ${val}`,頂點:`底面 ${n} 個，加上 1 個尖頂：${n} + 1 = ${val}`}[what];
   return {text:`${body}有幾個${what}？`, ans:`${val} 個`, opts:H.opts(`${val} 個`,[`${val+1} 個`,`${val-1} 個`,`${val+2} 個`,`${n} 個`,`${val*2} 個`]), hint:`${body}：${why}。`}; }},
 ]; });
