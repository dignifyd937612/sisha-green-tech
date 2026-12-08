import Image from "next/image";
import Link from "next/link";

import insightImage from "@/assets/home/dummy_img.webp";

export default function InsightCard({ title, description }) {
  return (
    <article className="m-[10px] overflow-hidden rounded-[20px] border border-[#0A0B0D3D] bg-white transition-colors duration-300 hover:border-[#FF8C00]">
      <div className="w-full overflow-hidden">
        <Image
          src={insightImage}
          alt=""
          width={1000}
          height={250}
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="block h-[250px] w-[1000px] max-w-full rounded-t-[20px] object-cover object-center"
        />
      </div>

      <div>
        <h3 className=" mt-5 mx-[30px] mb-[20px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
          {title}
        </h3>

        <p className="mx-[30px] mb-[20px] font-[family-name:var(--font-inter)] text-[16px] leading-[1.65] font-normal text-[#0A0B0D99]">
          {description}
        </p>

        <div className="mx-[30px] mb-[30px]">
          <Link
            href="#"
            className="inline-block font-[family-name:var(--font-inter)] text-[14px] leading-normal font-semibold text-[#FF8C00] capitalize transition-colors duration-300 hover:text-[#0A0B0D]"
          >
            Read the story →
          </Link>
        </div>
      </div>
    </article>
  );
}
