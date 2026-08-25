import { Scene, PromptTargetFormat } from '../types';

export function formatPromptForAI(
  scene: Scene,
  artStyle: string,
  aspectRatio: string = '16:9',
  format: PromptTargetFormat = 'raw'
): string {
  const base = scene.visualPromptEn.trim();
  const arParam = aspectRatio.replace(':', ':');

  switch (format) {
    case 'midjourney': {
      // Clean ending periods before MJ flags
      const cleanBase = base.endsWith('.') ? base.slice(0, -1) : base;
      const stylizeVal = artStyle.toLowerCase().includes('anime') ? '350 --niji 6' : '250 --v 6.1 --style raw';
      return `${cleanBase}, cinematic lighting, shot on 35mm lens, master animation composition --ar ${arParam} --${stylizeVal}`;
    }

    case 'flux': {
      return `${base}, ultra high resolution 8k render, masterpiece animation keyframe, exquisite detail, dynamic atmospheric volume, aspect ratio ${arParam}`;
    }

    case 'sora_runway': {
      return `[Camera: ${scene.cameraMovement}] [Shot: ${scene.shotType}] ${base}. Continuous animation motion: ${scene.actionDescription}. Sound cue: ${scene.audioCues.sfx}. Aspect ratio: ${arParam}. Fluid cinematic 24fps motion.`;
    }

    case 'stable_diffusion': {
      return `masterpiece, best quality, ultra-detailed, ${base}, cinematic lighting, 8k wallpaper, highly detailed animation artwork, sharp focus, --ar ${arParam}`;
    }

    case 'raw':
    default:
      return base;
  }
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  } else {
    return Promise.resolve(fallbackCopy(text));
  }
}

function fallbackCopy(text: string): boolean {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    document.body.removeChild(textArea);
    return false;
  }
}
