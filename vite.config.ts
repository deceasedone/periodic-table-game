import { defineConfig } from 'vitest/config';
import { viteSingleFile } from 'vite-plugin-singlefile';

// One self-contained HTML file, so the game also runs from a double-click.
export default defineConfig({
  plugins: [viteSingleFile()],
  server: { port: 5183, strictPort: true },
  test: { environment: 'node' },
});
