"use client";

import { motion } from "framer-motion";

import FounderCard from "@/components/about-us/FounderCard";

import texture from "@/assets/about-us/peopleSection/bg_texture.webp";

const founders = [
  {
    name: "Kanhaiya Garg",
    designation: "Co-Founder",
  },
  {
    name: "Kanhaiya Garg",
    designation: "Co-Founder",
  },
  {
    name: "Kanhaiya Garg",
    designation: "Co-Founder",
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

export default function PeopleSection() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#0A0B0D] py-[80px] max-[767px]:py-[20px] min-[768px]:max-[1024px]:py-[50px]"
      style={{
        backgroundImage: `url(${texture.src})`,
      }}
    >
      <div className="absolute inset-0 -z-10 bg-[#0A0B0D]/[0.88]" />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-2">
          <div className="px-[10px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              People &amp; perspectives
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-white min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              Engineering is a team effort.
            </motion.h2>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
              Our founding team includes Kanhaiya Garg, Ishan Sharma and Puneet
              Singh. Their shared interest in clean technology shapes the
              company's collaborative product-development approach.
            </p>
          </div>

          <div aria-hidden="true" />
        </div>

        <div className="mt-3 grid grid-cols-1 min-[1025px]:grid-cols-3">
          {founders.map((founder, index) => (
            <div key={index} className="min-w-0">
              <FounderCard
                name={founder.name}
                designation={founder.designation}
              />
            </div>
          ))}
        </div>

        <div className="mt-[40px]">
          <div className="py-[2px]">
            <div className="w-full border-t border-[#FFFFFF38]" />
          </div>
        </div>

        <div className="mt-[40px] grid grid-cols-1 min-[1025px]:grid-cols-2">
          <div className="px-[10px]">
            <h3 className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#FF8C00]">
              Translate technical expertise into useful, energy-conscious
              products.
            </h3>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
              The SGT website features DLC, ENERGY STAR, ETL, FCC and UL marks.
              Applicable certifications and listings vary by product; confirm
              the certification documentation for the exact model and market
              before procurement.
            </p>
          </div>

          <div className="px-[10px]">
            <h3 className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#FF8C00]">
              One partner across the product journey.
            </h3>

            <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
              Bring the application to us. We can explore a collaboration that
              combines research, technology integration and manufacturing around
              your requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
