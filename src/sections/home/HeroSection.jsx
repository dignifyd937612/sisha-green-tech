"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import heroBackground from "../../assets/home/bg_img.webp";

const headingAnimation = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function HeroSection() {
  return (
    <section className="relative isolate -mt-[131px] overflow-hidden">
      <div className="absolute inset-0 -z-20">
        <Image
          src={heroBackground}
          alt="bg"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-[#0A0B0D99]" />

      <div className="absolute inset-0 -z-10 bg-[#0A0B0DB5]" />

      <div className="relative z-10 mx-auto mt-[300px] mb-[200px] max-w-[1300px] px-[10px] max-[1024px]:mt-[200px] max-[1024px]:mb-[100px]">
        <div className="grid grid-cols-[70%_30%] max-[1024px]:grid-cols-1">
          <div className="px-[10px]">
            <div className="flex flex-col gap-[20px]">
              <motion.h2
                variants={headingAnimation}
                initial="hidden"
                animate="visible"
                transition={{ duration: 1 }}
                className="m-0 font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
              >
                Engineering a cleaner tomorrow
              </motion.h2>

              <motion.h1
                variants={headingAnimation}
                initial="hidden"
                animate="visible"
                transition={{ duration: 1, delay: 0.1 }}
                className="m-0 font-[family-name:var(--font-bricolage)] text-[30px] leading-[30px] font-semibold text-white min-[768px]:max-[1024px]:text-[50px] min-[768px]:max-[1024px]:leading-[60px] min-[1025px]:text-[80px] min-[1025px]:leading-[80px]"
              >
                Future of Energy
                <br />
                &amp; Lighting.
                <br />
                <span className="text-[#FF8C00]">Bigger Vision.</span>
              </motion.h1>

              <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-[1.65] font-normal text-white">
                Smarter charging. Intelligent lighting. Sustainable energy. We
                engineer the technologies that power a greener, more connected
                world.
              </p>

              <div className="grid grid-cols-[22%_78%] max-[767px]:grid-cols-1 max-[767px]:gap-y-[10px] min-[768px]:max-[1024px]:grid-cols-[27%_37%]">
                <div>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center rounded-full border border-[#FF8C00] bg-[#FF8C00] py-[14px] pr-[45px] pl-[40px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal tracking-normal text-white capitalize transition-colors duration-300 hover:border-[#0A0B0D] hover:bg-[#0A0B0D]"
                  >
                    Click here →
                  </Link>
                </div>

                <div>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center rounded-full border border-white bg-transparent py-[14px] pr-[45px] pl-[40px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal tracking-normal text-white capitalize transition-colors duration-300 hover:bg-[#0A0B0D]"
                  >
                    Let's Build Together →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div aria-hidden="true" />
        </div>
      </div>

      <div className="relative z-10 bg-[#0A0B0D99]">
        <div className="mx-auto grid max-w-[1300px] grid-cols-2 items-center max-[767px]:grid-cols-1">
          <div className="px-[10px] py-[10px]">
            <p className="m-0 font-[family-name:var(--font-inter)] text-[10px] leading-normal font-semibold tracking-[3px] text-white uppercase [word-spacing:2px] max-[767px]:text-center">
              Designed in India. Built for a better tomorrow.
            </p>
          </div>

          <div className="px-[10px] py-[10px]">
            <div className="flex items-center justify-end gap-[19px] font-[family-name:var(--font-inter)] text-[10px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px] max-[767px]:flex-wrap max-[767px]:justify-center">
              <span>Energize</span>

              <span className="flex items-center gap-[19px]">
                <span className="h-[6px] w-[6px] rounded-full bg-[#FF8C00]" />
                Empower
              </span>

              <span className="flex items-center gap-[19px]">
                <span className="h-[6px] w-[6px] rounded-full bg-[#FF8C00]" />
                Enrich lives
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
