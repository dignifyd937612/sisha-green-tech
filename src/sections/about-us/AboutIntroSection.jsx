"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import aboutImage from "@/assets/home/aboutsection/aboutus.webp";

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

export default function AboutIntroSection() {
  return (
    <section className="my-[80px] max-[1024px]:my-[50px] max-[767px]:my-[20px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 items-center min-[1025px]:grid-cols-2">
          <div className="flex flex-col justify-center px-[10px] min-[1025px]:mr-[20px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              Get to know Sisha Green Tech
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              From smart products to smarter possibilities.
            </motion.h2>

            <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              Sisha Green Tech develops technology for EV charging, intelligent
              lighting, sensors and energy applications. Our approach combines
              manufacturing, research and a connected platform vision to help
              customers develop purposeful clean-tech products.
            </p>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              SGT’s story describes a progression from smart LED lighting toward
              broader connected infrastructure — including EV charging, smart
              controls and integrated energy management.
            </p>
          </div>

          <div className="px-[10px]">
            <Image
              src={aboutImage}
              alt=""
              width={1000}
              height={500}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="block h-[500px] w-full rounded-[20px] object-cover object-center max-[767px]:h-[247px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
