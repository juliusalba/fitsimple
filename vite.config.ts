import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import sourceIdentifierPlugin from 'vite-plugin-source-identifier'
import dyadComponentTagger from '@dyad-sh/react-vite-component-tagger';

const isProd = process.env.BUILD_MODE === 'prod'
export default defineConfig({
  plugins: [dyadComponentTagger(), 
    react(), 
    sourceIdentifierPlugin({
      enabled: !isProd,
      attributePrefix: 'data-matrix',
      includeProps: true,
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})

