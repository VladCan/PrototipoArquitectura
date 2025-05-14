// src/controllers/FileController.ts
// src/controllers/FileController.ts
import type { Context as HonoContext } from 'hono';

interface Context extends HonoContext {
  req: HonoContext['req'] & {
    valid: (type: string) => { file: (name: string) => File | undefined };
  };
}
import { LocalFileService } from '../../application/LocalFileService'; 
import { S3FileService } from '../../application/S3FileService'; 
import { extname } from 'path';
import { lookup } from 'mime-types';

export const uploadLocalHandler = async (c: Context) => {
  const formData = c.req.valid('form') as { file: (name: string) => File | undefined };
  const file = formData?.file('file');
  if (!file) return c.text('File not found', 400);
  const fileName = await LocalFileService.saveFile(file);
  return c.json({ fileName });
};

export const downloadLocalHandler = async (c: Context) => {
  const { fileName } = c.req.param();
  if (!fileName) return c.text('File name is required', 400);
  const content = await LocalFileService.readFile(fileName);
  const mime = lookup(extname(fileName)) || 'application/octet-stream';
  return new Response(content, {
    headers: {
      'Content-Type': mime,
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
  });
};

export const uploadS3Handler = async (c: Context) => {
  const file = c.req.valid('form')?.file('file');
  if (!file) return c.text('File not found', 400);
  const fileName = await S3FileService.uploadFile(file);
  return c.json({ fileName });
};

export const downloadS3Handler = async (c: Context) => {
  const { fileName } = c.req.param();
  if (!fileName) return c.text('File name is required', 400);
  const content = await S3FileService.downloadFile(fileName);
  const mime = lookup(extname(fileName)) || 'application/octet-stream';
  return new Response(content, {
    headers: {
      'Content-Type': mime,
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
  });
};
