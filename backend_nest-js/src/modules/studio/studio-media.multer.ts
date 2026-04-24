import multer from 'multer';
import { mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { resolveStoragePath } from '../../common/storage-path.util';
import { STUDIO_UPLOAD_MAX_BYTES } from './studio-media.constants';

export function studioUploadMulterOptions(): multer.Options {
  return {
    storage: multer.diskStorage({
      destination: (req, _file, cb) => {
        const root = resolveStoragePath(process.env.STORAGE_MEDIA_ROOT);
        if (!root) {
          cb(new Error('STORAGE_MEDIA_ROOT is not configured'), '');
          return;
        }
        const id = (req.params as { id: string }).id;
        const dir = join(root, id);
        mkdirSync(dir, { recursive: true });
        cb(null, dir);
      },
      filename: (_req, file, cb) => {
        const raw = extname(file.originalname).replace(/^\./, '');
        const ext = raw || 'mp4';
        cb(null, `source.${ext}`);
      },
    }),
    limits: { fileSize: STUDIO_UPLOAD_MAX_BYTES },
  };
}
