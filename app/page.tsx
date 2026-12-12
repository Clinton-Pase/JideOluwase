import Image from "next/image";
import Fellowship from "./components/Fellowship";
import Engagements from "./components/Engagements";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import PageAnimations from "./components/PageAnimations";

export default function Home() {
  return (
    <div
      id="home"
      className="min-h-screen bg-background text-foreground"
    >
      <main>
        <PageAnimations />

        {/* HERO SECTION */}

        <section className="mx-auto grid min-h-[85vh] max-w-[1440px] items-center gap-12 overflow-hidden px-6 py-14 md:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-16">

          {/* HERO CONTENT */}

          <div>
            <h1 className="hero-heading text-[clamp(3.5rem,6.6vw,8rem)] font-medium leading-[0.98] tracking-[-0.065em]">
              Bold Ideas for
              <br />
              green cities & communities
              <br />
              in <span className="text-[#1f38f2]">Africa.</span>
            </h1>

            <p className="hero-description mt-8 max-w-[490px] text-base leading-relaxed text-foreground/75 lg:text-lg">
              Building smart and sustainable African cities
              planned with people and proven by data, city by city.
            </p>

            <div className="hero-tagline mt-6 flex ml-[-6] items-center gap-3">

              <span className="h-2 w-2 rounded-full bg-[#1f38f2]" />

              <p className="text-[0.7rem] ml-[-12] font-bold uppercase tracking-[0.15em] text-[#1f38f2]">
                SUSTAINABILITY. URBAN MANAGEMENT. INNOVATION.
              </p>

            </div>

            {/* HERO BUTTONS */}

            <div className="hero-buttons mt-10 flex flex-wrap items-center gap-6 max-[400px]:flex-col">

              <a
                href="#work"
                className="inline-flex min-w-[240px] items-center justify-center border border-black bg-transparent px-8 py-5 text-sm font-medium text-black transition-[background-color,color,border-color,scale] duration-300
                hover:bg-black
                hover:text-white
                active:scale-[0.97]
                active:bg-black
                active:text-white
                focus-visible:bg-black
                focus-visible:text-white
                max-[400px]:w-full lg:text-base"
              >
                Explore my work
              </a>

              <a
                href="#contact"
                className="border-b-2 border-black pb-2 text-sm text-black transition-[color,border-color,scale] duration-300
                hover:border-[#1f38f2]
                hover:text-[#1f38f2]
                active:scale-95
                active:border-[#1f38f2]
                active:text-[#1f38f2]
                focus-visible:border-[#1f38f2]
                focus-visible:text-[#1f38f2]
                lg:text-base"
              >
                Let&apos;s talk
              </a>

            </div>
          </div>

          {/* HERO IMAGE */}

          <div className="hero-portrait mx-auto w-full max-w-[480px]">

            <div className="group relative aspect-square overflow-hidden border border-white/15">

              <Image
                src="/images/hero.png"
                alt="Babajide Oluwase"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-center transition-transform duration-700 ease-out
                group-hover:scale-105
                group-active:scale-105
                motion-reduce:transition-none"
              />

            </div>

            <div className="hero-identity mt-5 border-b-2 border-white/50 pb-4">

              <p className="text-3xl font-medium tracking-tight">
                Babajide Oluwase
              </p>

              <p className="mt-1 text-base text-[#1f38f2]">
                Entrepreneur, Consultant & Trainer
              </p>

              <p className="mt-2 text-xs text-foreground/70">
                Lagos, Nigeria
              </p>

            </div>

          </div>

        </section>

        {/* FELLOWSHIPS */}

        <Fellowship />

        {/* ABOUT SECTION */}

        <section
          id="about"
          className="scroll-mt-28 overflow-hidden text-black"
        >
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-16 md:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28">

            {/* ABOUT IMAGE */}

            <div className="group about-portrait relative mx-auto aspect-[4/5] w-full max-w-[500px] overflow-hidden">

              <Image
                src="/images/About.jpeg"
                alt="About me portrait"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-center transition-transform duration-700 ease-out
                group-hover:scale-105
                group-active:scale-105
                motion-reduce:transition-none"
              />

            </div>

            {/* ABOUT CONTENT */}

            <div className="max-w-[500px] text-black">

              <p className="about-label text-[0.9rem] font-bold uppercase tracking-[0.8em] text-[#1f38f2]">
                About me
              </p>

              <h2 className="about-heading mt-6 max-w-3xl text-[clamp(3rem,6vw,6rem)] font-medium leading-none tracking-[-0.05em]">
                The <br />
                Impatient <br />
                <span className="text-[#1f38f2]">Optimist.</span>
              </h2>

              <p className="about-description mt-8 max-w-xl text-lg leading-relaxed">
                I’m <span className="font-bold">Babajide Oluwase</span>,
                an impatient optimist working towards smarter, greener,
                more liveable African cities. I believe city leaders
                should use data to set goals and track progress, and
                that residents should have a say in shaping those plans.

                I lead the team at Ecotutu, where we help businesses
                access solar-powered cold storage. I also work on urban
                and environmental projects that improve everyday life.
              </p>

              {/* ABOUT BUTTONS */}

              <div className="about-buttons mt-8 flex flex-wrap items-center gap-4">

                <a
                  href="#blog"
                  className="inline-flex min-w-[180px] items-center justify-center bg-[#1f38f2] px-8 py-4 text-sm font-medium text-white transition-[background-color,color,scale,translate] duration-300
                  hover:-translate-y-1
                  hover:bg-black
                  active:scale-95
                  active:bg-black
                  active:text-white
                  focus-visible:bg-black
                  max-[400px]:w-full"
                >
                  Read my blogs
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-w-[180px] items-center justify-center border border-[#1f38f2] px-8 py-4 text-sm font-medium text-[#1f38f2] transition-[background-color,color,border-color,scale,translate] duration-300
                  hover:-translate-y-1
                  hover:bg-black
                  hover:border-black
                  hover:text-white
                  active:scale-95
                  active:bg-black
                  active:border-black
                  active:text-white
                  focus-visible:bg-black
                  focus-visible:border-black
                  focus-visible:text-white
                  max-[400px]:w-full"
                >
                  Contact me
                </a>

              </div>

            </div>

          </div>
        </section>

        {/* EVENTS & ENGAGEMENTS */}

        <Engagements />

        {/* BLOG & PURPOSE SECTION */}

        <Blog />

        {/* CONTACT SECTION */}

        <Contact />

      </main>
    </div>
  );
}