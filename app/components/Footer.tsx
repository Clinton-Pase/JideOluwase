import Image from "next/image";
import Link from "next/link";

const navigation = [
  { name: "About", href: "/#about" },
  { name: "Engagements", href: "/#work" },
  { name: "Blog", href: "/#blog" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-white text-black">

      <div className="mx-auto max-w-[1440px] px-6 pt-12 lg:px-16 lg:pt-16">

        {/* MAIN FOOTER */}

        <div className="flex flex-col justify-between gap-10 pb-12 md:flex-row md:items-start">

          {/* BRAND */}

          <div>

            <Link
              href="/"
              aria-label="Go to homepage"
              className="group inline-block"
            >
              <Image
                src="/images/jide-logo.PNG"
                alt="Babajide Oluwase logo"
                width={120}
                height={100}
                className="transition-transform duration-300
                group-hover:scale-105
                group-active:scale-95
                motion-reduce:transition-none"
              />
            </Link>

            <p className="mt-5 max-w-[280px] text-sm leading-relaxed text-black">
              Bold ideas for green cities and communities
              in Africa.
            </p>

          </div>

          {/* FOOTER NAVIGATION */}

          <div>

            <p className="mb-5 text-[0.9rem] font-bold uppercase tracking-[0.2em] text-black">
              Explore
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col gap-3"
            >

              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative w-fit py-1 text-sm transition-[color,translate] duration-300
                  hover:translate-x-1
                  hover:text-[#1f38f2]
                  active:translate-x-1
                  active:text-[#1f38f2]
                  focus-visible:text-[#1f38f2]
                  motion-reduce:transition-none"
                >
                  {item.name}
                </Link>
              ))}

            </nav>

          </div>

          {/* SOCIAL LINKS */}

          <div>

            <p className="mb-5 text-[0.9rem] font-bold uppercase tracking-[0.2em] text-black">
              Connect
            </p>

            <div className="flex flex-col gap-3">

              {/* LINKEDIN */}

              <a
                href="REPLACE_WITH_LINKEDIN_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-4 py-1 text-sm transition-colors duration-300
                hover:text-[#1f38f2]
                active:text-[#1f38f2]
                focus-visible:text-[#1f38f2]"
              >
                LinkedIn

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-active:-translate-y-1
                  group-active:translate-x-1
                  motion-reduce:transition-none"
                >
                  ↗
                </span>

              </a>

              {/* INSTAGRAM */}

              <a
                href="REPLACE_WITH_INSTAGRAM_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-fit items-center gap-4 py-1 text-sm transition-colors duration-300
                hover:text-[#1f38f2]
                active:text-[#1f38f2]
                focus-visible:text-[#1f38f2]"
              >
                Instagram

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-active:-translate-y-1
                  group-active:translate-x-1
                  motion-reduce:transition-none"
                >
                  ↗
                </span>

              </a>

              {/* EMAIL */}

              <a
                href="mailto:REPLACE_WITH_EMAIL"
                className="group flex w-fit items-center gap-4 py-1 text-sm transition-colors duration-300
                hover:text-[#1f38f2]
                active:text-[#1f38f2]
                focus-visible:text-[#1f38f2]"
              >
                Email

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-active:-translate-y-1
                  group-active:translate-x-1
                  motion-reduce:transition-none"
                >
                  ↗
                </span>

              </a>

            </div>

          </div>

        </div>

        {/* BOTTOM FOOTER */}

        <div className="flex flex-col justify-between gap-6 border-t border-black/15 py-6 sm:flex-row sm:items-center">

          {/* COPYRIGHT */}

          <p className="text-xs leading-relaxed text-black">
            © 2026 Built with love by{" "}

            <a
              href="https://mavscanvas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition-colors duration-300
              hover:text-[#1f38f2]
              active:text-[#1f38f2]
              focus-visible:text-[#1f38f2]"
            >
              MavsCanvas.
            </a>{" "}

            All rights reserved.
          </p>

          {/* BACK TO TOP */}

          <Link
            href="/#home"
            className="group flex w-fit items-center gap-4 text-sm font-medium transition-colors duration-300
            hover:text-[#1f38f2]
            active:text-[#1f38f2]
            focus-visible:text-[#1f38f2]"
          >
            Back to top

            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 text-lg transition-[background-color,color,border-color,scale] duration-300
            group-hover:border-[#1f38f2]
            group-hover:bg-[#1f38f2]
            group-hover:text-white
            group-active:border-[#1f38f2]
            group-active:bg-[#1f38f2]
            group-active:text-white
            group-active:scale-90
            group-focus-visible:bg-[#1f38f2]
            group-focus-visible:text-white">

              <span
                aria-hidden="true"
                className="transition-transform duration-300
                group-hover:-translate-y-0.5
                group-active:-translate-y-0.5
                motion-reduce:transition-none"
              >
                ↑
              </span>

            </span>

          </Link>

        </div>

      </div>

    </footer>
  );
}