// Shot 1 — gancho: "Seu depoimento não convence." Split antes/depois entra
// pelos lados no primeiro segundo. 234f (7,8s) — primeiro corte em 12,8s.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, ramp } from './fixtures/Polish';
import { AntesPanel, Camera, Cenario, DepoisPanel } from './parts';
import { BRAND, FONTS } from './brand';

export const SHOT1_DURATION = 234;

const Etiqueta: React.FC<{ texto: string; cor: string; x: number; inT: number }> = ({ texto, cor, x, inT }) => (
  <div style={{ position: 'absolute', left: x, top: 398, opacity: inT }}>
    <span style={{ fontFamily: FONTS.mono, fontSize: 26, letterSpacing: '0.2em', color: cor }}>{texto}</span>
  </div>
);

export const Shot1Split: React.FC = () => {
  const frame = useCurrentFrame();
  const inL = ramp(frame, 10, 22, EASE.out);
  const inR = ramp(frame, 16, 22, EASE.out);
  const xL = (1 - inL) * -90;
  const xR = (1 - inR) * 90;
  return (
    <Camera dur={SHOT1_DURATION}>
      <Cenario
        kicker="prova social"
        l1="Seu depoimento"
        l2="não convence."
        capDelay={44}
        caption="antes e depois da mesma página"
      />
      <div style={{ position: 'absolute', left: 78 + xL, top: 470, opacity: inL }}>
        <AntesPanel />
      </div>
      <div style={{ position: 'absolute', left: 550 + xR, top: 470, opacity: inR }}>
        <DepoisPanel />
      </div>
      <Etiqueta texto="ANTES" cor="rgba(210,210,210,0.55)" x={78 + xL} inT={inL} />
      <Etiqueta texto="DEPOIS" cor={BRAND.cream} x={550 + xR} inT={inR} />
    </Camera>
  );
};