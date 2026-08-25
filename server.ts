import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

// In-memory Cloudflare KV & D1 simulator for persistent drafts during session
const kvStore = new Map<string, any>();

// Seed a starter demo storyboard so users immediately have an example if desired
const starterDemoId = 'sb_demo_shinkai';
kvStore.set(`storyboard:${starterDemoId}`, {
  id: starterDemoId,
  title: 'Hujan Neon di Pelabuhan 2099',
  logline: 'Seorang mekanik cyborg muda menemukan transmisi misterius dari satelit yang hilang di tengah badai aurora laut.',
  synopsis: 'Di kota pelabuhan terapung Sunda Kelapa Neo, Raka bekerja memperbaiki suar navigasi laser. Saat badai aurora melanda, suar tersebut menangkap sinyal SOS dari kapal penelitian luar angkasa yang hilang 30 tahun lalu. Bersama robot pendampingnya, Kiko, Raka harus mengkalibrasi transmisi sebelum badai menghancurkan menara suar.',
  genre: 'Cyberpunk Anime',
  artStyle: 'Makoto Shinkai 2D Anime',
  targetDuration: '60 Detik (Cinematic Reel)',
  aspectRatio: '16:9',
  targetAudience: 'Teens & Young Adults',
  tone: 'Emosional, Epik, Penuh Keajaiban Visual',
  characters: [
    {
      name: 'Raka',
      role: 'Protagonis / Mekanik Suar Laser',
      visualDescription: 'Pemuda usia 19 tahun, rambut hitam berantakan dengan highlight biru cyan bercahaya, mengenakan jaket pelindung hujan transparan futuristik berhoodie dan sarung tangan cybernetic tembaga.',
      personality: 'Pemberani, teliti, merindukan petualangan luar angkasa.'
    },
    {
      name: 'Kiko',
      role: 'Pendamping Drone Robot',
      visualDescription: 'Drone melayang bulat seukuran bola sepak dengan lensa mata tunggal OLED ekspresif dan baling-baling magnetik silent hover.',
      personality: 'Cemas tapi setia.'
    }
  ],
  colorPalette: [
    { name: 'Midnight Cyan', hex: '#0B2545', mood: 'Kedalaman laut malam yang dingin' },
    { name: 'Electric Teal', hex: '#134074', mood: 'Cahaya neon suar navigasi' },
    { name: 'Neon Coral', hex: '#FF6B6B', mood: 'Pantulan hologram billboard di genangan air' },
    { name: 'Aurora Emerald', hex: '#4ECCA3', mood: 'Partikel badai elektromagnetik di langit' },
    { name: 'Starlight Silver', hex: '#EEF4F8', mood: 'Kilauan tetesan hujan di lensa kamera' }
  ],
  totalDurationSeconds: 60,
  createdAt: new Date().toISOString(),
  scenes: [
    {
      sceneNumber: 1,
      title: 'Langit Badai Aurora & Menara Suar',
      shotType: 'Extreme Wide Shot',
      cameraMovement: 'Slow Tilt Down + Dolly In',
      durationSeconds: 8,
      setting: 'Puncak menara suar laser setinggi 200 meter di atas kota pelabuhan laut terapung Jakarta 2099',
      charactersInvolved: ['Raka', 'Kiko'],
      actionDescription: 'Kamera perlahan turun dari pusaran aurora hijau-zamrud di langit malam berawan badai, memperlihatkan siluet Raka berdiri di balkon menara sambil memegang kabel optik bercahaya.',
      cameraAngleVisual: 'High angle bird eye view tilting down to atmospheric wide shot',
      dialogue: [
        {
          speaker: 'Kiko',
          text: 'Raka, interferensi magnetik meningkat 400%! Kita harus turun sekarang!',
          emotion: 'Panik / Beeping warning'
        }
      ],
      visualPromptEn: 'Makoto Shinkai anime style, extreme wide shot of a 200m futuristic laser lighthouse tower standing above a floating cyberpunk harbor city in Jakarta 2099, emerald aurora borealis storm swirling in the rainy night sky, hyper-detailed clouds illuminated by lightning, cinematic lens flare, rain streaks reflecting vibrant neon city lights, 35mm anamorphic photography, breathtaking composition, 8k resolution keyframe.',
      audioCues: {
        bgm: 'Ambient synth pad yang mendalam dengan alunan piano melankolis yang perlahan membangun crescendo.',
        sfx: 'Gemuruh guntur lembut di kejauhan, desau angin kencang bercampur rintik hujan deras di kaca pelindung.',
        ambient: 'Dengung frekuensi rendah generator laser tenaga fusi.'
      },
      directorNotes: 'Beri jeda hening 2 detik di awal untuk membangun skala megah menara suar dan kontras alam vs teknologi.'
    },
    {
      sceneNumber: 2,
      title: 'Transmisi SOS Muncul',
      shotType: 'Close-Up',
      cameraMovement: 'Rack Focus + Static',
      durationSeconds: 7,
      setting: 'Konsol kontrol holografik menara suar yang berkedip cepat',
      charactersInvolved: ['Raka'],
      actionDescription: 'Tangan sibernetik Raka mengetuk tombol sentuh holografik. Gelombang frekuensi merah jambu berdenyut muncul, memantulkan cahaya di pupil mata Raka yang terbelalak.',
      cameraAngleVisual: 'Eye level close up on face and holographic screen reflection',
      dialogue: [
        {
          speaker: 'Raka',
          text: 'Bukan... ini bukan sinyal cuaca. Ini koordinat kapal Bimasakti-9!',
          emotion: 'Terkejut dan takjub'
        }
      ],
      visualPromptEn: 'Makoto Shinkai style anime, dramatic close-up of a 19-year-old male anime mechanic with glowing cyan hair highlights looking at a floating pink holographic audio waveform display, intense reflection in his expressive anime eyes, detailed water droplets on cheek, cinematic rim lighting, volumetric glow, high emotional intensity, octane 2D cel animation quality.',
      audioCues: {
        bgm: 'Piano chord tajam masuk dengan ketukan ritmis elektropop cepat.',
        sfx: 'Bunyi beeping Morse code digital berkecepatan tinggi beresonansi gema, klik logam sarung tangan.',
        ambient: 'Derak statik radio komunikasi.'
      },
      directorNotes: 'Fokuskan lensa secara tajam pada pantulan layar hologram di iris mata Raka.'
    },
    {
      sceneNumber: 3,
      title: 'Sinar Laser Menembus Awan',
      shotType: 'Low Angle Hero Shot',
      cameraMovement: 'Fast Orbit 180 + Whip Up',
      durationSeconds: 10,
      setting: 'Platform luar menara suar di terpaan badai',
      charactersInvolved: ['Raka', 'Kiko'],
      actionDescription: 'Raka menarik tuas sinkronisasi manual. Lensa kristal raksasa di atas mereka berputar dan menembakkan berkas laser biru raksasa langsung menembus langit berawan tebal, membelah badai menjadi dua.',
      cameraAngleVisual: 'Low angle looking up from platform floor toward the sky',
      dialogue: [
        {
          speaker: 'Raka',
          text: 'Koneksi terkunci! Menjawab panggilan pulang!',
          emotion: 'Penuh determinasi dan semangat'
        }
      ],
      visualPromptEn: 'Cinematic anime masterpiece, low angle dynamic hero shot of a futuristic crystal laser emitter firing a colossal beam of pure azure plasma skyward, parting stormy dark stormclouds, sparkling iridescent particle dispersion, wind whipping through transparent rain jacket, dynamic perspective, Ufotable lighting effects mixed with Shinkai aesthetics, 8k anime wallpaper.',
      audioCues: {
        bgm: 'Orkestrasi penuh dengan brass dan string membahana bertempo tinggi.',
        sfx: 'Suara pengisian daya laser (high pitch whine) meledak menjadi tembakan sonik bass berat (THX braam).',
        ambient: 'Tetesan air hujan menguap mendesis instan karena panas berkas energi.'
      },
      directorNotes: 'Gunakan efek camera shake halus saat laser ditembakkan untuk memberi bobot kinetik yang kuat.'
    },
    {
      sceneNumber: 4,
      title: 'Siluet di Balik Awan',
      shotType: 'Medium Wide Shot',
      cameraMovement: 'Slow Tracking Forward',
      durationSeconds: 9,
      setting: 'Langit terbuka di antara celah badai yang terbelah',
      charactersInvolved: ['Raka', 'Kiko'],
      actionDescription: 'Di celah awan yang terbelah oleh laser, cahaya matahari terbit keemasan menyeruak menyinari siluet anggun kapal induk penjelajah luar angkasa yang turun perlahan dari orbit.',
      cameraAngleVisual: 'Wide landscape eye-level centering the celestial rift',
      dialogue: [
        {
          speaker: 'Kiko',
          text: 'Mereka... mereka benar-benar telah kembali.',
          emotion: 'Kagum dan haru'
        }
      ],
      visualPromptEn: 'Makoto Shinkai style, medium wide shot of a massive celestial golden sunbeam piercing through divided purple storm clouds, revealing the colossal silhouette of a sleek futuristic starship descending from orbit, glistening golden water vapor, cinematic atmospheric haze, sublime emotional awe, 35mm lens, masterpiece anime wallpaper.',
      audioCues: {
        bgm: 'Koor vokal wanita etnik lembut berpadu melodi biola utama yang penuh harapan.',
        sfx: 'Gemuruh berat gravitasi pendorong pesawat luar angkasa yang lembut dan damai.',
        ambient: 'Suara hujan yang perlahan mereda menjadi gemerisik halus.'
      },
      directorNotes: 'Transisi pencahayaan dari biru-cyan dingin menjadi keemasan hangat untuk melambangkan harapan.'
    },
    {
      sceneNumber: 5,
      title: 'Tersenyum Menatap Fajar Baru',
      shotType: 'Medium Close-Up',
      cameraMovement: 'Gentle Slow Motion + Pull Out',
      durationSeconds: 8,
      setting: 'Tepi pagar balkon menara dengan latar belakang matahari terbit kota',
      charactersInvolved: ['Raka', 'Kiko'],
      actionDescription: 'Raka melepas tudung jas hujannya. Angin pagi meniup rambutnya saat ia tersenyum lebar. Kiko melayang di samping bahunya, memancarkan emoji hati di layar LED-nya.',
      cameraAngleVisual: 'Three-quarter profile portrait with golden hour bokeh background',
      dialogue: [
        {
          speaker: 'Raka',
          text: 'Petualangan kita baru saja dimulai, Kiko.',
          emotion: 'Percaya diri dan hangat'
        }
      ],
      visualPromptEn: 'Makoto Shinkai anime style, medium close up of young male mechanic with smiling expressive eyes and glowing highlights, golden hour sunlight hitting his face and transparent jacket, hovering cute spherical companion robot with glowing heart LED display beside him, city sunrise bokeh in background, vibrant warm colors, master anime film still, 8k resolution.',
      audioCues: {
        bgm: 'Melodi piano tunggal menyentuh hati diakhiri akord hangat yang melayang indah.',
        sfx: 'Kicauan burung mekanik pesisir di kejauhan, desau angin segar pagi.',
        ambient: 'Suara sirene pelabuhan menyambut kedatangan kapal di kejauhan.'
      },
      directorNotes: 'Tahan shot terakhir selama 3 detik sebelum fade out perlahan ke judul film.'
    }
  ]
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini client lazily
  function getGeminiClient(): GoogleGenAI {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not configured');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }

  // API 1: Generate Storyboard (Serverless endpoint specification)
  app.post('/api/generate-storyboard', async (req, res) => {
    try {
      const {
        storyIdea,
        genre = 'Cyberpunk Sci-Fi',
        targetDuration = '60 Detik',
        artStyle = 'Makoto Shinkai 2D Anime',
        aspectRatio = '16:9',
        tone = 'Cinematic & Dynamic',
        targetAudience = 'General Audience',
        sceneCount = 6,
        additionalCharacters = ''
      } = req.body;

      if (!storyIdea || typeof storyIdea !== 'string' || storyIdea.trim().length === 0) {
        return res.status(400).json({ error: 'storyIdea (Ide cerita animasi) wajib diisi.' });
      }

      // Desired scene count clamped between 5 and 10
      const validatedSceneCount = Math.max(5, Math.min(10, Number(sceneCount) || 6));

      const ai = getGeminiClient();

      const systemInstruction = `You are an elite Hollywood and Japanese Anime Animation Director, Storyboard Artist, and Cinematographer.
Your job is to transform animation story premises into professional, production-ready animation storyboard breakdowns with detailed camera directions, dialogue, audio cues, and state-of-the-art English visual prompts for AI image/video generators (like Midjourney v6.1, Flux.1, Sora, and Runway Gen-3).

Important Guidelines:
1. Always generate EXACTLY ${validatedSceneCount} chronological scenes (between 5 and 10 scenes).
2. The language of title, logline, synopsis, action descriptions, dialogue, and director notes should be natural and engaging in Indonesian (or the language of the prompt).
3. The 'visualPromptEn' field MUST BE IN VIVID, EVOCATIVE ENGLISH. It should detail the art style (${artStyle}), camera lens (e.g. 35mm anamorphic, 85mm portrait, 24mm wide angle, f/1.4 bokeh), lighting (e.g. volumetric godrays, neon rim light, soft subsurface scattering), color mood, character clothes, facial expressions, and atmospheric particles (rain, sparks, dust, cherry blossoms).
4. Provide shot types (e.g. Extreme Wide Shot, Wide Shot, Medium Close-Up, Low Angle, Dutch Angle, Over The Shoulder, Macro Detail).
5. Provide camera movements (e.g. Slow Dolly In, Rapid Pan Left, Whip Pan, Crane Up, Orbit 360, Static Frame, Tracking Shot).
6. Calculate duration in seconds for each scene so the sum matches the target duration (~${targetDuration}).
7. Output MUST strictly adhere to the requested JSON schema.`;

      const promptContent = `Generate a detailed animation storyboard breakdown for:
- Story Premise / Idea: "${storyIdea.trim()}"
- Animation Genre: ${genre}
- Animation Art Style: ${artStyle}
- Target Duration: ${targetDuration}
- Aspect Ratio: ${aspectRatio}
- Tone & Mood: ${tone}
- Target Audience: ${targetAudience}
${additionalCharacters ? `- Key Characters Notes: ${additionalCharacters}` : ''}
- Required Number of Scenes: Exactly ${validatedSceneCount} scenes`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptContent,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: 'A catchy, evocative animation project title'
              },
              logline: {
                type: Type.STRING,
                description: 'A concise 1-2 sentence dramatic hook'
              },
              synopsis: {
                type: Type.STRING,
                description: 'A compelling 1-2 paragraph story summary'
              },
              genre: {
                type: Type.STRING,
                description: 'The primary animation genre'
              },
              artStyle: {
                type: Type.STRING,
                description: 'The animation art style'
              },
              targetDuration: {
                type: Type.STRING,
                description: 'Target duration string'
              },
              aspectRatio: {
                type: Type.STRING,
                description: 'Aspect ratio'
              },
              targetAudience: {
                type: Type.STRING,
                description: 'Target demographic'
              },
              tone: {
                type: Type.STRING,
                description: 'Overall emotional tone'
              },
              characters: {
                type: Type.ARRAY,
                description: 'Key characters in the animation',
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
                description: '5 key thematic color swatches',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    hex: { type: Type.STRING },
                    mood: { type: Type.STRING }
                  },
                  required: ['name', 'hex', 'mood']
                }
              },
              scenes: {
                type: Type.ARRAY,
                description: `Exactly ${validatedSceneCount} chronological storyboard scenes`,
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
                    visualPromptEn: {
                      type: Type.STRING,
                      description: 'Masterpiece English text-to-image/video prompt with art style, camera details, lighting, and composition'
                    },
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
                  required: [
                    'sceneNumber',
                    'title',
                    'shotType',
                    'cameraMovement',
                    'durationSeconds',
                    'setting',
                    'actionDescription',
                    'visualPromptEn',
                    'audioCues'
                  ]
                }
              }
            },
            required: ['title', 'logline', 'synopsis', 'genre', 'artStyle', 'characters', 'colorPalette', 'scenes']
          }
        }
      });

      const responseText = response.text?.trim() || '{}';
      const parsedData = JSON.parse(responseText);

      const storyboardId = 'sb_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
      parsedData.id = storyboardId;
      parsedData.createdAt = new Date().toISOString();
      parsedData.targetDuration = targetDuration;
      parsedData.aspectRatio = aspectRatio;

      // Calculate total duration
      parsedData.totalDurationSeconds = (parsedData.scenes || []).reduce(
        (acc: number, s: any) => acc + (Number(s.durationSeconds) || 0),
        0
      );

      // Persist in Cloudflare KV simulator store
      kvStore.set(`storyboard:${storyboardId}`, parsedData);

      return res.status(200).json(parsedData);
    } catch (error: any) {
      console.error('Error generating storyboard:', error);
      return res.status(500).json({
        error: error.message || 'Gagal menghasilkan storyboard animasi. Silakan coba lagi.'
      });
    }
  });

  // API 2: List Storyboards (Cloudflare KV listing simulator)
  app.get('/api/storyboards', (req, res) => {
    const list: any[] = [];
    for (const [key, val] of kvStore.entries()) {
      if (key.startsWith('storyboard:')) {
        list.push({
          id: val.id,
          title: val.title,
          logline: val.logline,
          genre: val.genre,
          artStyle: val.artStyle,
          sceneCount: val.scenes?.length || 0,
          totalDurationSeconds: val.totalDurationSeconds || 0,
          createdAt: val.createdAt,
          aspectRatio: val.aspectRatio
        });
      }
    }
    // Sort newest first
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    res.json({ storyboards: list, kvBinding: 'STORYBOARD_KV', count: list.length });
  });

  // API 3: Get Storyboard by ID
  app.get('/api/storyboards/:id', (req, res) => {
    const { id } = req.params;
    const storyboard = kvStore.get(`storyboard:${id}`);
    if (!storyboard) {
      return res.status(404).json({ error: 'Storyboard tidak ditemukan di Cloudflare KV store' });
    }
    res.json(storyboard);
  });

  // API 4: Save / Update Storyboard
  app.post('/api/storyboards/save', (req, res) => {
    const storyboard = req.body;
    if (!storyboard || !storyboard.id) {
      return res.status(400).json({ error: 'Data storyboard tidak valid' });
    }
    kvStore.set(`storyboard:${storyboard.id}`, storyboard);
    res.json({ success: true, id: storyboard.id, message: 'Tersimpan di Cloudflare KV' });
  });

  // API 5: Delete Storyboard
  app.delete('/api/storyboards/:id', (req, res) => {
    const { id } = req.params;
    kvStore.delete(`storyboard:${id}`);
    res.json({ success: true, message: 'Dihapus dari Cloudflare KV' });
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', runtime: 'Astro SSR + Cloudflare Simulation' });
  });

  // Vite middleware for dev or static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Animation Storyboard Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
