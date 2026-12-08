"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import solutionImage from "@/assets/home/aboutsection/aboutus.webp";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

function SubFeatureCard({ label, description }) {
  return (
    <div className="w-full">
      <div className="mr-[10px] rounded-[20px] border border-[#0A0B0D3D] bg-white p-[10px] max-[767px]:mt-[10px] max-[767px]:mr-0">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-[10px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
        >
          {label}
        </motion.p>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function SolutionFeatureSection({
  eyebrow,
  title,
  description,
  imagePosition = "left",
  contentMargin = "left",
  linkText,
  linkHref,
  subFeatures = [],
  buttonMarginTop = false,
}) {
  const imageOrder =
    imagePosition === "left"
      ? "order-1 min-[1025px]:order-1"
      : "order-1 min-[1025px]:order-2";

  const contentOrder =
    imagePosition === "left"
      ? "order-2 min-[1025px]:order-2"
      : "order-2 min-[1025px]:order-1";

  const contentMarginClass =
    contentMargin === "left"
      ? "min-[1025px]:ml-[20px]"
      : "min-[1025px]:mr-[20px]";

  return (
    <div className="grid grid-cols-1 items-center min-[1025px]:grid-cols-2">
      {/* IMAGE COLUMN */}
      <div className={`min-w-0 px-[10px] ${imageOrder} `}>
        <Image
          src={solutionImage}
          alt=""
          width={1080}
          height={1080}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="block h-[500px] w-full rounded-[20px] object-cover object-center max-[767px]:h-[247px]"
        />
      </div>

      {/* CONTENT COLUMN */}
      <div
        className={`flex min-w-0 flex-col justify-center px-[10px] ${contentOrder} ${contentMarginClass} `}
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-[20px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-[#FF8C00] uppercase [word-spacing:2px]"
        >
          {eyebrow}
        </motion.p>

        {/* Main Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="m-0 mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[20px] font-medium text-[#0A0B0D] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px] min-[1025px]:text-[30px] min-[1025px]:leading-[30px]"
        >
          {title}
        </motion.h2>

        {/* Description */}
        <p className="m-0 mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {description}
        </p>

        {/* Optional OEM / ODM Information Cards */}
        {subFeatures.length > 0 && (
          <div className="grid grid-cols-2 max-[1024px]:grid-cols-1">
            {subFeatures.map((feature) => (
              <SubFeatureCard
                key={feature.label}
                label={feature.label}
                description={feature.description}
              />
            ))}
          </div>
        )}

        {/* Original Text Button */}
        <div className={buttonMarginTop ? "mt-[20px]" : ""}>
          <Link
            href={linkHref}
            className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
          >
            {linkText}
          </Link>
        </div>
      </div>
    </div>
  );
}
