"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessagesCircle } from "lucide-react";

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

export default function ContactCTASection() {
  return (
    <section className="mx-auto max-w-[1300px]">
      <div className="px-[10px]">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
        >
          The SGT difference
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#FAFAFA] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
        >
          Let's build something that
          <br />
          <span className="text-[#FF8C00]">makes a difference.</span>
        </motion.h2>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
          Your next clean-tech idea deserves the right engineering partner.
        </p>

        <div className="mt-[20px] grid grid-cols-1 min-[768px]:max-[1024px]:grid-cols-[27%_50%] min-[1025px]:grid-cols-[15%_85%]">
          <div className="w-full">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center rounded-full border border-[#FF8C00] bg-[#FF8C00] py-[14px] pr-[45px] pl-[40px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white capitalize transition-colors duration-300 hover:border-[#0A0B0D] hover:bg-[#0A0B0D]"
            >
              Let's Talk →
            </Link>
          </div>

          <div className="w-full">
            <Link
              href="https://web.whatsapp.com/login/?next=%2Fsend&phone=--sanitized--&text"
              className="inline-flex items-center justify-center gap-[8px] rounded-full border border-white bg-transparent py-[14px] pr-[45px] pl-[40px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white capitalize transition-colors duration-300 hover:border-[#FF8C00] hover:text-[#FF8C00]"
            >
              <MessagesCircle size={17} strokeWidth={1.8} />
              Chat on WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
