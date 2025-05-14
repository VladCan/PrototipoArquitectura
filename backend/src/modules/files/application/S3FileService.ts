// src/infrastructure/services/S3FileService.ts
import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  region: 'us-east-1', // Ajusta tu región
});

const BUCKET_NAME = 'clubbedrock'; // Cambia si es necesario

export class S3FileService {
  static async uploadFile(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    await s3
      .putObject({
        Bucket: BUCKET_NAME,
        Key: file.name,
        Body: Buffer.from(arrayBuffer),
        ContentType: file.type,
      })
      .promise();
    return file.name;
  }

  static async downloadFile(fileName: string): Promise<Buffer> {
    const data = await s3
      .getObject({
        Bucket: BUCKET_NAME,
        Key: fileName,
      })
      .promise();
    return data.Body as Buffer;
  }
}
