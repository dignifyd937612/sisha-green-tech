"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import heroBackground from "@/assets/home/bg_img.webp";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function CommonHeroSection({
  badgeText,
  primaryHeadingText,
  secondaryHeadingText,
  descriptionText,
}) {
  return (
    <section className="relative isolate -mt-[131px] overflow-hidden bg-[#0A0B0D] text-white">
      <div className="absolute inset-0 -z-30">
        <Image
          src={heroBackground}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 -z-20 bg-[#0A0B0D99]" />

      <div className="absolute inset-0 -z-10 bg-[#0A0B0DB5]" />

      <div className="mx-auto max-w-[1300px] px-[10px] pt-[250px] pb-[150px] max-[1024px]:pt-[200px] max-[1024px]:pb-[100px] max-[767px]:pt-[150px] max-[767px]:pb-[50px]">
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-[70%_30%]">
          <div className="px-[10px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              {badgeText}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, delay: 0.15 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-white min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              {primaryHeadingText}
              <br />
              <span className="text-[#FF8C00]">{secondaryHeadingText}</span>
            </motion.h1>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
              {descriptionText}
            </p>
          </div>

          <div aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
