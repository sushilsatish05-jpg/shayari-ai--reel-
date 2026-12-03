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
 const walk=Math.sin(f/7)*18, lift=Math.max(0,Math.sin(f/7))*10;
 const arm=scene===2? -24:scene===3? 12:scene===4? -10:0;
 return <g transform="translate(540 1500) scale(1.18) translate(0 -390)">
  <ellipse cx="8" cy="405" rx="108" ry="17" fill="#17182d" opacity=".32"/>
  <g transform="translate(0 0)">
   <path d="M-54 65 Q-130 120 -115 260 L-76 284 L-25 155Z" fill="#272338" stroke="#101326" strokeWidth="8"/>
   <path d="M-72 98 Q-125 205 -125 270 Q-119 290 -94 281 L-42 181" fill="#383047" stroke="#18182a" strokeWidth="7"/>
   <path d={`M-28 240 L${-58+walk*.55} ${340-lift} L${-10+walk*.7} ${350-lift} L38 255Z`} fill="#262437" stroke="#141628" strokeWidth="8"/>
   <path d={`M38 245 L${50-walk*.55} ${345-Math.max(0,-Math.sin(f/7))*10} L${100-walk*.7} ${348-Math.max(0,-Math.sin(f/7))*10} L94 245Z`} fill="#252437" stroke="#141628" strokeWidth="8"/>
   <path d={`M${-60+walk*.55} ${340+Math.max(0,walk*.35)} L${-80+walk*.55} ${370-lift} Q${-42+walk*.55} ${392-lift} ${5+walk*.55} ${375-lift} L${walk*.55} ${350-lift}Z`} fill="#f4e6d1" stroke="#9c8978" strokeWidth="7"/>
   <path d={`M${48-walk*.55} ${345+Math.max(0,-walk*.35)} L${37-walk*.55} ${375-Math.max(0,-Math.sin(f/7))*10} Q${85-walk*.55} ${397-Math.max(0,-Math.sin(f/7))*10} ${126-walk*.55} ${370-Math.max(0,-Math.sin(f/7))*10} L${102-walk*.55} ${350-Math.max(0,-Math.sin(f/7))*10}Z`} fill="#f4e6d1" stroke="#9c8978" strokeWidth="7"/>
   <path d="M-72 54 Q-115 65 -125 120 L-96 190 Q-28 210 48 180 L72 78 Q22 30 -72 54Z" fill="#f3e5ce" stroke="#a9957d" strokeWidth="8"/>
   <path d="M-64 70 Q-42 118 -30 165 L-82 171 Q-110 120 -95 91Z" fill="#e5d3b8"/>
   <path d={`M-78 104 Q-116 ${150+arm} -93 ${198+arm} L-62 ${194+arm} L-45 145`} fill="none" stroke="#e9d8bf" strokeWidth="24" strokeLinecap="round"/>
   <path d={`M48 104 Q82 ${145-arm} 56 ${190-arm} L32 ${187-arm}`} fill="none" stroke="#e9d8bf" strokeWidth="24" strokeLinecap="round"/>
   <path d="M-70 68 Q-44 25 -4 45 Q31 27 59 69 L43 100 Q-6 85 -54 102Z" fill="#e8d6bd" stroke="#aa967d" strokeWidth="7"/>
   <path d="M-57 -4 Q-65 -78 0 -83 Q66 -77 57 -1 L42 49 L-42 49Z" fill="#f0c5a4" stroke="#8d6657" strokeWidth="7"/>
   <path d="M-61 -18 Q-90 -68 -35 -105 Q15 -132 54 -86 Q77 -58 54 -15 Q34 -50 13 -61 Q-8 -31 -61 -18Z" fill="#241a1b" stroke="#120f18" strokeWidth="7"/>
   <path d="M-47 -80 Q-35 -116 -5 -119 M9 -113 Q39 -111 52 -80" fill="none" stroke="#5b382b" strokeWidth="7" strokeLinecap="round"/>
   <path d="M-31 -5 Q-18 1 -7 -5" fill="none" stroke="#57372f" strokeWidth="4" strokeLinecap="round"/>
   <path d="M17 -5 Q30 1 39 -5" fill="none" stroke="#57372f" strokeWidth="4" strokeLinecap="round"/>
   <path d="M-55 -45 Q-93 -52 -89 -8 Q-87 30 -52 24Z" fill="#f2e2c9" stroke="#aa967d" strokeWidth="7"/>
   <path d="M-54 -43 Q-87 -35 -79 -1" fill="none" stroke="#d2bda1" strokeWidth="5"/>
   <path d="M-87 58 Q-125 70 -130 166 Q-128 209 -98 211 Q-68 200 -61 135Z" fill="#242235" stroke="#111326" strokeWidth="7"/>
   <path d="M-105 96 Q-82 110 -72 148" fill="none" stroke="#51465a" strokeWidth="5"/>
   <path d="M-88 -57 Q-105 -42 -102 -11" fill="none" stroke="#f2e4d0" strokeWidth="13" strokeLinecap="round"/>
   <circle cx="-99" cy="-6" r="23" fill="#f0dfc6" stroke="#a9947b" strokeWidth="6"/>
   <circle cx="-99" cy="-6" r="7" fill="#a9947b"/>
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
  <AbsoluteFill style={{pointerEvents:"none"}}><svg width="100%" height="100%" viewBox="0 0 1080 1920"><Boy f={local} scene={index}/></svg></AbsoluteFill>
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
