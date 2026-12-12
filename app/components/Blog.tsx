"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const interests = [
  {
    title: "Sustainable Urban Development",
    description:
      "Building greener, smarter and more liveable African cities.",
  },
  {
    title: "Data-driven Urban Planning",
    description:
      "Turning data into informed decisions and meaningful urban solutions.",
  },
  {
    title: "Climate Action & Sustainability",
    description:
      "Championing environmentally responsible solutions for a resilient future.",
  },
  {
    title: "Social Entrepreneurship",
    description:
      "Building businesses that solve real problems and create lasting impact.",
  },
  {
    title: "Community Development",
    description:
      "Putting people at the centre of sustainable and inclusive development.",
  },
  {
    title: "Innovation & Technology",
    description:
      "Harnessing technology to solve everyday challenges and improve lives.",
  },
];

export default function Blog() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      timeline
        .from(".purpose-label", {
          x: -30,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          ".purpose-heading",
          {
            x: -80,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.4"
        )
        .from(
          ".interest-item",
          {
            x: -45,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ".featured-blog",
          {
            x: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=1"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="scroll-mt-28 overflow-hidden bg-white text-black"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-10 lg:px-16 lg:py-16">

        {/* SECTION HEADING */}

        <p className="purpose-label text-[0.9rem] font-bold uppercase tracking-[0.22em] text-[#1f38f2]">
          Purpose & Perspectives
        </p>

        <h2 className="purpose-heading mt-6 text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.98] tracking-[-0.05em]">
          What drives my <br />
          <span className="text-[#1f38f2]">optimism.</span>
        </h2>

        {/* TWO COLUMN LAYOUT */}

        <div className="mt-12 grid items-start gap-14 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">

          {/* AREAS OF INTEREST */}

          <div>

            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-black">
              Areas of interest
            </p>

            <div className="interest-items border-t border-black">

              {interests.map((interest, index) => (
                <div
                  key={interest.title}
                  className="interest-item group flex gap-5 border-b border-black/15 py-5 transition-colors duration-300
                  hover:border-[#1f38f2]
                  active:border-[#1f38f2]
                  sm:gap-7 lg:py-6"
                >

                  {/* NUMBER */}

                  <span className="mt-1 shrink-0 text-xs font-semibold text-[#1f38f2]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* INTEREST CONTENT */}

                  <div className="transition-transform duration-300
                  group-hover:translate-x-1
                  group-active:translate-x-1
                  motion-reduce:transition-none">

                    <h3 className="text-xl font-medium leading-tight tracking-[-0.035em] transition-colors duration-300
                    group-hover:text-[#1f38f2]
                    group-active:text-[#1f38f2]
                    lg:text-2xl">
                      {interest.title}
                    </h3>

                    <p className="mt-2 max-w-md text-sm leading-relaxed text-black lg:text-base">
                      {interest.description}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* FEATURED BLOG POST */}

          <div>

            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-black">
              From my blog
            </p>

            <article className="group featured-blog">

              {/* BLOG IMAGE */}

              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">

                <Image
                  src="/images/frames (1).jpeg"
                  alt="Featured article cover"
                  fill
                  draggable={false}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out
                  group-hover:scale-105
                  group-active:scale-105
                  motion-reduce:transition-none"
                />

                <span className="absolute left-4 top-4 bg-white px-4 py-2 text-xs font-medium uppercase tracking-wider text-black transition-colors duration-300
                group-hover:bg-[#1f38f2]
                group-hover:text-white
                group-active:bg-[#1f38f2]
                group-active:text-white">
                  Featured article
                </span>

              </div>

              {/* ARTICLE DETAILS */}

              <div className="pt-6">

                <p className="text-xs font-bold uppercase tracking-widest text-[#1f38f2]">
                  Urban Development
                </p>

                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.8rem)] font-medium leading-tight tracking-[-0.045em] transition-colors duration-300
                group-hover:text-[#1f38f2]
                group-active:text-[#1f38f2]">
                  Article title goes here.
                </h3>

                <p className="mt-4 text-base leading-relaxed text-black">
                  A space for sharing my thoughts, experiences
                  and perspectives on building a better future
                  for African cities and communities.
                </p>

                {/* READ ARTICLE */}

                <div className="mt-8 flex items-center justify-between border-t border-black/20 pt-5 transition-colors duration-300
                group-hover:border-[#1f38f2]
                group-active:border-[#1f38f2]">

                  <span className="text-sm font-medium transition-colors duration-300
                  group-hover:text-[#1f38f2]
                  group-active:text-[#1f38f2]">
                    Read article
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black text-xl transition-[background-color,color,border-color,scale] duration-300
                  group-hover:border-[#1f38f2]
                  group-hover:bg-[#1f38f2]
                  group-hover:text-white
                  group-active:border-[#1f38f2]
                  group-active:bg-[#1f38f2]
                  group-active:text-white
                  group-active:scale-90">

                    <span className="transition-transform duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    group-active:translate-x-0.5
                    group-active:-translate-y-0.5">
                      ↗
                    </span>

                  </span>

                </div>

              </div>

            </article>

          </div>

        </div>

      </div>
    </section>
  );
}