"use client";

import { motion } from "framer-motion";

import TestimonialCard from "@/components/home/TestimonialCard";

const testimonials = [
  {
    testimonial:
      "“Working with Sisha Green Tech has been a game changer for our sustainability goals. Their energy-efficient systems have significantly reduced our operational costs.”",

    name: "Nisha Verma",

    designation: "Director of Operations, EcoBuild",
  },
  {
    testimonial:
      "“Sisha Green Tech helped us modernize our facility with smart LED lighting and EV charging solutions. The quality, service, and support exceeded expectations!”",

    name: "Hema Mehra",

    designation: "Facility Manager, GreenLine Warehousing",
  },
  {
    testimonial:
      "“We needed a reliable OEM partner for custom LED sensor integration, and Sisha Green Tech delivered flawlessly. Their engineering team is top-notch!”",

    name: "Aditya Roy",

    designation: "Product Development Lead, Lumatech Solutions",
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

export default function TestimonialsSection() {
  return (
    <section className="mt-10 mb-[80px] max-[767px]:mb-[20px] min-[768px]:max-[1024px]:mt-[30px] min-[768px]:max-[1024px]:mb-[50px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-5 px-[10px]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
          >
            Partners in progress
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="m-0 font-[family-name:var(--font-bricolage)] text-[20px] leading-[20px] font-medium text-[#0A0B0D] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px] min-[1025px]:text-[30px] min-[1025px]:leading-[30px]"
          >
            Trust earned. Impact shared.
          </motion.h2>
        </div>

        <div className="flex flex-wrap px-[10px]">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="my-[5px] w-full px-[5px] min-[1025px]:w-1/3"
            >
              <TestimonialCard
                testimonial={item.testimonial}
                name={item.name}
                designation={item.designation}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
