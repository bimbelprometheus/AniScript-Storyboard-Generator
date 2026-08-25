export interface AstroCodeFile {
  filename: string;
  description: string;
  language: string;
  code: string;
}

export const ASTRO_CLOUDFLARE_CODEBASE: AstroCodeFile[] = [
  {
    filename: 'astro.config.mjs',
    description: 'Astro SSR Configuration with official @astrojs/cloudflare adapter',
    language: 'javascript',
    code: `import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: 'server', // Astro Server-Side Rendering (SSR) mode
  adapter: cloudflare({
    imageService: 'cloudflare',
    platformProxy: {
      enabled: true // Local Cloudflare emulation for KV & D1 during 'astro dev'
    }
  }),
  integrations: [
    tailwind({ applyBaseStyles: false }),
    react()
  ]
});`
  },
  {
    filename: 'src/pages/api/generate-storyboard.ts',
    description: 'Cloudflare Serverless Endpoint using @google/genai SDK (gemini-2.5-flash) and KV cache',
    language: 'typescript',
    code: `import type { APIRoute } from 'astro';
import { GoogleGenAI, Type } from '@google/genai';

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { storyIdea, genre, targetDuration, artStyle, aspectRatio = '16:9', sceneCount = 6 } = body;

    if (!storyIdea) {
      return new Response(JSON.stringify({ error: 'storyIdea is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Access runtime environment variables & Cloudflare bindings (KV, D1) via Astro locals
    const env = locals.runtime?.env;
    const apiKey = env?.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'GEMINI_API_KEY is not configured in Cloudflare environment' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Initialize official @google/genai SDK
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const prompt = \`You are an elite Hollywood Animation Director and Cinematographer specializing in \${artStyle}.
Generate an animation storyboard breakdown based on the following input:
- Story Premise: \${storyIdea}
- Genre: \${genre}
- Target Duration: \${targetDuration}
- Art Style: \${artStyle}
- Target Aspect Ratio: \${aspectRatio}
- Desired Scene Count: \${sceneCount} scenes (between 5 to 10 scenes)

Return a structured JSON with:
1. Title, Logline, and Synopsis (in Indonesian or matching input language).
2. Character roster with visual descriptions.
3. 5-swatch color palette (hex, name, mood).
4. Exactly \${sceneCount} chronological scenes.
For each scene:
- shotType (e.g. Extreme Wide Shot, Close-Up, Low Angle)
- cameraMovement (e.g. Slow Dolly In, Orbit 360, Pan Right, Whip Pan)
- durationSeconds
- setting & charactersInvolved
- actionDescription (rich cinematic choreography)
- dialogue (speaker, text, emotion)
- visualPromptEn: A MASTERPIECE prompt in ENGLISH meticulously crafted for text-to-image/video generators (Midjourney v6.1, Flux.1, Sora, Runway Gen-3). Include exact art style details, camera lens (e.g. 35mm anamorphic, f/1.8), lighting (e.g. volumetric neon godrays, subsurface scattering), character attire, and atmospheric particles.
- audioCues (bgm, sfx, ambient)
- directorNotes\`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an award-winning animation director and storyboard supervisor. Always return clean, comprehensive structured JSON.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            logline: { type: Type.STRING },
            synopsis: { type: Type.STRING },
            genre: { type: Type.STRING },
            artStyle: { type: Type.STRING },
            targetDuration: { type: Type.STRING },
            aspectRatio: { type: Type.STRING },
            characters: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  role: { type: Type.STRING },
                  visualDescription: { type: Type.STRING },
                  personality: { type: Type.STRING }
                },
                required: ['name', 'role', 'visualDescription']
              }
            },
            colorPalette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  mood: { type: Type.STRING }
                },
                required: ['hex', 'name', 'mood']
              }
            },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  shotType: { type: Type.STRING },
                  cameraMovement: { type: Type.STRING },
                  durationSeconds: { type: Type.NUMBER },
                  setting: { type: Type.STRING },
                  charactersInvolved: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  actionDescription: { type: Type.STRING },
                  cameraAngleVisual: { type: Type.STRING },
                  dialogue: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        speaker: { type: Type.STRING },
                        text: { type: Type.STRING },
                        emotion: { type: Type.STRING }
                      },
                      required: ['speaker', 'text']
                    }
                  },
                  visualPromptEn: { type: Type.STRING },
                  audioCues: {
                    type: Type.OBJECT,
                    properties: {
                      bgm: { type: Type.STRING },
                      sfx: { type: Type.STRING },
                      ambient: { type: Type.STRING }
                    },
                    required: ['bgm', 'sfx']
                  },
                  directorNotes: { type: Type.STRING }
                },
                required: ['sceneNumber', 'title', 'shotType', 'cameraMovement', 'durationSeconds', 'setting', 'actionDescription', 'visualPromptEn', 'audioCues']
              }
            }
          },
          required: ['title', 'logline', 'synopsis', 'genre', 'artStyle', 'characters', 'colorPalette', 'scenes']
        }
      }
    });

    const storyboardData = JSON.parse(response.text || '{}');
    const storyboardId = 'sb_' + Date.now();
    storyboardData.id = storyboardId;
    storyboardData.createdAt = new Date().toISOString();
    storyboardData.totalDurationSeconds = storyboardData.scenes?.reduce(
      (acc: number, s: any) => acc + (s.durationSeconds || 0),
      0
    ) || 0;

    // Optional: Store in Cloudflare KV via Astro locals
    if (env?.STORYBOARD_KV) {
      await env.STORYBOARD_KV.put(\`storyboard:\${storyboardId}\`, JSON.stringify(storyboardData), {
        expirationTtl: 60 * 60 * 24 * 7 // 7 days cache
      });
    }

    return new Response(JSON.stringify(storyboardData), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
      }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message || 'Failed to generate storyboard' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};`
  },
  {
    filename: 'wrangler.jsonc',
    description: 'Cloudflare Workers / Pages configuration with KV and D1 bindings',
    language: 'json',
    code: `{
  "name": "astro-animation-storyboard",
  "compatibility_date": "2024-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": "dist",
  "kv_namespaces": [
    {
      "binding": "STORYBOARD_KV",
      "id": "YOUR_KV_NAMESPACE_ID",
      "preview_id": "YOUR_PREVIEW_KV_ID"
    }
  ],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "storyboard_db",
      "database_id": "YOUR_D1_DATABASE_ID"
    }
  ]
}`
  },
  {
    filename: 'src/env.d.ts',
    description: 'TypeScript declarations for Astro Locals & Cloudflare bindings',
    language: 'typescript',
    code: `/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

type KVNamespace = import('@cloudflare/workers-types').KVNamespace;
type D1Database = import('@cloudflare/workers-types').D1Database;

type ENV = {
  GEMINI_API_KEY: string;
  STORYBOARD_KV?: KVNamespace;
  DB?: D1Database;
};

type Runtime = import('@astrojs/cloudflare').Runtime<ENV>;

declare namespace App {
  interface Locals extends Runtime {}
}`
  },
  {
    filename: 'src/pages/index.astro',
    description: 'Astro SSR Page Layout embedding React Interactive Storyboard Studio',
    language: 'astro',
    code: `---
import Layout from '../layouts/Layout.astro';
import App from '../components/App.tsx';

// Astro SSR can pre-fetch recent storyboards from Cloudflare KV if needed
const env = Astro.locals.runtime?.env;
let recentStoryboards = [];
if (env?.STORYBOARD_KV) {
  const list = await env.STORYBOARD_KV.list({ prefix: 'storyboard:', limit: 10 });
  // Map keys to storyboard summaries
}
---

<Layout title="AI Animation Storyboard Studio | Astro SSR + Cloudflare">
  <main class="min-h-screen bg-slate-950 text-slate-100 antialiased">
    <App client:load />
  </main>
</Layout>`
  }
];
