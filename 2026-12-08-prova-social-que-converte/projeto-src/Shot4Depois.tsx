// Shot 4 — a saída: zoom no painel "DEPOIS"; o numero +40% estoura no pico
// da musica (18,6s = quadro local 60). 150f (5,0s) — corte em 21,6s.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, ramp } from './fixtures/Polish';
import { Camera, Cenario, DepoisPanel } from './parts';
import { BRAND, FONTS } from './brand';

export const SHOT4_DURATION = 150;

export const Shot4Depois: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = 1 + ramp(frame, 0, 18, EASE.snappy) * 0.26;
  // pop do +40% no pico (quadro local 58-60)
  const pop = ramp(frame, 56, 16, EASE.overshoot);
  const s = 0.6 + pop * 0.4;
  return (
    <Camera dur={SHOT4_DURATION}>
      <Cenario
        kicker="a saída"
        l1="Nome, rosto"
        l2="e um número."
        capDelay={60}
        caption="Especificidade é o que convence"
      />
      {/* Geometria medida (igual ao Shot 2): topo do painel em 400, base em ~1446 */}
      <div style={{ position: 'absolute', left: 269, top: 491, transform: `scale(${scale})`, transformOrigin: '50% 42%' }}>
        <DepoisPanel scale={1} countUp />
      </div>
      {/* pop do numero na margem direita (fora do painel) */}
      <div style={{ position: 'absolute', left: 826, top: 620, opacity: pop, transform: `scale(${s})`, transformOrigin: '0 50%' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 96, fontWeight: 700, color: BRAND.red, letterSpacing: '-0.03em', lineHeight: 1 }}>+40%</div>
        <div style={{ height: 6 }} />
        <div style={{ fontFamily: FONTS.mono, fontSize: 24, letterSpacing: '0.08em', color: 'rgba(210,210,210,0.65)' }}>AGENDAMENTOS</div>
      </div>
    </Camera>
  );
};