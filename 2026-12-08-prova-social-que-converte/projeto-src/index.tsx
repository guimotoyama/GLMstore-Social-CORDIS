import React from 'react';
import { registerRoot } from 'remotion';
import { Composition } from 'remotion';
import { Reel, REEL_DURATION } from './Reel';

export const RemotionRoot: React.FC = () => (
  <Composition id="Reel" component={Reel} durationInFrames={REEL_DURATION} fps={30} width={1080} height={1920} />
);

registerRoot(RemotionRoot);