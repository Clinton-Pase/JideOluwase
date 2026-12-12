
"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function PageAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {

      // HERO ANIMATION

      const hero = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      hero
        .from(".hero-heading", {
          y: 65,
          opacity: 0,
          duration: 1.1,
        })
        .from(
          ".hero-portrait",
          {
            x: 70,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.9"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.8"
        )
        .from(
          ".hero-tagline",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.5"
        )
        .from(
          ".hero-buttons > a",
          {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-identity",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.6"
        );

      // ABOUT ANIMATION

      const about = gsap.timeline({
        scrollTrigger: {
          trigger: "#about",
          start: "top 75%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      about
        .from(".about-portrait", {
          x: -70,
          opacity: 0,
          duration: 1.1,
        })
        .from(
          ".about-label",
          {
            x: 35,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.8"
        )
        .from(
          ".about-heading",
          {
            x: 60,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.4"
        )
        .from(
          ".about-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6"
        )
        .from(
          ".about-buttons > a",
          {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
          },
          "-=0.4"
        );

      // CONTACT ANIMATION

      const contact = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 80%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      contact
        .from(".contact-label", {
          y: 20,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".contact-heading",
          {
            y: 60,
            opacity: 0,
            duration: 1,
          },
          "-=0.3"
        )
        .from(
          ".contact-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6"
        )
        .from(
          ".contact-button",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5"
        )
        .from(
          ".contact-tagline",
          {
            opacity: 0,
            y: 15,
            duration: 0.6,
          },
          "-=0.3"
        );
    });

    return () => mm.revert();
  });

  return null;
}
