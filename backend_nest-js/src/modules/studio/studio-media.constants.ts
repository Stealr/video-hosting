/** ~5 GiB (Laravel `max:5242880` for files is kilobytes). */
export const STUDIO_UPLOAD_MAX_BYTES = 5242880 * 1024;

export const STUDIO_ALLOWED_MIMES = new Set([
  'video/mp4',
  'video/quicktime',
  'video/x-matroska',
  'video/webm',
  'audio/mpeg',
  'audio/mp4',
  'audio/x-m4a',
  'audio/ogg',
  'audio/wav',
  'audio/flac',
]);
