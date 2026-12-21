import localFont from 'next/font/local';

const poppins = localFont({
  src: [
    { path: './_fonts/poppins-300.woff2', weight: '300' },
    { path: './_fonts/poppins-400.woff2', weight: '400' },
    { path: './_fonts/poppins-500.woff2', weight: '500' },
    { path: './_fonts/poppins-600.woff2', weight: '600' },
    { path: './_fonts/poppins-700.woff2', weight: '700' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

const georgian = localFont({
  src: './_fonts/noto-sans-georgian.woff2',
  weight: '300 600',
  variable: '--font-georgian',
  display: 'swap',
});

export const fontClass = [poppins.variable, georgian.variable].join(' ');
