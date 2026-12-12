"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { albums } from "../data/engagements";

gsap.registerPlugin(useGSAP);

const categories = [
  "All",
  ...Array.from(new Set(albums.map((album) => album.category))),
];

export default function EngagementsPage() {
  const containerRef = useRef<HTMLElement>(null);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAlbums = albums.filter((album) => {
    const matchesCategory =
      category === "All" || album.category === category;

    const matchesSearch = `${album.title} ${album.location} ${album.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // PAGE ENTRANCE

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      gsap.from(".archive-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".archive-controls", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        delay: 0.3,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  // ANIMATE CARDS WHEN FILTERING

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      if (filteredAlbums.length === 0) return;

      gsap.fromTo(
        ".archive-card",
        {
          opacity: 0,
          y: 35,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    },
    {
      scope: containerRef,
      dependencies: [category, search],
      revertOnUpdate: true,
    }
  );

  return (
    <main
      ref={containerRef}
      className="mx-auto min-h-screen max-w-[1440px] px-6 pb-24 pt-10 lg:px-16 lg:pt-16"
    >

      {/* BACK TO HOME */}

      <Link
        href="/#work"
        className="group inline-flex items-center gap-3 py-2 text-sm font-medium transition-colors duration-300
        hover:text-[#1f38f2]
        active:text-[#1f38f2]
        focus-visible:text-[#1f38f2]"
      >
        <span
          aria-hidden="true"
          className="text-xl transition-transform duration-300
          group-hover:-translate-x-1
          group-active:-translate-x-1
          motion-reduce:transition-none"
        >
          ←
        </span>

        Back to home
      </Link>

      {/* PAGE HEADING */}

      <section className="archive-heading mt-10 lg:mt-14">

        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#1f38f2]">
          Events & Engagements
        </p>

        <h1 className="mt-5 max-w-6xl text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          Moments of impact.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-black/60 lg:text-xl">
          A collection of experiences, conversations and
          collaborations shaping my journey.
        </p>

      </section>

      {/* SEARCH AND FILTERS */}

      <section className="archive-controls mt-12 border-y border-black/15 py-6 lg:mt-16">

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          {/* CATEGORY FILTERS */}

          <div className="flex flex-wrap gap-2">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`min-h-11 rounded-full border px-5 py-3 text-sm font-medium transition-[background-color,color,border-color,scale] duration-300
                  active:scale-95
                  motion-reduce:transition-none ${
                    category === item
                      ? "border-[#1f38f2] bg-[#1f38f2] text-white"
                      : `border-black/20 text-black
                        hover:border-[#1f38f2]
                        hover:text-[#1f38f2]
                        active:border-[#1f38f2]
                        active:bg-[#1f38f2]
                        active:text-white
                        focus-visible:border-[#1f38f2]
                        focus-visible:text-[#1f38f2]`
                  }`}
              >
                {item}
              </button>
            ))}

          </div>

          {/* SEARCH */}

          <div className="flex items-center gap-3 border-b border-black/30 py-3 transition-colors duration-300
          hover:border-[#1f38f2]
          focus-within:border-[#1f38f2]
          focus-within:text-[#1f38f2]
          lg:w-[260px]">

            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search engagements..."
              aria-label="Search engagements"
              className="min-w-0 w-full bg-transparent text-base text-black outline-none placeholder:text-black/40 lg:text-sm"
            />

          </div>

        </div>

      </section>

      {/* RESULTS COUNT */}

      <div className="flex items-center justify-between py-7">

        <p
          aria-live="polite"
          className="text-sm font-medium text-black/50"
        >
          {String(filteredAlbums.length).padStart(2, "0")}{" "}
          {filteredAlbums.length === 1
            ? "engagement"
            : "engagements"}
        </p>

        <p className="text-xs uppercase tracking-widest text-black/50">
          The collection
        </p>

      </div>

      {/* ALBUM GRID */}

      <section className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

        {filteredAlbums.map((album) => (
          <Link
            key={album.id}
            href={`/engagements/${album.slug}`}
            className="archive-card group block select-none"
          >

            {/* COVER IMAGE */}

            <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">

              <Image
                src={album.image}
                alt={album.title}
                fill
                draggable={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out
                group-hover:scale-110
                group-active:scale-105
                group-focus-visible:scale-105
                motion-reduce:transition-none"
              />

              {/* PHOTO COUNT */}

              <span className="absolute left-4 top-4 bg-white px-3 py-2 text-xs font-medium text-black transition-colors duration-300
              group-hover:bg-[#1f38f2]
              group-hover:text-white
              group-active:bg-[#1f38f2]
              group-active:text-white">
                {album.gallery.length}{" "}
                {album.gallery.length === 1 ? "Photo" : "Photos"}
              </span>

              {/* INTERACTION OVERLAY */}

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-500
              group-hover:opacity-100
              group-active:opacity-100
              group-focus-visible:opacity-100
              motion-reduce:transition-none">

                <span className="flex h-24 w-24 translate-y-5 items-center justify-center rounded-full bg-white text-sm font-medium text-black transition-transform duration-500
                group-hover:translate-y-0
                group-active:translate-y-0
                group-focus-visible:translate-y-0
                motion-reduce:transition-none">
                  View album ↗
                </span>

              </div>

            </div>

            {/* ALBUM INFORMATION */}

            <div className="border-b border-black/20 pt-5 pb-5 transition-colors duration-300
            group-hover:border-[#1f38f2]
            group-active:border-[#1f38f2]">

              <div className="flex items-center justify-between gap-3">

                <p className="text-xs font-semibold uppercase tracking-widest text-[#1f38f2]">
                  {album.category}
                </p>

                <p className="text-xs text-black/50">
                  {album.date}
                </p>

              </div>

              <h2 className="mt-3 text-2xl font-medium leading-tight tracking-tight transition-colors duration-300
              group-hover:text-[#1f38f2]
              group-active:text-[#1f38f2]
              group-focus-visible:text-[#1f38f2]
              lg:text-3xl">
                {album.title}
              </h2>

              <p className="mt-2 text-sm text-black/50">
                {album.location}
              </p>

              {/* VIEW ALBUM */}

              <div className="mt-5 flex items-center justify-between text-sm font-medium transition-colors duration-300
              group-hover:text-[#1f38f2]
              group-active:text-[#1f38f2]
              group-focus-visible:text-[#1f38f2]">

                <span>View album</span>

                <span
                  aria-hidden="true"
                  className="text-xl transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-active:-translate-y-1
                  group-active:translate-x-1
                  motion-reduce:transition-none"
                >
                  ↗
                </span>

              </div>

            </div>

          </Link>
        ))}

      </section>

      {/* EMPTY STATE */}

      {filteredAlbums.length === 0 && (
        <div className="py-24 text-center">

          <h2 className="text-3xl font-medium tracking-tight">
            No engagements found.
          </h2>

          <p className="mt-3 text-black/50">
            Try a different search or category.
          </p>

          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setSearch("");
            }}
            className="mt-6 bg-[#1f38f2] px-6 py-4 text-sm font-medium text-white transition-[background-color,color,scale,translate] duration-300
            hover:-translate-y-1
            hover:bg-black
            active:scale-95
            active:bg-black
            active:text-white
            focus-visible:bg-black
            motion-reduce:transition-none"
          >
            Clear filters
          </button>

        </div>
      )}

    </main>
  );
}