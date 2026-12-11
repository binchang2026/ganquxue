/* 一年級上學期 數學（108 課綱，單元順序參考康軒一上）：10 以內的數、比長短、排順序比多少、分與合、認識形狀、30 以內的數、10 以內的加法、10 以內的減法、加減應用。一年級只出 30 以內、不出乘除。 */
GQ_ADD(1, "上", H=>{
 const EM=["🍎","🐟","⭐","🌸","🐤","🎈","🍓","🚗"];
 const row=(e,n)=>Array(n).fill(e).join("");
 const near=(v,lo,hi,c)=>c.filter(x=>x>=lo&&x<=hi&&x!==v);
 return [
 {id:"g1a_n10", nm:"10 以內的數", tag:"數一數、認識 0", gen(){ const k=H.rnd(0,3);
   if(k===0){ const e=H.pick(EM), n=H.rnd(1,10);
     return {text:`數一數，有幾個？ ${row(e,n)}`, ans:n, opts:H.opts(n,near(n,0,10,[n+1,n-1,n+2,n-2])), hint:`一個一個點著數：1、2、3…，最後數到 ${n}，所以有 ${n} 個。`}; }
   if(k===1){ const n=H.rnd(1,4);
     return {text:`盤子裡有 ${n} 根香蕉，被吃掉 ${n} 根，盤子裡還剩幾根？`, ans:0, opts:H.opts(0,[n,1,n+1,2]), hint:`全部都吃掉了，一根也沒有，用 0 來表示。`}; }
   if(k===2){ const n=H.rnd(1,9), up=Math.random()<.5, v=up?n+1:n-1;
     return {text:`比 ${n} ${up?"多":"少"} 1 的數是多少？`, ans:v, opts:H.opts(v,near(v,0,10,[up?n-1:n+1,n,v+1,v-1])), hint:`數數時 ${n} 的${up?"下一個":"前一個"}是 ${v}。`}; }
   let a=H.rnd(0,10), b=H.rnd(0,10); while(a===b) b=H.rnd(0,10);
   return {text:`${a} 和 ${b}，哪一個數比較大？`, ans:Math.max(a,b), opts:[Math.min(a,b), "一樣大"], hint:`數數時越後面數到的數越大：${Math.max(a,b)} 比 ${Math.min(a,b)} 大。`}; }},
 {id:"g1a_len", nm:"比長短", tag:"長短、高矮、直線曲線", gen(){ const k=H.rnd(0,3);
   if(k===0){ const P=H.pick([["紅色鉛筆","藍色鉛筆"],["小狗的繩子","小貓的繩子"],["哥哥的跳繩","妹妹的跳繩"]]), a=H.rnd(3,9); let b=H.rnd(3,9); while(a===b) b=H.rnd(3,9);
     const L=a>b?P[0]:P[1], S=a>b?P[1]:P[0];
     return {text:`一端對齊放好，${P[0]}長 ${a} 個迴紋針，${P[1]}長 ${b} 個迴紋針。哪一個比較長？`, ans:L, opts:[S,"一樣長"], hint:`${Math.max(a,b)} 個迴紋針比 ${Math.min(a,b)} 個多，所以${L}比較長。`}; }
   if(k===1){ const n=H.pick(["小明","小美","阿弟"]), m=H.pick(["小華","小芬","阿妹"]), a=H.rnd(4,9), b=a+H.rnd(1,3);
     return {text:`${n}站上 ${a} 層積木和${m}站上 ${b} 層一樣高的積木，誰站得比較高？`, ans:m, opts:[n,"一樣高"], hint:`${b} 層比 ${a} 層多，${m}站得比較高。`}; }
   if(k===2){ const Q=H.pick([["拉直的毛線是直線還是曲線？","直線","拉直了就是直直的一條線。"],["彩虹的形狀是直線還是曲線？","曲線","彩虹是彎彎的，所以是曲線。"],["用直尺畫出來的線是直線還是曲線？","直線","直尺可以畫出直直的線。"],["呼拉圈的邊是直線還是曲線？","曲線","呼拉圈圓圓彎彎的，是曲線。"]]);
     return {text:Q[0], ans:Q[1], opts:[Q[1]==="直線"?"曲線":"直線","都不是"], hint:Q[2]}; }
   const a=H.rnd(2,6); let b=H.rnd(2,6); while(a===b) b=H.rnd(2,6); const v=Math.max(a,b)-Math.min(a,b);
   return {text:`黃色緞帶長 ${a} 格，綠色緞帶長 ${b} 格，比較長的那條多幾格？`, ans:v, opts:H.opts(v,near(v,1,10,[v+1,v+2,a+b,v-1])), hint:`${Math.max(a,b)} 格比 ${Math.min(a,b)} 格，多出 ${v} 格。`}; }},
 {id:"g1a_ord", nm:"排順序、比多少", tag:"第幾個、多幾個", gen(){ const k=H.rnd(0,2);
   if(k===0){ const n=H.rnd(5,10), p=H.rnd(2,n-1), v=n-p+1;
     return {text:`${n} 個小朋友排成一排，小安從前面數是第 ${p} 個，從後面數是第幾個？`, ans:v, opts:H.opts(v,near(v,1,10,[p,v+1,v-1,n-p])), hint:`小安前面有 ${p-1} 人、後面有 ${n-p} 人，從後面數：${n-p} 再加小安自己 1，是第 ${v} 個。`}; }
   if(k===1){ const n=H.rnd(4,9), p=H.rnd(2,n);
     return {text:`排隊時，小傑排第 ${p} 個。小傑前面有幾個人？`, ans:p-1, opts:H.opts(p-1,near(p-1,0,10,[p,p+1,p-2])), hint:`第 ${p} 個表示前面還有 ${p-1} 個人（不算自己）。`}; }
   const e1=H.pick(EM), a=H.rnd(2,9), b=H.rnd(1,a-1), v=a-b;
   return {text:`${row(e1,a)} 有 ${a} 個，🥛 有 ${b} 個。${e1} 比 🥛 多幾個？`, ans:v, opts:H.opts(v,near(v,1,10,[v+1,v-1,a,b,v+2,a+b])), hint:`一個配一個，配完後多出 ${v} 個：${a} 比 ${b} 多 ${v}。`}; }},
 {id:"g1a_split", nm:"分與合", tag:"10 以內的分解與合成", gen(){ const k=H.rnd(0,2), t=H.rnd(3,10), a=H.rnd(1,t-1), b=t-a;
   if(k===0) return {text:`${t} 可以分成 ${a} 和幾？`, ans:b, opts:H.opts(b,near(b,0,10,[b+1,b-1,t,a])), hint:`${a} 和 ${b} 合起來是 ${t}，所以 ${t} 分成 ${a} 和 ${b}。`};
   if(k===1) return {text:`${a} 和 ${b} 合起來是多少？`, ans:t, opts:H.opts(t,near(t,0,10,[t+1,t-1,t+2,t-2])), hint:`從 ${a} 接著往下數 ${b} 個，數到 ${t}。`};
   return {text:`把 ${t} 顆糖果分給兩個人，哥哥拿 ${a} 顆，弟弟拿幾顆？`, ans:b, opts:H.opts(b,near(b,0,10,[a,b+1,b-1,t])), hint:`${t} 分成 ${a} 和 ${b}，弟弟拿 ${b} 顆。`}; }},
 {id:"g1a_shape", nm:"認識形狀", tag:"球、罐、盒、平面形狀", gen(){ const Q=H.pick([
   ["籃球是哪一種形狀？","球形",["罐子形","盒子形"],"籃球圓滾滾，往哪裡都能滾，是球形。"],
   ["鉛筆盒是哪一種形狀？","盒子形",["球形","罐子形"],"鉛筆盒有平平的面和尖尖的角，是盒子形。"],
   ["養樂多瓶子大約是哪一種形狀？","罐子形",["球形","盒子形"],"上下是圓圓平平的面，躺下來可以滾，是罐子形。"],
   ["哪一種形狀放在桌上推一下，往哪個方向都能滾？","球形",["盒子形","罐子形"],"球形每一面都是彎的，所以往哪裡都會滾。"],
   ["哪一種形狀最容易疊得高高的？","盒子形",["球形","罐子形"],"盒子形的面平平的，疊起來最穩。"],
   ["三角形有幾個尖尖的角？","3 個",["4 個","0 個"],"三角形有 3 個角、3 條邊。"],
   ["正方形有幾條邊？","4 條",["3 條","5 條"],"正方形有 4 條一樣長的邊。"],
   ["圓形有幾個尖尖的角？","沒有角",["1 個","4 個"],"圓形的邊是彎彎的，沒有尖尖的角。"],
   ["罐子的底面印在紙上，是什麼形狀？","圓形",["三角形","正方形"],"罐子的底是圓圓的，印出來是圓形。"]]);
   return {text:Q[0], ans:Q[1], opts:Q[2], hint:Q[3]}; }},
 {id:"g1a_n30", nm:"30 以內的數", tag:"十和一、比大小", gen(){ const k=H.rnd(0,3);
   if(k===0){ const t=H.rnd(1,2), o=H.rnd(0,9), v=t*10+o;
     return {text:`${t} 個十和 ${o} 個一，合起來是多少？`, ans:v, opts:H.opts(v,near(v,0,30,[o*10+t,t+o,v+10,v+1,v-1])), hint:`${t} 個十是 ${t*10}，再加 ${o} 個一，是 ${v}。`}; }
   if(k===1){ const v=H.rnd(11,29);
     return {text:`${v} 是幾個十和幾個一？`, ans:`${Math.floor(v/10)} 個十和 ${v%10} 個一`, opts:H.opts(`${Math.floor(v/10)} 個十和 ${v%10} 個一`,[`${v%10} 個十和 ${Math.floor(v/10)} 個一`,`${Math.floor(v/10)+1} 個十和 ${v%10} 個一`,`${v} 個十`]), hint:`十位是 ${Math.floor(v/10)}、個位是 ${v%10}。`}; }
   if(k===2){ const v=H.rnd(10,28), up=Math.random()<.5, a=up?v+1:v-1;
     return {text:`${v} ${up?"的下一個":"的前一個"}數是多少？`, ans:a, opts:H.opts(a,near(a,0,30,[up?v-1:v+1,v,a+10,a+2])), hint:`數數${up?"往後":"往前"}一個：${v} → ${a}。`}; }
   let a=H.rnd(10,30), b=H.rnd(10,30); while(a===b) b=H.rnd(10,30);
   return {text:`${a} 和 ${b}，哪一個數比較大？`, ans:Math.max(a,b), opts:[Math.min(a,b),"一樣大"], hint:`先比十位，十位一樣再比個位：${Math.max(a,b)} 比較大。`}; }},
 {id:"g1a_add", nm:"10 以內的加法", tag:"合起來、添上去", gen(){ const t=H.rnd(2,10), a=H.rnd(1,t-1), b=t-a, k=H.rnd(0,2);
   if(k===0) return {text:`${a} + ${b} = ?`, ans:t, opts:H.opts(t,near(t,0,10,[t+1,t-1,t+2,Math.abs(a-b)])), hint:`從 ${a} 往下數 ${b} 個：${a} + ${b} = ${t}。`};
   const S=H.pick([["樹上有 ","隻小鳥，又飛來 ","隻，現在有幾隻？","隻"],["籃子裡有 ","顆蘋果，媽媽又放進 ","顆，現在有幾顆？","顆"],["小英有 ","張貼紙，老師又給她 ","張，現在有幾張？","張"]]);
   if(k===1) return {text:`${S[0]}${a} ${S[1]}${b} ${S[2]}`, ans:`${t} ${S[3]}`, opts:H.opts(`${t} ${S[3]}`,near(t,1,12,[t+1,t-1,Math.abs(a-b),t+2,t-2]).map(x=>`${x} ${S[3]}`)), hint:`添上去用加法：${a} + ${b} = ${t}。`};
   return {text:`${a} + ? = ${t}`, ans:b, opts:H.opts(b,near(b,0,10,[t,b+1,b-1,a])), hint:`${a} 再加多少會是 ${t}？${t} 可以分成 ${a} 和 ${b}，所以是 ${b}。`}; }},
 {id:"g1a_sub", nm:"10 以內的減法", tag:"拿走、比較", gen(){ const t=H.rnd(2,10), a=H.rnd(1,t-1), v=t-a, k=H.rnd(0,2);
   if(k===0) return {text:`${t} − ${a} = ?`, ans:v, opts:H.opts(v,near(v,0,10,[v+1,v-1,t+a,a])), hint:`從 ${t} 往回數 ${a} 個：${t} − ${a} = ${v}。`};
   const S=H.pick([["盤子上有 ","個包子，吃掉 ","個，還剩幾個？","個"],["池塘裡有 ","隻鴨子，游走 ","隻，還剩幾隻？","隻"],["小強有 ","顆彈珠，送給弟弟 ","顆，還剩幾顆？","顆"]]);
   if(k===1) return {text:`${S[0]}${t} ${S[1]}${a} ${S[2]}`, ans:`${v} ${S[3]}`, opts:H.opts(`${v} ${S[3]}`,near(v,0,10,[v+1,v-1,t,a]).map(x=>`${x} ${S[3]}`)), hint:`拿走用減法：${t} − ${a} = ${v}。`};
   return {text:`${t} − ? = ${v}`, ans:a, opts:H.opts(a,near(a,0,10,[v,a+1,a-1,t])), hint:`${t} 要拿走多少才剩 ${v}？${t} 分成 ${v} 和 ${a}，所以是 ${a}。`}; }},
 {id:"g1a_app", nm:"加減應用", tag:"想想用加還是減", gen(){ const k=H.rnd(0,3);
   if(k===0){ const a=H.rnd(3,9), b=H.rnd(1,a-1), v=a-b;
     return {text:`小美有 ${a} 枝鉛筆，小玉有 ${b} 枝。小美比小玉多幾枝？`, ans:v, opts:H.opts(v,near(v,0,10,[a+b,v+1,v-1,a])), hint:`比多少用減法：${a} − ${b} = ${v}。`}; }
   if(k===1){ const t=H.rnd(4,10), a=H.rnd(1,t-1), v=t-a;
     return {text:`教室裡有 ${t} 個小朋友，其中 ${a} 個是男生，女生有幾個？`, ans:v, opts:H.opts(v,near(v,0,10,[t,a,v+1,v-1])), hint:`全部 ${t} 個，拿掉男生 ${a} 個：${t} − ${a} = ${v}。`}; }
   if(k===2){ const a=H.rnd(1,9), b=H.rnd(1,10-a), v=a+b;
     return {text:`紅氣球 ${a} 個，藍氣球 ${b} 個，一共有幾個氣球？`, ans:v, opts:H.opts(v,near(v,0,10,[Math.abs(a-b),v+1,v-1,v+2])), hint:`合起來用加法：${a} + ${b} = ${v}。`}; }
   const a=H.rnd(2,6), b=H.rnd(1,3), c=H.rnd(1,a+b-1), v=a+b-c;
   return {text:`公車上有 ${a} 人，上車 ${b} 人，又下車 ${c} 人，車上現在有幾人？`, ans:v, opts:H.opts(v,near(v,0,10,[a+b,a+b+c,v+1,v-1])), hint:`先加上車的：${a} + ${b} = ${a+b}；再減下車的：${a+b} − ${c} = ${v}。`}; }}
 ];
});
