"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

import aboutImage from "@/assets/home/aboutsection/aboutus.webp";
const benefits = [
  "End-to-end expertise, from concept to manufacturing",
  "Customized solutions that put your requirements first",
  "Energy-efficient technology for a more sustainable world",
];

const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function AboutSection() {
  return (
    <section className="my-[20px] min-[768px]:max-[1024px]:my-[50px] min-[1025px]:my-[80px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-wrap items-stretch">
          <div className="w-full px-[10px] min-[1025px]:w-1/2">
            <Image
              src={aboutImage}
              alt=""
              width={1000}
              height={500}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="block h-[500px] w-full rounded-[20px] object-cover object-center max-[767px]:h-[247px]"
            />

            <div className="relative z-10 -mt-[76px] grid w-full grid-cols-2">
              <div className="min-w-0 px-[10px]">
                <div className="ml-[-9px] rounded-[20px] bg-[#0A0B0D] p-[20px] min-[1025px]:ml-[-42px]">
                  <h2 className="m-0 font-[family-name:var(--font-bricolage)] text-[18px] leading-[30px] font-medium text-[#FAFAFA]">
                    Designed with purpose.
                  </h2>

                  <p className="font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#FF8C00]">
                    Built for impact.
                  </p>
                </div>
              </div>

              <div aria-hidden="true" className="px-[10px]" />
            </div>
          </div>

          <div className="w-full px-[10px] min-[1025px]:w-1/2">
            <div className="flex h-full flex-col justify-center min-[1025px]:ml-[20px]">
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="mb-[20px] w-full font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
              >
                Get to know Sisha Green Tech
              </motion.div>

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-[20px] w-full"
              >
                <h2 className="m-0 font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]">
                  Powering a greener, smarter future.
                </h2>
              </motion.div>

              <div className="mb-[20px] w-full font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
                We are an Indian clean-tech company with a simple belief: better
                engineering can create a better tomorrow. We turn that belief
                into intelligent energy and lighting products.
              </div>

              <ul className="mb-[20px] flex w-full flex-col">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-[4px] py-[2.5px] first:pt-0 last:pb-0"
                  >
                    <span className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#FF8C00]">
                      <Check size={11} strokeWidth={3} className="text-white" />
                    </span>

                    <span className="font-[family-name:var(--font-inter)] text-[16px] pl-2 leading-normal font-normal text-[#0A0B0D]">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="w-full">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center rounded-full border border-[#FF8C00] bg-[#FF8C00] py-[14px] pr-[45px] pl-[40px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white capitalize transition-colors duration-300 hover:border-[#0A0B0D] hover:bg-[#0A0B0D]"
                >
                  Discover Our Story →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
