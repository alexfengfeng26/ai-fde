import { build } from 'esbuild';
import { resolve, dirname, extname } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));

const tsResolvePlugin = {
  name: 'ts-resolve',
  setup(build) {
    build.onResolve({ filter: /./ }, async (args) => {
      if (args.kind === 'import-statement' && args.path.startsWith('.')) {
        if (extname(args.path) === '') {
          // Try .ts then .js
          for (const ext of ['.ts', '.js']) {
            const tsPath = args.path + ext;
            const resolved = await build.resolve(tsPath, {
              importer: args.importer,
              namespace: args.namespace,
              resolveDir: args.resolveDir,
              kind: args.kind,
            });
            if (resolved.errors.length === 0) {
              return { path: resolved.path };
            }
          }
        }
      }
      return undefined;
    });
  },
};

await build({
  entryPoints: ['api/boot.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outdir: 'dist',
  plugins: [tsResolvePlugin],
  external: [
    'mysql2',
    'drizzle-orm',
    'drizzle-orm/*',
    'drizzle-orm/mysql-core',
    '@trpc/*',
    'superjson',
    'zod',
    'hono',
    'hono/*',
  ],
  banner: {
    js: `import { createRequire } from 'module';const require = createRequire(import.meta.url);`,
  },
  resolveExtensions: ['.ts', '.js'],
  logLevel: 'info',
});

console.log('API build complete!');
