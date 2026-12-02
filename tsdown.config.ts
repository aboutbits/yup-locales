import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['src/de.ts', 'src/en.ts', 'src/it.ts', 'src/ru.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  tsconfig: 'tsconfig.json',
})
