import { sentrySvelteKit } from '@sentry/sveltekit';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sentrySvelteKit({
      org: 'victoria-cool-aid-society',
      project: 'javascript-sveltekit',
    }),
    sveltekit(),
    tailwindcss(),
  ],
});
