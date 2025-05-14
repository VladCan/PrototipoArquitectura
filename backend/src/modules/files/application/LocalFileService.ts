// src/infrastructure/services/LocalFileService.ts
import { promises as fs } from 'fs';
import path from 'path';

const UPLOAD_DIR = path.resolve('uploads');

export class LocalFileService {
  static async saveFile(file: File): Promise<string> {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    const filePath = path.join(UPLOAD_DIR, file.name);
    const arrayBuffer = await file.arrayBuffer();
    await fs.writeFile(filePath, Buffer.from(arrayBuffer));
    return file.name;
  }

  static async readFile(fileName: string): Promise<Buffer> {
    const filePath = path.join(UPLOAD_DIR, fileName);
    return await fs.readFile(filePath);
  }
}
