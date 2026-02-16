
export type AspectRatio = '16:9' | '9:16' | '1:1' | '3:4';
export type Resolution = '720p' | '1080p';

export type ImageData = {
  data: string; // base64 encoded string
  mimeType: string;
  preview: string; // data URL for preview
};

export type User = {
  email: string;
};