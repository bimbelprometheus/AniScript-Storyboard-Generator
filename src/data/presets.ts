export interface StoryPreset {
  id: string;
  title: string;
  genre: string;
  artStyle: string;
  targetDuration: string;
  aspectRatio: string;
  tone: string;
  idea: string;
  badge: string;
}

export const STORY_PRESETS: StoryPreset[] = [
  {
    id: 'cyberpunk-courier',
    title: 'Kurir Langit Neo-Nusantara',
    genre: 'Cyberpunk Sci-Fi',
    artStyle: 'Makoto Shinkai Anime + Cyberpunk 2D',
    targetDuration: '60 Detik (Cinematic Reel)',
    aspectRatio: '16:9',
    tone: 'Action, Emosional, High Energy',
    badge: 'Popular Anime',
    idea: 'Di Jakarta tahun 2099 yang terendam banjir neon, seorang kurir drone muda bernama Rian harus mengantarkan tabung benih kuno terakhir melewati badai elektromagnetik dan kejaran drone korporasi gelap.'
  },
  {
    id: 'pixar-robot-flower',
    title: 'Rusty & Bunga Terakhir',
    genre: 'Heartfelt Adventure / Family',
    artStyle: '3D Pixar / Disney Stylized Animation',
    targetDuration: '2 Menit (Teaser Short)',
    aspectRatio: '16:9',
    tone: 'Menyentuh, Lucu, Penuh Harapan',
    badge: '3D Pixar Style',
    idea: 'Sebuah robot pembersih sampah tua berkarat di planet tandus menemukan sebatang bunga dandelion bercahaya di dalam rongsokan kapal luar angkasa, dan berusaha melindunginya dari robot sentinel raksasa.'
  },
  {
    id: 'ghibli-spirit-bakery',
    title: 'Toko Roti Roh Bulan',
    genre: 'Fantasy / Slice of Life',
    artStyle: 'Studio Ghibli Watercolor 2D',
    targetDuration: '3-5 Menit (Short Film)',
    aspectRatio: '16:9',
    tone: 'Hangat, Mistis, Whimsical',
    badge: 'Ghibli Fantasy',
    idea: 'Setiap malam bulan purnama di pasar terapung tersembunyi, gadis pembuat roti bernama Maya memanggang roti berbahan dasar debu bintang untuk pelanggan roh hewan mistis penjaga hutan.'
  },
  {
    id: 'spiderverse-mecha-duel',
    title: 'Garuda Mech: Breakout',
    genre: 'Mecha / Superhero Action',
    artStyle: 'Spider-Verse Stylized Comic 3D (Halftone & Painterly)',
    targetDuration: '30 Detik (Vertical Action Reel)',
    aspectRatio: '9:16',
    tone: 'Intens, Dinamis, Bold Visuals',
    badge: 'Spider-Verse 3D',
    idea: 'Pertarungan mech kinetik cepat di atas jembatan gantung antara pilot muda dengan robot berzirah sayap garuda melawan invasi mesin bayangan antardimensi.'
  },
  {
    id: 'dark-claymation-clockwork',
    title: 'The Clockmaker\'s Heart',
    genre: 'Dark Fantasy / Steampunk',
    artStyle: 'Stop-Motion Claymation (Tim Burton & Laika Style)',
    targetDuration: '2 Menit (Teaser Short)',
    aspectRatio: '2.39:1',
    tone: 'Misterius, Melankolis, Gotik',
    badge: 'Stop-Motion',
    idea: 'Seorang kakek pembuat jam di kota berkabut menggantikan detak jantungnya yang melemah dengan roda gigi emas ajaib untuk menyelesaikan boneka jam mekanik hidup sebelum fajar.'
  }
];

export const GENRE_OPTIONS = [
  'Cyberpunk Sci-Fi',
  'Fantasy & Mitologi',
  '3D Family & Heartfelt',
  'Action / Shonen Anime',
  'Slice of Life & Drama',
  'Mecha & Sci-Fi Warfare',
  'Dark Fantasy & Gothic',
  'Mystery & Supernatural',
  'Comedy & Slapstick',
  'Steampunk Adventure',
  'Space Opera'
];

export const ART_STYLES = [
  {
    id: 'pixar-3d',
    name: '3D Pixar / Disney Stylized',
    description: 'Subsurface scattering lembut, ekspresi emosional ekspresif, pencahayaan sinematik hangat, material premium.',
    tags: ['Octane Render', 'Unreal Engine 5 Stylized', 'Pixar Lighting', 'Expressive 3D']
  },
  {
    id: 'shinkai-anime',
    name: 'Makoto Shinkai 2D Anime',
    description: 'Langit ultra-detail, pantulan cahaya dramatis, estetika fotorealistik 2D dengan partikel lens flare indah.',
    tags: ['Makoto Shinkai Style', 'CoMix Wave Films', 'Anime Key Visual', 'Lush Sky']
  },
  {
    id: 'spiderverse-3d',
    name: 'Spider-Verse Graphic Comic 3D',
    description: 'Halftone dot textures, frame-rate dinamis 12fps/24fps, chromatic aberration, garis sketsa tangan komik.',
    tags: ['Into The Spider-Verse', 'Comic Book Shading', 'Stylized 3D', 'Pop Art Lines']
  },
  {
    id: 'ghibli-watercolor',
    name: 'Studio Ghibli Watercolor',
    description: 'Background lukisan tangan cat air gouache, alam yang rimbun, animasi organik penuh kehangatan nostalgia.',
    tags: ['Studio Ghibli', 'Hayao Miyazaki', 'Hand Painted Gouache', 'Nostalgic Atmosphere']
  },
  {
    id: 'ufotable-cinematic',
    name: 'Ufotable Demon Slayer Style',
    description: 'Efek partikel dinamis 3DFX tebal, dynamic camera orbit, dynamic lighting tajam, warna saturasi kontras tinggi.',
    tags: ['Ufotable Style', 'Cinematic VFX', 'Hyper-Dynamic Anime', 'Neon Particle FX']
  },
  {
    id: 'stop-motion-clay',
    name: 'Stop-Motion Claymation (Laika Style)',
    description: 'Tekstur sidik jari tanah liat nyata, pencahayaan miniatur fisik tajam, boneka mekanik hidup tactile.',
    tags: ['Laika Studios', 'Tim Burton Aesthetic', 'Claymation Tactile', 'Miniature Lighting']
  },
  {
    id: 'arcane-fortiche',
    name: 'Arcane Fortiche Matte Painting 3D',
    description: 'Gaya cat minyak bertekstur kasar pada model 3D, kontras dramatis, konsep art kelas museum.',
    tags: ['Arcane Style', 'Fortiche Production', 'Hand Painted Textures 3D', 'Chiaroscuro']
  },
  {
    id: 'cyberpunk-neon-retro',
    name: 'Retro 80s/90s Cel Anime (Akira Style)',
    description: 'Garis tinta seluloid tangan tebal, jejak lampu motor neon trail, grain film 35mm retro otentik.',
    tags: ['Retro Cel Animation', '1980s Anime', 'Akira Aesthetic', 'Grain & Glow']
  }
];

export const DURATION_OPTIONS = [
  { value: '30 Detik (Quick Action Reel)', label: '30 Detik (5-6 Scene Pacing Cepat)' },
  { value: '60 Detik (Cinematic Reel / TikTok)', label: '60 Detik (6-8 Scene Lengkap)' },
  { value: '2 Menit (Teaser / Trailer)', label: '2 Menit (7-10 Scene Sinematik)' },
  { value: '3-5 Menit (Short Animated Film)', label: '3-5 Menit (8-10 Scene Inti Cerita)' },
  { value: '10 Menit (Episode Pilot Beat)', label: '10 Menit (10 Scene Kunci Cerita)' }
];

export const ASPECT_RATIOS = [
  { value: '16:9', label: '16:9 (Landscape Bioskop/YouTube)', icon: 'rectangle-horizontal' },
  { value: '9:16', label: '9:16 (Vertical Reels/TikTok/Shorts)', icon: 'rectangle-vertical' },
  { value: '2.39:1', label: '2.39:1 (Anamorphic Ultra Widescreen)', icon: 'film' },
  { value: '1:1', label: '1:1 (Square Feed)', icon: 'square' },
  { value: '4:3', label: '4:3 (Classic Vintage Anime)', icon: 'tv' }
];
