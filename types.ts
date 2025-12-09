export interface MemeCaption {
  topText: string;
  bottomText: string;
}

export interface GeneratedCaptionResponse {
  captions: MemeCaption[];
}

export type ProcessingStatus = 'idle' | 'analyzing' | 'editing' | 'error';

export interface ImageFile {
  file: File | null;
  previewUrl: string | null;
  base64: string | null;
  mimeType: string;
}