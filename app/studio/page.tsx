import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioGallery, StudioGalleryFallback } from "@/components/studio-gallery";
import { StudioPromoCodes, StudioPromoCodesFallback } from "@/components/studio-promo-codes";
import { StudioUploadForm } from "@/components/studio-upload-form";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { isDatabaseConfigured } from "@/lib/db";

export const metadata: Metadata = {
  title: "Studio photo uploads",
  description:
    "Upload images to Cloudinary and store their secure URLs in Neon Postgres.",
};

export default function StudioPage() {
  const cloudinary = isCloudinaryConfigured();
  const neon = isDatabaseConfigured();
  const missing = [
    !cloudinary && "CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET",
    !neon && "DATABASE_URL",
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
          Studio tools
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
          Photo uploads
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-cocoa sm:text-base">
          Pick an image, upload it to Cloudinary, and save the returned secure URL in
          Neon Postgres. Every saved photo appears in the gallery below.
        </p>
      </section>

      {missing.length > 0 && (
        <div className="mt-7 rounded-2xl border border-terracotta/30 bg-terracotta/10 px-5 py-4 text-sm text-terracotta-dark">
          <p className="font-semibold">Environment setup needed</p>
          <p className="mt-1">
            Add {missing.join(" and ")} to <code>.env.local</code> (use{" "}
            <code>.env.example</code> as a guide), run <code>db/schema.sql</code> in the
            Neon SQL Editor if you haven&apos;t yet, then restart the dev server.
          </p>
        </div>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)]">
        <StudioUploadForm ready={{ cloudinary, neon }} />

        <Suspense fallback={<StudioPromoCodesFallback />}>
          <StudioPromoCodes />
        </Suspense>

        <Suspense fallback={<StudioGalleryFallback />}>
          <StudioGallery />
        </Suspense>
      </div>
    </div>
  );
}
