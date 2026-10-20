module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ===== Light minimal palette (body sections) =====
        'ink': '#1F1D1B',
        'ink-2': '#141210',
        'text-soft': '#5E5850',
        'text-muted': '#9A928A',
        'border': '#E2DCD2',
        'border-soft': '#ECE7DF',
        'bg': '#F4F1EC',
        'bg-soft': '#EEEAE3',
        'bg-tint': '#FBFAF7',
        'accent': '#E4572E',
        'accent-soft': '#FBE4DB',
        'success': '#2F9E61',
        'line-green': '#06C755',

        // ===== Dark cinematic palette (hero / case studies / footer) =====
        'night': '#070708',          // deepest stage bg
        'night-2': '#0E0F12',         // panel bg
        'night-3': '#15171C',         // raised surface
        'night-line': '#1F232C',      // hairline on dark
        'night-text': '#ECEEF2',      // primary text on dark
        'night-text-soft': '#A0A7B4', // secondary text on dark
        'night-text-mute': '#646C7A', // captions on dark
        'accent-iris': '#6E58FF',     // electric purple accent on dark
        'accent-electric': '#1B43FF', // same as accent — works on dark too

        // ===== Legacy light tokens (still referenced by section components) =====
        'primary-blue': '#2563EB',
        'primary-blue-hover': '#1D4ED8',
        'primary-blue-light': '#EFF6FF',
        'secondary-text': '#6B7280',
        'muted-text': '#9CA3AF',
        'border-light': '#E5E7EB',
        'border-lighter': '#F3F4F6',
        'section-bg': '#FAFBFC',
        'navy': '#0F172A',
        'success-teal': '#0F766E',
        'success-teal-light': '#F0FDFA',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Thai"', 'system-ui', 'sans-serif'],
        display: ['"IBM Plex Sans Thai"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'Menlo', 'Monaco', 'monospace'],
      },
      fontSize: {
        'display-xl': ['112px', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
        'display-lg': ['88px', { lineHeight: '0.94', letterSpacing: '-0.04em' }],
        'display-md': ['64px', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'h1': ['44px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h2': ['34px', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '600' }],
        'h3': ['26px', { lineHeight: '1.2', fontWeight: '600' }],
        'h4': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.7' }],
        'body': ['16px', { lineHeight: '1.65' }],
        'body-sm': ['15px', { lineHeight: '1.6' }],
        'label': ['14px', { lineHeight: '1.5', fontWeight: '500' }],
        'caption': ['13px', { lineHeight: '1.5', letterSpacing: '0.08em' }],
        'hero-lg': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero-md': ['42px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      spacing: {
        'section-y': '128px',
        'section-y-md': '96px',
        'section-y-sm': '72px',
      },
      boxShadow: {
        'none': 'none',
        'paper': '0 .33px 2.2px rgba(31,29,27,.012), 0 .8px 5.3px rgba(31,29,27,.026), 0 1.5px 10px rgba(31,29,27,.037), 0 2.7px 17.9px rgba(31,29,27,.048), 0 5px 33.4px rgba(31,29,27,.062), 0 12px 80px rgba(31,29,27,.09)',
        'pop': '0 1rem 2rem rgba(43,41,41,.28)',
        'soft-xs': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'soft': '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
        'soft-md': '0 4px 8px -1px rgba(0, 0, 0, 0.06)',
        'soft-lg': '0 8px 16px -2px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 12px 24px -4px rgba(0, 0, 0, 0.08)',
        'mock': '0 30px 80px -20px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.06)',
        'mock-dark': '0 50px 120px -30px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
        'glow-iris': '0 30px 90px -20px rgba(110, 88, 255, 0.45)',
        'glow-electric': '0 30px 90px -20px rgba(27, 67, 255, 0.4)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '14px',
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '28px',
      },
      transitionTimingFunction: {
        'ease-smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.85)' },
        },
        gridFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'floaty': 'floaty 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marqueeReverse 40s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-dot': 'pulseDot 1.8s ease-in-out infinite',
        'grid-float': 'gridFloat 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
