import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  base: '/landing-PircaCerveceriaArtesanal',
  vite: {
    plugins: [tailwindcss()],
  },
});
