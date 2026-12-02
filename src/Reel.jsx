import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

const LINES = [
  "Log baste hain samundar se lekin,",
  "hum tumhari aankhon mein doobne ko taiyaar hain.",
  "Kisko dekhne ki chahat karein,",
  "tumko dekh liya hai ek baar.",
  "Tumhari zulfon ki gehrai hai bahut,",
  "aur humko pasand nahi aata hai kinara.",
  "Log kehte hain chaand ka tukda ho tum,",
  "hum kehte hain chaand tukda hai tumhara."
];
const C = {
  ink:"#080d25", navy:"#101e43", blue:"#273565", violet:"#494477",
  plum:"#241331", plum2:"#391b3b", rose:"#a52e78", pink:"#d73591",
  gold:"#ffc83e", gold2:"#f59e24", cream:"#ffe9b4", paper:"#6c6298"
};
const clamp={extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const ease=(f,a,b)=>Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],clamp));
const drift=(f,n=1)=>Math.sin(f/13+n)*12;
const wave=(f,base,amp,phase=0)=>`M -80 ${base} C 160 ${base+Math.sin(f/15+phase)*amp} 260 ${base-amp} 440 ${base+Math.sin(f/17+phase)*amp} S 760 ${base-amp} 1160 ${base+Math.sin(f/14+phase)*amp} L 1160 2000 L -80 2000Z`;

const Star=( {x,y,r=5,delay=0,f} ) => {
 const a=.45+.5*(.5+.5*Math.sin((f+delay)/9));
 return <g transform={`translate(${x+drift(f+delay,delay)*.12} ${y+Math.sin((f+delay)/18)*5})`} opacity={a}>
  <path d={`M 0 ${-r*1.8} L ${r*.45} ${-r*.45} L ${r*1.8} 0 L ${r*.45} ${r*.45} L 0 ${r*1.8} L ${-r*.45} ${r*.45} L ${-r*1.8} 0 L ${-r*.45} ${-r*.45}Z`} fill={C.gold}/>
 </g>;
};
const Flower=({x,y,s=1,f,delay=0})=><g transform={`translate(${x+Math.sin((f+delay)/20)*8} ${y+Math.cos((f+delay)/19)*5}) rotate(${Math.sin((f+delay)/24)*8}) scale(${s})`}>
 {Array.from({length:5},(_,i)=><ellipse key={i} cx="0" cy="-13" rx="7" ry="13" transform={`rotate(${i*72})`} fill={C.rose} stroke="#5b1b51" strokeWidth="2"/>)}<circle r="4" fill={C.gold}/>
 </g>;

const Girl=({f,scene})=>{
 const sway=Math.sin(f/10)*8, hair=Math.sin(f/8)*18, turn=Math.sin(f/23)*4;
 return <g transform={`translate(${scene===1?14:0} ${Math.sin(f/8)*5})`}>
  <ellipse cx="540" cy="1465" rx="118" ry="18" fill="#030719" opacity=".5"/>
  <g strokeLinecap="round" strokeLinejoin="round">
   <path d="M500 1250 Q475 1350 445 1450 M572 1250 Q596 1350 624 1450" fill="none" stroke="#070b1d" strokeWidth="30"/>
   <path d="M445 1450 l-25 8 M624 1450 l28 8" stroke="#070b1d" strokeWidth="23"/>
   <path d="M482 1000 Q540 965 596 1000 L628 1270 Q540 1310 452 1270Z" fill="#090d24" stroke="#5a4b79" strokeWidth="5"/>
   <path d="M482 1000 Q510 980 540 990 L540 1288 Q480 1290 452 1270Z" fill="#211b3e"/>
   <path d={`M492 1040 Q455 ${1100+sway} 426 1160 M590 1040 Q628 ${1090-sway} 655 1150`} fill="none" stroke="#080d22" strokeWidth="27"/>
   <circle cx="426" cy={1160+sway} r="13" fill="#d49a78"/><circle cx="655" cy={1150-sway} r="13" fill="#d49a78"/>
  </g>
  <g transform={`rotate(${turn} 540 880)`}>
   <path d="M484 840 Q478 760 540 760 Q612 765 603 858 Q585 830 566 818 Q535 851 484 840Z" fill="#05091c"/>
   <ellipse cx="540" cy="870" rx="59" ry="75" fill="#c88b79"/>
   <path d="M483 855 Q460 800 514 766 Q583 735 615 815 Q634 870 596 930 Q610 850 563 818 Q525 852 483 855Z" fill="#070b20"/>
   <path d={`M590 810 C ${670+hair} 835 ${690+hair} 940 ${650+hair} 1030 S ${710-hair} 1190 ${610+hair/2} 1240`} fill="none" stroke="#080c22" strokeWidth="33" strokeLinecap="round"/>
   <path d={`M600 835 C ${665+hair} 900 ${650+hair} 1000 ${625+hair} 1090`} fill="none" stroke="#4a345e" strokeWidth="8" strokeLinecap="round"/>
   <path d={`M605 850 C ${735+hair} 900 ${770+hair} 1050 ${690+hair} 1160`} fill="none" stroke="#0c102b" strokeWidth="15" strokeLinecap="round"/>
   <path d={`M488 850 Q470 950 ${490+hair/3} 1030 Q465 970 470 910`} fill="none" stroke="#080c22" strokeWidth="20" strokeLinecap="round"/>
   <circle cx="520" cy="875" r="4" fill="#090d24"/><path d="M529 913 Q540 920 550 911" fill="none" stroke="#713c50" strokeWidth="3"/>
   <Flower x={580} y={835} s={.7} f={f}/>
  </g>
 </g>;
};

const Boy=({f})=><g transform={`translate(0 ${Math.sin(f/9)*4})`}>
 <circle cx="350" cy="1120" r="32" fill="#05091b"/>
 <path d="M318 1150 Q350 1135 380 1150 L402 1350 L295 1350Z" fill="#05091b"/>
 <path d="M317 1200 Q280 1250 300 1300 M382 1200 Q410 1240 426 1270" stroke="#05091b" strokeWidth="24" fill="none" strokeLinecap="round"/>
 <path d="M320 1340 L310 1460 M380 1340 L395 1460" stroke="#05091b" strokeWidth="27" strokeLinecap="round"/>
 </g>;

const Arch=({f,scale=1})=><g transform={`translate(540 1120) scale(${scale}) translate(-540 -1120)`}>
 <path d="M180 1470 L180 1030 Q180 650 540 650 Q900 650 900 1030 L900 1470Z" fill="#171735" stroke="#514875" strokeWidth="28"/>
 <path d="M222 1470 L222 1030 Q222 700 540 700 Q858 700 858 1030 L858 1470Z" fill={C.gold} opacity=".96"/>
 <path d="M265 1470 L265 1040 Q265 760 540 760 Q815 760 815 1040 L815 1470Z" fill="#ffdc68"/>
 <path d={wave(f,1380,24,1)} fill="#696094" opacity=".95"/>
 </g>;

const OceanScene=({f})=><g>
 <circle cx="540" cy="720" r="330" fill="#ffcf48" opacity=".1"/>
 <circle cx="540" cy="720" r="240" fill="#ffcf48" opacity=".18"/>
 <path d={wave(f,1050,34,0)} fill="#101d42" stroke="#070d25" strokeWidth="18"/>
 <path d={wave(f+18,1190,42,1)} fill="#302a59" stroke="#171735" strokeWidth="17"/>
 <path d={wave(f+34,1350,35,2)} fill="#554879" stroke="#292344" strokeWidth="15"/>
 <path d={wave(f+45,1480,25,3)} fill="#17152f"/>
 <Arch f={f} scale={1.04}/>
 <Girl f={f} scene={0}/>
 <Boy f={f}/>
 <g opacity=".85">{Array.from({length:18},(_,i)=><circle key={i} cx={(i*71+f*2)%1080} cy={900+(i%5)*85+Math.sin(f/12+i)*15} r={3+i%3} fill="#ffe4a2"/>)}</g>
 </g>;

const PortraitScene=({f})=><g>
 <path d={wave(f,1320,32,2)} fill="#17152f" stroke="#090d24" strokeWidth="16"/>
 <path d={wave(f+15,1450,27,3)} fill="#51477a" stroke="#2b254c" strokeWidth="13"/>
 {Array.from({length:5},(_,i)=><g key={i} opacity={.18+i*.12} transform={`translate(${130+i*205} ${500+Math.sin(f/14+i)*12}) scale(${.55+i*.1})`}>
  <circle cx="0" cy="0" r="95" fill="#f5c84f"/><path d="M-45 15 Q0 -100 45 15 L55 120 L-55 120Z" fill="#080d24"/>
 </g>)}
 <circle cx="540" cy="680" r="275" fill="#ffcf48" opacity=".18"/>
 <Arch f={f} scale={1.02}/>
 <Girl f={f} scene={1}/>
 <Boy f={f}/>
 {Array.from({length:10},(_,i)=><Star key={i} x={100+i*95} y={250+(i%4)*130} r={3+i%3} f={f} delay={i*7}/>)}
 </g>;

const HairScene=({f})=><g>
 <circle cx="800" cy="540" r="250" fill="#f7c94e" opacity=".15"/>
 <path d={`M520 820 C ${720+drift(f)} 560 ${860+drift(f+5)} 650 930 850 S ${1050+drift(f+10)} 1100 850 1300`} fill="none" stroke="#070b20" strokeWidth="110" strokeLinecap="round"/>
 <path d={`M535 820 C ${720+drift(f+3)} 620 ${850+drift(f+8)} 760 900 940 S ${1020+drift(f+15)} 1180 780 1380`} fill="none" stroke="#252044" strokeWidth="54" strokeLinecap="round"/>
 <path d={`M545 830 C ${760+drift(f+8)} 700 ${830+drift(f+12)} 900 960 1080 S ${980+drift(f+18)} 1270 720 1470`} fill="none" stroke="#57416f" strokeWidth="13" strokeLinecap="round"/>
 <path d={`M550 850 C ${730+drift(f+10)} 760 ${920+drift(f+15)} 900 1000 1110`} fill="none" stroke="#b52d7d" strokeWidth="7" strokeLinecap="round"/>
 <Arch f={f} scale={.96}/>
 <Girl f={f} scene={2}/>
 <path d={wave(f,1450,22,2)} fill="#31254f" stroke="#15142f" strokeWidth="15"/>
 <g>{Array.from({length:7},(_,i)=><Flower key={i} x={130+i*140} y={480+(i%3)*90} s={.55} f={f} delay={i*8}/>)}</g>
 </g>;

const MoonScene=({f})=><g>
 <circle cx="540" cy="760" r="350" fill="#f9c83f" opacity=".13"/>
 <circle cx="540" cy="760" r="270" fill="#ffcf42" stroke="#ed9e25" strokeWidth="28"/>
 <circle cx="540" cy="760" r="225" fill="#ffe06b"/>
 <g transform={`rotate(${Math.sin(f/18)*3} 540 760)`}>
  <path d="M540 490 L650 610 L600 760 L540 760Z" fill="#f7b72f" opacity=".7"/>
  <path d="M540 490 L430 610 L480 760 L540 760Z" fill="#ffe88a" opacity=".8"/>
  <path d="M430 610 L320 750 L470 900 L540 760Z" fill="#f7c14b" opacity=".9"/>
  <path d="M650 610 L760 750 L610 900 L540 760Z" fill="#f6b52c" opacity=".9"/>
 </g>
 <Arch f={f} scale={.88}/>
 <Girl f={f} scene={3}/>
 <Boy f={f}/>
 <g>{Array.from({length:20},(_,i)=><Star key={i} x={65+i*51} y={200+(i%6)*100} r={3+i%4} f={f} delay={i*5}/>)}</g>
 </g>;

const SceneArt=({index,f})=>{
 if(index===0) return <OceanScene f={f}/>;
 if(index===1) return <PortraitScene f={f}/>;
 if(index===2) return <HairScene f={f}/>;
 return <MoonScene f={f}/>;
};

const Scene=({index,local})=>{
 const line=index*2+(local<71?0:1);
 const phase=local%71;
 const enter=ease(phase,3,14), exit=1-ease(phase,60,70);
 const textOpacity=enter*exit;
 const textY=interpolate(phase,[3,15],[28,0],clamp);
 const zoom=interpolate(local,[0,142],[1.01,1.075],clamp);
 const pan=interpolate(local,[0,142],[9,-9],clamp);
 return <AbsoluteFill style={{background:`linear-gradient(155deg,#25204a 0%,#101d40 47%,#080b20 100%)`,overflow:"hidden"}}>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 48%,rgba(93,61,115,.32),transparent 64%)"}}/>
  <div style={{position:"absolute",inset:-60,transform:`translate(${pan}px,0) scale(${zoom})`,filter:"drop-shadow(0 20px 20px rgba(0,0,0,.22))"}}>
   <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
    <defs>
     <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#101b3b"/><stop offset="1" stopColor="#080c21"/></linearGradient>
     <filter id="soft"><feGaussianBlur stdDeviation="24"/></filter>
    </defs>
    <rect width="1080" height="1920" fill="url(#sky)"/>
    {Array.from({length:26},(_,i)=><Star key={i} x={(i*173)%1080} y={(i*97)%1050+80} r={2+i%4} f={local} delay={i*9}/>)}
    <SceneArt index={index} f={local}/>
    <path d="M0 0 H1080 V120 Q800 80 540 120 Q270 165 0 120Z" fill="#4a4575" opacity=".85"/>
    <path d="M0 0 Q180 140 115 500 Q70 850 155 1200 Q205 1530 100 1920 L0 1920Z" fill="#494475" stroke="#18152f" strokeWidth="20"/>
    <path d="M1080 0 Q900 140 965 500 Q1010 850 925 1200 Q875 1530 980 1920 L1080 1920Z" fill="#494475" stroke="#18152f" strokeWidth="20"/>
    <path d={`M0 0 Q180 140 115 500 Q70 850 155 1200 Q205 1530 100 1920`} fill="none" stroke="#7770a4" strokeWidth="8" opacity=".6"/>
    <path d={`M1080 0 Q900 140 965 500 Q1010 850 925 1200 Q875 1530 980 1920`} fill="none" stroke="#7770a4" strokeWidth="8" opacity=".6"/>
    <path d={`M0 1810 Q280 ${1780+Math.sin(local/14)*16} 540 1810 T1080 1810 V1920 H0Z`} fill="#16132d"/>
    <g transform={`translate(${Math.sin(local/17)*9} ${Math.cos(local/21)*7})`}>
     <path d="M780 180 Q900 100 1060 40" stroke="#70452f" strokeWidth="24" fill="none" strokeLinecap="round"/>
     <Flower x={875} y={160} s={.9} f={local}/><Flower x={970} y={110} s={.7} f={local} delay={9}/>
    </g>
    <g transform={`translate(0 ${Math.sin(local/16)*7})`}>
     <path d="M-30 1690 Q100 1610 210 1695" stroke="#70452f" strokeWidth="20" fill="none"/>
     <path d="M55 1670 Q80 1610 110 1590" stroke="#70452f" strokeWidth="9" fill="none"/>
     <g fill="#f3efff" stroke="#080d25" strokeWidth="8"><ellipse cx="86" cy="1640" rx="37" ry="23"/><ellipse cx="139" cy="1640" rx="37" ry="23"/></g>
     <circle cx="95" cy="1640" r="8" fill="#090d24"/><circle cx="130" cy="1640" r="8" fill="#090d24"/>
     <path d="M106 1650 L120 1660 L134 1650Z" fill="#f47d3b"/>
    </g>
   </svg>
  </div>
  <div style={{position:"absolute",left:60,right:60,top:1320,minHeight:160,display:"flex",alignItems:"center",justifyContent:"center",padding:"22px 24px",boxSizing:"border-box",background:"linear-gradient(135deg,rgba(8,12,32,.88),rgba(34,24,57,.84))",border:"2px solid rgba(255,204,74,.55)",borderRadius:16,boxShadow:"0 18px 40px rgba(0,0,0,.38)",opacity:textOpacity,transform:`translateY(${textY}px)`}}>
   <div style={{fontFamily:"Noto Sans Devanagari, Mangal, sans-serif",fontSize:39,fontWeight:700,lineHeight:1.45,textAlign:"center",color:"#fff0c7",textShadow:"0 3px 12px #050817"}}>{LINES[line]}</div>
  </div>
  <div style={{position:"absolute",bottom:74,left:0,right:0,textAlign:"center",fontSize:17,letterSpacing:7,color:"#f7c84c",opacity:.82}}>ISHQ  •  ALFAAZ  •  EHSAAS</div>
 </AbsoluteFill>;
};

export const ShayariReel=()=>{
 const f=useCurrentFrame();
 const scene=Math.min(3,Math.floor(f/142));
 const local=f-scene*142;
 const sceneOpacity=interpolate(f%142,[0,9,132,142],[0,1,1,0],clamp);
 return <AbsoluteFill style={{background:C.ink,overflow:"hidden"}}>
  {Array.from({length:4},(_,i)=>{
   const start=i*142,rel=f-start;
   if(rel<0||rel>=142) return null;
   const op=interpolate(rel,[0,10,132,142],[0,1,1,0],clamp);
   return <AbsoluteFill key={i} style={{opacity:op}}><Scene index={i} local={rel}/></AbsoluteFill>;
  })}
  {scene<3&&local>126&&<AbsoluteFill style={{background:"linear-gradient(110deg,transparent 25%,rgba(255,226,151,.9) 48%,rgba(198,63,135,.7) 52%,transparent 75%)",transform:`translateX(${interpolate(local,[126,142],[520,-520],clamp)}px) rotate(-9deg)`,mixBlendMode:"screen",opacity:interpolate(local,[126,142],[0,.7],clamp)}}/>}
 </AbsoluteFill>;
};
