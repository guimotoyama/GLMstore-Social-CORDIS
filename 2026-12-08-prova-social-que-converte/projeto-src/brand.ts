// Tokens de marca GLMstore para peças de Instagram (regra: só cores + fontes
// viajam do site; layout e fundo variam por peça).
import React from 'react';
import { delayRender, continueRender } from 'remotion';

export const BRAND = {
  bg: '#0f0f0f', // grafite
  ink: '#d2d2d2', // texto claro
  cream: '#f5eded', // creme
  red: '#ca3e47', // vermelho de acento (luz do holofote, marcador, tinta da marca)
} as const;

// Fontes IG GLMstore
export const FONTS = {
  display: '"Space Grotesk", "Inter", system-ui, sans-serif',
  body: '"Inter", system-ui, sans-serif',
  mono: '"B612 Mono", ui-monospace, monospace',
} as const;

// Carrega as 3 famílias do Google Fonts antes do primeiro quadro.
export const GLMFontsLoader: React.FC = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [handle] = React.useState(() =>
    delayRender('fontes-glm', { timeoutInMilliseconds: 8000 }),
  );
  React.useEffect(() => {
    const id = 'glm-fonts-link';
    if (!document.getElementById(id)) {
      const l = document.createElement('link');
      l.id = id;
      l.rel = 'stylesheet';
      l.href =
        'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;600&family=B612+Mono:wght@400;700&display=swap';
      document.head.appendChild(l);
    }
    let alive = true;
    Promise.all([
      document.fonts.load('700 1em "Space Grotesk"'),
      document.fonts.load('600 1em "Inter"'),
      document.fonts.load('400 1em "B612 Mono"'),
    ])
      .catch(() => null)
      .then(() => {
        if (alive) continueRender(handle);
      });
    const t = setTimeout(() => continueRender(handle), 7000);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [handle]);
  return null;
};