"use client";

import { motion } from "framer-motion";

export default function MissionVisionCard({ label, title }) {
  return (
    <article className="m-[10px] rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px]">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
      >
        {label}
      </motion.p>

      <h3 className="m-0 font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
        {title}
      </h3>
    </article>
  );
}
