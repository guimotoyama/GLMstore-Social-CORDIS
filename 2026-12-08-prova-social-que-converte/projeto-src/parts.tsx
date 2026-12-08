// Pecas compartilhadas do Reel "Prova social que converte" — mockups de site
// desenhados em codigo (regra: visual primeiro, marca GLMstore).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { EASE, Grain, Vignette, ramp } from './fixtures/Polish';
import { Icon } from './Icon';
import { BRAND, FONTS } from './brand';

// Camera — dolly lento continuo (zoom progressivo + deriva senoidal). Portao
// de movimento: nenhum shot pode congelar; textura de camera move o quadro
// inteiro sem deformar o layout (deslocamento max ~3%).
export const Camera: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const t = frame / Math.max(1, dur - 1);
  const s = 1.012 + t * 0.05;
  const dx = Math.sin(frame / 47) * 10 + Math.sin(frame / 23) * 4;
  const dy = Math.cos(frame / 53) * 8 + Math.cos(frame / 31) * 3;
  return (
    <AbsoluteFill style={{ transform: `scale(${s.toFixed(4)}) translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`, transformOrigin: '50% 45%' }}>
      {children}
    </AbsoluteFill>
  );
};

export const SITE_BAR = '#202020';
export const SITE_BG = '#161616';
export const SITE_LINE = '#2e2e2e';

const Dot: React.FC<{ color: string }> = ({ color }) => (
  <span style={{ width: 12, height: 12, borderRadius: 6, background: color, display: 'block' }} />
);

const BrowserTop: React.FC<{ url: string }> = ({ url }) => (
  <div style={{ height: 64, background: SITE_BAR, display: 'flex', alignItems: 'center', paddingLeft: 22, gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
    <Dot color="#4a4a4a" /><Dot color="#4a4a4a" /><Dot color="#4a4a4a" />
    <div style={{ marginLeft: 14, height: 30, flex: 1, borderRadius: 15, background: '#101010', display: 'flex', alignItems: 'center', paddingLeft: 14 }}>
      <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: 'rgba(210,210,210,0.55)' }}>{url}</span>
    </div>
  </div>
);

const Bar: React.FC<{ w: string | number; h?: number; color?: string }> = ({ w, h = 16, color = SITE_LINE }) => (
  <div style={{ width: w, height: h, borderRadius: 8, background: color }} />
);

// Painel "ANTES": site com depoimento generico (sem nome, sem resultado).
// Movimento proprio: balanco vertical lento + brilho que varre a tela.
export const AntesPanel: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame / 9);
  const bob = Math.sin(frame / 71) * 9;
  const glossX = -160 + ((frame % 120) / 120) * 760;
  return (
    <div style={{ width: 430, height: 830, borderRadius: 22, overflow: 'hidden', background: SITE_BG, border: '1px solid rgba(255,255,255,0.07)', boxShadow: '0 30px 80px rgba(0,0,0,0.55)', transform: `scale(${scale}) translateY(${bob.toFixed(2)}px)`, transformOrigin: '50% 42%', opacity: 0.92 }}>
      <div style={{ position: 'absolute', left: glossX.toFixed(1), top: 0, bottom: 0, width: 130, background: 'linear-gradient(105deg, transparent, rgba(255,255,255,0.055), transparent)', pointerEvents: 'none' }} />
      <BrowserTop url="clinicaexemplo.com.br" />
      <div style={{ padding: '26px 26px 0' }}>
        <Bar w="72%" h={22} color="#3a3a3a" />
        <div style={{ height: 12 }} />
        <Bar w="94%" h={13} /><div style={{ height: 9 }} />
        <Bar w="88%" h={13} /><div style={{ height: 9 }} />
        <Bar w="58%" h={13} />
        <div style={{ height: 22 }} />
        <div style={{ height: 84, width: '62%', borderRadius: 12, background: '#242424' }} />
      </div>
      {/* cartao de depoimento generico */}
      <div style={{ position: 'absolute', left: 26, right: 26, top: 380, background: '#1d1d1d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 18, padding: '26px 26px 24px' }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 700, color: 'rgba(210,210,210,0.75)', lineHeight: 1.1 }}>
          &ldquo;Ótimo trabalho!&rdquo;
        </div>
        <div style={{ height: 14 }} />
        <div style={{ fontFamily: FONTS.body, fontSize: 28, color: 'rgba(210,210,210,0.45)' }}>
          — Anônimo
        </div>
      </div>
      {/* marcador vermelho */}
      <div style={{ position: 'absolute', left: 14, top: 366, width: 46, height: 46, borderRadius: 23, background: BRAND.red, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${18 + pulse * 14}px rgba(202,62,71,0.65)` }}>
        <Icon name="x" size={26} color={BRAND.cream} strokeWidth={2.6} />
      </div>
    </div>
  );
};

// Painel "DEPOIS": prova social completa (nome, rosto, resultado, verificavel).
// Movimento proprio: balanco vertical lento + brilho que varre a tela.
export const DepoisPanel: React.FC<{ scale?: number; countUp?: boolean }> = ({ scale = 1, countUp = false }) => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame / 8);
  const bob = Math.sin(frame / 63) * 9;
  const glossX = -160 + ((frame % 120) / 120) * 760;
  const n = countUp ? Math.round(ramp(frame, 54, 20, EASE.out) * 40) : 40;
  return (
    <div style={{ width: 430, height: 830, borderRadius: 22, overflow: 'hidden', background: SITE_BG, border: '1px solid rgba(202,62,71,0.35)', boxShadow: `0 30px 90px rgba(202,62,71,${0.16 + pulse * 0.12})`, transform: `scale(${scale}) translateY(${bob.toFixed(2)}px)`, transformOrigin: '50% 42%', opacity: 0.96 }}>
      <div style={{ position: 'absolute', left: glossX.toFixed(1), top: 0, bottom: 0, width: 130, background: 'linear-gradient(105deg, transparent, rgba(255,255,255,0.06), transparent)', pointerEvents: 'none' }} />
      <BrowserTop url="clinicaexemplo.com.br" />
      <div style={{ padding: '26px 26px 0' }}>
        <Bar w="72%" h={22} color="#3a3a3a" />
        <div style={{ height: 12 }} />
        <Bar w="94%" h={13} /><div style={{ height: 9 }} />
        <Bar w="88%" h={13} /><div style={{ height: 9 }} />
        <Bar w="58%" h={13} />
        <div style={{ height: 22 }} />
        <div style={{ height: 84, width: '62%', borderRadius: 12, background: BRAND.red }} />
      </div>
      {/* cartao de depoimento completo */}
      <div style={{ position: 'absolute', left: 26, right: 26, top: 380, background: '#1d1d1d', border: '1px solid rgba(202,62,71,0.4)', borderRadius: 18, padding: '26px 26px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 78, height: 78, borderRadius: 39, background: 'linear-gradient(140deg,#ca3e47,#7a1f26)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.display, fontWeight: 700, fontSize: 30, color: BRAND.cream }}>MA</div>
          <div>
            <div style={{ fontFamily: FONTS.body, fontSize: 30, fontWeight: 600, color: BRAND.cream }}>Marina Alves</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 24, color: 'rgba(210,210,210,0.6)' }}>dona da clínica · São Paulo</div>
          </div>
          <Icon name="badge-check" size={40} color={BRAND.red} strokeWidth={1.8} style={{ marginLeft: 'auto' }} />
        </div>
        <div style={{ height: 16 }} />
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon key={i} name="star" size={26} color="#e8b64c" strokeWidth={1.2} />
          ))}
        </div>
        <div style={{ height: 14 }} />
        <div style={{ fontFamily: FONTS.body, fontSize: 32, color: BRAND.ink, lineHeight: 1.25 }}>
          Agendamentos <span style={{ color: BRAND.red, fontWeight: 700, fontFamily: FONTS.mono, fontSize: 40 }}>{countUp ? `+${n}%` : '+40%'}</span> no primeiro mês.
        </div>
      </div>
    </div>
  );
};

// Cenario padrao: fundo grafite + kicker + titulo (duas linhas) + legenda curta.
export const Cenario: React.FC<{
  kicker: string; l1: string; l2: string; l2red?: boolean;
  caption?: string; kickerDelay?: number; hDelay?: number; capDelay?: number;
}> = ({ kicker, l1, l2, l2red = true, caption, kickerDelay = 0, hDelay = 6, capDelay = 40 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg, fontFamily: FONTS.display }}>
      <Grain opacity={0.04} blend="soft-light" />
      <Vignette strength={0.42} />
      <div style={{ position: 'absolute', left: 80, top: 96, opacity: ramp(frame, kickerDelay, 14, EASE.out) }}>
        <span style={{ fontFamily: FONTS.mono, fontSize: 30, letterSpacing: '0.22em', color: BRAND.red, textTransform: 'uppercase' }}>{kicker}</span>
      </div>
      <div style={{ position: 'absolute', left: 78, right: 78, top: 158 }}>
        <div style={{ fontSize: 92, fontWeight: 700, color: BRAND.cream, lineHeight: 1.05, letterSpacing: '-0.015em', whiteSpace: 'nowrap' }}>{l1}</div>
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.015em', color: l2red ? BRAND.red : BRAND.cream, whiteSpace: 'nowrap' }}>{l2}</div>
      </div>
      {caption ? (
        <div style={{ position: 'absolute', left: 80, top: 1620, opacity: ramp(frame, capDelay, 16, EASE.out) }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 28, letterSpacing: '0.06em', color: 'rgba(210,210,210,0.6)' }}>{caption}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};