import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, SCENE_STARTS, TOTAL_FRAMES} from './data';
import {SceneProvider} from './lib';
import {Captions} from './Captions';
import {Scene1, Scene2, Scene3, Scene4, Scene5, Scene6} from './scenes';

const SCENES = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const starts = SCENE_STARTS.map((s) => Math.round(s * FPS));

const Flash: React.FC = () => {
  const f = useCurrentFrame();
  let op = 0;
  for (const s of starts.slice(1)) {
    const d = f - s;
    if (d >= 0 && d < 8) op = Math.max(op, 0.7 * (1 - d / 8));
  }
  const fade = Math.max(0, (f - (TOTAL_FRAMES - 15)) / 15);
  return <>
    <AbsoluteFill style={{background: '#fff', opacity: op, pointerEvents: 'none'}} />
    <AbsoluteFill style={{background: '#000', opacity: fade, pointerEvents: 'none'}} />
  </>;
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#000'}}>
    <Audio src={staticFile('voice.mp3')} />
    {SCENES.map((C, i) => {
      const from = starts[i];
      const end = i + 1 < starts.length ? starts[i + 1] : TOTAL_FRAMES;
      return (
        <Sequence key={i} from={from} durationInFrames={end - from}>
          <SceneProvider value={from / FPS}>
            <AbsoluteFill><C /></AbsoluteFill>
          </SceneProvider>
        </Sequence>
      );
    })}
    <Captions />
    <Flash />
  </AbsoluteFill>
);
