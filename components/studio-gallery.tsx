import { connection } from "next/server";
import { StudioPhotoCard } from "@/components/studio-photo-card";
import {
  isDatabaseConfigured,
  listStudioPhotos,
  type StudioPhoto,
} from "@/lib/db";

export async function StudioGallery() {
  // Wait for a real request so Neon is queried at request time, not during prerender.
  await connection();

  let photos: StudioPhoto[] = [];
  let error: string | null = null;

  if (!isDatabaseConfigured()) {
    error = "Add DATABASE_URL to .env.local to connect your Neon database.";
  } else {
    try {
      photos = await listStudioPhotos();
    } catch (cause) {
      error =
        cause instanceof Error
          ? `Could not load photos from Neon: ${cause.message}`
          : "Could not load photos from Neon.";
    }
  }

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Saved in Neon
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-espresso sm:text-3xl">
            Studio gallery
          </h2>
        </div>
        <span className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-medium text-cocoa">
          {photos.length} {photos.length === 1 ? "photo" : "photos"}
        </span>
      </div>

      {error ? (
        <div className="mt-6 rounded-2xl border border-terracotta/30 bg-terracotta/10 px-5 py-4 text-sm text-terracotta-dark">
          {error}
        </div>
      ) : photos.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-paper/60 px-6 py-12 text-center">
          <p className="font-display text-xl text-espresso">No photos yet</p>
          <p className="mt-1 text-sm text-cocoa">
            Upload a photo above — its Cloudinary URL will appear here from Neon.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <StudioPhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </div>
  );
}

export function StudioGalleryFallback() {
  return (
    <div className="mt-10">
      <div className="h-8 w-48 animate-pulse rounded bg-sand" />
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="animate-pulse rounded-[22px] border border-line bg-paper">
            <div className="aspect-[4/3] rounded-t-[22px] bg-sand" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-2/3 rounded bg-sand" />
              <div className="h-12 w-full rounded bg-sand/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
