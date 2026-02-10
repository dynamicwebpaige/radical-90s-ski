
export enum AppStep {
  INTRO = 'INTRO',
  CAPTURE = 'CAPTURE',
  VOICE_INTERACTION = 'VOICE_INTERACTION',
  GENERATING = 'GENERATING',
  RESULT = 'RESULT'
}

export interface SkiGear {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface AppState {
  step: AppStep;
  userPhoto: string | null;
  selectedGear: string | null;
  generatedImageUrl: string | null;
}
