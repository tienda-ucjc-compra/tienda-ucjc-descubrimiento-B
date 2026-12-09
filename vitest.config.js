import { defineConfig } from 'vitest/config';

// Tests en un DOM simulado (jsdom): el componente usa Custom Elements, Shadow DOM y eventos en window.
export default defineConfig({
  test: {
    environment: 'jsdom',
  },
});
