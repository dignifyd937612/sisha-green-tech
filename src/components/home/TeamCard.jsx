import Image from "next/image";

import founderImage from "@/assets/home/dummy_img.webp";

export default function TeamCard({ name, designation }) {
  return (
    <article className="m-[10px] rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px] transition-colors duration-300 hover:border-[#FF8C00]">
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
        <h3 className="m-0 mb-[6px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D]">
          {name}
        </h3>

        <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal text-[#0A0B0D99]">
          {designation}
        </p>
      </div>
    </article>
  );
}
