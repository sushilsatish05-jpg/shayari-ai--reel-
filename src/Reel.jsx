import React from "react";
import "@fontsource/noto-serif-devanagari/700.css";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

const LINES = [
  "उनकी तारीफ़ में कहें क्या",
  "अल्फ़ाज़ ही नहीं हैं",
  "जो कुछ मेरा है, सब कुछ उनका",
  "उनसे ज़्यादा क़सम से हमको",
  "कोई ख़ास ही नहीं है",
  "ख़याल है बड़ा, उनका"
];
const clamp={extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const smooth=(f,a,b)=>Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],clamp));
const paper="#f7e8c9", ink="#17182d", gold="#f6c95a";
const Leaf=({x,y,s=1,r=0,color="#d4b94f",f=0})=><g transform={`translate(${x+Math.sin((f+x)/19)*5} ${y+Math.cos((f+y)/22)*4}) rotate(${r+Math.sin(f/20)*5}) scale(${s})`} filter="url(#shadow)"><path d="M0 0 C-28 -22 -24 -55 0 -68 C24 -55 28 -22 0 0Z" fill={color} stroke="#7e713e" strokeWidth="2"/></g>;
const Bird=({x,y,f=0})=><g transform={`translate(${x+Math.sin(f/15)*9} ${y+Math.cos(f/18)*5})`} fill="none" stroke="#fff0d7" strokeWidth="7" strokeLinecap="round"><path d="M-28 5 Q-8 -22 8 4 Q22 -18 42 -2"/></g>;
const Boy=({f,scene})=>{
 const p=f/11, swing=Math.sin(p), liftA=Math.max(0,swing)*12, liftB=Math.max(0,-swing)*12, bob=Math.abs(Math.sin(p*2))*3;
 const special=scene===2||scene===3||scene===4;
 return <g transform={`translate(540 1500) scale(1.12) translate(0 -397)`}>
  <ellipse cx="0" cy="397" rx="100" ry="13" fill="#17182d" opacity=".3"/>
  <g transform={`translate(0 ${bob})`}>
   <path d="M-63 72 Q-112 82 -116 160 L-103 260 Q-94 281 -67 267 L-43 115Z" fill="#292337" stroke="#111326" strokeWidth="8"/>
   <g transform={`translate(-25 228) rotate(${swing*22})`}>
    <path d="M-17 0 Q-31 48 -22 93 L-16 151 Q2 164 23 151 L27 91 Q25 43 17 0Z" fill="#282638" stroke="#151629" strokeWidth="7"/>
    <g transform={`translate(-10 ${145-liftA}) rotate(${-swing*5})`}><path d="M-7 0 Q-19 17 -14 29 Q15 46 56 27 L48 8 L19 0Z" fill="#f1e3ce" stroke="#a18e7c" strokeWidth="6"/><path d="M-14 28 Q17 43 56 27 L58 37 Q20 55 -16 39Z" fill="#8f7d7b" stroke="#655b66" strokeWidth="4"/></g>
   </g>
   <g transform={`translate(25 228) rotate(${-swing*22})`}>
    <path d="M-17 0 Q-25 45 -25 93 L-22 151 Q0 164 23 151 L25 91 Q23 43 17 0Z" fill="#302d40" stroke="#151629" strokeWidth="7"/>
    <g transform={`translate(-8 ${145-liftB}) rotate(${swing*5})`}><path d="M-7 0 Q-19 17 -14 29 Q15 46 56 27 L48 8 L19 0Z" fill="#f7ead6" stroke="#a18e7c" strokeWidth="6"/><path d="M-14 28 Q17 43 56 27 L58 37 Q20 55 -16 39Z" fill="#8f7d7b" stroke="#655b66" strokeWidth="4"/></g>
   </g>
   <path d="M-67 55 Q-42 23 -4 42 Q34 24 66 62 L78 190 Q38 222 -44 207 L-78 180Z" fill="#f0e2cc" stroke="#aa967d" strokeWidth="8"/>
   <path d="M-54 72 Q-34 121 -26 190 L-65 184 Q-82 129 -72 91Z" fill="#dfcdb4"/>
   <path d="M-48 66 Q-15 94 20 68" fill="none" stroke="#c4ad91" strokeWidth="7"/>
   <g transform={special?"translate(-57 78) rotate(-15)":`translate(-57 78) rotate(${-swing*19})`}><path d="M0 0 Q-29 35 -24 83 L-12 118" fill="none" stroke="#eee0ca" strokeWidth="24" strokeLinecap="round"/><path d="M-12 118 Q-23 132 -12 143 Q2 150 8 136 L2 119Z" fill="#e9bd9d" stroke="#9d7764" strokeWidth="5"/></g>
   <g transform={special?"translate(57 78) rotate(12)":`translate(57 78) rotate(${swing*19})`}><path d="M0 0 Q29 35 24 83 L12 118" fill="none" stroke="#f4e6d1" strokeWidth="24" strokeLinecap="round"/><path d="M12 118 Q23 132 12 143 Q-2 150 -8 136 L-2 119Z" fill="#e9bd9d" stroke="#9d7764" strokeWidth="5"/></g>
   <path d="M-24 43 L-20 3 L22 3 L26 47Z" fill="#e9bd9d" stroke="#9d7764" strokeWidth="5"/>
   <path d="M-55 -15 Q-64 -84 0 -91 Q64 -84 55 -15 L42 43 L-42 43Z" fill="#f0c5a4" stroke="#8d6657" strokeWidth="7"/>
   <path d="M-61 -29 Q-90 -75 -35 -113 Q15 -139 54 -94 Q77 -63 54 -20 Q34 -58 13 -69 Q-8 -39 -61 -29Z" fill="#241a1b" stroke="#120f18" strokeWidth="7"/>
   <path d="M-47 -91 Q-35 -125 -5 -127 M9 -121 Q39 -119 52 -91" fill="none" stroke="#5b382b" strokeWidth="7" strokeLinecap="round"/>
   <path d="M-31 -8 Q-18 -2 -7 -8 M17 -8 Q30 -2 39 -8" fill="none" stroke="#57372f" strokeWidth="4" strokeLinecap="round"/>
   <path d="M-55 -48 Q-93 -55 -89 -11 Q-87 27 -52 21Z" fill="#f2e2c9" stroke="#aa967d" strokeWidth="7"/>
   <path d="M-54 -46 Q-87 -38 -79 -4" fill="none" stroke="#d2bda1" strokeWidth="5"/>
   <path d="M-88 -61 Q-106 -45 -103 -13" fill="none" stroke="#f2e4d0" strokeWidth="13" strokeLinecap="round"/>
   <circle cx="-99" cy="-8" r="23" fill="#f0dfc6" stroke="#a9947b" strokeWidth="6"/><circle cx="-99" cy="-8" r="7" fill="#a9947b"/>
  </g>
 </g>;
};
const Background=({f,scene})=><svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#171b35"/><stop offset=".55" stopColor="#75475f"/><stop offset="1" stopColor="#d58b70"/></linearGradient>
  <linearGradient id="path" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d6bba0"/><stop offset="1" stopColor="#8c7d82"/></linearGradient>
  <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="7"/><feComponentTransfer><feFuncA type="linear" slope=".25"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <rect width="1080" height="1920" fill="url(#sky)"/>
 <circle cx="830" cy="920" r="190" fill="#ffdb70" opacity=".9"/>
 <path d="M0 1000 Q250 910 470 1020 T1080 970 V1400 H0Z" fill="#6d8b54" stroke="#3c5b3e" strokeWidth="14"/>
 <path d="M0 1130 Q240 1020 510 1150 T1080 1080 V1510 H0Z" fill="#3e6847" stroke="#254a39" strokeWidth="12"/>
 {Array.from({length:14},(_,i)=><g key={i} transform={`translate(${((i*88-25-f*2.2)%1232+1232)%1232-76} ${790+(i%4)*62})`}><path d="M0 360 L-10 0" stroke="#6b432d" strokeWidth="23"/>{Array.from({length:7},(_,j)=><Leaf key={j} x={(j%3)*32-30} y={j*22-35} s={.9} r={j*25} f={f} color={j%2?"#64804b":"#8b9b4f"}/>)}</g>)}
 <path d="M0 1270 H1080 V1375 H0Z" fill="#344b3c" stroke="#182d2b" strokeWidth="14"/>
 {Array.from({length:13},(_,i)=><path key={i} d={`M${i*92} 1270 V1375`} stroke="#182d2b" strokeWidth="18"/>)}
 <path d="M0 1375 L1080 1375 L1250 1920 L-170 1920Z" fill="url(#path)" stroke="#806f70" strokeWidth="12"/>
 <path d="M0 1680 L1080 1680" stroke="#6e6068" strokeWidth="9" opacity=".5"/><path d={`M${(f*5)%260-260} 1380 L${(f*5)%260+30} 1920 M${(f*5)%260} 1380 L${(f*5)%260+290} 1920 M${(f*5)%260+260} 1380 L${(f*5)%260+550} 1920 M${(f*5)%260+520} 1380 L${(f*5)%260+810} 1920`} stroke="#756a70" strokeWidth="5" opacity=".32"/>
 <g filter="url(#shadow)" transform="translate(250 820)"><path d="M0 20 L35 -70 L70 20Z" fill="#1b2030"/><path d="M18 12 L35 -42 L54 12Z" fill="#ffd66b"/><path d="M35 20 V600" stroke="#1b2030" strokeWidth="17"/><path d="M-4 610 H74" stroke="#1b2030" strokeWidth="26"/></g>
 <g filter="url(#shadow)" transform="translate(80 1390)"><path d="M0 0 H180 V55 H0Z M0 85 H180 V140 H0Z" fill="#a96535" stroke="#673d2b" strokeWidth="9"/></g>
 {Array.from({length:18},(_,i)=><Leaf key={i} x={(i*137-f*3.2+2240)%1120-20} y={1180+(i%5)*105} s={.35+(i%3)*.12} r={i*29} f={f} color={i%2?"#e4c451":"#7d8b48"}/>)}
 {Array.from({length:5},(_,i)=><g key={i} transform={`translate(${720+i*95-f*1.15} ${1040+(i%2)*60})`}><path d="M0 100 V-40 H62 V100Z" fill="#6d70a6" stroke="#494d80" strokeWidth="7"/><rect x="13" y="-20" width="13" height="18" fill="#ffd76c"/><rect x="38" y="25" width="13" height="18" fill="#ffd76c"/></g>)}
 {scene===0&&<g>{Array.from({length:4},(_,i)=><Bird key={i} x={720+i*80} y={360+i*45} f={f}/>)}</g>}
 {scene===1&&<g>{Array.from({length:9},(_,i)=><g key={i} transform={`translate(${260+i*66} ${600+Math.sin(f/9+i)*18}) rotate(${Math.sin(f/8+i)*18})`}><path d="M0 0 Q-22 -30 0 -52 Q22 -30 0 0Z" fill="#fff0d8" stroke="#d6b98d" strokeWidth="3"/></g>)}</g>}
 {scene===2&&<g transform="translate(540 760)" opacity={.9}><path d="M0 -115 C-115 -165 -175 -45 -95 35 C-35 100 0 135 0 135 C0 135 35 100 95 35 C175 -45 115 -165 0 -115Z" fill="#d75e72" stroke="#9c3857" strokeWidth="12"/><path d="M-70 -45 Q-30 -100 0 -60" fill="none" stroke="#ffd8ba" strokeWidth="10"/></g>}
 {scene===3&&<g>{Array.from({length:6},(_,i)=><g key={i} transform={`translate(${160+i*145} ${500+Math.sin(f/10+i)*24})`}><path d="M0 0 Q25 -30 48 0 Q24 28 0 0Z" fill="#fff0d8" stroke="#d6b98d" strokeWidth="3"/></g>)}</g>}
 {scene===5&&<g transform={`translate(690 530) scale(${.88+smooth(f%95,5,20)*.12})`} filter="url(#shadow)"><path d="M-10 -65 Q-10 -125 65 -125 H235 Q300 -125 300 -65 V45 Q300 100 245 100 H100 L40 150 L48 98 H55 Q-10 98 -10 45Z" fill="#f7e8ce" stroke="#a58a71" strokeWidth="9"/><path d="M25 28 Q70 -25 112 22 Q154 -30 220 24" fill="none" stroke="#b88f70" strokeWidth="7"/><g transform="translate(145 4)"><circle cx="0" cy="-36" r="22" fill="#e6bd9a" stroke="#9f755f" strokeWidth="5"/><path d="M-23 -42 Q-15 -72 14 -58 Q32 -47 18 -24 Q8 -43 -8 -43Z" fill="#3a2630" stroke="#251b29" strokeWidth="4"/><path d="M-34 8 Q-8 -12 18 8 L35 54 L-48 54Z" fill="#b5a4a0" stroke="#806b70" strokeWidth="5"/></g><g transform="translate(70 18)"><circle cx="0" cy="-28" r="19" fill="#f0c8a6" stroke="#9f755f" strokeWidth="5"/><path d="M-21 -35 Q-8 -62 17 -45 L21 -23 Q2 -39 -21 -35Z" fill="#30202a"/><path d="M-32 8 Q0 -12 28 10 L42 52 L-43 52Z" fill="#d8b66f" stroke="#9f755f" strokeWidth="5"/></g><path d="M34 62 Q120 78 220 60" fill="none" stroke="#c7a16f" strokeWidth="5" strokeDasharray="7 9"/></g>}
</svg>;
const Scene=({index,local})=>{
 const enter=smooth(local,2,16), leave=1-smooth(local,80,94);
 const cap=enter*leave;
 const zoom=interpolate(local,[0,95],[1.01,1.07],clamp);
 const textY=interpolate(local,[2,18],[28,0],clamp);
 return <AbsoluteFill style={{overflow:"hidden",background:"#1c2037"}}>
  <div style={{position:"absolute",inset:-30,transform:`scale(${zoom})`}}><Background f={local} scene={index}/></div>
  <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,rgba(17,27,51,.03),rgba(18,18,38,.06) 65%,rgba(18,18,38,.24))"}}/>
  <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",padding:"0 64px 245px",boxSizing:"border-box",opacity:cap,transform:`translateY(${textY}px)`}}>
   <div style={{width:"100%",padding:"25px 30px",boxSizing:"border-box",background:"linear-gradient(135deg,rgba(28,24,44,.92),rgba(65,39,55,.9))",border:"2px solid rgba(246,201,90,.9)",borderRadius:18,boxShadow:"0 15px 38px rgba(20,15,30,.35)"}}>
    <div style={{fontFamily:"Noto Serif Devanagari, serif",fontSize:46,fontWeight:700,lineHeight:1.45,textAlign:"center",color:"#ffe8b5",textShadow:"0 3px 12px #171426",letterSpacing:".2px"}}>{LINES[index]}</div>
   </div>
  </AbsoluteFill>
  <div style={{position:"absolute",left:0,right:0,bottom:90,textAlign:"center",fontSize:18,letterSpacing:7,color:"#fff0c9",opacity:.8}}>ISHQ  •  ALFAAZ  •  EHSAAS</div>
  <AbsoluteFill style={{opacity:1-cap,pointerEvents:"none",background:"linear-gradient(110deg,transparent 25%,rgba(255,230,172,.8) 48%,rgba(199,98,122,.6) 52%,transparent 75%)",transform:`translateX(${interpolate(local,[82,95],[520,-520],clamp)}px) rotate(-8deg)`}}/>
  <div style={{position:"absolute",inset:-30,transform:`scale(${zoom})`,pointerEvents:"none"}}><svg width="100%" height="100%" viewBox="0 0 1080 1920"><Boy f={local} scene={index}/></svg></div>
 </AbsoluteFill>;
};
export const ShayariReel=()=>{
 const f=useCurrentFrame();
 const scene=Math.min(5,Math.floor(f/95));
 const local=f-scene*95;
 return <AbsoluteFill style={{background:ink,overflow:"hidden"}}>
  {Array.from({length:6},(_,i)=>{const rel=f-i*95;if(rel<0||rel>=95)return null;const op=interpolate(rel,[0,8,87,95],[0,1,1,0],clamp);return <AbsoluteFill key={i} style={{opacity:op}}><Scene index={i} local={rel}/></AbsoluteFill>;})}
 </AbsoluteFill>;
};
