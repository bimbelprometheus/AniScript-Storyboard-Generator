export interface Character {
  name: string;
  role: string;
  visualDescription: string;
  personality?: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  emotion?: string;
}

export interface AudioCues {
  bgm: string;
  sfx: string;
  ambient?: string;
}

export interface Scene {
  sceneNumber: number;
  title: string;
  shotType: string;
  cameraMovement: string;
  durationSeconds: number;
  setting: string;
  charactersInvolved: string[];
  actionDescription: string;
  cameraAngleVisual?: string;
  dialogue: DialogueLine[];
  visualPromptEn: string;
  audioCues: AudioCues;
  directorNotes?: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  mood: string;
}

export interface Storyboard {
  id: string;
  title: string;
  logline: string;
  synopsis: string;
  genre: string;
  artStyle: string;
  targetDuration: string;
  aspectRatio: string;
  targetAudience?: string;
  tone?: string;
  characters: Character[];
  colorPalette: ColorSwatch[];
  scenes: Scene[];
  totalDurationSeconds: number;
  createdAt: string;
}

export interface GenerateStoryboardRequest {
  storyIdea: string;
  genre: string;
  targetDuration: string;
  artStyle: string;
  aspectRatio?: string;
  tone?: string;
  targetAudience?: string;
  sceneCount?: number;
  additionalCharacters?: string;
}

export type PromptTargetFormat = 'raw' | 'midjourney' | 'flux' | 'sora_runway' | 'stable_diffusion';
