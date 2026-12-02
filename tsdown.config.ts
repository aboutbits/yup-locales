import { defineConfig } from 'tsdown'

export default defineConfig({
  // index re-exports en, so the package root keeps loading the English locale
  entry: ['src/index.ts', 'src/de.ts', 'src/en.ts', 'src/it.ts', 'src/ru.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  exports: true,
  tsconfig: 'tsconfig.json',
})
