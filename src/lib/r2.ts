import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

const bucketName = process.env.R2_BUCKET_NAME || "sorelle-bucket";
const endpoint = process.env.NEXT_PUBLIC_R2_ENDPOINT || process.env.R2_ENDPOINT;
const accessKeyId = process.env.R2_ACCESS_KEY_ID || "";
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || "";

// Public URL base for accessing uploaded images
export const R2_PUBLIC_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || endpoint || "";

/**
 * S3 client configured for Cloudflare R2.
 * R2 is S3-compatible, so we use @aws-sdk/client-s3 with a custom endpoint.
 */
export const r2Client = new S3Client({
  region: "auto",
  endpoint,
  credentials: {
    accessKeyId,
    secretAccessKey,
  },
});

/**
 * Upload an image buffer to R2 and return the public URL.
 * @param key - The object key (file path) in the bucket, e.g. "products/slug/image-1.jpg"
 * @param body - The file buffer
 * @param contentType - MIME type of the file
 * @returns The public URL of the uploaded image
 */
export async function uploadImage(
  key: string,
  body: Buffer | Uint8Array,
  contentType: string
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: body,
    ContentType: contentType,
  });

  await r2Client.send(command);

  return `${R2_PublicUrl()}/${key}`;
}

/**
 * Delete an image from R2.
 * @param key - The object key to delete
 */
export async function deleteImage(key: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: key,
  });

  await r2Client.send(command);
}

/**
 * Generate a public URL for an R2 object key.
 * R2 objects are publicly accessible if the bucket allows public access.
 */
export function getPublicUrl(key: string): string {
  return `${R2_PublicUrl()}/${key}`;
}

/**
 * Extract the R2 object key from a public URL.
 */
export function getKeyFromUrl(url: string): string | null {
  const publicUrl = R2_PublicUrl();
  if (url.startsWith(publicUrl)) {
    return url.replace(publicUrl + "/", "");
  }
  return null;
}

function R2_PublicUrl(): string {
  // Remove trailing slash if present
  return R2_PUBLIC_URL.replace(/\/$/, "");
}