import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from "remotion";

const lines = [
  "Log baste hain samundar se lekin,",
  "hum tumhari aankhon mein doobne ko taiyaar hain.",
  "Kisko dekhne ki chahat karein,",
  "tumko dekh liya hai ek baar.",
  "Tumhari zulfon ki gehrai hai bahut,",
  "aur humko pasand nahi aata hai kinara.",
  "Log kehte hain chaand ka tukda ho tum,",
  "hum kehte hain chaand tukda hai tumhara."
];
const palettes = [
  ["#100d2b","#45234e","#b35f79"],
  ["#160f2d","#58304e","#d18a72"],
  ["#100f2b","#49315c","#d69b72"],
  ["#100d27","#4d294d","#e3b778"]
];
const clamp = {extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const smooth = (f,a,b) => Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],clamp));
const wavePath = (y,phase,amp=34) => {
  let d = `M -80 ${y}`;
  for(let x=0;x<=1200;x+=100) d += ` Q ${x+25} ${y+Math.sin((x/210)+phase)*amp} ${x+100} ${y+Math.sin(((x+100)/210)+phase)*amp}`;
  return d + " L 1200 2000 L -80 2000 Z";
};
const Figure = ({f,scale=1,flip=false}) => {
  const walk=Math.sin(f/8)*13, sway=Math.sin(f/17)*7;
  return <g transform={`translate(0 ${sway}) scale(${flip?-1:1} 1)`}>
    <circle cx="545" cy="900" r="48" fill="#171326"/>
    <path d="M505 958 Q545 930 585 958 L610 1190 Q545 1225 480 1190 Z" fill="#171326"/>
    <path d={`M500 1000 Q440 ${1040+walk} 405 1090`} fill="none" stroke="#171326" strokeWidth="25" strokeLinecap="round"/>
    <path d={`M590 1000 Q650 ${1035-walk} 675 1080`} fill="none" stroke="#171326" strokeWidth="25" strokeLinecap="round"/>
    <path d={`M510 1180 Q490 ${1270+walk} 465 1360`} fill="none" stroke="#171326" strokeWidth="30" strokeLinecap="round"/>
    <path d={`M575 1180 Q600 ${1270-walk} 625 1360`} fill="none" stroke="#171326" strokeWidth="30" strokeLinecap="round"/>
  </g>;
};
const SceneArt = ({index,f}) => {
  const p=f/30;
  const bob=Math.sin(f/11)*15;
  if(index===0) return <>
    <circle cx="820" cy="520" r="245" fill="#e7ad7955"/>
    <path d={wavePath(1140,p,45)} fill="#342354"/>
    <path d={wavePath(1240,p+1.5,56)} fill="#72406c"/>
    <path d={wavePath(1360,p+3,38)} fill="#bd7180"/>
    <path d={wavePath(1460,p+4,26)} fill="#211b43"/>
    <g transform={`translate(0 ${bob})`}><Figure f={f}/></g>
    {Array.from({length:14},(_,i)=><circle key={i} cx={(i*173+f*2.2)%1180} cy={680+(i%5)*105+Math.sin(f/15+i)*25} r={3+i%3} fill="#f4d49b" opacity=".55"/>)}
  </>;
  if(index===1) return <>
    <circle cx="540" cy="590" r="250" fill="#f3c985" opacity=".95"/>
    <circle cx="540" cy="590" r="315" fill="none" stroke="#f3c985" strokeOpacity=".18" strokeWidth="28"/>
    <path d={`M -40 1150 Q 250 ${1040+Math.sin(p)*55} 520 1150 T 1160 1150 L1160 1700 L-40 1700Z`} fill="#382448"/>
    <g transform={`translate(0 ${bob})`}><Figure f={f}/></g>
    <path d={`M 595 910 Q ${690+Math.sin(p)*22} 850 720 920 Q 780 1010 720 1090`} fill="none" stroke="#1b142b" strokeWidth="34" strokeLinecap="round"/>
    {Array.from({length:18},(_,i)=><circle key={i} cx={(i*91+f*1.7)%1080} cy={300+(i%6)*100} r="3" fill="#ffe6b2" opacity=".65"/>)}
  </>;
  if(index===2) return <>
    <path d={wavePath(1260,p,60)} fill="#34204e"/>
    <path d={wavePath(1390,p+2,45)} fill="#70416c"/>
    <path d={wavePath(1510,p+4,35)} fill="#b36b7b"/>
    <g transform={`translate(0 ${bob})`}><Figure f={f}/></g>
    <g fill="none" strokeLinecap="round">
      {[0,1,2,3,4].map(i=><path key={i} d={`M ${160+i*35} ${410+i*65} C ${360+i*30} ${220+i*30} ${490+i*25} ${650+i*25} ${700+i*30} ${400+i*60} S ${930+i*15} ${260+i*70} 1050 ${530+i*55}`} stroke={i%2?"#9b587d":"#e5b27b"} strokeWidth={17-i*1.5} opacity=".72"/>)}
    </g>
  </>;
  return <>
    <circle cx="540" cy="520" r="220" fill="#f3d18c" opacity=".96"/>
    <circle cx="540" cy="520" r="300" fill="none" stroke="#e8bd80" strokeOpacity=".22" strokeWidth="26"/>
    <path d={wavePath(1360,p,30)} fill="#352044"/>
    <g transform={`translate(0 ${bob})`}><Figure f={f}/></g>
    {Array.from({length:24},(_,i)=><circle key={i} cx={(i*67+f*1.2)%1080} cy={250+(i%9)*125+Math.sin(f/18+i)*18} r={2+i%3} fill="#f7dca7" opacity=".7"/>)}
  </>;
};
const Hair = ({f}) => {
  const t=f/30;
  return <g fill="none" strokeLinecap="round">
    <path d={`M 540 900 C 680 ${770+Math.sin(t)*30} 770 ${1020+Math.cos(t)*45} 890 ${900+Math.sin(t*1.3)*65} S 1010 ${1110+Math.cos(t)*50} 1080 ${970+Math.sin(t)*40}`} stroke="#171326" strokeWidth="42"/>
    <path d={`M 540 900 C 660 ${820+Math.cos(t)*30} 730 ${1110+Math.sin(t)*45} 850 ${1020+Math.cos(t*1.2)*60} S 970 ${1200+Math.sin(t)*40} 1050 ${1110+Math.cos(t)*30}`} stroke="#3a2045" strokeWidth="20"/>
    <path d={`M 540 900 C 700 ${850+Math.sin(t)*30} 810 ${980+Math.cos(t)*45} 920 ${1140+Math.sin(t*1.2)*55} S 1020 ${1300+Math.cos(t)*35} 1120 ${1220+Math.sin(t)*35}`} stroke="#d99b72" strokeWidth="8" opacity=".9"/>
  </g>;
};
const Scene = ({index,frame,local,opacity,enter}) => {
  const [top,mid,glow]=palettes[index];
  const cameraScale=interpolate(local,[0,142],[1.04,1.19],clamp);
  const cameraX=interpolate(local,[0,142],[18,-20],clamp);
  const cameraY=interpolate(local,[0,142],[12,-28],clamp);
  const captionStart= [12,83][0];
  const firstIn=smooth(local,10,24);
  const secondIn=smooth(local,72,88);
  const captionOpacity= Math.min(1,firstIn+0.02);
  const textStyle={color:"#fff0d7",fontFamily:"Georgia,serif",fontSize:43,lineHeight:1.38,textAlign:"center",textShadow:"0 4px 28px #10091d",letterSpacing:".2px"};
  const firstY=interpolate(local,[10,26],[48,0],clamp);
  const secondY=interpolate(local,[72,90],[48,0],clamp);
  return <AbsoluteFill style={{opacity,overflow:"hidden",background:`linear-gradient(155deg,${top},${mid} 58%,#100d27)`}}>
    <div style={{position:"absolute",inset:-100,transform:`translate(${cameraX}px,${cameraY}px) scale(${cameraScale})`}}>
      <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 35%,${glow}55,transparent 55%)`}}/>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
        <SceneArt index={index} f={local}/>
        {index===2 && <Hair f={local}/>}
      </svg>
    </div>
    <div style={{position:"absolute",left:65,right:65,top:1290,...textStyle,opacity:captionOpacity,transform:`translateY(${firstY}px)`}}>{lines[index*2]}</div>
    <div style={{position:"absolute",left:65,right:65,top:1395,...textStyle,opacity:secondIn,transform:`translateY(${secondY}px)`,fontSize:39}}>{lines[index*2+1]}</div>
    <div style={{position:"absolute",bottom:100,left:0,right:0,textAlign:"center",fontSize:20,letterSpacing:9,color:"#e7b978",opacity:.85}}>ISHQ • ALFAAZ • EHSAAS</div>
  </AbsoluteFill>;
};
export const ShayariReel = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const sceneIndex=Math.min(3,Math.floor(frame/142));
  const local=frame-sceneIndex*142;
  const transition=frame%142;
  const transitionOpacity=interpolate(transition,[0,14,126,142],[0,1,1,0],clamp);
  const transitionScale=interpolate(transition,[0,142],[1.12,1],clamp);
  const wipe=interpolate(transition,[0,16,126,142],[0,0,100,100],clamp);
  return <AbsoluteFill style={{background:"#100d27",overflow:"hidden"}}>
    {Array.from({length:4},(_,i)=>{
      const start=i*142;
      const localFrame=frame-start;
      const active=localFrame>=-16 && localFrame<158;
      if(!active) return null;
      const opacity=interpolate(localFrame,[-16,0,126,158],[0,1,1,0],clamp);
      const sceneOpacity= i===sceneIndex ? 1 : opacity;
      return <Scene key={i} index={i} frame={frame} local={Math.max(0,localFrame)} opacity={sceneOpacity} enter={transitionOpacity}/>;
    })}
    {sceneIndex<3 && transition>119 && <AbsoluteFill style={{opacity:interpolate(transition,[119,142],[0,.72],clamp),background:"radial-gradient(circle at 50% 50%,#f4d69a 0%,#b66b86 28%,#1a1230 72%)",transform:`scale(${transitionScale})`,mixBlendMode:"screen"}}/>}
    <AbsoluteFill style={{pointerEvents:"none",background:`linear-gradient(110deg,transparent ${wipe-18}%,#f5d6a044 ${wipe}%,transparent ${wipe+18}%)`,opacity:sceneIndex<3?.65:0}}/>
  </AbsoluteFill>;
};
