import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    root: import.meta.dirname,
    publicDir: join(import.meta.dirname, 'public'),
    plugins: [
        {
            name: 'newshub-demo-images',
            apply: 'build',
            buildStart() {
                for (const image of ['hafenlicht.png', 'gratweg.png', 'blaue-stunde.png']) {
                    const source = join(import.meta.dirname, 'seeds', 'media', image);
                    this.addWatchFile(source);
                    this.emitFile({
                        type: 'asset',
                        fileName: `demo/${image}`,
                        source: readFileSync(source),
                    });
                }
            },
        },
        laravel({
            input: [
                'resources/theme.ts'
            ],
            hotFile: join(import.meta.dirname, 'assets', '.hot'),
            refresh: true,
        }),
    ],
    build: {
        copyPublicDir: true,
        sourcemap: true,
        target: 'es2022',
        lib: {
            entry: resolve(import.meta.dirname, 'resources/theme.ts'),
            name: 'NewsHub',
            formats: ['es'],
            fileName: () => 'js/newshub.min.js',
        },
        rolldownOptions: {
            output: {
                dir: 'assets',
                assetFileNames: (assetInfo) => {
                    if (assetInfo.names.includes('newshub-theme.css')) {
                        return 'css/newshub.min.css';
                    } else {
                        return 'assets/[name].[ext]';
                    }
                },
                chunkFileNames: 'js/[name].min.js',
                entryFileNames: 'js/newshub.min.js',
                codeSplitting: {
                    groups: [{ name: 'vendors', test: /[\\/]node_modules[\\/]/ }],
                },
            },
        },
    },
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: [
                    resolve(import.meta.dirname, 'node_modules'),
                    resolve(import.meta.dirname, 'resources/styles'),
                ],
                quietDeps: true,
                silenceDeprecations: [
                    'abs-percent',
                    'color-4-api',
                    'color-functions',
                    'global-builtin',
                    'import',
                ],
            },
        },
    },
    server: {
        origin: 'http://localhost:5144',
        host: 'localhost',
        port: 5144
    }
});
