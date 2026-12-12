"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const organisations = [
  {
    name: "Tony Elumelu Foundation",
    logo: "/images/tony.jpg",
  },
  {
    name: "Mandela Washington Fellowship",
    logo: "/images/mandela.png",
  },
  {
    name: "Global Shapers Community Lagos",
    logo: "/images/global.jpg",
  },
  {
    name: "Earth Charter",
    logo: "/images/earth.jpg",
  },
  {
    name: "Netherlands Consulate (YAC)",
    logo: "/images/neders.png",
  },
];

export default function Fellowships() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const animation = track.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-50%)" },
      ],
      {
        duration: 25000,
        iterations: Infinity,
        easing: "linear",
      }
    );

    const pause = () => animation.pause();
    const play = () => animation.play();

    // Desktop interactions
    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pause();
    };

    const handlePointerLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") play();
    };

    // Mobile interactions
    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") pause();
    };

    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") play();
    };

    track.addEventListener("pointerenter", handlePointerEnter);
    track.addEventListener("pointerleave", handlePointerLeave);
    track.addEventListener("pointerdown", handlePointerDown);

    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);

    return () => {
      animation.cancel();

      track.removeEventListener("pointerenter", handlePointerEnter);
      track.removeEventListener("pointerleave", handlePointerLeave);
      track.removeEventListener("pointerdown", handlePointerDown);

      window.removeEventListener("pointerup", handlePointerEnd);
      window.removeEventListener("pointercancel", handlePointerEnd);
    };
  }, []);

  return (
    <section className="overflow-hidden border-y border-black/10 bg-white py-10 lg:py-14">

      {/* SECTION LABEL */}

      <p className="mb-8 text-center text-[1rem] font-medium uppercase tracking-[0.2em] text-black">
        Fellowships & Affiliations
      </p>

      <div className="relative mx-auto max-w-[1440px] overflow-hidden">

        {/* LEFT FADE */}

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-28 motion-reduce:hidden" />

        {/* RIGHT FADE */}

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-28 motion-reduce:hidden" />

        {/* SLIDING TRACK */}

        <div
          ref={trackRef}
          className="flex w-max touch-pan-y select-none motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
        >

          {[...organisations, ...organisations].map((org, index) => (
            <div
              key={`${org.name}-${index}`}
              aria-hidden={index >= organisations.length}
              className={`group flex w-[200px] shrink-0 items-center justify-center px-8 py-3 md:w-[300px] md:px-12 ${
                index >= organisations.length
                  ? "motion-reduce:hidden"
                  : ""
              }`}
            >

              <Image
                src={org.logo}
                alt={org.name}
                width={220}
                height={100}
                draggable={false}
                className="h-[65px] w-full object-contain transition-transform duration-500 ease-out
                group-hover:scale-110
                group-active:scale-110
                motion-reduce:transition-none"
              />

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}