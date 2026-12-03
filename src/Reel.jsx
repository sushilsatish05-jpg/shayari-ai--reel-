import React from "react";
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";

// Fifteen lyric beats; the instrumental bridge (12.68–23.94s) carries the
// same paper-world forward rather than introducing an unrelated cut.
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
 ["#10152e","#403456","#d58a8a"]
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
function Boy({f,beat,bridge=false}) {
 const t=f/30, stride=Math.sin(t*5.4), bob=Math.abs(Math.sin(t*2.7))*8;
 const progress=interpolate(f,[0,1761],[0,1],C);
 const x=interpolate(f,[0,1761],[270,410],C)+Math.sin(t*.55)*18;
 const reach=beat>=2?Math.max(0,Math.sin(t*1.15)) : Math.sin(t*1.8)*.25;
 return <g transform={`translate(${x} ${1390+bob})`} filter="url(#paperShadow)">
  <ellipse cx="0" cy="294" rx="132" ry="22" fill="#0b1024" opacity=".35"/>
  <g transform={`rotate(${stride*1.8} 0 105)`}>
   <path d={`M-52 190 L-67 278 L-20 282 L8 202 M18 198 L30 280 L75 276 L56 188`} fill="#25243d" stroke="#11172d" strokeWidth="12" strokeLinejoin="round"/>
   <path d="M-72 274 Q-111 295 -60 310 L-8 305 L-18 280Z M25 279 L20 305 Q67 319 103 294 L72 277Z" fill="#ead9c5" stroke="#8b7480" strokeWidth="7"/>
   <path d="M-78 27 Q-49 -10 -8 -8 L49 0 Q83 15 82 75 L64 205 Q0 230 -68 199 L-91 77Z" fill="#d9c7b7" stroke="#756579" strokeWidth="12"/>
   <path d="M-65 44 Q-112 90 -82 171" fill="none" stroke="#c5ad9f" strokeWidth="31" strokeLinecap="round"/>
   <path d="M67 43 Q111 92 96 152" fill="none" stroke="#d9c7b7" strokeWidth="31" strokeLinecap="round" transform={`rotate(${-42-reach*34} 67 43)`}/>
   <path d="M-27 2 L-26 -45 L28 -45 L30 7" fill="#bd8c78" stroke="#795b62" strokeWidth="7"/>
   <path d="M-63 -65 Q-80 -139 -2 -150 Q72 -149 66 -68 L47 -5 Q-2 28 -49 -8Z" fill="#c9957e" stroke="#765b64" strokeWidth="9"/>
   <path d="M-67 -73 Q-95 -145 -35 -183 Q36 -211 75 -154 Q96 -112 62 -68 Q22 -117 -9 -122 Q-30 -77 -67 -73Z" fill="#201d30" stroke="#111322" strokeWidth="9"/>
   <path d="M-42 -57 Q-29 -49 -17 -57 M15 -57 Q29 -49 42 -57" fill="none" stroke="#342638" strokeWidth="6" strokeLinecap="round"/>
   <path d="M-5 -25 Q8 -16 20 -25" fill="none" stroke="#8d5262" strokeWidth="5" strokeLinecap="round"/>
   <path d="M-69 -75 Q-104 -67 -96 -19 Q-90 16 -62 11Z" fill="#d8c8b5" stroke="#806b72" strokeWidth="7"/>
   <path d="M-52 10 Q-2 -2 45 12" fill="none" stroke="#b08b85" strokeWidth="5" opacity=".7"/>
  </g>
 </g>;
}
function Girl({f,beat}) {
 const t=f/30, sway=Math.sin(t*1.25)*5;
 const x=beat<2?750:beat<8?790:beat<12?760:790;
 return <g transform={`translate(${x} 1350)`} filter="url(#paperShadow)">
  <ellipse cx="0" cy="320" rx="118" ry="20" fill="#0b1024" opacity=".32"/>
  <path d="M-50 90 Q-112 146 -104 288 L-70 315 L73 315 L104 286 Q93 143 47 88Z" fill="#b96583" stroke="#713c62" strokeWidth="11"/>
  <path d="M-38 91 Q-103 38 -84 -69 Q-69 -166 17 -166 Q111 -152 86 -44 Q76 25 48 100 Q9 65 -38 91Z" fill="#2b2039" stroke="#17162c" strokeWidth="12"/>
  <path d="M-40 -35 Q-13 -22 6 -34 M22 -35 Q42 -22 56 -34" fill="none" stroke="#e7c0ad" strokeWidth="6" strokeLinecap="round"/>
  <path d="M-5 8 Q9 17 22 7" fill="none" stroke="#8d4c65" strokeWidth="5" strokeLinecap="round"/>
  <path d={`M-76 137 Q-136 186 -92 236`} fill="none" stroke="#d49a9d" strokeWidth="26" strokeLinecap="round" transform={`rotate(${sway} -76 137)`}/>
  <path d="M73 138 Q135 174 111 227" fill="none" stroke="#d49a9d" strokeWidth="26" strokeLinecap="round"/>
  <path d="M-81 -77 Q-117 -12 -82 75" fill="none" stroke="#6b3e61" strokeWidth="17" strokeLinecap="round"/>
  <path d="M76 -95 Q122 -11 84 87" fill="none" stroke="#6b3e61" strokeWidth="17" strokeLinecap="round"/>
  <path d="M-38 -151 Q-11 -185 25 -166" fill="none" stroke="#e2a1a7" strokeWidth="12" strokeLinecap="round"/>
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
 const moonX=beat<2?770:beat<8?820:beat<12?350:800;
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
  <g transform="translate(0 0)"><Boy f={f} beat={beat}/>{beat!==2&&beat!==3&&beat!==7&&<Girl f={f} beat={beat}/>}</g>
  {beat===0&&<g opacity=".9"><PaperFlower x={895} y={660} s={.45}/><Bird x={230+drift} y={590} s={.5}/></g>}
  {beat===14&&<path d="M420 1420 Q540 1320 670 1420" fill="none" stroke="#f1d5a6" strokeWidth="9" strokeLinecap="round"/>}
 </svg>;
}
export const ShayariReel=()=>{
 const f=useCurrentFrame(), sec=f/30;
 const found=BEATS.findIndex(([a,b])=>sec>=a&&sec<b);
 const beat=found<0?(sec<23.94?1:14):found;
 const [a,b]=BEATS[beat], local=clamp(sec-a,0,b-a);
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
