import React from "react";
import {Composition, registerRoot} from "remotion";
import {ShayariReel} from "./Reel";
const Root=()=> <Composition id="ShayariReel" component={ShayariReel} durationInFrames={1761} fps={30} width={1080} height={1920}/>;
registerRoot(Root);
