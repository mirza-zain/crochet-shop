"use client";

import { useActionState, useEffect, useState } from "react";
import { uploadStudioPhoto, type UploadState } from "@/app/studio/actions";

const initialState: UploadState = { status: "idle", message: "" };

export function StudioUploadForm({
  ready,
}: {
  ready: { cloudinary: boolean; neon: boolean };
}) {
  const [state, formAction, pending] = useActionState(uploadStudioPhoto, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const configured = ready.cloudinary && ready.neon;

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  async function copyUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable in insecure contexts.
    }
  }

  return (
    <div className="rounded-[24px] border border-line bg-paper p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        New upload
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-espresso">
        Upload a studio photo
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-cocoa">
        The image goes to Cloudinary. Its secure URL, title and caption are saved as a row
        in your Neon database and shown in the gallery below.
      </p>

      <form action={formAction} className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="studio-photo"
            className="block text-sm font-medium text-espresso"
          >
            Photo <span className="text-terracotta">*</span>
          </label>
          <label
            htmlFor="studio-photo"
            className="mt-2 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-cream/60 p-6 text-center transition-colors hover:border-terracotta"
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Selected photo preview"
                className="max-h-60 max-w-full rounded-xl object-contain"
              />
            ) : (
              <>
                <span className="font-display text-lg text-espresso">
                  Click to choose an image
                </span>
                <span className="mt-1 text-xs text-cocoa">
                  JPG, PNG, WebP, AVIF or GIF · up to 10 MB
                </span>
              </>
            )}
            <input
              id="studio-photo"
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
              required
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (preview) URL.revokeObjectURL(preview);
                setPreview(file ? URL.createObjectURL(file) : null);
              }}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="studio-title" className="block text-sm font-medium text-espresso">
              Title
            </label>
            <input
              id="studio-title"
              name="title"
              type="text"
              maxLength={120}
              placeholder="e.g. Cream kufi, close-up weave"
              className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="studio-caption"
              className="block text-sm font-medium text-espresso"
            >
              Caption
            </label>
            <input
              id="studio-caption"
              name="caption"
              type="text"
              maxLength={300}
              placeholder="e.g. Hand-crocheted organic cotton"
              className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm text-espresso placeholder:text-cocoa/60 focus:border-terracotta focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={pending || !configured}
          className="inline-flex items-center justify-center rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Uploading to Cloudinary…" : "Upload & save URL to Neon"}
        </button>

        {!configured && (
          <p className="text-xs leading-relaxed text-terracotta">
            Add your Neon and Cloudinary credentials to <code>.env.local</code> and restart
            the dev server to enable uploads.
          </p>
        )}

        {state.status !== "idle" && (
          <div
            role="status"
            className={`rounded-2xl border px-4 py-3 text-sm ${
              state.status === "success"
                ? "border-sage/40 bg-sage/10 text-espresso"
                : "border-terracotta/40 bg-terracotta/10 text-terracotta-dark"
            }`}
          >
            <p className="font-medium">{state.message}</p>
            {state.secureUrl && (
              <div className="mt-2 flex items-start gap-2">
                <code className="min-w-0 flex-1 break-all text-xs text-cocoa">
                  {state.secureUrl}
                </code>
                <button
                  type="button"
                  onClick={() => copyUrl(state.secureUrl!)}
                  className="shrink-0 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-espresso hover:border-terracotta"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
