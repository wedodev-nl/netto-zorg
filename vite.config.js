import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import tw from '@tailwindcss/vite';import path from 'path'
export default defineConfig({base:'./',plugins:[react(),tw()],resolve:{alias:{'@':path.resolve('src'),cn:path.resolve('src/lib/utils.ts')}},
build:{modulePreload:false,rollupOptions:{output:{format:'iife',entryFileNames:'app.js',assetFileNames:'app[extname]'}}}})
