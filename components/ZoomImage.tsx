"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Wraps a thumbnail so clicking it opens the full image in a lightbox.
 * The native <dialog> handles focus trapping and Esc; a click on the
 * backdrop or the close button also dismisses it.
 */
export function ZoomImage({
  src,
  alt,
  className,
  children,
}: {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`View larger: ${alt}`}
        className={cn("block cursor-zoom-in", className)}
      >
        {children}
      </button>

      <dialog
        ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div
          className="relative h-dvh w-dvw cursor-zoom-out"
          onClick={() => dialog.current?.close()}
        >
          {/* A fixed box sized to the viewport, so the browser loads a
              full-resolution source rather than the thumbnail's. */}
          <div className="absolute inset-4 md:inset-10">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="95vw"
              className="object-contain"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] rounded-full border border-white/20 bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
