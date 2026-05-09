import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT:'#2563EB', light:'#60A5FA', lighter:'#DBEAFE', dark:'#1D4ED8' },
        surface: { DEFAULT:'#0A0A0F', card:'#111118', border:'#1E1E2E', muted:'#1A1A27', hover:'#16161F' },
        text: { primary:'#F1F5F9', secondary:'#94A3B8', muted:'#64748B' },
        lang: {
          ts:'#3178C6', js:'#F7DF1E', python:'#3572A5', css:'#563D7C',
          html:'#E34C26', rust:'#DEA584', go:'#00ADD8', java:'#B07219',
          cpp:'#F34B7D', shell:'#89E051', ruby:'#CC342D', swift:'#FA7343',
          kotlin:'#7F52FF', vue:'#41B883', unknown:'#6B7280',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        cal:  ['var(--font-cal)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: { sm:'6px', md:'10px', lg:'16px', xl:'24px' },
      animation: {
        'pulse-slow': 'pulse 2.2s cubic-bezier(0.4,0,0.6,1) infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        blink: { '0%,100%':{ opacity:'1' }, '50%':{ opacity:'0' } },
      },
    },
  },
  plugins: [],
}
export default config
