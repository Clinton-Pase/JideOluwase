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

  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const closing = useRef(false);

  const isOpen = activeIndex !== null;

  // OPEN GALLERY

  const openGallery = (index: number) => {
    previousFocus.current = document.activeElement as HTMLElement;
    closing.current = false;
    setActiveIndex(index);
  };

  // CLOSE GALLERY

  const closeGallery = useCallback(() => {
    if (closing.current) return;

    closing.current = true;

    const finish = () => {
      setActiveIndex(null);
      closing.current = false;
      previousFocus.current?.focus({ preventScroll: true });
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
      overwrite: true,
      onComplete: finish,
    });
  }, []);

  // NEXT PHOTOGRAPH

  const nextImage = useCallback(() => {
    if (closing.current || images.length < 2) return;

    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % images.length
    );
  }, [images.length]);

  // PREVIOUS PHOTOGRAPH

  const previousImage = useCallback(() => {
    if (closing.current || images.length < 2) return;

    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  // OVERLAY ENTRANCE

  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;

    const overlay = overlayRef.current;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus({ preventScroll: true });

    const animation = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
      ? null
      : gsap.fromTo(
          overlay,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          }
        );

    return () => {
      animation?.kill();
      gsap.killTweensOf(overlay);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // PHOTOGRAPH TRANSITION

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
        overwrite: true,
      }
    );

    return () => {
      animation.kill();
    };
  }, [activeIndex]);

  // KEYBOARD NAVIGATION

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

      // KEEP FOCUS INSIDE THE GALLERY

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
            className={`group relative cursor-zoom-in select-none overflow-hidden bg-neutral-100 ${
              index % 5 === 0
                ? "aspect-[4/3] md:col-span-2 md:aspect-[16/9]"
                : "aspect-[4/5]"
            }`}
          >

            <Image
              src={image}
              alt={`${title} — photograph ${index + 1}`}
              fill
              draggable={false}
              sizes={
                index % 5 === 0
                  ? "100vw"
                  : "(max-width: 768px) 100vw, 50vw"
              }
              className="object-cover transition-transform duration-700 ease-out
              group-hover:scale-105
              group-active:scale-105
              group-focus-visible:scale-105
              motion-reduce:transition-none"
            />

            {/* PHOTOGRAPH NUMBER */}

            <span className="absolute bottom-4 left-4 bg-white px-3 py-2 text-xs font-medium text-black transition-colors duration-300
            group-hover:bg-[#1f38f2]
            group-hover:text-white
            group-active:bg-[#1f38f2]
            group-active:text-white">
              / {String(index + 1).padStart(2, "0")}
            </span>

            {/* EXPAND ICON */}

            <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-black transition-[background-color,color,scale] duration-300
            group-hover:scale-110
            group-hover:bg-[#1f38f2]
            group-hover:text-white
            group-active:scale-90
            group-active:bg-[#1f38f2]
            group-active:text-white
            group-focus-visible:bg-[#1f38f2]
            group-focus-visible:text-white
            motion-reduce:transition-none">

              <span
                aria-hidden="true"
                className="transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
                group-active:translate-x-0.5
                group-active:-translate-y-0.5
                motion-reduce:transition-none"
              >
                ↗
              </span>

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
          className="fixed inset-0 z-[9999] flex h-dvh flex-col overscroll-contain bg-[#0a0a0a] text-white"
        >

          {/* TOP BAR */}

          <div className="flex shrink-0 items-center justify-between gap-6 px-5 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] lg:px-12 lg:py-8">

            <div className="min-w-0">

              <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                Photo gallery
              </p>

              <p className="mt-1 truncate text-sm font-medium lg:text-lg">
                {title}
              </p>

            </div>

            {/* CLOSE BUTTON */}

            <button
              ref={closeRef}
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-3xl transition-[background-color,color,border-color,scale] duration-300
              hover:border-[#1f38f2]
              hover:bg-[#1f38f2]
              hover:text-white
              active:scale-90
              active:border-[#1f38f2]
              active:bg-[#1f38f2]
              active:text-white
              focus-visible:outline-white
              motion-reduce:transition-none"
            >

              <span
                aria-hidden="true"
                className="transition-transform duration-300
                group-hover:rotate-90
                group-active:rotate-90
                motion-reduce:transition-none"
              >
                ×
              </span>

            </button>

          </div>

          {/* MAIN PHOTOGRAPH */}

          <div
            className="relative min-h-0 flex-1 touch-pinch-zoom select-none overflow-hidden px-5 lg:px-28"

            onTouchStart={(event) => {
              if (event.touches.length !== 1) {
                touchStart.current = null;
                return;
              }

              touchStart.current = {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY,
              };
            }}

            onTouchMove={(event) => {
              if (event.touches.length > 1) {
                touchStart.current = null;
              }
            }}

            onTouchCancel={() => {
              touchStart.current = null;
            }}

            onTouchEnd={(event) => {
              const start = touchStart.current;

              touchStart.current = null;

              if (!start) return;

              const distanceX =
                start.x - event.changedTouches[0].clientX;

              const distanceY =
                start.y - event.changedTouches[0].clientY;

              // ONLY RESPOND TO INTENTIONAL HORIZONTAL SWIPES

              if (
                Math.abs(distanceX) < 50 ||
                Math.abs(distanceX) <= Math.abs(distanceY) * 1.5
              ) return;

              if (distanceX > 0) nextImage();
              if (distanceX < 0) previousImage();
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
                draggable={false}
                sizes="100vw"
                className="object-contain"
              />

            </div>

          </div>

          {/* BOTTOM NAVIGATION */}

          <div className="flex shrink-0 items-center justify-between px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:px-12 lg:py-8">

            {/* PREVIOUS PHOTOGRAPH */}

            <button
              type="button"
              onClick={previousImage}
              disabled={images.length < 2}
              aria-label="Previous photograph"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 text-2xl transition-[background-color,color,border-color,scale] duration-300
              enabled:hover:border-[#1f38f2]
              enabled:hover:bg-[#1f38f2]
              enabled:hover:text-white
              enabled:active:scale-90
              enabled:active:border-[#1f38f2]
              enabled:active:bg-[#1f38f2]
              enabled:active:text-white
              focus-visible:outline-white
              disabled:cursor-not-allowed
              disabled:opacity-30
              motion-reduce:transition-none"
            >
              ←
            </button>

            {/* PHOTOGRAPH COUNTER */}

            <div className="px-3 text-center" aria-live="polite">

              <p className="text-xl font-medium tracking-widest">

                {String(activeIndex + 1).padStart(2, "0")}

                <span className="mx-3 text-white/30">/</span>

                {String(images.length).padStart(2, "0")}

              </p>

              {images.length > 1 && (
                <>
                  <p className="mt-2 text-[10px] text-white/50 md:hidden">
                    Swipe to explore
                  </p>

                  <p className="mt-2 hidden text-xs text-white/50 md:block">
                    Use arrows or swipe to navigate
                  </p>
                </>
              )}

            </div>

            {/* NEXT PHOTOGRAPH */}

            <button
              type="button"
              onClick={nextImage}
              disabled={images.length < 2}
              aria-label="Next photograph"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 text-2xl transition-[background-color,color,border-color,scale] duration-300
              enabled:hover:border-[#1f38f2]
              enabled:hover:bg-[#1f38f2]
              enabled:hover:text-white
              enabled:active:scale-90
              enabled:active:border-[#1f38f2]
              enabled:active:bg-[#1f38f2]
              enabled:active:text-white
              focus-visible:outline-white
              disabled:cursor-not-allowed
              disabled:opacity-30
              motion-reduce:transition-none"
            >
              →
            </button>

          </div>

        </div>
      )}
    </>
  );
}