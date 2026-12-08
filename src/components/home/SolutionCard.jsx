import Image from "next/image";
import Link from "next/link";

import solutionImage from "@/assets/home/dummy_img.webp";

export default function SolutionCard({ title, description }) {
  return (
    <article className="m-[10px] overflow-hidden rounded-[20px] border border-[#0A0B0D3D] bg-white transition-colors duration-300 hover:border-[#FF8C00]">
      <Image
        src={solutionImage}
        alt=""
        width={1080}
        height={1080}
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="block h-[250px] w-full rounded-t-[20px] object-cover object-center"
      />

      <div>
        <h3 className="mx-[30px] mt-5 mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
          {title}
        </h3>

        <p className="mx-[30px] mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {description}
        </p>

        <div className="mx-[30px] mb-[30px]">
          <Link
            href="#"
            className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#0A0B0D] capitalize transition-colors duration-300 hover:text-[#FF8C00]"
          >
            Discover more →
          </Link>
        </div>
      </div>
    </article>
  );
}
