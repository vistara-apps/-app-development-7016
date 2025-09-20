/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(0, 0%, 98%)',
        foreground: 'hsl(220, 13%, 18%)',
        muted: 'hsl(220, 13%, 48%)',
        'muted-foreground': 'hsl(220, 13%, 48%)',
        accent: 'hsl(30, 95%, 55%)',
        primary: 'hsl(217, 78%, 50%)',
        'primary-foreground': 'hsl(0, 0%, 100%)',
        surface: 'hsl(0, 0%, 100%)',
        border: 'hsl(220, 13%, 91%)',
        card: 'hsl(0, 0%, 100%)',
        'card-foreground': 'hsl(220, 13%, 18%)'
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
        'xl': '24px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px'
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}