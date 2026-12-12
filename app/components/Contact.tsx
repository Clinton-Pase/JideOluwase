export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 overflow-hidden bg-[#1f38f2] text-white"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-16 lg:py-14">

        {/* SECTION LABEL */}

        <p className="contact-label text-[0.9rem] font-bold uppercase tracking-[0.25em] text-white">
          Get in touch
        </p>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">

          {/* MAIN HEADING */}

          <h2 className="contact-heading text-[clamp(3.5rem,8vw,8rem)] font-medium leading-[0.95] tracking-[-0.06em]">
            Great ideas <br />
            start with a <br />
            conversation.
          </h2>

          {/* CONTACT DETAILS */}

          <div className="max-w-md">

            <p className="contact-description text-lg leading-relaxed text-white lg:text-xl">
              Open to meaningful conversations, speaking
              engagements, collaborations and ideas that
              can make a difference.
            </p>

   {/* CONTACT BUTTON */}

<a
  href="mailto:REPLACE_WITH_EMAIL"
  className="mt-8 inline-flex w-full items-center justify-center bg-white px-8 py-3 text-base font-medium text-black transition-colors duration-300 hover:bg-black hover:text-white active:bg-black active:text-white sm:w-auto"
>
  Let&apos;s connect
</a>
  </div>

        </div>

        {/* BOTTOM TAGLINE */}

        <div className="contact-tagline mt-16 border-t border-white pt-6 lg:mt-24">

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white">
            Sustainability. Urban Management. Innovation.
          </p>

        </div>

      </div>
    </section>
  );
}