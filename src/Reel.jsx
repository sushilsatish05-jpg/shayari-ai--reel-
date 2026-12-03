import React from "react";
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";

const TIMES=[[0,6.82],[7.46,12.68],[23.94,26.2],[26.2,28.3],[28.3,30.4],[30.4,32.5],[32.5,34.6],[34.6,36.64],[36.64,39.4],[39.4,42.1],[42.1,45.2],[45.2,48.2],[48.2,51],[51,54],[54,58.7]];
const PALETTES=[
["#30375f","#9581b4","#f2a6a4"],["#343e70","#a28bb0","#ffc18c"],
["#294f59","#83a77b","#ffd08a"],["#563451","#bd7890","#ffc18b"],
["#344d83","#8b78bb","#f3a4d4"],["#394d80","#8297c2","#ffd0a7"],
["#344c83","#a17bc2","#ffc0d7"],["#56375f","#c77d9e","#ffb7a2"],
["#102d3a","#478b70","#ffd078"],["#2c193f","#b15c78","#ffb27f"],
["#122b40","#56877f","#ffd092"],["#1b2148","#785b91","#ffc0a6"],
["#2a1946","#a95e78","#ffb18b"],["#302047","#c17a68","#ffd08e"],
["#171d42","#7561a2","#ffc0a8"]
];
const clamp={extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const ease=(f,a,b)=>Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],clamp));
const Rose=({x,y,s=1,turn=0})=><g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} filter="url(#shadow)"><path d="M0 0 Q-42 -18 -27 -51 Q-12 -77 5 -54 Q27 -83 44 -51 Q61 -15 0 0Z" fill="#d94f71" stroke="#8e365a" strokeWidth="7"/><path d="M0 0 Q5 42 0 78 M0 34 Q-38 12 -45 36 Q-20 61 0 42 M1 49 Q34 16 45 39 Q29 66 1 57" fill="#72945d" stroke="#385c48" strokeWidth="6"/></g>;
const Boy=({f,scene})=>{
 const walk=Math.sin(f/8), bob=Math.abs(Math.sin(f/4))*4;
 const x=interpolate(f,[0,110],[670,890],clamp);
 const arm=scene===2||scene===3? -42+Math.sin(f/10)*12:scene>=13?-30+Math.sin(f/12)*8:walk*22;
 return <g transform={`translate(${x} ${770+bob})`} filter="url(#shadow)">
  <ellipse cx="0" cy="228" rx="94" ry="15" fill="#10152c" opacity=".35"/>
  <g transform={`rotate(${walk*2} 0 70)`}>
   <path d="M-38 142 L-48 218 L-15 221 L8 151 M16 147 L22 220 L55 218 L45 143" fill="#292a43" stroke="#15182d" strokeWidth="9"/>
   <path d="M-51 217 Q-75 231 -31 241 L2 237 L-7 219Z M18 220 L13 239 Q45 250 72 235 L53 217Z" fill="#f0dfc7" stroke="#897c7d" strokeWidth="6"/>
   <path d="M-60 10 Q-42 -12 -9 -7 L33 -6 Q61 1 62 42 L48 157 Q0 179 -55 153 L-70 48Z" fill="#eee1d0" stroke="#9e8c7e" strokeWidth="9"/>
   <path d="M-55 20 Q-72 58 -66 108 L-47 137" fill="none" stroke="#d2c0ab" strokeWidth="25" strokeLinecap="round"/>
   <path d="M52 20 Q76 50 63 100 L49 132" fill="none" stroke="#eee1d0" strokeWidth="24" strokeLinecap="round" transform={`rotate(${arm} 52 20)`}/>
   <path d="M-25 -10 L-23 -39 L22 -39 L27 -8" fill="#d9a98d" stroke="#916b60" strokeWidth="6"/>
   <path d="M-51 -51 Q-63 -118 0 -123 Q63 -118 54 -50 L42 -8 Q0 19 -42 -8Z" fill="#e7b99a" stroke="#926e61" strokeWidth="7"/>
   <path d="M-58 -58 Q-78 -113 -27 -145 Q27 -166 56 -124 Q76 -91 52 -52 Q22 -90 -3 -99 Q-22 -66 -58 -58Z" fill="#241c27" stroke="#15121e" strokeWidth="7"/>
   <path d="M-29 -51 Q-17 -44 -6 -51 M14 -51 Q28 -44 38 -51" stroke="#49313a" strokeWidth="5" fill="none" strokeLinecap="round"/>
   <path d="M-5 -20 Q7 -12 18 -21" stroke="#a45f63" strokeWidth="4" fill="none" strokeLinecap="round"/>
   <path d="M-57 -53 Q-89 -48 -83 -9 Q-78 16 -51 8Z" fill="#e8d9c7" stroke="#998875" strokeWidth="6"/>
  </g>
 </g>;
};

 const Beloved=({f,scene})=><g transform={`translate(${scene<2?1370:scene<4?1450:scene<8?1510:scene<12?1430:1510} 770)`} filter="url(#shadow)">
  <ellipse cx="0" cy="226" rx="82" ry="14" fill="#17243a" opacity=".22"/>
  <path d="M-22 45 Q-68 68 -76 170 L-64 222 L64 222 L76 170 Q66 75 22 45Z" fill="#e9a8b6" stroke="#a65f83" strokeWidth="9"/>
  <path d="M-31 55 Q-78 0 -48 -73 Q-24 -129 22 -108 Q76 -89 55 -19 Q42 23 22 52Z" fill="#38243e" stroke="#21192e" strokeWidth="9"/>
  <path d="M-42 -30 Q-5 -8 37 -31" fill="none" stroke="#f4c9b5" strokeWidth="5" strokeLinecap="round"/>
  <path d="M-10 0 Q0 8 12 0" fill="none" stroke="#9a5368" strokeWidth="4" strokeLinecap="round"/>
  <path d="M-52 86 Q-95 110 -72 147" fill="none" stroke="#f1c1b8" strokeWidth="19" strokeLinecap="round" transform={`rotate(${Math.sin(f/18)*5} -52 86)`}/>
  <path d="M50 86 Q89 105 74 144" fill="none" stroke="#f1c1b8" strokeWidth="19" strokeLinecap="round"/>
 </g>;

const PaperWorld=({scene,f})=>{
 const p=PALETTES[scene], shift=Math.sin(f/26)*18;
 return <svg viewBox="0 0 1920 1080" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
 <defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stopColor={p[0]}/><stop offset=".64" stopColor={p[1]}/><stop offset="1" stopColor={p[2]}/></linearGradient>
  <linearGradient id="ground" x2="0" y2="1"><stop stopColor="#69765f"/><stop offset="1" stopColor="#283e3c"/></linearGradient>
  <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feOffset dy="9"/><feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <radialGradient id="glow"><stop stopColor="#ffe8a6" stopOpacity=".9"/><stop offset="1" stopColor="#ffe8a6" stopOpacity="0"/></radialGradient>
 </defs>
 <rect width="1920" height="1080" fill="url(#sky)"/>
 <circle cx={scene<2?1450:scene<8?1430:scene<12?440:1450} cy={scene===1?210:scene<8?280:scene<12?360:260} r={scene<2?130:scene<8?180:140} fill="#ffe4a2" opacity=".55"/>
 <circle cx="1450" cy="260" r="310" fill="url(#glow)"/>
 {Array.from({length:34},(_,i)=><path key={i} d={`M${(i*173+f*-.35)%2020} ${70+(i*67)%420} l0 -${8+(i%4)*3} m-${6+(i%3)*2} ${7+(i%4)*3} h${12+(i%3)*4}`} stroke="#fff0d1" strokeWidth="4" strokeLinecap="round" opacity={scene<8?.55:.25}/>)}
 <path d={`M0 700 Q340 ${570+shift} 650 700 T1300 680 T1920 660 V1080 H0Z`} fill="#77936a" stroke="#536c50" strokeWidth="18"/>
 <path d="M0 815 Q380 690 760 830 T1500 790 T1920 770 V1080 H0Z" fill="#526f61" stroke="#3d5a4c" strokeWidth="16"/>
 {Array.from({length:16},(_,i)=><g key={i} transform={`translate(${((i*155-f*1.5)%2100+2100)%2100-70} ${610+(i%4)*54})`} filter="url(#shadow)"><path d="M0 240 L-7 0" stroke="#4c382f" strokeWidth="20"/>{Array.from({length:6},(_,j)=><path key={j} d={`M0 ${j*15} q-58 -60 -72 -8 q40 40 72 8 M0 ${j*15} q58 -60 72 -8 q-40 40 -72 8`} fill={j%2?"#82945d":"#a0a16a"} stroke="#526749" strokeWidth="5"/>)}</g>)}
 <path d="M0 920 Q500 810 960 905 T1920 870 V1080 H0Z" fill="url(#ground)" stroke="#273c3b" strokeWidth="14"/>
 <path d="M760 1080 Q900 890 960 875 Q1040 910 1190 1080Z" fill="#b59a87" stroke="#746b71" strokeWidth="12"/>
 {scene===0&&<g filter="url(#shadow)"><path d="M1180 730 Q1350 500 1550 720" fill="none" stroke="#e5c6a5" strokeWidth="22"/><path d="M1260 700 Q1370 570 1480 700" fill="none" stroke="#d1a9a1" strokeWidth="13"/><path d="M1320 650 Q1380 590 1440 650" fill="none" stroke="#ffe8bd" strokeWidth="9"/></g>}
 {(scene===2||scene===3)&&<g>{Array.from({length:13},(_,i)=><Rose key={i} x={180+i*130} y={790+(i%3)*30+Math.sin(f/12+i)*12} s={.45+(i%3)*.12} turn={i*9}/>)}</g>}
 {(scene>=4&&scene<=7)&&<g>{Array.from({length:70},(_,i)=><g key={i} transform={`translate(${(i*137)%1900} ${(i*73)%520})`}><path d="M0 -11 L4 0 L16 4 L4 8 L0 20 L-4 8 L-16 4 L-4 0Z" fill="#fff0b7" opacity={.45+Math.sin(f/8+i)*.3}/></g>)}</g>}
 {scene===8||scene===9?<g filter="url(#shadow)"><path d="M1320 720 Q1420 560 1520 720" fill="none" stroke="#efc7a0" strokeWidth="20"/><path d="M1350 710 Q1420 610 1490 710" fill="none" stroke="#ffe6b0" strokeWidth="8"/>{Array.from({length:12},(_,i)=><path key={i} d={`M${1300+i*22} 760 l${Math.sin(i)*12} -${30+i%3*12}`} stroke="#e9c47b" strokeWidth="5"/>)}</g>:null}
 {scene===10||scene===11?<g>{Array.from({length:10},(_,i)=><g key={i} transform={`translate(${200+i*165} ${830+Math.sin(f/12+i)*10})`}><ellipse cx="0" cy="0" rx="48" ry="17" fill="#e4c89c" opacity=".4"/><path d="M-38 -8 Q0 -28 38 -8" fill="none" stroke="#f8d7a6" strokeWidth="7" strokeDasharray="7 9"/></g>)}</g>:null}
 {scene>=12&&<g filter="url(#shadow)"><path d="M1260 720 Q1260 500 1450 520 Q1640 540 1640 720" fill="#c59a85" stroke="#694b5a" strokeWidth="20"/><path d="M1305 720 V590 Q1450 470 1595 590 V720" fill="#342d4a" stroke="#e6bd9a" strokeWidth="10"/><path d="M1370 620 Q1450 540 1530 620" fill="none" stroke="#f7d9a6" strokeWidth="10"/></g>}
 {scene===2||scene===3?<Rose x={scene===2?1030:1150} y={620+Math.sin(f/8)*18} s={1.25} turn={-12}/>:null}
 <g transform={`translate(${scene<2?250:scene<4?350:scene<8?280:scene<12?250:360} 540)`} opacity=".85"><path d="M0 0 Q-40 -30 -60 0 Q-30 36 0 0 Q30 -35 60 0 Q30 35 0 0Z" fill="#e5b7a5" stroke="#8e6571" strokeWidth="8"/></g>
 <g transform="translate(0 0)"><Boy f={f} scene={scene}/>{(scene===0||scene===1||scene===3||scene===4||scene===5||scene===6||scene===7||scene===12||scene===13||scene===14)&&<Beloved f={f} scene={scene}/>}</g>
 </svg>;
};
export const ShayariReel=()=>{
 const f=useCurrentFrame();
 const sec=f/30;
 const found=TIMES.findIndex(([a,b])=>sec>=a&&sec<b);
 const idx=found<0?(sec<23.94?1:7):found;
 const active=found>=0;
 const [a,b]=TIMES[idx];
 const local=sec-a, dur=b-a;
 const fade=active?Math.min(ease(local,0,.4),1-ease(local,dur-.4,dur)):0;
 const zoom=1+interpolate(Math.max(0,Math.min(local,dur)),[0,dur],[0,.055],clamp);
 const pan=interpolate(Math.max(0,Math.min(local,dur)),[0,dur],[-18,18],clamp);
 const sceneIn=ease(local,0,.65);
 return <AbsoluteFill style={{background:"#11182f",overflow:"hidden"}}>
  <Audio src={staticFile("song.mp3")} volume={1}/>
  <AbsoluteFill style={{transform:`translateX(${pan}px) scale(${zoom})`,filter:"saturate(1.5) contrast(1.06) brightness(1.12)" ,opacity:sceneIn}}><PaperWorld scene={idx} f={f}/></AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(13,18,38,.04),rgba(13,18,38,.05) 55%,rgba(13,18,38,.16))"}}/>
 </AbsoluteFill>;
};
