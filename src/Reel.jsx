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

const Scene = ({index, frame, fps}) => {
  const start = index * 142;
  const local = frame - start;
  const fade = interpolate(local, [0, 18, 124, 142], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const drift = interpolate(local, [0, 142], [55, -35], {extrapolateRight: "clamp"});
  const zoom = interpolate(local, [0, 142], [0.92, 1.08], {extrapolateRight: "clamp"});
  const captions = [[lines[0], lines[1]], [lines[2], lines[3]], [lines[4], lines[5]], [lines[6], lines[7]]][index];
  return (
    <AbsoluteFill style={{opacity: fade, background: ["linear-gradient(155deg,#1a1030,#57243f 55%,#170f2a)","linear-gradient(155deg,#24122f,#71334d 60%,#171026)","linear-gradient(155deg,#1b1738,#502b54 58%,#130f29)","linear-gradient(155deg,#17112c,#65364a 60%,#120e25)"][index], overflow:"hidden"}}>
      <div style={{position:"absolute",inset:-100, transform:`translateY(${drift}px) scale(${zoom})`}}>
        <div style={{position:"absolute",width:850,height:850,borderRadius:"50%",left:115,top:260,background:"radial-gradient(circle,#e8b76b55,transparent 68%)"}}/>
        {index===0 && <><div style={{position:"absolute",left:-80,top:900,width:1300,height:500,borderRadius:"50%",background:"#392a68",transform:"rotate(-8deg)"}}/><div style={{position:"absolute",left:-100,top:1040,width:1300,height:430,borderRadius:"50%",background:"#9a5274",transform:"rotate(7deg)"}}/></>}
        {index===1 && <><div style={{position:"absolute",left:280,top:420,width:520,height:520,borderRadius:"50%",background:"#f2c77d",boxShadow:"0 0 100px #f2c77d66"}}/><div style={{position:"absolute",left:360,top:550,width:360,height:680,borderRadius:"48% 48% 42% 42%",background:"#25172f"}}/></>}
        {index===2 && <><svg width="1080" height="1500" viewBox="0 0 1080 1500" style={{position:"absolute",top:180}}><path d="M80 250 C260 20 420 520 610 220 S900 80 1040 330" fill="none" stroke="#d49a65" strokeWidth="75" strokeLinecap="round"/><path d="M60 360 C250 120 430 650 650 330 S900 180 1060 450" fill="none" stroke="#8c496c" strokeWidth="62" strokeLinecap="round"/></svg><div style={{position:"absolute",left:130,top:870,width:820,height:330,borderRadius:"50%",background:"#34214b"}}/></>}
        {index===3 && <><div style={{position:"absolute",left:350,top:330,width:380,height:380,borderRadius:"50%",background:"#f4ce83",boxShadow:"0 0 120px #f4ce8866"}}/><div style={{position:"absolute",left:0,top:1000,width:1200,height:700,background:"#2a1a3e",borderRadius:"50% 50% 0 0"}}/></>}
        <div style={{position:"absolute",left:475,top:980,width:130,height:240,borderRadius:"50% 50% 25% 25%",background:"#171222",transform:"rotate(-4deg)"}}/>
        <div style={{position:"absolute",left:510,top:900,width:65,height:65,borderRadius:"50%",background:"#171222"}}/>
      </div>
      <div style={{position:"absolute",left:80,right:80,top:1300,textAlign:"center",color:"#fff1d9",fontFamily:"Georgia,serif",fontSize:48,lineHeight:1.45,fontWeight:500,textShadow:"0 4px 24px #10091c",opacity:fade}}>
        {captions.map((line,i)=><div key={i} style={{marginBottom:22}}>{line}</div>)}
      </div>
      <div style={{position:"absolute",bottom:115,left:0,right:0,textAlign:"center",fontSize:22,letterSpacing:8,color:"#e7b978",opacity:fade}}>ISHQ • ALFAAZ • EHSAAS</div>
    </AbsoluteFill>
  );
};

export const ShayariReel = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scene = Math.min(3, Math.floor(frame / 142));
  const next = Math.min(3, scene + 1);
  return <AbsoluteFill style={{background:"#160f25"}}>
    <Scene index={scene} frame={frame} fps={fps}/>
    {scene < 3 && frame % 142 > 118 && <div style={{position:"absolute",inset:0,opacity:interpolate(frame%142,[118,142],[0,1],{extrapolateRight:"clamp"}),background:["#241331","#241331","#241331"][scene]}}/>}
  </AbsoluteFill>;
};
