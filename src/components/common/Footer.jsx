import Image from "next/image";
import Link from "next/link";

import { Mail, MessageCircle } from "lucide-react";

import ContactCTASection from "@/sections/common/ContactCTASection";

const solutionLinks = [
  { label: "Our Solutions", href: "/our-solutions/" },
  {
    label: "OEM & ODM Manufacturing",
    href: "/oem-odm-manufacturing/",
  },
  { label: "R&D Capabilities", href: "/rd-capabilities/" },
  {
    label: "Technology Platform",
    href: "/technology-platform/",
  },
  { label: "EV Chargers", href: "/ev-chargers/" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us/" },
  { label: "Contact Us", href: "/contact-us/" },
];

const contactItems = [
  {
    label: "info@sishagt.com",
    icon: Mail,
  },
  {
    label: "Chat on WhatsApp · +91 120 410 9141",
    icon: MessageCircle,
  },
  {
    label: "Sisha Green Tech on LinkedIn",
    icon: Mail,
  },
];

const footerHeadingClass = `
  mb-[20px]
  font-[family-name:var(--font-inter)]
  text-[13px]
  font-semibold
  uppercase
  leading-normal
  tracking-[3px]
  [word-spacing:2px]
  text-[#FAFAFA]
`;

const footerLinkClass = `
  font-[family-name:var(--font-inter)]
  text-[14px]
  font-normal
  leading-normal
  text-[#FAFAFA]
  transition-colors duration-300
  hover:text-[#FF8C00]
`;

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0A0B0D]">
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: "url('/download.webp')",
          backgroundSize: "35% auto",
        }}
      />

      <div className="absolute inset-0 -z-10 bg-[#0A0B0D]/[0.88]" />

      <div className="relative z-10 py-[80px] max-[767px]:py-[20px] min-[768px]:max-[1024px]:py-[50px]">
        <ContactCTASection />

        <div className="mx-auto mt-[50px] grid max-w-[1300px] grid-cols-1 items-start max-[767px]:mt-[10px] min-[768px]:max-[1024px]:mt-0 min-[768px]:max-[1024px]:grid-cols-3 min-[1025px]:grid-cols-[30%_23.3%_23.4%_23.3%]">
          <div className="px-[10px] min-[768px]:col-span-3 min-[1025px]:col-span-1">
            <Link href="/" className="mb-[20px] block w-[250px] max-w-full">
              <Image
                src="/sisha-green-white-logo.webp"
                alt="Sisha Green Tech"
                width={2170}
                height={725}
                sizes="250px"
                className="block h-auto w-full"
              />
            </Link>

            <p className="mb-[20px] font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-white">
              Sisha Green Tech engineers EV chargers, intelligent lighting,
              sensors and energy products with OEM and ODM customization.
              Energize · Empower · Enrich lives.
            </p>

            <ul className="flex flex-col gap-0">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-[8px] font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-[#FAFAFA]"
                  >
                    <Icon
                      size={15}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#FF8C00]"
                    />

                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="px-[10px]">
            <h3 className={footerHeadingClass}>Solutions</h3>

            <ul className="flex flex-col gap-[11px]">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-[10px]">
            <h3 className={footerHeadingClass}>Company</h3>

            <ul className="flex flex-col gap-[11px]">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-[10px]">
            <h3 className={footerHeadingClass}>Start a project</h3>

            <div className="font-[family-name:var(--font-inter)] text-[14px] leading-normal font-normal text-white">
              <p className="m-0">
                Have a clean-tech idea? Tell us what you're building. Let's Talk
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-[30px] max-w-[1300px] px-[10px] py-[2px] min-[768px]:max-[1024px]:mt-0">
          <div className="border-t border-[#FFFFFF38]" />
        </div>

        <div className="mx-auto mt-[30px] max-w-[1300px] px-[10px] max-[767px]:mt-[10px] min-[768px]:max-[1024px]:mt-0">
          <p className="m-0 text-center font-[family-name:var(--font-inter)] text-[13px] leading-normal font-normal text-white">
            Copyright © 2026 <span className="text-[#FF8C00]">Sishagt.</span>{" "}
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
