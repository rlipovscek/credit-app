export default {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {

      colors: {
        brand: {
          primary: '#1F6F5C',
          secondary: '#A7D7C5',
          accent: '#4A90E2',
        },

        neutral: {
          white: '#FFFFFF',
          100: '#F7F7F7',
          200: '#F2F2F2',
          400: '#4A90E2',
          700: '#2E2E2E',
          900: '#1A1A1A',
        },

        state: {
          success: '#2FA36B',
          warning: '#F5C26B',
          error: '#D64545',
          info: '#4A90E2',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        xs: ['12px', { lineHeight: '16px' }], 
        sm: ['14px', { lineHeight: '20px' }], 
        md: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }], 
        xl: ['24px', { lineHeight: '32px' }], 
        '2xl': ['32px', { lineHeight: '40px' }],
      },

      fontWeight: {

        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },

      spacing: {
        'space-1': '4px',
        'space-2': '8px',
        'space-3': '12px',
        'space-4': '16px',
        'space-5': '24px',
        'space-6': '32px',
        'space-7': '48px',
        'space-8': '64px',
      },

      borderRadius: {
        // radius.*
        sm: '4px',
        md: '8px',
        lg: '12px',
        full: '999px',
      },

      borderWidth: {
        // border.width.default
        DEFAULT: '1px',
      },

      borderColor: {
        // border.color.default = color.neutral.400
        DEFAULT: '#C2C2C2',
      },

      boxShadow: {
        // shadow.*
        sm: '0 1px 3px rgba(0,0,0,0.08)',
        md: '0 4px 12px rgba(0,0,0,0.12)',
        lg: '0 8px 24px rgba(0,0,0,0.16)',
      },

      outline: {
        brand: ['2px solid #4A90E2', '2px'],
      },


      transitionDuration: {
        fast: '150ms',
        default: '250ms',
        slow: '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
        'ease-in-out': 'ease-in-out',
        ease: 'ease',
      },
    },
  },
};
