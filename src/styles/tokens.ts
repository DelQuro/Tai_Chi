// ZenFlow Design Tokens
// Zen, calm, premium, focused aesthetic
// Dark mode is PRIMARY - designed for meditation and video content

export const tokens = {
  colors: {
    // Dark mode (PRIMARY - default for meditation/video)
    backgroundDark: 'hsl(220, 15%, 8%)',      // Deep charcoal - softer than pure black
    surface1Dark: 'hsl(220, 14%, 12%)',        // Card background
    surface2Dark: 'hsl(220, 13%, 17%)',        // Elevated surface
    surface3Dark: 'hsl(220, 12%, 22%)',        // Highest elevation
    borderDark: 'hsl(220, 12%, 22%)',
    borderSubtleDark: 'hsl(220, 12%, 18%)',
    textPrimaryDark: 'hsl(220, 14%, 92%)',
    textSecondaryDark: 'hsl(220, 9%, 60%)',
    textMutedDark: 'hsl(220, 9%, 45%)',

    // Light mode (alternative)
    backgroundLight: 'hsl(45, 20%, 96%)',      // Warm off-white
    surface1Light: 'hsl(0, 0%, 100%)',
    surface2Light: 'hsl(45, 15%, 92%)',
    surface3Light: 'hsl(45, 15%, 88%)',
    borderLight: 'hsl(220, 13%, 85%)',
    borderSubtleLight: 'hsl(220, 13%, 90%)',
    textPrimaryLight: 'hsl(220, 14%, 11%)',
    textSecondaryLight: 'hsl(220, 9%, 40%)',
    textMutedLight: 'hsl(220, 9%, 55%)',

    // Brand colors (consistent across modes)
    jade: 'hsl(160, 45%, 45%)',               // Primary accent - calming, nature
    jadeDark: 'hsl(160, 45%, 35%)',           // Pressed/hover state
    jadeLight: 'hsl(160, 45%, 55%)',          // Highlight
    jadeMuted: 'hsl(160, 25%, 25%)',          // Subtle background
    jadeSubtle: 'hsl(160, 45%, 90%)',         // Very light bg

    stone: 'hsl(35, 30%, 65%)',               // Secondary accent - warm, earthy
    stoneDark: 'hsl(35, 30%, 50%)',
    stoneLight: 'hsl(35, 30%, 75%)',
    stoneSubtle: 'hsl(35, 30%, 90%)',

    // Semantic colors
    success: 'hsl(142, 71%, 45%)',
    successDark: 'hsl(142, 71%, 35%)',
    warning: 'hsl(38, 92%, 50%)',
    warningDark: 'hsl(38, 92%, 40%)',
    error: 'hsl(0, 84%, 60%)',
    errorDark: 'hsl(0, 84%, 50%)',
    info: 'hsl(199, 89%, 48%)',
    infoDark: 'hsl(199, 89%, 38%)',

    // Difficulty badge colors
    beginner: 'hsl(142, 71%, 45%)',           // Green
    intermediate: 'hsl(38, 92%, 50%)',        // Amber
    advanced: 'hsl(0, 84%, 60%)',             // Rose

    // Overlay colors
    overlayDark: 'hsla(220, 15%, 8%, 0.8)',
    overlayLight: 'hsla(0, 0%, 100%, 0.8)',
  },

  spacing: {
    0: 0,
    0.5: 2,
    1: 4,
    1.5: 6,
    2: 8,
    2.5: 10,
    3: 12,
    3.5: 14,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    11: 44,
    12: 48,
    14: 56,
    16: 64,
    20: 80,
    24: 96,
    28: 112,
    32: 128,
  },

  radius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    '2xl': 32,
    full: 9999,
  },

  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
  },

  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // Animation durations - Tai Chi appropriate: slow and flowing
  // NEVER use spring/bounce - breaks zen atmosphere
  animation: {
    durationFast: 200,        // Quick feedback
    durationNormal: 400,      // Page transitions, most UI
    durationSlow: 600,        // Elaborate transitions
    durationVerySlow: 800,    // Special emphasis

    // Easing functions - smooth and flowing
    easeOut: 'cubic-bezier(0.33, 1, 0.68, 1)',
    easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
    easeIn: 'cubic-bezier(0.32, 0, 0.67, 0)',
  },

  // Shadows - soft and subtle, no harsh edges
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    // Glow effect for jade accent
    jadeGlow: '0 0 20px hsla(160, 45%, 45%, 0.3)',
  },

  // Z-index scale
  zIndex: {
    behind: -1,
    base: 0,
    elevated: 10,
    dropdown: 100,
    sticky: 200,
    overlay: 300,
    modal: 400,
    popover: 500,
    toast: 600,
    tooltip: 700,
    max: 9999,
  },

  // Breakpoints (mobile-first)
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },

  // Touch target minimum size (accessibility)
  touchTarget: {
    min: 44,     // Minimum touch target in pixels
    comfortable: 48,
  },
} as const;

// Type exports
export type ColorToken = keyof typeof tokens.colors;
export type SpacingToken = keyof typeof tokens.spacing;
export type RadiusToken = keyof typeof tokens.radius;
export type FontSizeToken = keyof typeof tokens.fontSize;
export type FontWeightToken = keyof typeof tokens.fontWeight;

// CSS variable generation for use in globals.css
export function generateCSSVariables(): string {
  const lines: string[] = [];

  // Colors
  Object.entries(tokens.colors).forEach(([key, value]) => {
    lines.push(`  --color-${kebabCase(key)}: ${value};`);
  });

  // Spacing
  Object.entries(tokens.spacing).forEach(([key, value]) => {
    lines.push(`  --spacing-${key}: ${value}px;`);
  });

  // Radius
  Object.entries(tokens.radius).forEach(([key, value]) => {
    const unit = typeof value === 'number' && value !== 9999 ? 'px' : '';
    lines.push(`  --radius-${key}: ${value}${unit};`);
  });

  return `:root {\n${lines.join('\n')}\n}`;
}

function kebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

export default tokens;
