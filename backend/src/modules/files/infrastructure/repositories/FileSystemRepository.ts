import { promises as fs } from 'fs';
import path from 'path';

const storagePath = path.resolve('./storage');

export class FileSystemRepository {
  async saveFile(fileName: string, buffer: Buffer): Promise<string> {
    await fs.mkdir(storagePath, { recursive: true });
    const filePath = path.join(storagePath, fileName);
    await fs.writeFile(filePath, buffer);
    return filePath;
  }

  getDownloadUrl(fileName: string): string {
    return `/files/${fileName}`; // Esto se puede mejorar con una URL absoluta si es necesario
  }
}
