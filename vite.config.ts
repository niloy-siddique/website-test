import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  const isBuild = command === 'build';

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Bundles all built CSS and JS inline into one self-contained dist/index.html
      // that works directly over file:// in Google Chrome with zero external dependencies.
      {
        name: 'bundle-standalone-singlefile',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }

          let html = fs.readFileSync(indexHtmlPath, 'utf-8');

          // Inline all stylesheet <link rel="stylesheet" ... href="/assets/...">
          html = html.replace(
            /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
            (_match, href: string) => {
              const relPath = href.replace(/^\//, '');
              const cssPath = path.join(distDir, relPath);
              if (fs.existsSync(cssPath)) {
                const cssContent = fs.readFileSync(cssPath, 'utf-8');
                return `<style>${cssContent}</style>`;
              }
              return '';
            }
          );

          // Collect and inline all <script ... src="/assets/..."> at the end of <body>
          const inlinedScripts: string[] = [];
          html = html.replace(
            /<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g,
            (_match, src: string) => {
              const relPath = src.replace(/^\//, '');
              const jsPath = path.join(distDir, relPath);
              if (fs.existsSync(jsPath)) {
                let jsContent = fs.readFileSync(jsPath, 'utf-8');
                jsContent = jsContent.replace(/<\/script>/gi, '<\\/script>');
                inlinedScripts.push(jsContent);
              }
              return '';
            }
          );

          if (inlinedScripts.length > 0) {
            const scriptBlock = inlinedScripts
              .map((code) => `<script>${code}</script>`)
              .join('\n');
            html = html.replace('</body>', () => `${scriptBlock}\n</body>`);
          }

          fs.writeFileSync(indexHtmlPath, html, 'utf-8');

          // Remove separate dist/assets folder so dist/ contains one clean standalone index.html
          const distAssetsDir = path.join(distDir, 'assets');
          if (fs.existsSync(distAssetsDir)) {
            fs.rmSync(distAssetsDir, {recursive: true, force: true});
          }

          // Export a clean copy to standalone/index.html for easy single-file download
          const standaloneDir = path.resolve(__dirname, 'standalone');
          fs.mkdirSync(standaloneDir, {recursive: true});
          fs.writeFileSync(path.join(standaloneDir, 'index.html'), html, 'utf-8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: isBuild
      ? {
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          rollupOptions: {
            output: {
              format: 'iife',
              inlineDynamicImports: true,
            },
          },
        }
      : undefined,
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
