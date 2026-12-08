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

export default function ConnectedApproachSection({
  badgeText = "One connected approach",
  headingText = "More than products. A complete partnership.",
  descriptionText = "SGT brings OEM and ODM manufacturing, research and development, and connected technology platforms together. Our work spans energy products from the first technical brief through product engineering and manufacturing.",
}) {
  return (
    <section className="my-[80px] max-[1024px]:my-[50px] max-[767px]:my-[20px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="w-full px-[10px]">
          <div className="min-[1025px]:mr-[20px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              {badgeText}
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              {headingText}
            </motion.h2>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              {descriptionText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
