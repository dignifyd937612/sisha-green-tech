"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const solutionLinks = [
  { label: "Our Solutions", href: "/our-solutions/" },
  { label: "OEM & ODM Manufacturing", href: "/oem-odm-manufacturing/" },
  { label: "R&D Capabilities", href: "/rd-capabilities/" },
  { label: "Technology Platform", href: "/technology-platform/" },
  { label: "EV Chargers", href: "/ev-chargers/" },
];

const navLinkClass =
  "inline-flex items-center px-[15px] py-[15px] font-[family-name:var(--font-inter)] text-[16px] font-normal capitalize leading-normal text-white transition-colors duration-200 hover:text-[#FF8C00]";

const activeNavClass = "!text-[#FF8C00] hover:!text-white";

const mobileLinkClass =
  "border-b border-[#E5E5E5] py-[15px] font-[family-name:var(--font-inter)] text-[15px] transition-colors duration-200 hover:text-[#FF8C00]";

const submenuLinkClass =
  "block px-[35px] py-[8px] font-[family-name:var(--font-inter)] text-[14px] transition-colors duration-200 hover:text-[#FF8C00]";

const normalizePath = (path) => path.replace(/\/+$/, "") || "/";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const currentPath = normalizePath(pathname);

  const isPathActive = (href) => {
    const normalizedHref = normalizePath(href);

    return (
      currentPath === normalizedHref ||
      (normalizedHref !== "/" && currentPath.startsWith(`${normalizedHref}/`))
    );
  };

  const isSolutionsActive = solutionLinks.some((item) =>
    isPathActive(item.href),
  );

  const [solutionOpen, setSolutionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionOpen, setMobileSolutionOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileSolutionOpen(false);
  };

  return (
    <header className="relative z-[99] mt-8 w-full bg-transparent text-white">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-2 items-center min-[768px]:grid-cols-[25%_50%_25%] min-[1025px]:grid-cols-[20%_59.333%_20%]">
        <div className="flex items-center px-[10px] max-[1024px]:self-start">
          <Link href="/" className="block w-[200px] max-w-full">
            <Image
              src="/sisha-green-white-logo.webp"
              alt="Sisha Green Tech"
              width={2048}
              height={684}
              priority
              className="block h-auto w-full"
            />
          </Link>
        </div>

        <div className="flex items-center justify-end px-[10px] min-[768px]:justify-center">
          <nav className="hidden items-center min-[768px]:flex">
            <Link
              href="/"
              aria-current={isPathActive("/") ? "page" : undefined}
              className={`${navLinkClass} ${isPathActive("/") ? activeNavClass : ""}`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setSolutionOpen(true)}
              onMouseLeave={() => setSolutionOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSolutionOpen((prev) => !prev)}
                aria-expanded={solutionOpen}
                aria-haspopup="true"
                aria-current={isSolutionsActive ? "page" : undefined}
                className={`flex items-center gap-2 px-[15px] py-[15px] font-[family-name:var(--font-inter)] text-base text-white transition-colors duration-200 hover:text-[#FF8C00] ${isSolutionsActive ? activeNavClass : ""}`}
              >
                Solutions
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${solutionOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {solutionOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-[290px] overflow-hidden rounded-md bg-white py-2 text-[#0A0B0D] shadow-xl"
                  >
                    {solutionLinks.map((item) => {
                      const active = isPathActive(item.href);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSolutionOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`block border-b border-gray-100 px-5 py-3 font-[family-name:var(--font-inter)] text-sm transition-colors last:border-0 hover:bg-gray-50 hover:text-[#FF8C00] ${active ? "bg-gray-50 text-[#FF8C00]" : "text-[#0A0B0D]"}`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about-us/"
              aria-current={isPathActive("/about-us/") ? "page" : undefined}
              className={`${navLinkClass} ${isPathActive("/about-us/") ? activeNavClass : ""}`}
            >
              About Us
            </Link>

            <Link
              href="/contact-us/"
              aria-current={isPathActive("/contact-us/") ? "page" : undefined}
              className={`${navLinkClass} ${isPathActive("/contact-us/") ? activeNavClass : ""}`}
            >
              Contact Us
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center text-[#FF8C00] min-[768px]:hidden"
          >
            {mobileOpen ? (
              <X size={25} strokeWidth={1.8} />
            ) : (
              <Menu size={25} strokeWidth={1.8} />
            )}
          </button>
        </div>

        <div className="hidden items-center justify-end px-[10px] min-[768px]:flex">
          <Link
            href="/contact-us/"
            className="inline-flex items-center justify-center rounded-full border border-[#0A0B0D] bg-[#0A0B0D] px-[30px] py-[14px] font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[3px] text-white uppercase transition-colors duration-300 [word-spacing:2px] hover:border-[#FF8C00] hover:bg-[#FF8C00]"
          >
            Let's Talk →
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 z-50 w-full bg-white text-[#0A0B0D] min-[768px]:hidden"
          >
            <nav className="flex flex-col px-[20px]">
              <Link
                href="/"
                onClick={closeMobileMenu}
                aria-current={isPathActive("/") ? "page" : undefined}
                className={`${mobileLinkClass} ${isPathActive("/") ? "text-[#FF8C00]" : ""}`}
              >
                Home
              </Link>

              <div className="border-b border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => setMobileSolutionOpen((prev) => !prev)}
                  aria-expanded={mobileSolutionOpen}
                  className={`flex w-full items-center justify-between py-[15px] font-[family-name:var(--font-inter)] text-[15px] transition-colors duration-200 hover:text-[#FF8C00] ${isSolutionsActive ? "text-[#FF8C00]" : ""}`}
                >
                  Solutions
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${mobileSolutionOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {mobileSolutionOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col overflow-hidden pb-[8px]"
                    >
                      {solutionLinks.map((item) => {
                        const active = isPathActive(item.href);

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeMobileMenu}
                            aria-current={active ? "page" : undefined}
                            className={`${submenuLinkClass} ${active ? "text-[#FF8C00]" : "text-[#0A0B0D]"}`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/about-us/"
                onClick={closeMobileMenu}
                aria-current={isPathActive("/about-us/") ? "page" : undefined}
                className={`${mobileLinkClass} ${isPathActive("/about-us/") ? "text-[#FF8C00]" : ""}`}
              >
                About Us
              </Link>

              <Link
                href="/contact-us/"
                onClick={closeMobileMenu}
                aria-current={isPathActive("/contact-us/") ? "page" : undefined}
                className={`py-[15px] font-[family-name:var(--font-inter)] text-[15px] transition-colors duration-200 hover:text-[#FF8C00] ${isPathActive("/contact-us/") ? "text-[#FF8C00]" : ""}`}
              >
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
