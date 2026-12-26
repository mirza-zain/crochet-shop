"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  deleteOrder as deleteOrderById,
  deleteProduct as deleteProductById,
  getUserById,
  saveProduct as saveProductToDb,
  setShippingCost as setShippingCostFn,
  savePromoCode,
  deletePromoCode as removePromoCode,
} from "@/lib/db";

async function requireAdmin(): Promise<void> {
  const cookieStore = await cookies();
  const userId = cookieStore.get("breezeweave-user")?.value;
  if (!userId) {
    throw new Error("Unauthorized");
  }
  const user = await getUserById(userId);
  if (!user || user.role !== "admin") {
    throw new Error("Unauthorized");
  }
}

export type PromoCodeState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function addPromoCode(
  _previous: PromoCodeState,
  formData: FormData
): Promise<PromoCodeState> {
  try {
    await requireAdmin();
    const code = String(formData.get("code") ?? "").trim();
    const rawPercentOff = String(formData.get("percentOff") ?? "").trim();
    const percentOff = Number(rawPercentOff);
    await savePromoCode({ code, percentOff });
    revalidatePath("/admin");
    return { status: "success", message: `Promo code ${code} added.` };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Could not save the promo code.",
    };
  }
}

export async function deletePromoCode(formData: FormData): Promise<void> {
  await requireAdmin();
  const code = String(formData.get("code") ?? "");
  if (!code) return;
  await removePromoCode(code);
  revalidatePath("/admin");
}

export async function saveProduct(formData: FormData): Promise<void> {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  const rawSlug = String(formData.get("slug") ?? "").trim();
  const slug = (rawSlug || name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!slug) return;

  const detailsRaw = String(formData.get("details") ?? "");
  const details = detailsRaw
    .split(",")
    .map((d) => d.trim())
    .filter(Boolean);

  const compareAtRaw = String(formData.get("compare_at_price") ?? "").trim();
  const compareAtPrice = compareAtRaw ? Number(compareAtRaw) : null;
  const ratingRaw = String(formData.get("rating") ?? "").trim();
  const reviewCountRaw = String(formData.get("review_count") ?? "").trim();

  await saveProductToDb({
    slug,
    name,
    shadeId: String(formData.get("shade_id") ?? "").trim(),
    price: Number(formData.get("price") ?? 0) || 0,
    compareAtPrice,
    tag: String(formData.get("tag") ?? "").trim() || null,
    tagline: String(formData.get("tagline") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    details,
    care: String(formData.get("care") ?? "").trim(),
    rating: ratingRaw ? Number(ratingRaw) || 0 : 0,
    reviewCount: reviewCountRaw ? Number(reviewCountRaw) || 0 : 0,
    image: String(formData.get("image") ?? "").trim(),
    featured: formData.get("featured") === "on",
  });

  revalidatePath("/admin");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteProductById(id);
  revalidatePath("/admin");
}

export async function deleteOrder(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteOrderById(id);
  revalidatePath("/admin");
}

export async function setShippingCost(formData: FormData): Promise<void> {
  await requireAdmin();
  const cost = Number(String(formData.get("cost") ?? "").trim());
  if (!Number.isFinite(cost) || cost < 0) return;
  await setShippingCostFn(cost);
  revalidatePath("/admin");
}
