"use client";

import { motion } from "framer-motion";

import TeamCard from "@/components/home/TeamCard";

const teamMembers = [
  {
    name: "Kanhaiya Garg",
    designation: "Co-Founder",
  },
  {
    name: "Ishan Sharma",
    designation: "Co-Founder",
  },
  {
    name: "Puneet Singh",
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

export default function TeamSection() {
  return (
    <section className="mt-[20px] mb-0 min-[768px]:max-[1024px]:mt-[50px] min-[1025px]:mt-[80px] min-[1025px]:mb-[20px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="px-[10px]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
          >
            People behind the purpose
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
          >
            Meet the minds moving us forward.
          </motion.h2>

          <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
            A founding team united by a passion for technology and a cleaner
            future.
          </p>
        </div>

        <div className="mt-[20px] grid grid-cols-1 min-[1025px]:grid-cols-3">
          {teamMembers.map((member) => (
            <div key={member.name} className="min-w-0">
              <TeamCard name={member.name} designation={member.designation} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
