// Shot 5 — onde colocar: a prova ao lado do botao, num cartao de contato
// desenhado em codigo. 72f (2,4s) — corte em 24,0s.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, ramp } from './fixtures/Polish';
import { Camera, Cenario } from './parts';
import { Icon } from './Icon';
import { BRAND, FONTS } from './brand';

export const SHOT5_DURATION = 72;

const Avatar: React.FC<{ ini: string }> = ({ ini }) => (
  <div style={{ width: 76, height: 76, borderRadius: 38, background: '#242424', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.body, fontWeight: 600, fontSize: 28, color: BRAND.cream }}>{ini}</div>
);

export const Shot5Botao: React.FC = () => {
  const frame = useCurrentFrame();
  const strip = ramp(frame, 4, 14, EASE.out);
  const botao = ramp(frame, 12, 14, EASE.overshoot);
  const pulso = 1 + (frame >= 34 && frame < 44 ? 0.05 * Math.sin((frame - 34) * Math.PI / 10) : 0);
  return (
    <Camera dur={SHOT5_DURATION}>
      <Cenario
        kicker="onde colocar"
        l1="A prova mora"
        l2="ao lado do botão."
        capDelay={40}
        caption="O visitante decide em segundos"
      />
      {/* cartao de contato */}
      <div style={{ position: 'absolute', left: 72, top: 520, width: 936, height: 640, borderRadius: 26, background: '#161616', border: '1px solid rgba(255,255,255,0.08)', opacity: Math.min(strip, 1) }}>
        {/* etiqueta PROVA */}
        <div style={{ position: 'absolute', left: 48, top: 36 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 24, letterSpacing: '0.2em', color: BRAND.red }}>PROVA</span>
        </div>
        {/* faixa de prova */}
        <div style={{ position: 'absolute', left: 48, top: 84, right: 48, height: 176, display: 'flex', alignItems: 'center', gap: 22, opacity: strip, transform: `translateY(${((1 - strip) * 16).toFixed(1)}px)` }}>
          <Avatar ini="MA" /><Avatar ini="RC" /><Avatar ini="JL" />
          <div style={{ marginLeft: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: FONTS.display, fontSize: 52, fontWeight: 700, color: BRAND.cream }}>5,0</span>
              <span style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={26} color="#e8b64c" strokeWidth={1.2} />)}
              </span>
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, color: 'rgba(210,210,210,0.7)' }}>42 avaliações no Google</div>
          </div>
        </div>
        {/* divisor */}
        <div style={{ position: 'absolute', left: 48, right: 48, top: 300, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        {/* botao */}
        <div style={{ position: 'absolute', left: 48, top: 348, width: 840, height: 116, borderRadius: 58, background: BRAND.red, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: botao, transform: `scale(${pulso})` }}>
          <span style={{ fontFamily: FONTS.display, fontSize: 46, fontWeight: 700, color: BRAND.cream, letterSpacing: '0.01em' }}>Fale com a gente</span>
        </div>
        {/* etiqueta BOTAO */}
        <div style={{ position: 'absolute', left: 48, top: 492, opacity: botao }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 24, letterSpacing: '0.2em', color: 'rgba(210,210,210,0.55)' }}>BOTÃO</span>
        </div>
      </div>
    </Camera>
  );
};