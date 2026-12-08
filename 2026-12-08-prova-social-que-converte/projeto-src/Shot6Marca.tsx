// Shot 6 — cartao final: logo verdadeira, marca GLMstore, CTA neutro.
// 90f (3,0s) com fade-in e fade-out. Sem kicker lingering no quadro final.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { EASE, Grain, Vignette, ramp } from './fixtures/Polish';
import { Camera } from './parts';
import { BRAND, FONTS } from './brand';

export const SHOT6_DURATION = 90;

export const Shot6Marca: React.FC = () => {
  const frame = useCurrentFrame();
  const inT = ramp(frame, 0, 12, EASE.out);
  const outT = ramp(frame, 74, 16, EASE.exit);
  const o = inT * (1 - outT);
  const logo = ramp(frame, 4, 16, EASE.out);
  const texto = ramp(frame, 12, 16, EASE.out);
  const chip = ramp(frame, 22, 16, EASE.overshoot);
  return (
    <Camera dur={SHOT6_DURATION}>
      <AbsoluteFill style={{ backgroundColor: BRAND.bg, fontFamily: FONTS.display, opacity: o }}>
      <Grain opacity={0.04} blend="soft-light" />
      <Vignette strength={0.45} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', opacity: logo, transform: `translateY(${((1 - logo) * 18).toFixed(1)}px)` }}>
        <Img src={staticFile('logo-glm.png')} style={{ width: 190, height: 190, objectFit: 'contain' }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', opacity: texto }}>
        <div style={{ fontSize: 132, fontWeight: 700, color: BRAND.cream, letterSpacing: '-0.02em' }}>GLMstore</div>
        <div style={{ height: 18 }} />
        <div style={{ fontFamily: FONTS.body, fontSize: 44, color: 'rgba(210,210,210,0.78)' }}>
          Cuidamos da sua presença digital com autoridade.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1100, display: 'flex', justifyContent: 'center', opacity: chip }}>
        <div style={{ width: 640, height: 116, borderRadius: 58, background: BRAND.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 38, letterSpacing: '0.14em', color: BRAND.cream }}>FALE COM A GENTE</span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1280, textAlign: 'center', opacity: chip }}>
        <span style={{ fontFamily: FONTS.mono, fontSize: 34, color: 'rgba(210,210,210,0.6)' }}>@agencia_glmstore</span>
      </div>
      </AbsoluteFill>
    </Camera>
  );
};