export const colors = {
  bg: '#15151E',
  card: '#1F1F2B',
  cardAlt: '#262636',
  border: '#33334A',
  text: '#FFFFFF',
  muted: '#9A9AB0',
  red: '#E10600',
  green: '#2ECC71',
  yellow: '#F5C518',
  danger: '#FF4D4F',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

/** Ouro, prata e bronze (1º, 2º e 3º). */
export const MEDAL_COLORS = [colors.yellow, colors.silver, colors.bronze];

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = 12;

/** Escala de texto usada nas telas (títulos com peso forte, estilo F1). */
export const font = {
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { fontSize: 28, fontWeight: '900', letterSpacing: -0.3 },
  subtitle: { fontSize: 13, lineHeight: 18 },
  section: { fontSize: 13, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' },
} as const;

/** Sombra leve para cartões (iOS usa shadow*, Android usa elevation). */
export const shadow = {
  shadowColor: '#000',
  shadowOpacity: 0.35,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
};
