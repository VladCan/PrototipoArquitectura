import { FileSystemRepository } from '../infrastructure/repositories/FileSystemRepository';
import type { FileDTO } from '../domain/FileDTO';

const extractDriveFileId = (url: string): string => {
  const match = url.match(/id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) return match[1];
  throw new Error('Invalid Google Drive URL');
};

export async function downloadFileFromDrive(driveUrl: string): Promise<FileDTO> {
  const fileId = extractDriveFileId(driveUrl.trim());
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
  const res = await fetch(downloadUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });

  if (!res.ok) throw new Error(`Failed to download file: ${res.statusText}`);

  const buffer = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get('content-type') || 'application/octet-stream';
  const contentLength = buffer.length;

  const fileName = `archivo_drive_${fileId}`;
  const repo = new FileSystemRepository();
  await repo.saveFile(fileName, buffer);

  const fileDownloadUri = repo.getDownloadUrl(fileName);

  return {
    fileName,
    fileDownloadUri,
    contentType,
    size: contentLength,
  };
}
