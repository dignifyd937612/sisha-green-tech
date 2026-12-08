"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import applicationImage from "@/assets/home/aboutsection/aboutus.webp";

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

function ApplicationDetail({ title, description, marginTop = 10 }) {
  return (
    <div
      style={{ marginTop }}
      className="border-l-2 border-[#FF8C00] py-0 pr-[10px] pl-[10px]"
    >
      <h3 className="m-0 mb-[10px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]">
        {title}
      </h3>

      <p className="m-0 mt-[15px] font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-[#0A0B0D99]">
        {description}
      </p>
    </div>
  );
}

export default function ChargingApplicationSection({
  eyebrow,
  title,
  description,
  imagePosition = "left",
  specifications = [],
  details = [],
  ctaText = "Discuss Your Requirements →",
  ctaHref = "/contact-us/",
  ctaMarginTop = 0,
}) {
  const imageOrder =
    imagePosition === "right"
      ? "order-1 min-[1025px]:order-2"
      : "order-1 min-[1025px]:order-1";

  const contentOrder =
    imagePosition === "right"
      ? "order-2 min-[1025px]:order-1"
      : "order-2 min-[1025px]:order-2";

  const contentMargin =
    imagePosition === "right"
      ? "min-[1025px]:mr-[20px]"
      : "min-[1025px]:ml-[20px]";

  return (
    <div className="grid grid-cols-1 items-center min-[1025px]:grid-cols-2">
      <div className={`min-w-0 px-[10px] ${imageOrder} `}>
        <Image
          src={applicationImage}
          alt=""
          width={1080}
          height={1080}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="block h-[500px] w-full rounded-[20px] object-cover object-center max-[767px]:h-[247px]"
        />
      </div>

      <div
        className={`flex min-w-0 flex-col justify-center px-[10px] ${contentOrder} ${contentMargin} `}
      >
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

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {description}
        </p>

        {specifications.length > 0 && (
          <div className="mt-[20px] grid grid-cols-3 min-[768px]:grid-cols-[15%_15%_69.664%]">
            {specifications.map((spec) => (
              <div key={spec} className="min-w-0">
                <span className="inline-flex items-center justify-center rounded-full border border-[#FF8C00] bg-[#FF8C001F] px-[20px] py-[10px] font-[family-name:var(--font-inter)] text-[12px] leading-[15px] font-semibold whitespace-nowrap text-[#FF8C00]">
                  {spec}
                </span>
              </div>
            ))}
          </div>
        )}

        {details.length > 0 && (
          <div className="flex w-full flex-col">
            {details.map((detail) => (
              <ApplicationDetail
                key={detail.title}
                title={detail.title}
                description={detail.description}
                marginTop={detail.marginTop ?? 10}
              />
            ))}
          </div>
        )}

        <div style={{ marginTop: ctaMarginTop }}>
          <Link
            href={ctaHref}
            className="mt-5 inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </div>
  );
}
