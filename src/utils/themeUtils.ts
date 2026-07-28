import { ColorScheme, ColorPalette, FontFamily } from '../types';

export const colorPalettes: Record<ColorScheme, ColorPalette> = {
  navy: {
    primary: '#1E3A8A', // Deep Navy
    primaryDark: '#0F172A',
    primaryLight: '#3B82F6',
    accentBg: '#EFF6FF',
    text: '#1E293B',
    textMuted: '#64748B',
    border: '#DBEAFE',
  },
  emerald: {
    primary: '#065F46', // Emerald Green
    primaryDark: '#022C22',
    primaryLight: '#10B981',
    accentBg: '#ECFDF5',
    text: '#064E3B',
    textMuted: '#4B5563',
    border: '#D1FAE5',
  },
  royal: {
    primary: '#2563EB', // Royal Blue
    primaryDark: '#1D4ED8',
    primaryLight: '#60A5FA',
    accentBg: '#F0F9FF',
    text: '#1E293B',
    textMuted: '#64748B',
    border: '#E0F2FE',
  },
  burgundy: {
    primary: '#881337', // Deep Burgundy / Wine
    primaryDark: '#4C0519',
    primaryLight: '#E11D48',
    accentBg: '#FFF1F2',
    text: '#27272A',
    textMuted: '#71717A',
    border: '#FFE4E6',
  },
  slate: {
    primary: '#334155', // Charcoal Slate
    primaryDark: '#0F172A',
    primaryLight: '#64748B',
    accentBg: '#F8FAFC',
    text: '#1E293B',
    textMuted: '#64748B',
    border: '#E2E8F0',
  },
  purple: {
    primary: '#581C87', // Executive Purple
    primaryDark: '#3B0764',
    primaryLight: '#9333EA',
    accentBg: '#FAF5FF',
    text: '#1F2937',
    textMuted: '#6B7280',
    border: '#F3E8FF',
  },
  coral: {
    primary: '#C2410C', // Deep Coral / Terracotta
    primaryDark: '#7C2D12',
    primaryLight: '#F97316',
    accentBg: '#FFF7ED',
    text: '#27272A',
    textMuted: '#71717A',
    border: '#FFEDD5',
  },
};

export const fontFamilies: Record<FontFamily, string> = {
  'plus-jakarta': "'Plus Jakarta Sans', system-ui, sans-serif",
  outfit: "'Outfit', system-ui, sans-serif",
  playfair: "'Playfair Display', Georgia, serif",
  syne: "'Syne', sans-serif",
  'space-grotesk': "'Space Grotesk', sans-serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  lora: "'Lora', Georgia, serif",
  mono: "'JetBrains Mono', Consolas, monospace",
  inter: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  serif: "'Playfair Display', Georgia, Cambria, 'Times New Roman', serif",
};
