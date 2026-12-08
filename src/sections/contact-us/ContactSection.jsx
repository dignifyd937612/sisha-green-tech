"use client";

import { motion } from "framer-motion";

import ContactInfoItem from "@/components/contact-us/ContactInfoItem";
import ContactForm from "@/components/contact-us/ContactForm";
import { useForm } from "react-hook-form";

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

export default function ContactSection() {
  return (
    <section className="bg-[#FAFAFA] py-[80px] max-[767px]:py-[20px] min-[768px]:max-[1024px]:py-[50px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-2">
          <div className="flex flex-col justify-center px-[10px] min-[1025px]:pr-[30px]">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
            >
              Get in touch
            </motion.p>

            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[25px] leading-[25px] font-semibold text-[#0A0B0D] min-[768px]:max-[1024px]:text-[40px] min-[768px]:max-[1024px]:leading-[40px] min-[1025px]:text-[60px] min-[1025px]:leading-[60px]"
            >
              Talk to the SGT team.
            </motion.h2>

            <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              Share your application, technical requirements and expected
              volumes. The team can then review your project and recommend next
              steps.
            </p>

            <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
              SGT’s story describes a progression from smart LED lighting toward
              broader connected infrastructure — including EV charging, smart
              controls and integrated energy management.
            </p>

            <div className="mt-[0px] w-full">
              <ContactInfoItem
                type="email"
                title="Email US"
                description="info@test.com"
              />

              <ContactInfoItem
                type="phone"
                title="Phone"
                description="+91 9988774455"
                className="my-[10px]"
              />

              <ContactInfoItem
                type="location"
                title="Location"
                description="1st Cross, Rammurthy nagar, Bangalore - 560016"
              />
            </div>
          </div>

          <div className="px-[10px]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
