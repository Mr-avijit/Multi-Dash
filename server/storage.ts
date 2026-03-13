import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import dotenv from 'dotenv';
dotenv.config();

const endpoint = process.env.S3_ENDPOINT;
const region = process.env.S3_REGION;
const accessKeyId = process.env.S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
const bucket = process.env.S3_BUCKET || 'profile-images';

const s3Client = new S3Client({
    endpoint,
    region,
    credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
    },
    forcePathStyle: true,
});

export async function uploadToS3(base64Data: string, fileName: string): Promise<string> {
    const base64Content = base64Data.split(';base64,').pop()!;
    const buffer = Buffer.from(base64Content, 'base64');
    const contentType = base64Data.split(';base64,')[0].split(':')[1];

    const command = new PutObjectCommand({
        Bucket: bucket,
        Key: `public/${fileName}`,
        Body: buffer,
        ContentType: contentType,
        ACL: 'public-read',
    });

    await s3Client.send(command);

    // Construct the public URL
    // Supabase storage S3 URL format: https://[project-ref].supabase.co/storage/v1/object/public/[bucket]/[path]
    const projectRef = new URL(process.env.SUPABASE_URL!).hostname.split('.')[0];
    return `https://${projectRef}.supabase.co/storage/v1/object/public/${bucket}/public/${fileName}`;
}
