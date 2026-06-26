/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['"DM Serif Display"', 'serif'], sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        ink: '#241d14', paper: '#fdfaf3', card: '#ffffff', line: '#ece2d2', mute: '#8a7d68',
        terra: { DEFAULT:'#c2410c', light:'#ea7a45', dark:'#9a3412', 50:'#fdf3ee', 100:'#fbe3d6' },
        sage: '#6b7d5a',
      },
      boxShadow: { soft: '0 2px 8px -2px rgba(36,29,20,.08), 0 14px 36px -14px rgba(36,29,20,.18)', lift: '0 16px 48px -16px rgba(36,29,20,.28)' },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      keyframes: { fadeUp: { '0%':{opacity:0,transform:'translateY(16px)'},'100%':{opacity:1,transform:'none'} } },
      animation: { fadeUp:'fadeUp .7s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
}
