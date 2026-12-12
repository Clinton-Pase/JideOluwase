"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

type NavigationItem = {
  name: string;
  href: string;
};

export default function Header({
  navigation,
}: {
  navigation: NavigationItem[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-black/10 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-16">

          {/* LOGO */}

          <Link
            href="/"
            aria-label="Go to homepage"
            className="group flex items-center gap-3"
          >
            <Image
              src="/images/jide-logo.PNG"
              alt="Babajide Oluwase logo"
              width={120}
              height={100}
              className="transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-8 text-[1rem] lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative py-2 transition-colors duration-300
                hover:text-[#1f38f2]
                active:text-[#1f38f2]
                focus-visible:text-[#1f38f2]
                after:absolute
                after:bottom-0
                after:left-0
                after:h-[2px]
                after:w-full
                after:origin-left
                after:scale-x-0
                after:bg-[#1f38f2]
                after:transition-transform
                after:duration-300
                hover:after:scale-x-100
                active:after:scale-x-100
                focus-visible:after:scale-x-100"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP CTA */}

          <Link
            href="/#contact"
            className="hidden min-w-[180px] items-center justify-center gap-2 bg-black px-7 py-4 text-sm font-medium text-white transition-all duration-300
            hover:-translate-y-1
            hover:bg-[#1f38f2]
            active:scale-95
            active:bg-[#1f38f2]
            focus-visible:bg-[#1f38f2]
            lg:inline-flex"
          >
            Let&apos;s connect
          </Link>

          {/* MOBILE MENU TRIGGER */}

          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="group flex items-center gap-3 text-xs font-medium tracking-[0.15em] text-black transition-all duration-300
            hover:text-[#1f38f2]
            active:scale-95
            active:text-[#1f38f2]
            focus-visible:text-[#1f38f2]
            lg:hidden"
          >
            MENU

            <span className="flex w-6 flex-col items-end gap-[6px]">

              <span className="h-px w-6 bg-current transition-all duration-300
              group-hover:w-4
              group-active:w-4" />

              <span className="h-px w-4 bg-current transition-all duration-300
              group-hover:w-6
              group-active:w-6" />

            </span>
          </button>

        </div>
      </header>

      {/* MOBILE SLIDING NAVIGATION */}

      <aside
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[100] flex h-dvh flex-col overflow-y-auto bg-[#1f38f2] px-6 py-7 text-[#F4EDE1] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-10 lg:hidden ${
          menuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* DRAWER HEADER */}

        <div className="flex items-center justify-between">

          <span className="text-xs uppercase tracking-[0.22em] text-white/80">
            Navigation
          </span>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3 text-xs tracking-[0.15em] text-white transition-all duration-300
            hover:text-white/60
            active:scale-95
            active:text-white/60
            focus-visible:outline-white"
          >
            CLOSE

            <span className="text-3xl font-light leading-none transition-transform duration-300
            group-hover:rotate-90
            group-active:rotate-90">
              ×
            </span>

          </button>

        </div>

        {/* MOBILE NAVIGATION LINKS */}

        <nav className="my-10 flex flex-1 flex-col justify-center">

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-center gap-5 border-b-2 border-white/60 py-5 transition-all duration-300
              hover:border-white
              hover:pl-3
              hover:text-white
              active:border-white
              active:pl-3
              active:bg-white/15
              active:text-white
              focus-visible:outline-white"
            >

              <span className="text-[clamp(2rem,9vw,4rem)] font-medium leading-none tracking-[-0.05em]">
                {item.name}
              </span>

            </Link>
          ))}

        </nav>

        {/* MOBILE CTA */}

        <Link
          href="/#contact"
          onClick={() => setMenuOpen(false)}
          className="group flex w-full items-center justify-center gap-3 bg-[#F4EDE1] px-8 py-5 text-base font-medium text-black transition-all duration-300
          hover:bg-black
          hover:text-white
          active:scale-[0.97]
          active:bg-black
          active:text-white
          focus-visible:outline-white"
        >
          Let&apos;s connect
        </Link>

        {/* DRAWER FOOTER */}

        <p className="mt-7 text-[10px] uppercase tracking-[0.12em] text-white/80">
          SUSTAINABILITY. URBAN MANAGEMENT. INNOVATION.
        </p>

      </aside>
    </>
  );
}