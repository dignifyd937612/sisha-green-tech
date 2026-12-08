"use client";

import { motion } from "framer-motion";

import MissionVisionCard from "@/components/about-us/MissionVisionCard";

const missionVisionData = [
  {
    label: "Our mission",
    title:
      "Translate technical expertise into useful, energy-conscious products.",
  },
  {
    label: "Our vision",
    title:
      "Support a greener, smarter future through connected clean technology.",
  },
];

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

export default function MissionVisionSection() {
  return (
    <section className="bg-[#FAFAFA] py-[80px] max-[767px]:py-[20px] min-[768px]:max-[1024px]:py-[50px]">
      <div className="mx-auto max-w-[1300px]">
        {/* ==========================
            SECTION INTRODUCTION
        ========================== */}

        <div className="grid grid-cols-1 min-[1025px]:grid-cols-[80%_20%]">
          <div className="px-[10px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              What drives us
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              A mission grounded in meaningful engineering.
            </motion.h2>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              We aim to make intelligent energy technology more practical
              through application-led product development and collaboration. Our
              vision brings cleaner mobility, efficient lighting and connected
              energy into a more integrated future.
            </p>
          </div>

          <div aria-hidden="true" />
        </div>

        {/* ==========================
            MISSION & VISION CARDS
        ========================== */}

        <div className="mt-[20px] grid grid-cols-1 min-[1025px]:grid-cols-2">
          {missionVisionData.map((item) => (
            <div key={item.label} className="min-w-0">
              <MissionVisionCard label={item.label} title={item.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
