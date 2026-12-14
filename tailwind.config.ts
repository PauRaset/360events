import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Superfícies clares (el món on viu el logotip)
        cloud: '#F4F7FB',
        'cloud-2': '#EAF1FA',
        white: '#FFFFFF',
        // Tinta i escenari fosc (ritme, no base)
        ink: '#07142E',
        'ink-2': '#0B1D3D',
        'ink-3': '#122A52',
        // Blau de marca (del logotip real)
        'blue-900': '#002B7F',
        'blue-700': '#0049C4',
        blue: '#0062D6',
        'blue-500': '#1E86F0',
        sky: '#00B4FF',
        'blue-100': '#D4E7FF',
        // Espurna càlida (energia, proximitat)
        coral: '#FF6B35',
        'coral-soft': '#FF8A5C',
        gold: '#FFC24B',
        // Metall / crom (premium, de l'anell)
        silver: '#C9D4E3',
        steel: '#8FA3BE',
        // Text
        'ink-soft': '#51607A',
        'cloud-soft': '#A7BBDA',
        // --- Àlies de compatibilitat (panell intern + migració) ---
        base: '#07142E',
        'base-2': '#0B1D3D',
        panel: '#0B1D3D',
        electric: '#0062D6',
        'electric-bright': '#1E86F0',
        'electric-deep': '#002B7F',
        magenta: '#FF6B35',
        'magenta-bright': '#FF8A5C',
        platinum: '#F4F7FB',
        'text-gray': '#8FA3BE',
        // --- 360 WEDDING · paleta elegant (ivori + or champany + grafit) ---
        ivory: '#FAF6EF',
        'ivory-2': '#F3ECE0',
        'ivory-3': '#EDE3D3',
        champagne: '#C4A368',
        'champagne-deep': '#A07E3C',
        'champagne-soft': '#E4D3AC',
        graphite: '#2C2A26',
        'graphite-soft': '#6B6459',
        'graphite-mute': '#9A9287',
        sage: '#8C9A83',
        'sage-soft': '#DBE2D4',
        linen: '#E7DCC9',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        accent: ['var(--font-accent)', 'cursive'],
        serif: ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        glow: '0 10px 40px -8px rgba(0, 98, 214, 0.45)',
        'glow-sky': '0 0 48px -6px rgba(0, 180, 255, 0.5)',
        'glow-coral': '0 10px 44px -10px rgba(255, 107, 53, 0.5)',
        lift: '0 24px 60px -24px rgba(7, 20, 46, 0.35)',
        'lift-soft': '0 14px 40px -20px rgba(7, 20, 46, 0.22)',
        chrome: 'inset 0 1px 0 0 rgba(255,255,255,0.6), 0 8px 24px -10px rgba(7,20,46,0.3)',
        'glow-lg': '0 0 60px rgba(0, 98, 214, 0.35)',
        'glow-soft': '0 0 40px rgba(30, 134, 240, 0.18)',
        'glow-magenta': '0 0 50px rgba(255, 107, 53, 0.28)',
        // 360 wedding · ombres suaus i elegants
        veil: '0 30px 70px -40px rgba(44, 42, 38, 0.35)',
        'veil-soft': '0 18px 50px -28px rgba(44, 42, 38, 0.22)',
      },
      backgroundImage: {
        'champagne-wash':
          'linear-gradient(120deg, #A07E3C 0%, #C4A368 45%, #E4D3AC 100%)',
        'ivory-veil':
          'radial-gradient(130% 90% at 50% -10%, rgba(196,163,104,0.10), transparent 60%)',
        'blue-wash':
          'linear-gradient(115deg, #002B7F 0%, #0062D6 45%, #00B4FF 100%)',
        'warm-wash':
          'linear-gradient(115deg, #FF6B35 0%, #FF9A3D 55%, #FFC24B 100%)',
        'chrome':
          'linear-gradient(160deg, #FFFFFF 0%, #D7E1EE 30%, #9FB3CC 52%, #EAF1FA 70%, #B9C7DB 100%)',
        'stage-dark':
          'radial-gradient(120% 90% at 50% -10%, rgba(0,98,214,0.35), transparent 60%), radial-gradient(90% 70% at 85% 0%, rgba(0,180,255,0.18), transparent 55%)',
        // compat
        'radial-glow':
          'radial-gradient(circle at 50% 0%, rgba(0,98,214,0.18), transparent 60%)',
        'grid-faint':
          'linear-gradient(rgba(200,210,224,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,210,224,0.04) 1px, transparent 1px)',
        'stage-wash':
          'linear-gradient(110deg, rgba(0,98,214,0.95), rgba(0,180,255,0.9))',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'eq-bar': {
          '0%, 100%': { transform: 'scaleY(0.28)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.25)', opacity: '0' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'eq-bar': 'eq-bar 0.9s ease-in-out infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        'float-soft': 'float-soft 7s ease-in-out infinite',
        'rise-in': 'rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
