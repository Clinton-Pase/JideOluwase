
"use client";

import Image from "next/image";
import { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";

type AlbumGalleryProps = {
  images: string[];
  title: string;
};

export default function AlbumGallery({
  images,
  title,
}: AlbumGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef(0);
  const closing = useRef(false);

  const isOpen = activeIndex !== null;

  // Open gallery

  const openGallery = (index: number) => {
    previousFocus.current = document.activeElement as HTMLElement;
    closing.current = false;
    setActiveIndex(index);
  };

  // Close gallery

  const closeGallery = useCallback(() => {
    if (closing.current) return;

    closing.current = true;

    const finish = () => {
      setActiveIndex(null);
      closing.current = false;
      previousFocus.current?.focus();
    };

    if (
      !overlayRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finish();
      return;
    }

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
      onComplete: finish,
    });
  }, []);

  // Previous and next photographs

  const nextImage = useCallback(() => {
    if (closing.current || images.length < 2) return;

    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  }, [images.length]);

  const previousImage = useCallback(() => {
    if (closing.current || images.length < 2) return;

    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  // Overlay entrance

  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const animation = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
      ? null
      : gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          }
        );

    return () => {
      animation?.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Photograph transition

  useEffect(() => {
    if (activeIndex === null || !imageRef.current) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const animation = gsap.fromTo(
      imageRef.current,
      {
        opacity: 0,
        scale: 0.96,
        y: 15,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.45,
        ease: "power3.out",
      }
    );

    return () => {
      animation.kill();
    };
  }, [activeIndex]);

  // Keyboard navigation

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousImage();
      }

      // Keep keyboard focus inside the gallery.

      if (event.key === "Tab") {
        const buttons = overlayRef.current?.querySelectorAll<
          HTMLButtonElement
        >("button:not([disabled])");

        if (!buttons?.length) return;

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeGallery, nextImage, previousImage]);

  return (
    <>
      {/* PHOTO GRID */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-8">

        {images.map((image, index) => (
          <button
            type="button"
            key={`${image}-${index}`}
            onClick={() => openGallery(index)}
            aria-label={`Enlarge photograph ${index + 1}`}
            className={`group relative cursor-zoom-in overflow-hidden bg-neutral-100 ${
              index % 5 === 0
                ? "aspect-[4/3] md:col-span-2 md:aspect-[16/9]"
                : "aspect-[4/5]"
            }`}
          >
            <Image
              src={image}
              alt={`${title} — photograph ${index + 1}`}
              fill
              sizes={
                index % 5 === 0
                  ? "100vw"
                  : "(max-width: 768px) 100vw, 50vw"
              }
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Photograph number */}

            <span className="absolute bottom-4 left-4 bg-white px-3 py-2 text-xs font-medium text-black">
              / {String(index + 1).padStart(2, "0")}
            </span>

            {/* Expand icon */}

            <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-black transition-transform duration-300 group-hover:scale-110">
              ↗
            </span>

          </button>
        ))}

      </div>

      {/* FULLSCREEN LIGHTBOX */}

      {activeIndex !== null && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-[9999] flex h-dvh flex-col bg-[#0a0a0a] text-white"
        >

          {/* TOP BAR */}

          <div className="flex shrink-0 items-center justify-between gap-6 px-5 py-5 lg:px-12 lg:py-8">

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                Photo gallery
              </p>

              <p className="mt-1 truncate text-sm font-medium lg:text-lg">
                {title}
              </p>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-3xl transition-colors hover:bg-white hover:text-black"
            >
              ×
            </button>

          </div>

          {/* MAIN PHOTOGRAPH */}

          <div
            className="relative min-h-0 flex-1 overflow-hidden px-5 lg:px-28"
            onTouchStart={(event) => {
              touchStart.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const distance =
                touchStart.current -
                event.changedTouches[0].clientX;

              if (distance > 50) nextImage();
              if (distance < -50) previousImage();
            }}
          >

            <div
              ref={imageRef}
              className="relative h-full w-full"
            >
              <Image
                src={images[activeIndex]}
                alt={`${title} — photograph ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

          </div>

          {/* BOTTOM NAVIGATION */}

          <div className="flex shrink-0 items-center justify-between px-5 py-6 lg:px-12 lg:py-8">

            <button
              type="button"
              onClick={previousImage}
              disabled={images.length < 2}
              aria-label="Previous photograph"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 text-2xl transition-all hover:bg-white hover:text-black active:scale-90 disabled:opacity-30"
            >
              ←
            </button>

            <div className="text-center" aria-live="polite">

              <p className="text-xl font-medium tracking-widest">
                {String(activeIndex + 1).padStart(2, "0")}

                <span className="mx-3 text-white/30">/</span>

                {String(images.length).padStart(2, "0")}
              </p>

              <p className="mt-2 hidden text-xs text-white/40 md:block">
                Use arrow keys to navigate
              </p>

            </div>

            <button
              type="button"
              onClick={nextImage}
              disabled={images.length < 2}
              aria-label="Next photograph"
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 text-2xl transition-all hover:bg-white hover:text-black active:scale-90 disabled:opacity-30"
            >
              →
            </button>

          </div>

        </div>
      )}
    </>
  );
}
