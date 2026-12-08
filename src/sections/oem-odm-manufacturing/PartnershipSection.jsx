"use client";

import { motion } from "framer-motion";

import PartnershipCard from "@/components/oem-odm-manufacturing/PartnershipCard";

import partnershipData from "@/data/oem-odm-manufacturing/partnershipData";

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

export default function PartnershipSection() {
  return (
    <section className="my-[80px] max-[1024px]:my-[50px] max-[767px]:my-[20px]">
      <div className="mx-auto max-w-[1300px]">
        {/* =================================
            SECTION INTRODUCTION
        ================================= */}

        <div className="px-[10px]">
          {/* Original Heading Column */}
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
              {partnershipData.badgeText}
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
              {partnershipData.headingText}
            </motion.h2>

            {/* Description */}
            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              {partnershipData.descriptionText}
            </p>
          </div>
        </div>

        {/* =================================
            OEM / ODM CARDS
        ================================= */}

        <div className="mt-[20px] grid grid-cols-1 min-[1025px]:grid-cols-2">
          {partnershipData.cards.map((card) => (
            <div key={card.variant} className="min-w-0">
              <PartnershipCard
                label={card.label}
                title={card.title}
                description={card.description}
                className={
                  card.variant === "oem"
                    ? `mr-[10px] max-[1024px]:mr-0 max-[767px]:mt-[10px]`
                    : `mr-[10px] max-[1024px]:mt-[10px] max-[1024px]:mr-0`
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
