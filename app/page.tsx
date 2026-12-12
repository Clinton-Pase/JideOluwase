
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
      {/* NAVIGATION */}

  

      <main>
  <PageAnimations />
        {/* HERO SECTION */}

        <section className="mx-auto grid min-h-[85vh] overflow-hidden max-w-[1440px] items-center gap-12 px-6 py-14 md:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-16">

          {/* Hero content */}

          <div>


            <h1 className="hero-heading text-[clamp(3.5rem,6.6vw,8rem)] font-medium leading-[0.98] tracking-[-0.065em]">
              Bold Ideas for
              <br />
              green cities & communities
              <br />
              in <span className="text-[#1f38f2]">Africa.</span>
            </h1>

          <p className="hero-description mt-8 max-w-[490px] text-base leading-relaxed text-foreground/75 lg:text-lg">
              Building smart and sustainable african cities
              planned with people and proven by data, city by city .
            </p>

           <div className="hero-tagline mt-6 flex ml-[-6] items-center gap-3">

              <span className="h-2 w-2 rounded-full bg-accent" />

              <p className="text-[0.7rem] ml-[-12] text-[#1f38f2] font-bold uppercase tracking-[0.15em]">
                SUSTAINABILITY. URBAN MANAGEMENT. INNOVATION.
              </p>

            </div>

            {/* Hero buttons */}

            <div className="hero-buttons mt-10 flex flex-wrap items-center gap-6 max-[400px]:flex-col">

              <a
                href="#work"
                className="inline-flex min-w-[240px] items-center justify-center border border-foreground px-8 py-5 text-sm font-medium text-background transition-all duration-300 hover:text-white hover:bg-black active:scale-[0.98] active:bg-accent max-[400px]:w-full lg:text-base"
              >
                Explore my work
              </a>

              <a
                href="#contact"
                className="border-b-2 border-foreground pb-2 text-sm transition-colors duration-300 hover:border-accent hover:text-accent active:text-accent lg:text-base"
              >
                Let&apos;s talk
              </a>

            </div>

          </div>

          {/* Hero image */}
<div className="hero-portrait mx-auto w-full max-w-[480px]">

            <div className="group relative aspect-square overflow-hidden border border-white/15">

              <Image
                src="/images/hero.png"
                alt="Personal portrait"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

            </div>

  <div className="hero-identity mt-5 border-b-2 border-white/50 pb-4">

              <p className="text-3xl font-medium tracking-tight">
                Babajide Oluwase
              </p>

              <p className="mt-1 text-base text-accent">
                Entrepreneur, Consultant & Trainer
              </p>

              <p className="mt-2 text-xs text-foreground/70">
                Lagos, Nigeria
              </p>

            </div>

          </div>

        </section>

        <Fellowship />

        {/* ABOUT SECTION */}

<section
  id="about"
  className="scroll-mt-28 overflow-hidden text-black"
>
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-16 md:grid-cols-2 lg:gap-20 lg:px-16 lg:py-28">


            {/* About image */}
            <div className="group about-portrait relative mx-auto aspect-[4/5] w-full max-w-[500px] overflow-hidden">
              <Image
                src="/images/About.jpeg"
                alt="About me portrait"
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
              />


            </div>

            {/* About content */}
            <div className="max-w-[500px] text-black">
              <p className="text-[0.9rem] about-label font-bold uppercase tracking-[0.8em] text-[#1f38f2]">
                About me
              </p>

           <h2 className="about-heading mt-6 max-w-3xl text-[clamp(3rem,6vw,6rem)] font-medium leading-none tracking-[-0.05em]">
  The <br />
  Impatient <br />
  <span className="text-[#1f38f2]">Optimist.</span>
</h2>

              <p className="about-description mt-8 max-w-xl text-lg leading-relaxed">
                I’m <span className="font-bold">Babajide Oluwase</span>, an impatient optimist working towards smarter, greener, more liveable African cities. I believe city leaders should use data to set goals and track progress, and that residents should have a say in shaping those plans.

                I lead the team at Ecotutu, where we help businesses access solar-powered cold storage. I also work on urban and environmental projects that improve everyday life.


              </p>

              {/* About buttons */}
              

                <a
                  href="#blog"
                  className="inline-flex min-w-[180px] items-center justify-center bg-[#1f38f2] px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-black active:scale-95 max-[400px]:w-full"
                >
                  Read my blogs
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-w-[180px] items-center justify-center border border-blue-800 px-8 py-4 text-sm font-medium text-blue-800 transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:border-black hover:text-white active:scale-95 max-[400px]:w-full"
                >
                  Contact me
                </a>

              </div>
            </div>
<div className="about-buttons mt-8 flex flex-wrap items-center gap-4">

          </div>
        </section>

        {/* EVENTS & ENGAGEMENTS */}

        <Engagements />
        {/* BLOG SECTION */}

        <Blog />

        {/* CONTACT SECTION */}
<Contact/>

      </main>


    </div>
  );
}
