
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const albums = [
  {
    id: 1,
    title: "Mandela Washington Fellowship",
    category: "Fellowship",
    date: "Add date",
    location: "Add location",
    image: "/images/event1.jpg",
    slug: "mandela-washington-fellowship",
  },
  {
    id: 2,
    title: "Global Shapers Community",
    category: "Community",
    date: "Add date",
    location: "Lagos, Nigeria",
    image: "/images/event2.jpg",
    slug: "global-shapers",
  },
  {
    id: 3,
    title: "Tony Elumelu Foundation",
    category: "Entrepreneurship",
    date: "Add date",
    location: "Add location",
    image: "/images/event3.jpg",
    slug: "tony-elumelu-foundation",
  },
  {
    id: 4,
    title: "Earth Charter",
    category: "Sustainability",
    date: "Add date",
    location: "Add location",
    image: "/images/event4.jpg",
    slug: "earth-charter",
  },
  {
    id: 5,
    title: "Youth Advisory Committee",
    category: "Leadership",
    date: "Add date",
    location: "Add location",
    image: "/images/event5.jpg",
    slug: "youth-advisory-committee",
  },
];

const heading = "A journey of impact and collaboration";

export default function Engagements() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);

  useGSAP(
    () => {
      const track = trackRef.current;

      if (!track) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        ".album-card",
        track
      );

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: reduce)",
        () => {
          setReady(true);
        }
      );

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          setReady(false);

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
            onComplete: () => setReady(true),
          });

          // Calculate the centre of the visible carousel.

          const centre = track.clientWidth / 2;

          // Heading entrance

          timeline.from(".engagement-word", {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            stagger: 0.07,
            ease: "power4.out",
          });

          // Cards emerge from a central stack.

          timeline.fromTo(
            cards,
            {
              x: (index, card) =>
                centre -
                card.offsetLeft -
                card.offsetWidth / 2,
              y: 100,
              rotation: (index) =>
                (index - 2) * 4,
              scale: 0.65,
              opacity: 0,
            },
            {
              y: 0,
              scale: 0.85,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.3"
          );

          // Spread into a fan arrangement.

          timeline.to(cards, {
            x: (index) => (index - 2) * 35,
            y: (index) => Math.abs(index - 2) * 15,
            rotation: (index) => (index - 2) * 7,
            scale: 0.95,
            duration: 0.9,
            stagger: 0.06,
            ease: "power3.inOut",
          });

          // Settle into the horizontal carousel.

          timeline.to(cards, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out",
          });

          // Reveal album information.

          timeline.from(
            ".album-info",
            {
              y: 25,
              opacity: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.4"
          );

          // Reveal navigation controls.

          timeline.from(
            ".album-controls",
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.3"
          );
        }
      );

      return () => media.revert();
    },
    { scope: sectionRef }
  );

  // Carousel navigation

  const scrollAlbums = (
    direction: "left" | "right"
  ) => {
    const track = trackRef.current;

    if (!track || !ready) return;

    const card = track.querySelector(".album-card");

    if (!card) return;

    const distance = card.clientWidth + 24;

    track.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="work"
className="mx-auto max-w-[1440px] overflow-hidden px-6 pt-8 pb-20 lg:px-16 lg:pt-12 lg:pb-28"
    >
      {/* SECTION LABEL */}

      <p className="text-[0.9rem] font-bold uppercase tracking-[0.22em] text-[#1f38f2]">
        Events & Engagements
      </p>

      {/* ANIMATED HEADING */}

      <h2 className="mt-6 max-w-5xl text-[clamp(3rem,6vw,6rem)] font-medium leading-none tracking-[-0.05em]">
        {heading.split(" ").map((word, index) => (
          <span
            key={index}
            className="mr-[0.22em] inline-block overflow-hidden align-bottom"
          >
            <span className="engagement-word inline-block pb-2">
              {word}
            </span>
          </span>
        ))}
      </h2>

      {/* ALBUM CAROUSEL */}

      <div
        ref={trackRef}
        className={`relative mt-10 flex gap-6 py-12 lg:mt-14 ${
          ready
            ? "snap-x snap-mandatory overflow-x-auto"
            : "overflow-hidden"
        } [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        {albums.map((album, index) => (
          <article
            key={album.id}
            className="album-card group relative w-[85%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            {/* ALBUM COVER */}

            <div className="relative aspect-[4/5] overflow-hidden bg-[#e5e5e5]">
              <Image
                src={album.image}
                alt={album.title}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 46vw, 31vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none"
              />

              {/* ALBUM NUMBER */}

              <span className="absolute left-4 top-4 bg-white px-3 py-2 text-xs font-medium text-black">
                / {String(index + 1).padStart(2, "0")}
              </span>

              {/* HOVER OVERLAY */}

              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="flex h-24 w-24 translate-y-6 items-center justify-center rounded-full bg-white text-sm font-medium text-black transition-transform duration-500 group-hover:translate-y-0">
                  View album ↗
                </span>
              </div>
            </div>

            {/* ALBUM INFORMATION */}

            <div className="album-info border-b border-black/20 pb-5 pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1f38f2]">
                  {album.category}
                </p>

                <p className="text-xs opacity-60">
                  {album.date}
                </p>
              </div>

              <h3 className="mt-3 text-2xl font-medium leading-tight tracking-tight lg:text-3xl">
                {album.title}
              </h3>

              <p className="mt-2 text-sm opacity-60">
                {album.location}
              </p>

              <div className="mt-5 flex items-center justify-between text-sm font-medium">
                <span>View album</span>

                <span className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* CAROUSEL CONTROLS */}

      <div className="album-controls mt-2 flex flex-wrap items-center justify-between gap-6">

        <div className="flex items-center gap-3">

          <button
            type="button"
            aria-label="Previous album"
            disabled={!ready}
            onClick={() => scrollAlbums("left")}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-black/30 text-2xl transition-all duration-300 hover:border-[#1f38f2] hover:bg-[#1f38f2] hover:text-white active:scale-90 disabled:opacity-40"
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next album"
            disabled={!ready}
            onClick={() => scrollAlbums("right")}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-black/30 text-2xl transition-all duration-300 hover:border-[#1f38f2] hover:bg-[#1f38f2] hover:text-white active:scale-90 disabled:opacity-40"
          >
            →
          </button>

        </div>

        {/* VIEW MORE BUTTON */}

        <a
          href="/engagements"
          className="group inline-flex items-center justify-center gap-8 bg-[#1f38f2] px-8 py-5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-black active:scale-95"
        >
          View more engagements

          <span className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
            ↗
          </span>
        </a>

      </div>
    </section>
  );
}
