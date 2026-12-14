import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { build } from 'esbuild';

const output = process.argv[2] ?? 'web';
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', '-p', 'tsconfig.json', '--outDir', output],
  { stdio: 'inherit' });

await build({
  entryPoints: ['frontend/reference.ts'],
  outfile: join(output, 'reference.js'),
  format: 'esm',
  target: 'es2022',
  bundle: true,
  minify: true,
  external: ['./api.js', './dom.js', './shared/errors.js'],
});
