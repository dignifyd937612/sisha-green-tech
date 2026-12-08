"use client";

import { motion } from "framer-motion";

import EVChargerPlatformCard from "@/components/ev-chargers/EVChargerPlatformCard";

import chargerPlatformData from "@/data/ev-chargers/chargerPlatformData";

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

export default function ChargerPlatformsSection() {
  return (
    <section className="bg-[#FAFAFA] py-[80px] max-[767px]:py-[20px] min-[768px]:max-[1024px]:py-[50px]">
      <div className="mx-auto max-w-[1300px]">
        {/* Section Introduction */}
        <div className="px-[10px]">
          <div className="min-[1025px]:mr-[20px]">
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              {chargerPlatformData.badgeText}
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              {chargerPlatformData.headingText}
            </motion.h2>

            {/* Description */}
            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              {chargerPlatformData.descriptionText}
            </p>
          </div>
        </div>

        {/* Three Charger Cards */}
        <div className="mt-[20px] grid grid-cols-1 items-stretch min-[1025px]:grid-cols-3">
          {chargerPlatformData.cards.map((card) => (
            <div key={card.id} className="min-w-0">
              <EVChargerPlatformCard
                title={card.title}
                description={card.description}
                specificationRows={card.specificationRows}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
