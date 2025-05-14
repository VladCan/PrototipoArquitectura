import { promises as fs } from 'fs'
import path from 'path'
import sharp from 'sharp'
import { randomBytes } from 'crypto'
import { db } from '../../../db'
import { multimedia } from '../../../db/schema/multimedia'
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { lookup } from 'mime-types';
import { extname } from 'path';
function getMimeType(fileName: string): string {
  return lookup(fileName) || 'application/octet-stream';
}
// ⚙️ Configuración de S3
const s3Client = new S3Client({
  region: process.env.AWS_BUCKET_REGION!,
  //credentials: {
  //  accessKeyId: process.env.AWS_ACCESS_KEY!,
  //  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  //},
})

const BUCKET_NAME = process.env.AWS_BUCKET_NAME!
const LOCAL_DIR = path.resolve(process.env.FILE_UPLOAD_DIR || '/uploads') // Puedes cambiar la ruta si usas otra

const generateFileName = (bytes = 16) =>
  randomBytes(bytes).toString('hex')

// 🌐 LOCAL SERVICES

export async function uploadFileLocal(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const fileBuffer = await sharp(Buffer.from(buffer))
    .resize({ width: 1080, height: 1920, fit: 'contain' })
    .toBuffer()
  const originalExt = extname(file.name);
  const fileName = `${generateFileName()}${originalExt}`;
  await fs.mkdir(LOCAL_DIR, { recursive: true })
  await fs.writeFile(path.join(LOCAL_DIR, fileName), fileBuffer)
  const result = await db
    .insert(multimedia)
    .values({ url: fileName }) // Aquí se guarda solo el nombre
    .$returningId()
  console.log('File saved to DB with ID:', result)
  return fileName
}

export async function downloadFileLocal(fileName: string) {
  const filePath = path.join(LOCAL_DIR, fileName)
  const data = await fs.readFile(filePath)
  const contentType = getMimeType(fileName);
  return new Response(data, {
    headers: {
      'Content-Type': contentType,
      'Content-Disposition': `inline; filename="${fileName}"`,
    },
  })
}

export async function deleteFileLocal(fileName: string): Promise<void> {
  const filePath = path.join(LOCAL_DIR, fileName)
  await fs.unlink(filePath)
}

// ☁️ S3 SERVICES

export async function uploadFileS3(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const fileBuffer = await sharp(Buffer.from(buffer))
    .resize({ width: 1080, height: 1920, fit: 'contain' })
    .toBuffer()

  const fileName = generateFileName()
  const uploadParams = {
    Bucket: BUCKET_NAME,
    Body: fileBuffer,
    Key: fileName,
    ContentType: file.type,
  }

  await s3Client.send(new PutObjectCommand(uploadParams))
  return fileName
}

export async function downloadFileS3(fileName: string) {
  const params = {
    Bucket: BUCKET_NAME,
    Key: fileName,
  }

  const command = new GetObjectCommand(params)
  const url = await getSignedUrl(s3Client, command, { expiresIn: 60 })
  
  return new Response(null, {
    status: 302,
    headers: { Location: url },
  })
}

export async function deleteFileS3(fileName: string): Promise<void> {
  const deleteParams = {
    Bucket: BUCKET_NAME,
    Key: fileName,
  }

  await s3Client.send(new DeleteObjectCommand(deleteParams))
}
