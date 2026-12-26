"use client";

import Image from "next/image";
import { useFormStatus } from "react-dom";
import { useState } from "react";
import { deleteStudioPhoto } from "@/app/studio/actions";
import type { StudioPhoto } from "@/lib/db";

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(event) => {
        if (!window.confirm("Delete this photo from Neon and Cloudinary?")) {
          event.preventDefault();
        }
      }}
      className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-cocoa transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}

export function StudioPhotoCard({ photo }: { photo: StudioPhoto }) {
  const [copied, setCopied] = useState(false);

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(photo.secureUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable in insecure contexts.
    }
  }

  const uploadedAt = photo.createdAt
    ? new Date(photo.createdAt).toLocaleDateString("en-PK", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <article className="overflow-hidden rounded-[22px] border border-line bg-paper">
      <div className="relative aspect-[4/3] bg-sand">
        <Image
          src={photo.secureUrl}
          alt={photo.title || photo.publicId}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg font-semibold text-espresso">
              {photo.title || "Untitled photo"}
            </h3>
            {photo.caption && (
              <p className="mt-0.5 text-xs text-cocoa">{photo.caption}</p>
            )}
          </div>
          {uploadedAt && (
            <span className="shrink-0 text-[11px] text-cocoa/80">{uploadedAt}</span>
          )}
        </div>

        <div className="mt-3 rounded-xl bg-cream/80 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cocoa">
            Cloudinary URL · saved in Neon
          </p>
          <code className="mt-1 block break-all text-[11px] text-espresso">
            {photo.secureUrl}
          </code>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={copyUrl}
            className="rounded-full bg-espresso px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-terracotta"
          >
            {copied ? "Copied" : "Copy URL"}
          </button>
          <form action={deleteStudioPhoto}>
            <input type="hidden" name="id" value={photo.id} />
            <input type="hidden" name="publicId" value={photo.publicId} />
            <DeleteButton />
          </form>
        </div>
      </div>
    </article>
  );
}
