// Icon — gerado dos SVG Lucide (Iconify). Inline para cor variavel.
import React from 'react';

const PATHS: Record<string, React.ReactNode> = {
  'arrow-down': (
    <>
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14m7-7l-7 7l-7-7"/>
    </>
  ),
  'brain-circuit': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 13h4m-4 5h6a2 2 0 0 1 2 2v1M12 8h8m-8 1a4.17 4.17 0 0 1-3 4m7-5V5a2 2 0 0 1 2-2M6 18a4 4 0 0 1-2-7.465"/>
      <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/>
      <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"/>
      <circle cx="16" cy="13" r=".5" fill="currentColor"/>
      <circle cx="18" cy="3" r=".5" fill="currentColor"/>
      <circle cx="20" cy="21" r=".5" fill="currentColor"/>
      <circle cx="20" cy="8" r=".5" fill="currentColor"/>
      </g>
    </>
  ),
  'check': (
    <>
      <path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/>
    </>
  ),
  'circle-help': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5m0 4h.01"/>
      </g>
    </>
  ),
  'heart-handshake': (
    <>
      <path stroke-linecap="round" stroke-linejoin="round" d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676a.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052a2.12 2.12 0 0 0-.004-3a2.124 2.124 0 1 0 3-3a2.124 2.124 0 0 0 3.004 0a2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0a2 2 0 0 1 0-2.828l2.823-2.762"/>
    </>
  ),
  'message-square-x': (
    <>
      <path stroke-linecap="round" stroke-linejoin="round" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zm-7.5-8.5l-5 5m0-5l5 5"/>
    </>
  ),
  'scale': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3v18m7-13l3 8a5 5 0 0 1-6 0zV7"/>
      <path d="M3 7h1a17 17 0 0 0 8-2a17 17 0 0 0 8 2h1M5 8l3 8a5 5 0 0 1-6 0zV7m2 14h10"/>
      </g>
    </>
  ),
  'shield-check': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
      <path d="m9 12l2 2l4-4"/>
      </g>
    </>
  ),
  'sparkles': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/>
      <circle cx="4" cy="20" r="2"/>
      </g>
    </>
  ),
  'trending-down': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 17h6v-6"/>
      <path d="m22 17l-8.5-8.5l-5 5L2 7"/>
      </g>
    </>
  ),
  'user-round': (
    <>
      <g stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="8" r="5"/>
      <path d="M20 21a8 8 0 0 0-16 0"/>
      </g>
    </>
  ),
  'x': (
    <>
      <path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/>
    </>
  ),
  'zap': (
      <>
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l-9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>
      </>
    ),
    'trending-up': (
      <>
        <path stroke-linecap="round" stroke-linejoin="round" d="M22 7l-8.5 8.5-5-5L2 17"/>
        <path stroke-linecap="round" stroke-linejoin="round" d="M16 7h6v6"/>
      </>
    ),
    'star': (
      <>
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21L12 17.77L5.82 21L7 14.14l-5-4.87l6.91-1.01L12 2z"/>
      </>
    ),
    'badge-check': (
      <>
        <path stroke-linecap="round" stroke-linejoin="round" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.76 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.76 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/>
        <path stroke-linecap="round" stroke-linejoin="round" d="m9 12l2 2l4-4"/>
      </>
    ),
  };

export const Icon: React.FC<{
  name: string; size?: number; color?: string; strokeWidth?: number;
  style?: React.CSSProperties; opacity?: number;
}> = ({ name, size = 64, color = '#f5eded', strokeWidth = 1.8, style, opacity }) => (
  <svg
    width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0, opacity, ...style }}
  >
    {PATHS[name] ?? null}
  </svg>
);
