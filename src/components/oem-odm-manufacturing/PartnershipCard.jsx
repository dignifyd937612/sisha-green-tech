"use client";

import { motion } from "framer-motion";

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

export default function PartnershipCard({
  label,
  title,
  description,
  className = "",
}) {
  return (
    <article
      className={`rounded-[20px] border border-[#0A0B0D3D] bg-[#FAFAFA] p-[30px] ${className} `}
    >
      {/* OEM / ODM Label */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
      >
        {label}
      </motion.p>

      {/* Card Heading */}
      <motion.h3
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]"
      >
        {title}
      </motion.h3>

      {/* Description */}
      <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
        {description}
      </p>
    </article>
  );
}
