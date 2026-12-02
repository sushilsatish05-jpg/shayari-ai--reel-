import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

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
  ["#17112f","#493052","#a95e79"],
  ["#1b1230","#57324e","#ce856f"],
  ["#15112d","#433052","#c77b80"],
  ["#17102c","#512c50","#e2b77c"]
];
const clamp = {extrapolateLeft:"clamp",extrapolateRight:"clamp"};
const smooth = (f,a,b) => Easing.inOut(Easing.cubic)(interpolate(f,[a,b],[0,1],clamp));
const wave = (y,t,a=34) => {
  let d = `M -80 ${y}`;
  for(let x=0;x<1200;x+=100) d += ` Q ${x+25} ${y+Math.sin(x/210+t)*a} ${x+100} ${y+Math.sin((x+100)/210+t)*a}`;
  return d+" L 1200 2000 L -80 2000 Z";
};

const Hero = ({f,scene}) => {
  const step = Math.sin(f/7.5);
  const stride = step*25;
  const arm = Math.sin(f/7.5+1.2)*24;
  const bob = Math.abs(step)*13;
  const headTurn = Math.sin(f/19)*5;
  const hairFlow = Math.sin(f/13)*15;
  const gesture = smooth(f,38,58);
  return <g transform={`translate(${scene===1?-28:scene===2?22:0} ${bob})`}>
    <ellipse cx="545" cy="1410" rx="155" ry="27" fill="#080716" opacity=".32"/>
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M 510 1185 Q ${490+stride/2} 1280 ${475+stride} 1360`} fill="none" stroke="#090817" strokeWidth="43"/>
      <path d={`M 570 1185 Q ${590-stride/2} 1280 ${610-stride} 1360`} fill="none" stroke="#090817" strokeWidth="43"/>
      <path d={`M ${475+stride} 1360 l -27 8`} stroke="#d99a77" strokeWidth="23"/>
      <path d={`M ${610-stride} 1360 l 29 8`} stroke="#d99a77" strokeWidth="23"/>
      <path d={`M 492 1000 Q ${430+arm} 1045 410 1095`} fill="none" stroke="#171326" strokeWidth="34"/>
      <path d={`M 588 1000 Q ${650-arm-gesture*35} 1025 ${675-gesture*55} ${1080-gesture*70}`} fill="none" stroke="#171326" strokeWidth="34"/>
      <circle cx="410" cy={1095+arm/3} r="17" fill="#d99a77"/>
      <circle cx={675-gesture*55} cy={1080-gesture*70} r="17" fill="#d99a77"/>
    </g>
    <path d="M480 945 Q540 915 600 945 L632 1200 Q540 1245 448 1200Z" fill="#080716" opacity=".42" transform="translate(10 13)"/>
    <path d="M480 945 Q540 915 600 945 L632 1200 Q540 1245 448 1200Z" fill="#21182f" stroke="#79546d" strokeWidth="5"/>
    <path d="M540 950 L540 1218 Q490 1222 448 1200 L480 945Z" fill="#3b2946"/>
    <path d="M540 970 L575 1010 L540 1050 L505 1010Z" fill="#d49a78"/>
    <path d="M510 890 L570 890 L572 970 Q540 990 508 970Z" fill="#bd806c"/>
    <g transform={`rotate(${headTurn} 540 870)`}>
      <ellipse cx="540" cy="870" rx="69" ry="83" fill="#080716" opacity=".32" transform="translate(7 10)"/>
      <ellipse cx="540" cy="870" rx="67" ry="82" fill="#e4ad89"/>
      <path d="M476 862 Q468 785 540 775 Q615 780 606 866 Q584 830 565 822 Q530 850 476 862Z" fill="#171326"/>
      <path d={`M485 845 Q470 920 500 950 Q478 905 503 872 Q520 847 485 845Z`} fill="#171326"/>
      <ellipse cx="516" cy="875" rx="5" ry="7" fill="#21152a"/>
      <ellipse cx="563" cy="875" rx="5" ry="7" fill="#21152a"/>
      <path d="M528 910 Q540 918 552 909" fill="none" stroke="#985c5b" strokeWidth="4" strokeLinecap="round"/>
      <path d={`M585 810 Q650 ${820+hairFlow} 670 ${930+hairFlow} Q710 ${1030+hairFlow} 650 ${1130+hairFlow}`} fill="none" stroke="#171326" strokeWidth="25" strokeLinecap="round"/>
      <path d={`M590 825 Q660 ${900+hairFlow} 640 ${1010+hairFlow}`} fill="none" stroke="#68405b" strokeWidth="8" strokeLinecap="round"/>
    </g>
    {scene===2 && <g fill="none" strokeLinecap="round">
      <path d={`M590 825 C690 ${760+hairFlow} 770 ${990+hairFlow} 880 ${930+hairFlow} S990 ${1100+hairFlow} 1080 ${1040+hairFlow}`} stroke="#171326" strokeWidth="31"/>
      <path d={`M590 850 C700 ${900+hairFlow} 760 ${1120+hairFlow} 900 ${1070+hairFlow} S1010 ${1260+hairFlow} 1100 ${1190+hairFlow}`} stroke="#422743" strokeWidth="17"/>
      <path d={`M590 850 C700 ${930+hairFlow} 810 ${1060+hairFlow} 940 ${1190+hairFlow}`} stroke="#d99a77" strokeWidth="7"/>
    </g>}
  </g>;
};

const SceneArt = ({index,f}) => {
  const t=f/30;
  const bob=Math.sin(f/10)*12;
  if(index===0) return <>
    <circle cx="810" cy="510" r="265" fill="#e8b67e" opacity=".12"/>
    <circle cx="810" cy="510" r="190" fill="#e8b67e" opacity=".9"/>
    <path d={wave(1120,t,42)} fill="#21183f" stroke="#100c24" strokeWidth="14"/>
    <path d={wave(1240,t+1.2,55)} fill="#50305f" stroke="#281b43" strokeWidth="13"/>
    <path d={wave(1380,t+2.4,38)} fill="#a85f7b" stroke="#63344f" strokeWidth="12"/>
    <path d={wave(1510,t+3.2,25)} fill="#261a42"/>
    <g transform={`translate(0 ${bob})`}><Hero f={f} scene={0}/></g>
    {Array.from({length:18},(_,i)=><circle key={i} cx={(i*137+f*1.7)%1120} cy={500+(i%7)*115+Math.sin(f/13+i)*24} r={3+i%3} fill="#f5d8a2" opacity=".7"/>)}
  </>;
  if(index===1) return <>
    <circle cx="540" cy="560" r="280" fill="#e7b878" opacity=".12"/>
    <circle cx="540" cy="560" r="210" fill="#f0c887" stroke="#b97879" strokeWidth="20"/>
    <path d={wave(1190,t,35)} fill="#342044" stroke="#1c1533" strokeWidth="12"/>
    <path d={wave(1330,t+2,48)} fill="#724269" stroke="#382348" strokeWidth="12"/>
    <g transform={`translate(0 ${bob})`}><Hero f={f} scene={1}/></g>
    {Array.from({length:16},(_,i)=><path key={i} d={`M ${80+i*65} 400 l 8 -18 l 8 18 l -8 18Z`} fill="#f6d8a3" opacity=".6"/>)}
  </>;
  if(index===2) return <>
    <path d={wave(1210,t,50)} fill="#342044" stroke="#1b1430" strokeWidth="12"/>
    <path d={wave(1370,t+1.8,42)} fill="#70416c" stroke="#382348" strokeWidth="12"/>
    <path d={wave(1520,t+3.1,28)} fill="#b36b7b"/>
    <g transform={`translate(0 ${bob})`}><Hero f={f} scene={2}/></g>
    <path d={`M150 480 C330 ${250+Math.sin(t)*35} 440 700 620 490 S880 270 1030 510`} fill="none" stroke="#d9a16f" strokeWidth="9" opacity=".7"/>
  </>;
  return <>
    <circle cx="540" cy="520" r="235" fill="#f1ce8b" stroke="#b97579" strokeWidth="22"/>
    <circle cx="540" cy="520" r="275" fill="none" stroke="#e8b978" strokeWidth="8" strokeDasharray="7 28" opacity=".8"/>
    <path d={wave(1360,t,30)} fill="#352044" stroke="#1b1430" strokeWidth="12"/>
    <g transform={`translate(0 ${bob})`}><Hero f={f} scene={3}/></g>
    {Array.from({length:28},(_,i)=><circle key={i} cx={(i*59+f)%1080} cy={230+(i%9)*132} r={2+i%3} fill="#f7dca7" opacity=".75"/>)}
  </>;
};

const Scene = ({index,local,opacity}) => {
  const [top,mid,glow]=palettes[index];
  const zoom=interpolate(local,[0,142],[1.03,1.16],clamp);
  const panX=interpolate(local,[0,142],[12,-18],clamp);
  const lineIndex=index*2+(local<71?0:1);
  const phase=local%71;
  const capIn=smooth(phase,7,20);
  const capOut=1-smooth(phase,59,70);
  const capY=interpolate(phase,[7,22],[48,0],clamp);
  const caption=lines[lineIndex];
  return <AbsoluteFill style={{opacity,overflow:"hidden",background:`linear-gradient(155deg,${top},${mid} 60%,#100d27)`}}>
    <div style={{position:"absolute",inset:-90,transform:`translate(${panX}px,-18px) scale(${zoom})`,filter:"drop-shadow(0 18px 18px rgba(0,0,0,.16))"}}>
      <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 34%,${glow}66,transparent 56%)`}}/>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
        <SceneArt index={index} f={local}/>
      </svg>
    </div>
    <div style={{position:"absolute",left:58,right:58,top:1320,minHeight:170,display:"flex",alignItems:"center",justifyContent:"center",padding:"24px 28px",boxSizing:"border-box",background:"linear-gradient(135deg,rgba(30,18,43,.82),rgba(74,39,65,.72))",border:"2px solid rgba(235,190,137,.55)",borderRadius:22,boxShadow:"0 16px 35px rgba(0,0,0,.28)",opacity:capIn*capOut,transform:`translateY(${capY}px)`}}>
      <div style={{color:"#fff0d7",fontFamily:"Georgia,serif",fontSize:40,lineHeight:1.35,textAlign:"center",textShadow:"0 3px 16px #10091d",letterSpacing:".1px"}}>{caption}</div>
    </div>
    <div style={{position:"absolute",bottom:100,left:0,right:0,textAlign:"center",fontSize:19,letterSpacing:8,color:"#e7b978",opacity:.85}}>ISHQ • ALFAAZ • EHSAAS</div>
  </AbsoluteFill>;
};

export const ShayariReel = () => {
  const frame=useCurrentFrame();
  const sceneIndex=Math.min(3,Math.floor(frame/142));
  const local=frame-sceneIndex*142;
  return <AbsoluteFill style={{background:"#100d27",overflow:"hidden"}}>
    {Array.from({length:4},(_,i)=>{
      const start=i*142;
      const rel=frame-start;
      if(rel<0 || rel>=158) return null;
      const opacity=interpolate(rel,[0,14,128,158],[0,1,1,0],clamp);
      return <Scene key={i} index={i} local={Math.max(0,rel)} opacity={i===sceneIndex?1:opacity}/>;
    })}
    {sceneIndex<3 && local>124 && <AbsoluteFill style={{opacity:interpolate(local,[124,142],[0,.7],clamp),background:"linear-gradient(125deg,transparent 25%,#f5d6a0 48%,#b66b86 53%,transparent 75%)",transform:`translateX(${interpolate(local,[124,142],[380,-380],clamp)}px) rotate(-8deg)`,mixBlendMode:"screen"}}/>}
    <AbsoluteFill style={{pointerEvents:"none",background:"linear-gradient(180deg,rgba(10,7,23,.15),transparent 22%,transparent 75%,rgba(10,7,23,.25))"}}/>
  </AbsoluteFill>;
};
