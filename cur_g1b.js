/* 一年級下學期 數學（108 課綱，單元順序參考康軒一下）：數到 100、18 以內的加法、長度、18 以內的減法、圖形和形體、幾月幾日、錢幣、二位數的加減、做紀錄。一年級只出 100 以內、不出乘除，二位數加減不進位、不退位。 */
GQ_ADD(1, "下", H=>{
 const near=(v,lo,hi,c)=>c.filter(x=>x>=lo&&x<=hi&&x!==v);
 const u=(arr,s)=>arr.map(x=>`${x} ${s}`);
 const WK=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];
 return [
 {id:"g1b_n100", nm:"數到 100", tag:"十和一、比大小、數數規律", gen(){ const k=H.rnd(0,4);
   if(k===0){ const t=H.rnd(3,9), o=H.rnd(0,9), v=t*10+o;
     return {text:`${t} 個十和 ${o} 個一，合起來是多少？`, ans:v, opts:H.opts(v,near(v,0,100,[o*10+t,t+o,v+10,v-10,v+1])), hint:`${t} 個十是 ${t*10}，再加 ${o} 個一，是 ${v}。`}; }
   if(k===1){ const v=H.rnd(31,99), A=`${Math.floor(v/10)} 個十和 ${v%10} 個一`;
     return {text:`${v} 是幾個十和幾個一？`, ans:A, opts:H.opts(A,[`${v%10} 個十和 ${Math.floor(v/10)} 個一`,`${Math.floor(v/10)-1} 個十和 ${v%10} 個一`,`${Math.floor(v/10)} 個十和 ${(v%10+1)%10} 個一`]), hint:`十位是 ${Math.floor(v/10)}、個位是 ${v%10}。`}; }
   if(k===2){ const st=H.pick([2,5,10]), a=st===10?H.rnd(1,5)*10:H.rnd(2,12)*st, v=a+st*2;
     return {text:`${st} 個 ${st} 個往上數：${a}、${a+st}、?，下一個是多少？`, ans:v, opts:H.opts(v,near(v,0,100,[v+1,a+st+1,v+st,v-1])), hint:`每次多 ${st}：${a+st} 再多 ${st} 是 ${v}。`}; }
   if(k===3){ const v=H.rnd(30,98), up=Math.random()<.5, a=up?v+1:v-1;
     return {text:`${v} ${up?"的下一個":"的前一個"}數是多少？`, ans:a, opts:H.opts(a,near(a,0,100,[up?v-1:v+1,v,a+10,a-10])), hint:`數數${up?"往後":"往前"}一個：${v} → ${a}。`}; }
   let a=H.rnd(30,99), b=H.rnd(30,99); while(a===b) b=H.rnd(30,99);
   return {text:`${a} 和 ${b}，哪一個數比較大？`, ans:Math.max(a,b), opts:[Math.min(a,b),"一樣大"], hint:`先比十位，十位一樣再比個位：${Math.max(a,b)} 比較大。`}; }},
 {id:"g1b_add18", nm:"18 以內的加法", tag:"湊十、進位加法", gen(){ const a=H.rnd(3,9), b=H.rnd(11-a<2?2:11-a,9), v=a+b, k=H.rnd(0,2);
   if(k===0) return {text:`${a} + ${b} = ?`, ans:v, opts:H.opts(v,near(v,0,18,[v+1,v-1,v-10,v+2])), hint:`先湊 10：${a} 再加 ${10-a} 是 10，${b} 還剩 ${b-(10-a)}，10 + ${b-(10-a)} = ${v}。`};
   if(k===1){ const S=H.pick([["小明有 ","張卡片，哥哥又給他 ","張，現在有幾張？","張"],["樹上有 ","隻麻雀，又飛來 ","隻，一共有幾隻？","隻"],["紅色積木 ","個，藍色積木 ","個，合起來有幾個？","個"]]);
     return {text:`${S[0]}${a} ${S[1]}${b} ${S[2]}`, ans:`${v} ${S[3]}`, opts:H.opts(`${v} ${S[3]}`,u(near(v,1,20,[v+1,v-1,Math.abs(a-b),v-10]),S[3])), hint:`合起來用加法：${a} + ${b} = ${v}。`}; }
   return {text:`${a} + ? = ${v}`, ans:b, opts:H.opts(b,near(b,0,18,[a,b+1,b-1,v])), hint:`${a} 要再加多少才是 ${v}？${a} + ${b} = ${v}，所以是 ${b}。`}; }},
 {id:"g1b_len", nm:"長度", tag:"用同樣的東西量長度", gen(){ const k=H.rnd(0,3);
   if(k===0){ const n=H.rnd(3,12), T=H.pick(["橡皮擦","迴紋針","積木","手指寬"]);
     return {text:`用${T}一個接一個量鉛筆盒，剛好排了 ${n} 個。鉛筆盒長幾個${T}？`, ans:`${n} 個`, opts:H.opts(`${n} 個`,u(near(n,1,20,[n+1,n-1,n+2]),"個")), hint:`排了幾個就是長幾個：${n} 個${T}。`}; }
   if(k===1){ const a=H.rnd(4,12); let b=H.rnd(4,12); while(a===b) b=H.rnd(4,12); const L=a>b?"書桌":"椅子";
     return {text:`用同一枝鉛筆量，書桌長 ${a} 枝鉛筆，椅子長 ${b} 枝鉛筆。哪一個比較長？`, ans:L, opts:[L==="書桌"?"椅子":"書桌","一樣長"], hint:`用一樣的東西量，量到的數越多越長：${Math.max(a,b)} 比 ${Math.min(a,b)} 多，${L}比較長。`}; }
   if(k===2){ const a=H.rnd(2,9), b=H.rnd(2,9), v=a+b;
     return {text:`紅緞帶長 ${a} 個迴紋針，藍緞帶長 ${b} 個迴紋針，接起來一共長幾個迴紋針？`, ans:`${v} 個`, opts:H.opts(`${v} 個`,u(near(v,1,20,[v+1,v-1,Math.abs(a-b),v+2]),"個")), hint:`接起來用加法：${a} + ${b} = ${v}。`}; }
   const Q=H.pick([["小華用大迴紋針量，小美用小迴紋針量同一本書。誰量到的個數比較多？","小美",["小華","一樣多"],"迴紋針越小，要排越多個，所以小美量到的個數比較多。"],["量東西的長度時，第一個要怎麼放？","對齊一端",["隨便放","放在中間"],"要從一端開始對齊，一個接一個，不能有空隙。"]]);
   return {text:Q[0], ans:Q[1], opts:Q[2], hint:Q[3]}; }},
 {id:"g1b_sub18", nm:"18 以內的減法", tag:"退位減法、拆十", gen(){ const t=H.rnd(11,18), a=H.rnd(t-9,9), v=t-a, k=H.rnd(0,2);
   if(k===0) return {text:`${t} − ${a} = ?`, ans:v, opts:H.opts(v,near(v,0,18,[v+1,v-1,v+10,a])), hint:`把 ${t} 拆成 10 和 ${t-10}：10 − ${a} = ${10-a}，${10-a} + ${t-10} = ${v}。`};
   if(k===1){ const S=H.pick([["盒子裡有 ","顆巧克力，吃掉 ","顆，還剩幾顆？","顆"],["停車場有 ","輛車，開走 ","輛，還剩幾輛？","輛"],["小玉有 ","張色紙，用掉 ","張，還剩幾張？","張"]]);
     return {text:`${S[0]}${t} ${S[1]}${a} ${S[2]}`, ans:`${v} ${S[3]}`, opts:H.opts(`${v} ${S[3]}`,u(near(v,0,20,[v+1,v-1,t+a>20?v+2:t+a,a]),S[3])), hint:`拿走用減法：${t} − ${a} = ${v}。`}; }
   return {text:`哥哥有 ${t} 顆彈珠，弟弟有 ${a} 顆。哥哥比弟弟多幾顆？`, ans:`${v} 顆`, opts:H.opts(`${v} 顆`,u(near(v,0,20,[v+1,v-1,a,v+2]),"顆")), hint:`比多少用減法：${t} − ${a} = ${v}。`}; }},
 {id:"g1b_shape", nm:"圖形和形體", tag:"三角形、正方形、長方形、圓形", gen(){ const k=H.rnd(0,1);
   if(k===0){ const Q=H.pick([
     ["長方形有幾個角？","4 個",["3 個","0 個"],"長方形有 4 個角、4 條邊。"],
     ["三角形有幾條邊？","3 條",["4 條","5 條"],"三角形有 3 條邊、3 個角。"],
     ["哪一個圖形沒有角？","圓形",["三角形","正方形"],"圓形的邊是彎的，沒有角。"],
     ["正方形的 4 條邊長度怎麼樣？","一樣長",["都不一樣","只有 2 條一樣"],"正方形 4 條邊都一樣長。"],
     ["盒子的一個面印在紙上，可能是什麼形狀？","長方形",["圓形","三角形"],"盒子的面平平四四方方，印出來是長方形或正方形。"],
     ["兩個一樣的三角形可以拼成哪一個圖形？","正方形",["圓形","愛心"],"兩個一樣的直角三角形，斜邊對齊就拼成正方形（或長方形）。"]]);
     return {text:Q[0], ans:Q[1], opts:Q[2], hint:Q[3]}; }
   const s=H.pick([["三角形",3],["正方形",4],["長方形",4]]), n=H.rnd(2,4), v=s[1]*n;
   return {text:`畫 ${n} 個${s[0]}，一共有幾個角？`, ans:v, opts:H.opts(v,near(v,1,20,[v+n,v-n,s[1]+n,v+1])), hint:`一個${s[0]}有 ${s[1]} 個角，${n} 個就是 ${Array(n).fill(s[1]).join(" + ")} = ${v}。`}; }},
 {id:"g1b_date", nm:"幾月幾日", tag:"月曆、星期、整點半點", gen(){ const k=H.rnd(0,3);
   if(k===0){ const w=H.rnd(0,6), d=H.rnd(1,2), v=WK[(w+d)%7];
     return {text:`今天是${WK[w]}，${d===1?"明天":"後天"}是星期幾？`, ans:v, opts:H.opts(v,[WK[(w+6)%7],WK[(w+d+1)%7],WK[w],WK[(w+5)%7]]), hint:`${WK[w]}往後數 ${d} 天，是${v}。`}; }
   if(k===1){ const Q=H.pick([["一個星期有幾天？","7 天",["5 天","10 天"],"星期日到星期六，一共 7 天。"],["一年有幾個月？","12 個月",["10 個月","7 個月"],"1 月到 12 月，一年有 12 個月。"],["月曆上「6 月 1 日」的下一天是幾月幾日？","6 月 2 日",["7 月 1 日","6 月 3 日"],"同一個月裡，日子一天加 1：6 月 2 日。"]]);
     return {text:Q[0], ans:Q[1], opts:Q[2], hint:Q[3]}; }
   if(k===2){ const m=H.rnd(1,12), d=H.rnd(1,20), n=H.rnd(2,7), v=d+n;
     return {text:`今天是 ${m} 月 ${d} 日，再過 ${n} 天是幾月幾日？`, ans:`${m} 月 ${v} 日`, opts:H.opts(`${m} 月 ${v} 日`,[`${m} 月 ${v+1} 日`,`${m} 月 ${v-1} 日`,`${m+n>12?m:m+n} 月 ${d} 日`]), hint:`日子往後數 ${n} 天：${d} + ${n} = ${v}，是 ${m} 月 ${v} 日。`}; }
   const h=H.rnd(1,12), half=Math.random()<.5, m=half?30:0, A=half?`${h} 點半`:`${h} 點整`;
   return {text:half?`時鐘的長針指著 6，短針在 ${h} 和 ${h%12+1} 中間，現在是幾點？`:`時鐘的長針指著 12，短針指著 ${h}，現在是幾點？`, ans:A, opts:H.opts(A,[half?`${h%12+1} 點半`:`${h} 點半`, half?`${h} 點整`:`${h%12+1} 點整`, `${(h+5)%12+1} 點${half?"半":"整"}`, `6 點${half?"整":"半"}`]), hint:half?`長針指 6 是「半」，短針剛過 ${h}，所以是 ${h} 點半。`:`長針指 12 是「整點」，短針指 ${h}，所以是 ${h} 點整。`, pic:H.clock(h,m)}; }},
 {id:"g1b_money", nm:"錢幣", tag:"1 元、5 元、10 元、50 元", gen(){ const k=H.rnd(0,3);
   if(k===0){ const a=H.rnd(1,5), b=H.rnd(0,1), c=H.rnd(0,4), v=a*10+b*5+c;
     return {text:`錢包裡有 ${a} 個 10 元、${b} 個 5 元、${c} 個 1 元，一共幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,u(near(v,1,100,[a+b+c,v+5,v-5,v+10,v+1]),"元")), hint:`10 元 ${a} 個是 ${a*10} 元${b?`，5 元 1 個是 5 元`:""}${c?`，1 元 ${c} 個是 ${c} 元`:""}，合起來 ${v} 元。`}; }
   if(k===1){ const Q=H.pick([["1 個 10 元可以換幾個 1 元？","10 個",["5 個","1 個"],"10 元 = 10 個 1 元。"],["1 個 50 元可以換幾個 10 元？","5 個",["10 個","50 個"],"10、20、30、40、50，5 個 10 元是 50 元。"],["1 個 10 元可以換幾個 5 元？","2 個",["5 個","10 個"],"5 + 5 = 10，2 個 5 元就是 10 元。"],["1 張 100 元可以換幾個 50 元？","2 個",["5 個","10 個"],"50 + 50 = 100。"]]);
     return {text:Q[0], ans:Q[1], opts:Q[2], hint:Q[3]}; }
   if(k===2){ const p=H.rnd(1,9), v=10-p;
     return {text:`買一枝 ${p} 元的鉛筆，付 10 元，要找回幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,u(near(v,1,20,[v+1,v-1,p,10+p]),"元")), hint:`10 − ${p} = ${v}，要找 ${v} 元。`}; }
   const p=H.rnd(2,9)*10+H.pick([0,5]), t=Math.floor(p/10);
   return {text:`買一個 ${p} 元的便當，最少要拿幾個 10 元才夠付？`, ans:`${p%10?t+1:t} 個`, opts:H.opts(`${p%10?t+1:t} 個`,u(near(p%10?t+1:t,1,10,[t,t+1,t+2,t-1]),"個")), hint:p%10?`${t} 個 10 元是 ${t*10} 元，還差 5 元，所以要 ${t+1} 個。`:`${t} 個 10 元剛好 ${p} 元。`}; }},
 {id:"g1b_2d", nm:"二位數的加減", tag:"不進位、不退位", gen(){ const k=H.rnd(0,3);
   if(k===0){ const a=H.rnd(1,8)*10+H.rnd(0,5), b=H.rnd(1,9-Math.floor(a/10))*10+H.rnd(0,9-a%10>4?4:9-a%10), v=a+b;
     return {text:`${a} + ${b} = ?`, ans:v, opts:H.opts(v,near(v,0,100,[v+10,v-10,v+1,v-1])), hint:`十位加十位、個位加個位：${Math.floor(a/10)*10} + ${Math.floor(b/10)*10} = ${Math.floor(a/10)*10+Math.floor(b/10)*10}，${a%10} + ${b%10} = ${a%10+b%10}，合起來 ${v}。`}; }
   if(k===1){ const a=H.rnd(3,9)*10+H.rnd(3,9), b=H.rnd(1,Math.floor(a/10)-1)*10+H.rnd(0,a%10), v=a-b;
     return {text:`${a} − ${b} = ?`, ans:v, opts:H.opts(v,near(v,0,100,[v+10,v-10,v+1,v-1,a+b>100?v+2:a+b])), hint:`十位減十位、個位減個位：${Math.floor(a/10)} − ${Math.floor(b/10)} = ${Math.floor(a/10)-Math.floor(b/10)}，${a%10} − ${b%10} = ${a%10-b%10}，答案 ${v}。`}; }
   if(k===2){ const a=H.rnd(2,6)*10+H.rnd(0,4), b=H.rnd(1,3)*10+H.rnd(0,5), v=a+b;
     return {text:`小美有 ${a} 元，媽媽又給她 ${b} 元，現在有幾元？`, ans:`${v} 元`, opts:H.opts(`${v} 元`,u(near(v,1,100,[v+10,v-10,v+1,a-b>0?a-b:v+2]),"元")), hint:`添上去用加法：${a} + ${b} = ${v}。`}; }
   const a=H.rnd(4,9)*10+H.rnd(4,9), b=H.rnd(1,3)*10+H.rnd(0,4), v=a-b;
   return {text:`圖書館有 ${a} 本故事書，借走 ${b} 本，還剩幾本？`, ans:`${v} 本`, opts:H.opts(`${v} 本`,u(near(v,1,100,[v+10,v-10,v+1,v-1]),"本")), hint:`拿走用減法：${a} − ${b} = ${v}。`}; }},
 {id:"g1b_rec", nm:"做紀錄", tag:"分類、看統計表", gen(){ const F=H.shuffle(["蘋果","香蕉","葡萄","西瓜"]).slice(0,3), n=H.shuffle([2,3,4,5,6,7,8,9]).slice(0,3);
   const rows=F.map((f,i)=>[f,n[i]]), k=H.rnd(0,3), mx=Math.max(...n), mn=Math.min(...n);
   const intro=`班上小朋友最喜歡的水果：${rows.map(r=>`${r[0]} ${r[1]} 人`).join("、")}。`, pic=H.table("最喜歡的水果",rows,"人");
   if(k===0){ const v=F[n.indexOf(mx)]; return {text:`${intro}最多人喜歡哪一種？`, ans:v, opts:F.filter(x=>x!==v), hint:`比一比，${mx} 人最多，是${v}。`, pic}; }
   if(k===1){ const v=F[n.indexOf(mn)]; return {text:`${intro}最少人喜歡哪一種？`, ans:v, opts:F.filter(x=>x!==v), hint:`比一比，${mn} 人最少，是${v}。`, pic}; }
   if(k===2){ const v=n[0]+n[1]+n[2]; return {text:`${intro}一共調查了幾人？`, ans:`${v} 人`, opts:H.opts(`${v} 人`,u([v+1,v-1,v+2,mx+mn],"人")), hint:`全部加起來：${n[0]} + ${n[1]} + ${n[2]} = ${v}。`, pic}; }
   const v=mx-mn; return {text:`${intro}最多的比最少的多幾人？`, ans:`${v} 人`, opts:H.opts(`${v} 人`,u(near(v,1,20,[v+1,v-1,mx+mn,mx]),"人")), hint:`${mx} − ${mn} = ${v}。`, pic}; }}
 ];
});
