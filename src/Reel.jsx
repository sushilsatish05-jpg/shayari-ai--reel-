import React from "react";
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";

// Fifteen separate lyric scenes, aligned to the selected original-audio segment
// (source offset 70.9s). The instrumental bridge is its own continuous scene.
const LYRICS = [
 "Akhiyan de samnay tu baitha rawein der tak",
 "Vekhaan tennu raat saari, charhdi saveer tak",
 "Baaghan vicho main te toray tere layi gulaab ve",
 "Main te bas kehnda rehnda, aap janab ve",
 "Tu te taareyaan ton vi sohna ay",
 "Tere varga koi na hona ay",
 "Tu te taareyaan ton vi sohna ay",
 "Tere varga koi na hona ay",
 "Jinna aunda si mainu pyar karna ji",
 "Main te tere naal kar lеya ay",
 "Main tay chum lawan, ohna rawaan nu",
 "Jithon ik vaari kaddi langheya tu",
 "Gallan do hi nay, hor koi vi nai",
 "Ya tay tu hi ay, ya tay koi nai",
 "O meri vi gall tu sun lay na"
];
const BEATS = [
  [0,6.82],[7.46,12.68],[23.94,26.2],[26.2,28.3],[28.3,30.4],
  [30.4,32.5],[32.5,34.6],[34.6,36.64],[36.64,39.4],[39.4,42.1],
  [42.1,45.2],[45.2,48.2],[48.2,51],[51,54],[54,58.7]
];
const PALETTES = [
 ["#10152f","#33264f","#9a536e"],["#111a38","#49365d","#bd786f"],
 ["#12243b","#34566a","#d29a79"],["#171832","#54344f","#d77e83"],
 ["#111b3a","#3d3d68","#c77e91"],["#111a35","#3b456c","#d4a17e"],
 ["#121a3a","#50406d","#d48a9a"],["#161632","#614064","#d9908b"],
 ["#10213b","#315c68","#cfa16e"],["#1a1837","#573b60","#ce7886"],
 ["#101b35","#35546a","#d29c76"],["#111831","#3f3c65","#c77c91"],
 ["#17162f","#57374f","#d88b7e"],["#111a35","#394e69","#d8a77b"],
 ["#10152e","#403456","#d58a8a"],
 ["#101a34","#51405a","#d9a16f"]
];
const C = {extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const smooth=(f,a,b)=>Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],C));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

function PaperFlower({x,y,s=1,rot=0,color="#df8291"}) {
 return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#paperShadow)">
  <path d="M0 8 C-65 -20 -48 -82 -12 -62 C-4 -112 49 -91 37 -45 C89 -65 92 -8 37 13 C58 55 6 74 -7 31 C-48 67 -80 24 -38 2Z" fill={color} stroke="#6e405d" strokeWidth="7" strokeLinejoin="round"/>
  <path d="M0 15 Q4 75 0 116 M0 68 Q-43 34 -56 63 Q-31 91 0 75 M2 82 Q43 46 57 72 Q34 101 2 91" fill="#718c68" stroke="#344f49" strokeWidth="7"/>
  <circle cx="0" cy="0" r="12" fill="#f6c78e" stroke="#8c5861" strokeWidth="5"/>
 </g>;
}
function Bird({x,y,s=1,turn=0}) {
 return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} filter="url(#paperShadow)">
  <path d="M-58 8 Q-32 -43 0 0 Q30 -43 61 8 Q25 -5 0 34 Q-25 -5 -58 8Z" fill="#e7c7a8" stroke="#89677a" strokeWidth="7"/>
  <path d="M-4 7 Q-18 34 -28 49 M5 7 Q20 31 31 44" fill="none" stroke="#89677a" strokeWidth="5"/>
 </g>;
}
function Moon({x=770,y=330,r=135}) {
 return <g filter="url(#paperShadow)"><circle cx={x} cy={y} r={r+28} fill="#f5c98d" opacity=".12"/><path d={`M ${x+r*.42} ${y-r*.9} A ${r} ${r} 0 1 0 ${x+r*.42} ${y+r*.9} A ${r*.73} ${r} 0 0 1 ${x+r*.42} ${y-r*.9}`} fill="#f4d5a1" stroke="#9d7180" strokeWidth="9"/></g>;
}
// Characters follow the approved reference: restrained 2D silhouettes,
 // layered cut-paper edges, long ribboned hair, hoodie/headphones/backpack.
 // Each body part has its own eased walk/gesture cycle to avoid rigid sliding.
function Boy({f,beat,bridge=false}) {
 const t=f/30, cycle=t*5.2;
 const stride=Math.sin(cycle), lift=Math.max(0,Math.cos(cycle))*12;
 const bob=Math.sin(cycle*2)*4;
 const reach=smooth(f,beat*0,beat*0+1);
 const gesture=interpolate(f,[beat*30,(beat+.7)*30],[0,1],C);
 const x=interpolate(f,[0,1761],[250,390],C)+Math.sin(t*.42)*12;
 const armSwing=stride*17;
 const headTurn=Math.sin(t*.7)*4;
 return <g transform={`translate(${x} ${1370+bob})`} filter="url(#paperShadow)">
  <ellipse cx="0" cy="322" rx="106" ry="17" fill="#080d20" opacity=".36"/>
  {/* legs: hip pivots and alternating knee/foot arcs */}
  <g transform={`rotate(${stride*19} -27 178)`}>
   <path d="M-28 174 Q-40 224 -52 279" fill="none" stroke="#17182c" strokeWidth="43" strokeLinecap="round"/>
   <path d="M-52 278 Q-84 298 -52 309 L4 309 Q14 300 -4 287 L-32 275Z" fill="#d8c4b2" stroke="#66596b" strokeWidth="7"/>
  </g>
  <g transform={`rotate(${-stride*19} 28 178)`}>
   <path d="M28 174 Q42 226 52 279" fill="none" stroke="#222039" strokeWidth="43" strokeLinecap="round"/>
   <path d="M50 278 Q34 298 61 309 L111 309 Q124 296 96 286 L68 275Z" fill="#d8c4b2" stroke="#66596b" strokeWidth="7"/>
  </g>
  {/* backpack and strap */}
  <path d="M-74 25 Q-112 40 -106 139 L-84 190 L-44 178 L-50 44Z" fill="#383149" stroke="#17172b" strokeWidth="10"/>
  <path d="M-59 22 Q-29 8 3 20 L22 175 Q-5 191 -34 178Z" fill="none" stroke="#9b7180" strokeWidth="12"/>
  {/* torso / hoodie */}
  <path d="M-55 8 Q-32 -20 0 -18 Q45 -12 59 17 L73 173 Q4 208 -70 174 L-72 54Z" fill="#cbb8aa" stroke="#726477" strokeWidth="11" strokeLinejoin="round"/>
  <path d="M-42 25 Q0 57 43 24 M0 40 L0 166" fill="none" stroke="#8b7480" strokeWidth="6" opacity=".75"/>
  <path d="M-22 -13 Q-31 -42 -12 -53 L20 -53 Q40 -36 25 -8" fill="#a7837d" stroke="#6d596a" strokeWidth="8"/>
  {/* left arm with relaxed pendulum swing */}
  <g transform={`rotate(${-armSwing*.65} -54 30)`}>
   <path d="M-54 28 Q-88 72 -78 123" fill="none" stroke="#cbb8aa" strokeWidth="28" strokeLinecap="round"/>
   <path d="M-79 120 Q-91 142 -74 155 Q-53 153 -56 132" fill="#bd8f80" stroke="#755e6c" strokeWidth="7"/>
  </g>
  {/* right arm reaches toward the beloved, smoothly easing in */}
  <g transform={`rotate(${armSwing*.25-gesture*35} 54 30)`}>
   <path d="M54 29 Q89 72 82 119" fill="none" stroke="#cbb8aa" strokeWidth="28" strokeLinecap="round"/>
   <path d="M82 117 Q96 128 112 119 Q125 106 113 98 Q101 98 91 105Z" fill="#bd8f80" stroke="#755e6c" strokeWidth="7"/>
  </g>
  {/* head, simple silhouette profile and headphones */}
  <g transform={`rotate(${headTurn} 0 -82)`}>
   <path d="M-47 -84 Q-59 -143 -10 -159 Q45 -171 61 -119 Q70 -70 35 -42 Q-5 -19 -37 -54Z" fill="#a97870" stroke="#6d5668" strokeWidth="9"/>
   <path d="M-54 -112 Q-76 -164 -28 -190 Q23 -212 65 -171 Q90 -140 57 -105 Q38 -138 2 -137 Q-15 -101 -54 -112Z" fill="#1d1a2c" stroke="#111326" strokeWidth="10" strokeLinejoin="round"/>
   <path d="M-56 -111 Q-77 -80 -53 -51 Q-42 -34 -32 -37" fill="none" stroke="#2b2034" strokeWidth="13" strokeLinecap="round"/>
   <path d="M-52 -140 Q-69 -92 -43 -48" fill="none" stroke="#8c6a78" strokeWidth="8"/>
   <path d="M42 -149 Q80 -146 76 -102" fill="none" stroke="#d5bca9" strokeWidth="9"/>
   <path d="M49 -151 Q91 -145 81 -93" fill="none" stroke="#d7c4b5" strokeWidth="12"/>
   <rect x="65" y="-124" width="23" height="43" rx="9" fill="#d9c8b8" stroke="#665a6d" strokeWidth="7"/>
   <path d="M-9 -46 Q5 -39 18 -47" fill="none" stroke="#754e60" strokeWidth="5" strokeLinecap="round"/>
  </g>
  <path d="M-36 8 Q0 25 35 8" fill="none" stroke="#f0d9c2" strokeWidth="5" opacity=".65"/>
 </g>;
}
function Girl({f,beat}) {
 const t=f/30, sway=Math.sin(t*1.35)*7, breeze=Math.sin(t*1.8);
 const step=Math.sin(t*4.2)*5;
 const x=beat<2?755:beat<8?790:beat<12?760:790;
 const turn=Math.sin(t*.52)*3;
 return <g transform={`translate(${x} ${1360+Math.abs(step)*.35})`} filter="url(#paperShadow)">
  <ellipse cx="0" cy="325" rx="106" ry="17" fill="#080d20" opacity=".34"/>
  {/* gently animated layered skirt */}
  <path d={`M-48 90 Q-108 160 -122 298 Q0 334 125 298 Q103 155 48 90Z`} fill="#9d536f" stroke="#613752" strokeWidth="11"/>
  <path d={`M-40 106 Q-15 200 -80 300 M0 115 Q18 212 0 315 M43 105 Q55 206 86 300`} fill="none" stroke="#d58b9b" strokeWidth="9" opacity=".7"/>
  <path d="M-37 35 Q-57 65 -49 112 L50 112 Q58 58 35 34Z" fill="#c77a8b" stroke="#70435f" strokeWidth="9"/>
  {/* left arm: small natural swing */}
  <g transform={`rotate(${sway*.55} -42 55)`}>
   <path d="M-43 54 Q-82 105 -63 157" fill="none" stroke="#c78e86" strokeWidth="24" strokeLinecap="round"/>
   <path d="M-64 154 Q-79 174 -57 184 Q-38 180 -47 160" fill="#c78e86" stroke="#79556a" strokeWidth="6"/>
  </g>
  {/* right hand moves softly toward the boy */}
  <g transform={`rotate(${-sway*.45-10} 42 55)`}>
   <path d="M42 55 Q82 96 70 145" fill="none" stroke="#c78e86" strokeWidth="24" strokeLinecap="round"/>
   <path d="M70 142 Q91 154 105 139" fill="none" stroke="#c78e86" strokeWidth="17" strokeLinecap="round"/>
  </g>
  {/* face is intentionally a simple warm paper silhouette */}
  <g transform={`rotate(${turn} 0 -70)`}>
   <path d="M-42 -91 Q-56 -144 -7 -159 Q46 -165 59 -116 Q68 -68 31 -37 Q-6 -13 -37 -54Z" fill="#d19a8b" stroke="#80596e" strokeWidth="8"/>
   <path d="M-50 -113 Q-83 -176 -27 -205 Q36 -226 78 -173 Q106 -132 69 -62 Q57 -40 48 -22 Q65 -117 18 -143 Q-9 -105 -50 -113Z" fill="#241b32" stroke="#111324" strokeWidth="10" strokeLinejoin="round"/>
   {/* individually layered hair ribbons / strands */}
   <path d={`M-48 -123 Q-108 -60 -91 ${48+breeze*8} Q-85 102 -116 164`} fill="none" stroke="#30203a" strokeWidth="22" strokeLinecap="round"/>
   <path d={`M-35 -130 Q-76 -60 -67 ${62+breeze*7} Q-61 112 -89 180`} fill="none" stroke="#59304d" strokeWidth="12" strokeLinecap="round"/>
   <path d={`M51 -129 Q102 -53 83 ${38+sway*2} Q76 104 108 153`} fill="none" stroke="#30203a" strokeWidth="22" strokeLinecap="round"/>
   <path d={`M58 -118 Q116 -48 96 ${53+sway*2} Q93 109 122 166`} fill="none" stroke="#6b3a5a" strokeWidth="11" strokeLinecap="round"/>
   {/* signature red ribbon */}
   <path d={`M35 -168 Q69 -187 91 -161 Q74 -145 51 -148 Q83 -123 112 -133 Q91 -104 56 -121 Q31 -139 35 -168Z`} fill="#b74768" stroke="#742f54" strokeWidth="7" strokeLinejoin="round"/>
   <path d="M-18 -39 Q-4 -31 11 -39" fill="none" stroke="#965568" strokeWidth="5" strokeLinecap="round"/>
  </g>
  <path d={`M-34 43 Q0 55 34 43`} fill="none" stroke="#e9b2a8" strokeWidth="5" opacity=".65"/>
 </g>;
}
function ThoughtWorld({f,beat}) {
 const drift=Math.sin(f/22)*12;
 return <g filter="url(#paperShadow)">
  <path d={`M570 450 Q520 300 660 235 Q850 145 1000 260 Q1110 355 1000 485 Q875 575 690 500 Q620 475 570 450Z`} fill="#e7c9b0" stroke="#795a76" strokeWidth="13" strokeDasharray="18 10"/>
  <circle cx="565" cy="540" r="24" fill="#e7c9b0" stroke="#795a76" strokeWidth="9"/>
  <circle cx="525" cy="580" r="13" fill="#e7c9b0" stroke="#795a76" strokeWidth="7"/>
  <g transform={`translate(${790+drift} 360)`}>
   <Moon x={0} y={-35} r={66}/>
   <PaperFlower x={-92} y={95} s={.65}/>
   <PaperFlower x={104} y={115} s={.56} color="#d9a0a4"/>
   <Bird x={0} y={65} s={.65}/>
  </g>
 </g>;
}
function PaperWorld({beat,f}) {
 const p=PALETTES[beat], t=f/30;
 const drift=Math.sin(t*.35)*26, wind=Math.sin(t*1.1);
 const isNight=beat<2||beat>=8;
 const moonX=beat<2?770:beat<8?820:beat<12?350:beat===15?270:800;
 const sceneGlow=interpolate(Math.sin(t*.7),[-1,1],[.12,.24]);
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
   <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor={p[0]}/><stop offset=".58" stopColor={p[1]}/><stop offset="1" stopColor={p[2]}/></linearGradient>
   <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#65745f"/><stop offset="1" stopColor="#263d42"/></linearGradient>
   <radialGradient id="halo"><stop stopColor="#f7d69e" stopOpacity=".62"/><stop offset="1" stopColor="#f7d69e" stopOpacity="0"/></radialGradient>
   <filter id="paperShadow" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feOffset dy="10"/><feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <circle cx={moonX} cy="385" r="410" fill="url(#halo)" opacity={sceneGlow+0.6}/>
  {Array.from({length:58},(_,i)=><g key={i} opacity={.24+Math.abs(Math.sin(t+i))*0.35}><path d={`M${(i*191+f*-.28)%1160} ${90+(i*83)%760} l0 -${8+i%4*4} m-${5+i%3*3} ${7+i%4*4} h${10+i%3*4}`} stroke="#f8e7c8" strokeWidth="4" strokeLinecap="round"/></g>)}
  <circle cx={moonX} cy="385" r={beat===5?172:beat===6?195:138} fill="#f3d49e" opacity=".9" filter="url(#paperShadow)"/>
  <circle cx={moonX+43} cy="350" r="120" fill={p[1]} opacity=".9"/>
  {beat===0&&<g><Moon x={moonX} y={385} r={132}/><g transform="translate(0 0)"><ThoughtWorld f={f} beat={beat}/></g></g>}
  {beat===1&&<g><path d="M0 950 Q250 740 540 950 T1080 900 V1920 H0Z" fill="#a56c69" stroke="#70475e" strokeWidth="16"/><path d="M0 1110 Q280 900 560 1100 T1080 1050 V1920 H0Z" fill="#63775f" stroke="#394e4d" strokeWidth="15"/><Bird x={820+drift} y={770+wind*20} s={.7}/></g>}
  {beat===2&&<g><path d="M0 1100 Q260 880 540 1110 T1080 1050 V1920 H0Z" fill="#536c59" stroke="#344c48" strokeWidth="16"/>{Array.from({length:10},(_,i)=><PaperFlower key={i} x={65+i*110} y={1220+(i%3)*80+Math.sin(t+i)*12} s={.58+(i%2)*.15} color={i%2?"#d77e91":"#e2a0a0"}/> )}</g>}
  {beat===3&&<g><path d="M0 1070 Q300 910 550 1090 T1080 1010 V1920 H0Z" fill="#536b57" stroke="#334a47" strokeWidth="17"/><PaperFlower x={750+drift} y={1040} s={1.12}/><path d="M620 1260 Q720 1170 805 1095" fill="none" stroke="#d6ad86" strokeWidth="8" strokeDasharray="8 12"/></g>}
  {(beat===4||beat===5||beat===6||beat===7)&&<g><Moon x={moonX} y={380} r={beat===5?160:120}/>{Array.from({length:18},(_,i)=><g key={i} transform={`translate(${80+(i*61)%920} ${670+(i*91)%510})`}><path d="M0 -14 L5 -3 L18 0 L5 5 L0 19 L-5 5 L-18 0 L-5 -3Z" fill="#ffe5ac" stroke="#a57d80" strokeWidth="3" opacity=".8"/></g>)}</g>}
  {beat===8&&<g><path d="M540 1160 Q690 860 900 1070" fill="none" stroke="#e2c39e" strokeWidth="18"/><PaperFlower x={700+drift} y={1030} s={.85}/><path d="M300 1330 Q500 1150 720 1310" fill="none" stroke="#e7c39c" strokeWidth="8" strokeDasharray="12 14"/></g>}
  {beat===9&&<g><path d="M540 1120 L540 650 Q540 590 600 590 L900 590 Q960 590 960 650 L960 1150" fill="#2a2540" stroke="#d8a78b" strokeWidth="18"/><path d="M600 1100 V690 H900 V1100" fill="#d8a78b" opacity=".16" stroke="#eac69b" strokeWidth="10"/><circle cx="870" cy="900" r="15" fill="#f5d59f"/></g>}
  {beat===10&&<g>{Array.from({length:9},(_,i)=><g key={i} transform={`translate(${80+i*115} ${1190+Math.sin(t*2+i)*12})`}><path d="M0 0 q-35 -30 -58 -2 q35 45 58 2 q35 -30 58 -2 q-35 45 -58 2Z" fill="#d9a1a0" stroke="#81536a" strokeWidth="5"/></g>)}</g>}
  {beat===11&&<g><path d="M150 1150 Q540 820 930 1150" fill="none" stroke="#d8b08d" strokeWidth="18"/><path d="M270 1160 Q540 940 810 1160" fill="none" stroke="#f0d2a7" strokeWidth="8"/><Moon x={540} y={480} r={145}/></g>}
  {beat===12&&<g><circle cx="540" cy="1000" r="225" fill="#2d2a45" stroke="#d5a18e" strokeWidth="24"/><circle cx="540" cy="1000" r="185" fill="none" stroke="#edc99e" strokeWidth="9" strokeDasharray="6 18"/><path d="M540 1000 L540 865 M540 1000 L650 1045" stroke="#f5d5a4" strokeWidth="13" strokeLinecap="round"/><circle cx="540" cy="1000" r="17" fill="#f5d5a4"/></g>}
  {beat===13&&<g><path d="M140 1160 Q540 800 940 1160" fill="none" stroke="#e4c49d" strokeWidth="25"/><path d="M270 1150 Q540 920 810 1150" fill="none" stroke="#e4c49d" strokeWidth="10"/><PaperFlower x={540} y={1020} s={1.25}/></g>}
  {beat===14&&<g><path d="M180 1260 L180 850 Q180 700 540 700 Q900 700 900 850 L900 1260" fill="#28263f" stroke="#d7aa90" strokeWidth="24"/><path d="M255 1240 V870 Q255 780 540 780 Q825 780 825 870 V1240" fill="#f0cda0" opacity=".18" stroke="#f1d3a6" strokeWidth="10"/><Moon x={540} y={540} r={115}/></g>}
  {beat===15&&<g>
    <circle cx="845" cy="470" r="178" fill="#f4c98f" opacity=".26"/>
    <circle cx="845" cy="470" r="112" fill="#f5d6a1" stroke="#a77b7b" strokeWidth="10"/>
    <path d="M0 1020 Q260 820 540 1010 T1080 960 V1920 H0Z" fill="#6f655e" stroke="#4a4a4b" strokeWidth="16"/>
    <path d="M0 1190 Q260 1010 540 1180 T1080 1130 V1920 H0Z" fill="#65745e" stroke="#3c554b" strokeWidth="16"/>
    <path d="M300 1920 Q445 1510 540 1440 Q650 1510 790 1920Z" fill="#b79a83" stroke="#756b6d" strokeWidth="15"/>
    <path d="M250 1720 Q420 1440 540 1390 Q660 1440 830 1720" fill="none" stroke="#e5c49a" strokeWidth="10" strokeDasharray="12 16"/>
    <g opacity=".7"><Moon x={270} y={385} r={88}/></g>
    {Array.from({length:9},(_,i)=><PaperFlower key={i} x={80+i*115} y={1300+(i%3)*95} s={.42} color={i%2?"#d68b99":"#e6ad9c"}/>)}
  </g>}
  <path d={`M0 1330 Q260 ${1160+drift} 540 1330 T1080 1290 V1920 H0Z`} fill="#65775e" stroke="#3e584c" strokeWidth="17"/>
  <path d="M0 1510 Q250 1340 540 1510 T1080 1470 V1920 H0Z" fill="url(#earth)" stroke="#263e42" strokeWidth="17"/>
  {Array.from({length:12},(_,i)=><g key={i} transform={`translate(${((i*143-f*1.15)%1300+1300)%1300-100} ${1080+(i%4)*85})`} filter="url(#paperShadow)"><path d="M0 350 L-7 0" stroke="#493a36" strokeWidth="22"/>{Array.from({length:5},(_,j)=><path key={j} d={`M0 ${j*20} q-62 -64 -82 -9 q42 42 82 9 M0 ${j*20} q62 -64 82 -9 q-42 42 -82 9`} fill={j%2?"#71875f":"#89936a"} stroke="#4b634e" strokeWidth="6"/>)}</g>)}
  <path d="M290 1920 Q460 1510 540 1480 Q650 1530 810 1920Z" fill="#b29a87" stroke="#766b73" strokeWidth="16"/>
  {Array.from({length:12},(_,i)=><PaperFlower key={i} x={35+i*92} y={1660+(i%3)*62+Math.sin(t+i)*10} s={.36+(i%3)*.1} color={i%2?"#d68b99":"#e6ad9c"}/>)}
  {beat===0&&<ThoughtWorld f={f} beat={beat}/>}
  {beat===2&&<PaperFlower x={760+drift} y={1250} s={.75}/>}
  {beat===3&&<g transform={`translate(770 1010) rotate(${wind*7})`}><PaperFlower x={0} y={0} s={.82}/></g>}
  {beat===4&&<g>{Array.from({length:9},(_,i)=><circle key={i} cx={160+i*90} cy={520+Math.sin(t+i)*34} r="9" fill="#ffe6b4"/>)}</g>}
  {beat===5&&<g>{Array.from({length:7},(_,i)=><path key={i} d={`M540 480 L${140+i*135} ${650+(i%2)*65}`} stroke="#f5d7a6" strokeWidth="5" strokeDasharray="8 12" opacity=".75"/>)}</g>}
  {beat===6&&<g><path d="M160 1120 Q540 900 920 1120" fill="none" stroke="#f1d6a8" strokeWidth="8" strokeDasharray="9 12"/><PaperFlower x={540} y={1080} s={.65}/></g>}
  {beat===7&&<g><Bird x={760+drift} y={760+wind*25} s={.85}/><Bird x={900+drift} y={690-wind*20} s={.55}/></g>}
  {beat===10&&<g>{Array.from({length:6},(_,i)=><path key={i} d={`M${100+i*170} 1540 q35 -45 70 0`} fill="none" stroke="#e8c9a6" strokeWidth="9" strokeLinecap="round"/>)}</g>}
  {beat===11&&<g><path d="M150 1530 Q540 1390 930 1530" fill="none" stroke="#f3d3a5" strokeWidth="8" strokeDasharray="8 12"/><PaperFlower x={540} y={1470} s={.52}/></g>}
  {beat===12&&<g><path d="M540 800 L540 1000 L690 1080" fill="none" stroke="#f2d5a4" strokeWidth="9" strokeLinecap="round"/></g>}
  <g transform="translate(0 0)"><Boy f={f} beat={beat}/>{beat!==2&&<Girl f={f} beat={beat}/>}</g>
  {beat===0&&<g opacity=".9"><PaperFlower x={895} y={660} s={.45}/><Bird x={230+drift} y={590} s={.5}/></g>}
  {beat===14&&<path d="M420 1420 Q540 1320 670 1420" fill="none" stroke="#f1d5a6" strokeWidth="9" strokeLinecap="round"/>}
 </svg>;
}
export const ShayariReel=()=>{
 const f=useCurrentFrame(), sec=f/30;
 const found=BEATS.findIndex(([a,b])=>sec>=a&&sec<b);
 const beat=found<0?(sec<23.94?15:14):found;
 const [a,b]=BEATS[beat] || [12.68,23.94], local=clamp(sec-a,0,b-a);
 const entering=smooth(f,a*30,(a+.55)*30);
 const leaving=1-smooth(f,(b-.38)*30,b*30);
 const fade=found<0?1:Math.min(entering,leaving);
 const zoom=1+interpolate(local,[0,b-a],[0,.045],C);
 const pan=interpolate(local,[0,b-a],[-12,12],C);
 return <AbsoluteFill style={{background:"#10152e",overflow:"hidden"}}>
  <Audio src={staticFile("song.mp3")} volume={1}/>
  <AbsoluteFill style={{transform:`translateX(${pan}px) scale(${zoom})`,opacity:fade,filter:"saturate(1.18) contrast(1.08) brightness(1.08)"}}>
   <PaperWorld beat={beat} f={f}/>
  </AbsoluteFill>
  <AbsoluteFill style={{pointerEvents:"none",background:"linear-gradient(180deg,rgba(8,12,29,.12),transparent 28%,transparent 72%,rgba(8,12,29,.24))"}}/>
 </AbsoluteFill>;
};
