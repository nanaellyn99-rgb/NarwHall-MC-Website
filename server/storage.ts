import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { nanoid } from "nanoid";

// Initialize S3 client using environment variables
const s3Client = new S3Client({
  region: process.env.AWS_REGION || "auto",
  ...(process.env.S3_ENDPOINT && {
    endpoint: process.env.S3_ENDPOINT,
  }),
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || "narwhall-mc";

/**
 * Upload a file to S3 and return the public URL
 */
export async function storagePut(
  relKey: string,
  data: Buffer | string,
  contentType?: string
): Promise<{ key: string; url: string }> {
  const buffer = typeof data === "string" ? Buffer.from(data) : data;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: relKey,
    Body: buffer,
    ...(contentType && { ContentType: contentType }),
  });

  try {
    await s3Client.send(command);

    // Generate public URL
    const url = `/manus-storage/${relKey}`;
    return { key: relKey, url };
  } catch (error) {
    console.error("Error uploading to S3:", error);
    throw error;
  }
}

/**
 * Get a presigned URL for downloading a file from S3
 */
export async function storageGet(
  relKey: string,
  expiresIn: number = 3600
): Promise<{ key: string; url: string }> {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: relKey,
  });

  try {
    const url = await getSignedUrl(s3Client, command, { expiresIn });
    return { key: relKey, url };
  } catch (error) {
    console.error("Error generating presigned URL:", error);
    throw error;
  }
}

/**
 * Delete a file from S3
 */
export async function storageDelete(relKey: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: relKey,
  });

  try {
    await s3Client.send(command);
  } catch (error) {
    console.error("Error deleting from S3:", error);
    throw error;
  }
}

/**
 * Upload a gallery image with automatic naming
 */
export async function uploadGalleryImage(
  fileBuffer: Buffer,
  fileName: string
): Promise<{ key: string; url: string }> {
  const fileExtension = fileName.split(".").pop() || "jpg";
  const key = `gallery/${nanoid()}.${fileExtension}`;

  return storagePut(key, fileBuffer, `image/${fileExtension}`);
}

/**
 * Delete a gallery image
 */
export async function deleteGalleryImage(key: string): Promise<void> {
  return storageDelete(key);
}
