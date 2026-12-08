// Reel "Prova social que converte" — 1080x1920, 30fps. Arco: split antes/
// depois -> problema -> os 3 elementos -> a saída -> onde colocar -> marca.
// Cortes nas batidas: 7,8s / 12,8s / 16,6s / 21,6s / 24,0s. Total 810f = 27,0s.
// Musica: Holiday Bells — Scott Dugdale (mixada depois do render).
import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame } from 'remotion';
import { GLMFontsLoader } from './brand';
import { Grain } from './fixtures/Polish';
import { FlashCut } from './lib/FlashCut';
import { Shot1Split, SHOT1_DURATION } from './Shot1Split';
import { Shot2Anonimo, SHOT2_DURATION } from './Shot2Anonimo';
import { Shot3Regra, SHOT3_DURATION } from './Shot3Regra';
import { Shot4Depois, SHOT4_DURATION } from './Shot4Depois';
import { Shot5Botao, SHOT5_DURATION } from './Shot5Botao';
import { Shot6Marca, SHOT6_DURATION } from './Shot6Marca';

export const REEL_DURATION =
  SHOT1_DURATION + SHOT2_DURATION + SHOT3_DURATION +
  SHOT4_DURATION + SHOT5_DURATION + SHOT6_DURATION;

export const Reel: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f0f0f' }}>
      <GLMFontsLoader />
      <Grain opacity={0.04} blend="soft-light" />
      <FlashCut duration={9} />
      <Series>
        <Series.Sequence durationInFrames={SHOT1_DURATION}>
          <Shot1Split />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOT2_DURATION}>
          <Shot2Anonimo />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOT3_DURATION}>
          <Shot3Regra />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOT4_DURATION}>
          <Shot4Depois />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOT5_DURATION}>
          <Shot5Botao />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SHOT6_DURATION}>
          <Shot6Marca />
        </Series.Sequence>
      </Series>
      {/* barra de progresso: sinaliza video, nao slide */}
      <div style={{ position: 'absolute', left: 0, bottom: 0, height: 10, width: `${(frame / REEL_DURATION) * 100}%`, background: '#ca3e47' }} />
    </AbsoluteFill>
  );
};