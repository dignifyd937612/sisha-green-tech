import Image from "next/image";

import founderImage from "@/assets/home/dummy_img.webp";

export default function FounderCard({ name, designation }) {
  return (
    <article className="m-[10px] rounded-[20px] border border-[#0A0B0D3D] bg-[#0A0B0D99] p-[20px] transition-colors duration-300 hover:border-[#FF8C00]">
      <figure className="mx-auto mb-[15px] w-[30%]">
        <Image
          src={founderImage}
          alt=""
          width={1080}
          height={1080}
          sizes="(max-width: 1024px) 30vw, 10vw"
          className="block h-auto w-full rounded-[100px] object-cover transition-transform duration-300"
        />
      </figure>

      <div className="w-full text-center">
        <h3 className="mb-[6px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#FF8C00]">
          {name}
        </h3>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-white">
          {designation}
        </p>
      </div>
    </article>
  );
}
