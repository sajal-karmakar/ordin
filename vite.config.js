// Builds the library for use outside Storybook: dist/ordin.js (ES module) and dist/ordin.css.
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false, // keep dist/tokens.css and dist/tokens.json
    lib: { entry: 'src/index.js', formats: ['es'], fileName: () => 'ordin.js', cssFileName: 'ordin' },
  },
});
