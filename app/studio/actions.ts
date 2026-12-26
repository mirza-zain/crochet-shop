"use server";

import { revalidatePath } from "next/cache";
import { deleteFromCloudinary, uploadToCloudinary } from "@/lib/cloudinary";
import {
  deletePromoCode as removePromoCodeRecord,
  deleteStudioPhotoRecord,
  savePromoCode,
  saveStudioPhoto,
} from "@/lib/db";

export type UploadState = {
  status: "idle" | "success" | "error";
  message: string;
  secureUrl?: string;
};

export async function uploadStudioPhoto(
  _previous: UploadState,
  formData: FormData
): Promise<UploadState> {
  const file = formData.get("photo");
  const title = String(formData.get("title") ?? "").trim().slice(0, 120);
  const caption = String(formData.get("caption") ?? "").trim().slice(0, 300);

  if (!(file instanceof File) || file.size === 0) {
    return { status: "error", message: "Choose a photo to upload." };
  }

  let uploaded;
  try {
    // 1. Upload the image to Cloudinary and get its secure URL.
    uploaded = await uploadToCloudinary(file);
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Something went wrong during upload.",
    };
  }

  try {
    // 2. Store that URL (and metadata) in Neon Postgres.
    const saved = await saveStudioPhoto({ ...uploaded, title, caption });
    revalidatePath("/studio");
    return {
      status: "success",
      message: "Uploaded to Cloudinary and saved the URL in Neon.",
      secureUrl: saved.secureUrl,
    };
  } catch (error) {
    // Avoid leaving an orphaned image in Cloudinary if the Neon insert fails.
    await deleteFromCloudinary(uploaded.publicId).catch(() => undefined);
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Could not save the URL to Neon.",
    };
  }
}

export async function deleteStudioPhoto(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const publicId = String(formData.get("publicId") ?? "");
  if (!id || !publicId) return;

  await deleteFromCloudinary(publicId);
  await deleteStudioPhotoRecord(id);
  revalidatePath("/studio");
}

export type PromoCodeState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function addPromoCode(
  _previous: PromoCodeState,
  formData: FormData
): Promise<PromoCodeState> {
  const code = String(formData.get("code") ?? "").trim();
  const rawPercentOff = String(formData.get("percentOff") ?? "").trim();
  const percentOff = Number(rawPercentOff);

  try {
    await savePromoCode({ code, percentOff });
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Could not save the promo code.",
    };
  }

  revalidatePath("/studio");
  return { status: "success", message: `Promo code ${code} added.` };
}

export async function deletePromoCode(formData: FormData): Promise<void> {
  const code = String(formData.get("code") ?? "");
  if (!code) return;
  await removePromoCodeRecord(code);
  revalidatePath("/studio");
}
