import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <Image
        src="/caps/warm-sand-kufi.svg"
        alt=""
        width={180}
        height={180}
        className="rounded-full"
      />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        404 · Off the stitch
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-espresso sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-cocoa">
        Looks like this thread ran out. Head back to the collection to find a handcrafted
        kufi that&apos;s waiting for you.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-dark transition-colors"
      >
        Shop all kufis <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
