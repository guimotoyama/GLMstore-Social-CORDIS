// Shot 2 — o problema: zoom no painel "ANTES" com marcacoes vermelhas no
// depoimento generico. 150f (5,0s) — corte em 12,8s.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, ramp } from './fixtures/Polish';
import { AntesPanel, Camera, Cenario } from './parts';
import { BRAND, FONTS } from './brand';

export const SHOT2_DURATION = 150;

const Marca: React.FC<{ texto: string; y: number; inT: number }> = ({ texto, y, inT }) => (
  <div style={{ position: 'absolute', left: 826, top: y, opacity: inT, display: 'flex', alignItems: 'center', gap: 12 }}>
    <span style={{ width: 12, height: 12, background: BRAND.red, display: 'block' }} />
    <span style={{ fontFamily: FONTS.mono, fontSize: 26, letterSpacing: '0.06em', color: BRAND.cream }}>{texto}</span>
  </div>
);

export const Shot2Anonimo: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = 1 + ramp(frame, 0, 18, EASE.snappy) * 0.26;
  const m1 = ramp(frame, 24, 14, EASE.out);
  const m2 = ramp(frame, 34, 14, EASE.out);
  return (
    <Camera dur={SHOT2_DURATION}>
      <Cenario
        kicker="o problema"
        l1="Depoimento anônimo"
        l2="não vende."
        capDelay={60}
        caption="&ldquo;Ótimo trabalho!&rdquo; não diz nada"
      />
      {/* painel escalado + marcacoes no mesmo sistema de coordenadas.
          Geometria medida: com scale 1,26 e origem 50% 42%, o topo do painel
          fica em 491 - 90,6 = 400 (abaixo do titulo, que termina em ~351) e a
          base em ~1446 (dentro da faixa do meio). Retangulos internos 386-470 e
          492-564 projetam-se em 886-992 e 1020-1110. */}
      <div style={{ position: 'absolute', left: 269, top: 491, transform: `scale(${scale})`, transformOrigin: '50% 42%' }}>
        <div style={{ position: 'relative', width: 430, height: 830 }}>
          <AntesPanel />
          <div style={{ position: 'absolute', left: 36, top: 386, width: 366, height: 84, border: `3px solid ${BRAND.red}`, borderRadius: 14 }} />
          <div style={{ position: 'absolute', left: 36, top: 492, width: 250, height: 72, border: `3px solid ${BRAND.red}`, borderRadius: 14 }} />
        </div>
      </div>
      <Marca texto="sem resultado" y={900} inT={m1} />
      <Marca texto="sem nome" y={1035} inT={m2} />
    </Camera>
  );
};