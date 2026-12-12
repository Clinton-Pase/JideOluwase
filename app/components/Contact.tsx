
export default function Contact() {
  return (
  <section
  id="contact"
  className="scroll-mt-28 overflow-hidden bg-[#1f38f2] text-white"
>
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-16 lg:py-14">

        <p className="text-[0.9rem] contact-label font-bold uppercase tracking-[0.25em] text-white">
          Get in touch
        </p>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">

          {/* MAIN HEADING */}

          <h2 className="text-[clamp(3.5rem,8vw,8rem)] contact-heading font-medium leading-[0.95] tracking-[-0.06em]">
            Great ideas <br />
            start with a <br />
            conversation.
          </h2>


          {/* CONTACT DETAILS */}

          <div className="max-w-md">

            <p className="text-lg leading-relaxed contact-description text-white lg:text-xl">
              Open to meaningful conversations, speaking
              engagements, collaborations and ideas that
              can make a difference.
            </p>

            <a
              href="mailto:REPLACE_WITH_EMAIL"
              className="group mt-8 inline-flex contact-button w-full items-center justify-between gap-8 bg-white px-8 py-3 text-base font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:text-white active:scale-95 sm:w-auto"
            >
              Let&apos;s connect


            </a>

          </div>

        </div>

        {/* BOTTOM TAGLINE */}

        <div className="mt-16 border-t contact-tagline border-white pt-6 lg:mt-24">

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white">
            Sustainability. Urban Management. Innovation.
          </p>

        </div>

      </div>
    </section>
  );
}
