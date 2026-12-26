import { createHash } from "node:crypto";

export type CloudinaryUploadResult = {
  publicId: string;
  secureUrl: string;
  format?: string | null;
  width?: number | null;
  height?: number | null;
  bytes?: number | null;
};

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

export function getCloudinaryConfig() {
  return {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME?.trim() || "",
    uploadPreset: process.env.CLOUDINARY_UPLOAD_PRESET?.trim() || "",
    apiKey: process.env.CLOUDINARY_API_KEY?.trim() || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET?.trim() || "",
  };
}

export function isCloudinaryConfigured(): boolean {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  return Boolean(cloudName && uploadPreset);
}

export async function uploadToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME and CLOUDINARY_UPLOAD_PRESET to .env.local."
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Choose a JPG, PNG, WebP, AVIF or GIF image.");
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Image must be between 1 byte and 10 MB.");
  }

  // Unsigned upload via the configured upload preset.
  const body = new FormData();
  body.append(
    "file",
    new Blob([await file.arrayBuffer()], { type: file.type }),
    file.name || "studio-photo"
  );
  body.append("upload_preset", uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
    { method: "POST", body }
  );
  const data = (await response.json()) as {
    public_id?: string;
    secure_url?: string;
    format?: string;
    width?: number;
    height?: number;
    bytes?: number;
    error?: { message?: string };
  };

  if (!response.ok || !data.public_id || !data.secure_url) {
    throw new Error(data.error?.message || "Cloudinary upload failed. Please try again.");
  }

  const expectedPrefix = `https://res.cloudinary.com/${cloudName}/`;
  if (!data.secure_url.startsWith(expectedPrefix)) {
    throw new Error("Cloudinary returned an unexpected image URL.");
  }

  return {
    publicId: data.public_id,
    secureUrl: data.secure_url,
    format: data.format ?? null,
    width: data.width ?? null,
    height: data.height ?? null,
    bytes: data.bytes ?? null,
  };
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  if (!cloudName || !apiKey || !apiSecret) return;

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const toSign = `public_id=${publicId}&timestamp=${timestamp}`;
  const body = new FormData();
  body.append("public_id", publicId);
  body.append("api_key", apiKey);
  body.append("timestamp", timestamp);
  body.append("signature", createHash("sha1").update(`${toSign}${apiSecret}`).digest("hex"));

  await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/destroy`,
    { method: "POST", body }
  );
}
