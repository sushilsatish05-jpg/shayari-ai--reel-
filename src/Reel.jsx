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
 const phase=f/6.8, stride=Math.sin(phase), counter=Math.sin(phase+Math.PI);
 const liftA=Math.max(0,stride)*23, liftB=Math.max(0,counter)*23;
 const kneeA=Math.max(0,stride)*25, kneeB=Math.max(0,counter)*25;
 const bob=Math.abs(Math.sin(phase*2))*3.2;
 const torsoTurn=Math.sin(phase)*3.8;
 const headTilt=Math.sin(phase+0.5)*2.8;
 const special=scene===2||scene===3||scene===4;
 const armSwing=special?Math.sin(phase)*5:stride*27;
 const skin="#efc4a3", skinShade="#bd8e77", hoodie="#f0e3cf", hoodieShade="#d8c6ad";
 return <g transform="translate(540 1500) scale(1.2) translate(0 -397)">
  <ellipse cx="0" cy="399" rx="91" ry="11" fill="#17182d" opacity=".28"/>
  <g transform={`translate(0 ${bob}) rotate(${torsoTurn} 0 130)`}>
   {/* backpack sits behind the shoulder and moves with the torso */}
   <g filter="url(#shadow)">
    <path d="M-70 65 Q-105 78 -103 147 L-91 231 Q-83 250 -57 237 L-43 93Z" fill="#343047" stroke="#17182d" strokeWidth="8"/>
    <path d="M-88 104 Q-103 153 -84 207 L-62 212 L-57 126Z" fill="#51435a" stroke="#282338" strokeWidth="5"/>
    <path d="M-82 184 L-57 188 L-57 218 L-82 220Z" fill="#b58a58" stroke="#5e4b4a" strokeWidth="4"/>
   </g>
   {/* legs: independently hinged at the hips, with bent knees and lifting shoes */}
   <g transform={`translate(-27 220) rotate(${stride*23})`}>
    <path d="M-17 0 Q-28 40 -22 79 L-16 91 Q0 101 18 88 L22 75 Q22 36 16 0Z" fill="#29283a" stroke="#151629" strokeWidth="7"/>
    <g transform={`translate(0 82) rotate(${-kneeA*.65})`}>
     <path d="M-16 0 Q-20 32 -15 72 L-10 145 Q8 155 25 143 L21 73 Q18 34 17 0Z" fill="#302e42" stroke="#151629" strokeWidth="7"/>
     <path d="M-11 25 L17 28 M-10 93 L20 94" stroke="#555064" strokeWidth="4" opacity=".65"/>
     <g transform={`translate(-9 ${140-liftA}) rotate(${-stride*8})`}>
      <path d="M-5 0 Q-22 13 -17 29 Q-4 42 34 34 L55 22 L48 5 L18 -1Z" fill="#f4e7d4" stroke="#a18e7c" strokeWidth="6"/>
      <path d="M-17 27 Q14 43 55 22 L59 35 Q21 54 -18 40Z" fill="#8c7a7d" stroke="#655b66" strokeWidth="4"/>
      <path d="M5 10 L29 13" stroke="#b8a69a" strokeWidth="3"/>
     </g>
    </g>
   </g>
   <g transform={`translate(27 220) rotate(${counter*23})`}>
    <path d="M-17 0 Q-22 38 -22 77 L-17 92 Q1 100 18 88 L22 75 Q20 34 16 0Z" fill="#302e42" stroke="#151629" strokeWidth="7"/>
    <g transform={`translate(0 82) rotate(${-kneeB*.65})`}>
     <path d="M-16 0 Q-20 32 -15 72 L-10 145 Q8 155 25 143 L21 73 Q18 34 17 0Z" fill="#29283a" stroke="#151629" strokeWidth="7"/>
     <path d="M-11 25 L17 28 M-10 93 L20 94" stroke="#555064" strokeWidth="4" opacity=".65"/>
     <g transform={`translate(-9 ${140-liftB}) rotate(${-counter*8})`}>
      <path d="M-5 0 Q-22 13 -17 29 Q-4 42 34 34 L55 22 L48 5 L18 -1Z" fill="#f4e7d4" stroke="#a18e7c" strokeWidth="6"/>
      <path d="M-17 27 Q14 43 55 22 L59 35 Q21 54 -18 40Z" fill="#8c7a7d" stroke="#655b66" strokeWidth="4"/>
      <path d="M5 10 L29 13" stroke="#b8a69a" strokeWidth="3"/>
     </g>
    </g>
   </g>
   {/* hoodie body, shaped with a slight walking lean */}
   <path d="M-66 55 Q-45 22 -12 36 L12 36 Q47 23 67 58 L79 185 Q47 218 0 215 Q-48 218 -79 184Z" fill={hoodie} stroke="#a9957e" strokeWidth="8" filter="url(#shadow)"/>
   <path d="M-62 74 Q-46 115 -43 186 L-67 178 Q-82 126 -72 91Z" fill={hoodieShade}/>
   <path d="M-30 47 Q0 72 30 47" fill="none" stroke="#c5b198" strokeWidth="7"/>
   <path d="M-12 66 L-17 106 M12 66 L17 106" stroke="#b49b80" strokeWidth="4" strokeLinecap="round"/>
   <path d="M-32 153 Q0 141 32 153 L38 184 Q0 197 -38 184Z" fill="#e4d3bb" stroke="#c0aa8f" strokeWidth="4"/>
   <path d="M-22 164 Q0 157 22 164" fill="none" stroke="#c0aa8f" strokeWidth="3"/>
   {/* sleeves and forearms swing opposite to the legs */}
   <g transform={`translate(-59 72) rotate(${special?-27-armSwing*.28:-armSwing})`}>
    <path d="M0 0 Q-29 30 -25 72 L-16 111" fill="none" stroke={hoodie} strokeWidth="25" strokeLinecap="round"/>
    <path d="M-23 51 L-37 77" stroke={hoodieShade} strokeWidth="4" opacity=".75"/>
    <g transform="translate(-16 110) rotate(-9)"><path d="M0 0 Q-11 12 -4 27 Q6 38 17 26 L15 8Z" fill={skin} stroke={skinShade} strokeWidth="5"/><path d="M-1 18 L11 23" stroke="#d5a58a" strokeWidth="3"/></g>
   </g>
   <g transform={`translate(59 72) rotate(${special?18+armSwing*.28:armSwing})`}>
    <path d="M0 0 Q29 30 25 72 L16 111" fill="none" stroke={hoodie} strokeWidth="25" strokeLinecap="round"/>
    <path d="M23 51 L37 77" stroke={hoodieShade} strokeWidth="4" opacity=".75"/>
    <g transform="translate(16 110) rotate(9)"><path d="M0 0 Q11 12 4 27 Q-6 38 -17 26 L-15 8Z" fill={skin} stroke={skinShade} strokeWidth="5"/><path d="M1 18 L-11 23" stroke="#d5a58a" strokeWidth="3"/></g>
   </g>
   {/* neck, hood and head */}
   <path d="M-24 35 L-20 0 L22 0 L26 40Z" fill={skin} stroke={skinShade} strokeWidth="5"/>
   <path d="M-49 45 Q-66 19 -46 -2 Q0 -30 46 -2 Q66 18 49 48 L31 63 Q0 44 -31 63Z" fill="#e8d8c1" stroke="#aa967d" strokeWidth="6"/>
   <g transform={`rotate(${headTilt} 0 -55)`}>
    <path d="M-55 -24 Q-67 -84 0 -94 Q67 -84 55 -20 L42 35 Q0 61 -42 35Z" fill={skin} stroke="#8d6657" strokeWidth="7"/>
    <path d="M-62 -31 Q-91 -76 -38 -115 Q12 -143 54 -97 Q78 -64 54 -20 Q37 -57 12 -72 Q-8 -39 -62 -31Z" fill="#241a1b" stroke="#120f18" strokeWidth="7"/>
    <path d="M-43 -93 Q-30 -124 -4 -128 M8 -123 Q35 -120 51 -92" fill="none" stroke="#684333" strokeWidth="7" strokeLinecap="round"/>
    <path d="M-31 -10 Q-19 -1 -7 -9 M15 -9 Q28 -1 39 -10" fill="none" stroke="#57372f" strokeWidth="4" strokeLinecap="round"/>
    <path d="M-4 13 Q7 19 17 12" fill="none" stroke="#a66e62" strokeWidth="4" strokeLinecap="round"/>
    <path d="M-55 -47 Q-92 -56 -89 -12 Q-87 25 -52 21Z" fill="#f2e2c9" stroke="#aa967d" strokeWidth="7"/>
    <path d="M-54 -46 Q-87 -38 -79 -4" fill="none" stroke="#d2bda1" strokeWidth="5"/>
    {/* over-ear headphone and band */}
    <path d="M-75 -56 Q-70 -127 0 -130 Q68 -126 76 -57" fill="none" stroke="#27283b" strokeWidth="12"/>
    <rect x="-104" y="-43" width="24" height="70" rx="11" fill="#d8c9ad" stroke="#756b70" strokeWidth="6"/>
    <circle cx="-92" cy="-8" r="13" fill="#f0dfc6" stroke="#a9947b" strokeWidth="4"/>
    <circle cx="-92" cy="-8" r="5" fill="#a9947b"/>
    <path d="M75 -46 Q96 -36 91 8 Q88 28 72 23 L64 -13Z" fill="#d8c9ad" stroke="#756b70" strokeWidth="6"/>
   </g>
  </g>
 </g>;
};
const Background=({f,scene})=><svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#171b35"/><stop offset=".55" stopColor="#75475f"/><stop offset="1" stopColor="#d58b70"/></linearGradient>
  <linearGradient id="path" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d6bba0"/><stop offset="1" stopColor="#8c7d82"/></linearGradient><radialGradient id="lampGlow"><stop stopColor="#ffe9a5" stopOpacity=".62"/><stop offset=".35" stopColor="#ffd77c" stopOpacity=".22"/><stop offset="1" stopColor="#ffd77c" stopOpacity="0"/></radialGradient>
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
 <g filter="url(#shadow)" transform="translate(250 820)"><circle cx="35" cy="-22" r="150" fill="url(#lampGlow)"/><path d="M0 20 L35 -70 L70 20Z" fill="#1b2030"/><path d="M18 12 L35 -42 L54 12Z" fill="#ffd66b"/><path d="M35 20 V600" stroke="#1b2030" strokeWidth="17"/><path d="M-4 610 H74" stroke="#1b2030" strokeWidth="26"/></g><g filter="url(#shadow)" transform="translate(865 900) scale(.82)"><circle cx="35" cy="-22" r="145" fill="url(#lampGlow)"/><path d="M0 20 L35 -70 L70 20Z" fill="#1b2030"/><path d="M18 12 L35 -42 L54 12Z" fill="#ffd66b"/><path d="M35 20 V600" stroke="#1b2030" strokeWidth="17"/><path d="M-4 610 H74" stroke="#1b2030" strokeWidth="26"/></g>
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
  <AbsoluteFill style={{justifyContent:"flex-end",alignItems:"center",padding:"0 64px 105px",boxSizing:"border-box",opacity:cap,transform:`translateY(${textY}px)`}}>
   <div style={{width:"100%",padding:"25px 30px",boxSizing:"border-box",background:"linear-gradient(135deg,rgba(28,24,44,.92),rgba(65,39,55,.9))",border:"2px solid rgba(246,201,90,.9)",borderRadius:18,boxShadow:"0 15px 38px rgba(20,15,30,.35)"}}>
    <div style={{fontFamily:"Noto Serif Devanagari, serif",fontSize:43,fontWeight:700,lineHeight:1.45,textAlign:"center",color:"#ffe8b5",textShadow:"0 3px 12px #171426",letterSpacing:".2px"}}>{LINES[index]}</div>
   </div>
  </AbsoluteFill>
  <div style={{position:"absolute",left:0,right:0,bottom:28,textAlign:"center",fontSize:18,letterSpacing:7,color:"#fff0c9",opacity:.8}}>ISHQ  •  ALFAAZ  •  EHSAAS</div>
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
