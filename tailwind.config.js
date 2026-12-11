// Configuração do Tailwind com os "design tokens" (cores, fontes, espaços) do design system Dom Valente.
// Assim, classes como "bg-primary" ou "p-gutter-md" funcionam em todo o projeto.

/** @type {import('tailwindcss').Config} */
export default {
  // Onde o Tailwind procura classes usadas, para gerar apenas o CSS necessário.
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#C9A24B',
        'on-primary': '#0B1324',
        'primary-container': '#402D00',
        'on-primary-container': '#FFDF9E',
        whatsapp: '#25D366',
        'on-whatsapp': '#0B1324',
        surface: '#0B1324',
        'on-surface': '#F5F2EC',
        'surface-container-low': '#0F192E',
        'surface-container': '#14223D',
        'surface-container-high': '#1B2D4F',
        'on-surface-variant': '#B8C3D9',
        outline: '#3B4D70',
        'outline-variant': '#243556',
        error: '#FF897D',
        'on-error': '#410002',
        success: '#66FF8E',
        'on-success': '#002109',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '64px',
        'page-margin': '24px',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        headline: ['"Playfair Display"', 'Georgia', 'serif'],
        title: ['"DM Sans"', 'Arial', 'sans-serif'],
        body: ['"DM Sans"', 'Arial', 'sans-serif'],
        label: ['"DM Sans"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '64px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg': ['40px', { lineHeight: '48px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.2px', fontWeight: '600' }],
        'headline-md': ['28px', { lineHeight: '36px', letterSpacing: '0px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '30px', letterSpacing: '0px', fontWeight: '600' }],
        'title-lg': ['18px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.3px', fontWeight: '500' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.4px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
        'surface-exit': '150ms',
      },
    },
  },
  plugins: [],
}
