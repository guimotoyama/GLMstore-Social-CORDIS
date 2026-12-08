// Shot 3 — a regra: prova social que converte tem 3 partes. Cartoes com
// icone Lucide entrando em escada. 114f (3,8s) — corte em 16,6s.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, ramp } from './fixtures/Polish';
import { Camera, Cenario } from './parts';
import { Icon } from './Icon';
import { BRAND, FONTS } from './brand';

export const SHOT3_DURATION = 114;

const Cartao: React.FC<{ icone: string; titulo: string; sub: string; y: number; frame: number; atraso: number }> = ({ icone, titulo, sub, y, frame, atraso }) => {
  const t = ramp(frame, atraso, 14, EASE.out);
  return (
    <div
      style={{
        position: 'absolute', left: 72, top: y, width: 936, height: 230,
        borderRadius: 20, background: '#161616',
        border: '1px solid rgba(255,255,255,0.08)',
        opacity: t, transform: `translateY(${((1 - t) * 34).toFixed(1)}px)`,
        display: 'flex', alignItems: 'center', padding: '0 40px', gap: 30,
      }}
    >
      <div style={{ width: 104, height: 104, borderRadius: 20, background: 'rgba(202,62,71,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icone} size={56} color={BRAND.red} strokeWidth={1.7} />
      </div>
      <div>
        <div style={{ fontFamily: FONTS.display, fontSize: 50, fontWeight: 700, color: BRAND.cream, letterSpacing: '0.01em' }}>{titulo}</div>
        <div style={{ height: 8 }} />
        <div style={{ fontFamily: FONTS.body, fontSize: 34, color: 'rgba(210,210,210,0.72)' }}>{sub}</div>
      </div>
    </div>
  );
};

export const Shot3Regra: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Camera dur={SHOT3_DURATION}>
      <Cenario
        kicker="a regra"
        l1="Prova que convence"
        l2="tem 3 partes."
        capDelay={70}
        caption="e ela mora ao lado do botão"
      />
      <Cartao icone="user-round" titulo="NOME E ROSTO" sub="quem fala importa tanto quanto o elogio" y={490} frame={frame} atraso={2} />
      <Cartao icone="trending-up" titulo="RESULTADO ESPECÍFICO" sub="um número vale mais que cinco adjetivos" y={770} frame={frame} atraso={10} />
      <Cartao icone="badge-check" titulo="PROVA VERIFICÁVEL" sub="avaliação pública que qualquer um confere" y={1050} frame={frame} atraso={18} />
    </Camera>
  );
};