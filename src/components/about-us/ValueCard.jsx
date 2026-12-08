import { CircleDot } from "lucide-react";

export default function ValueCard({
  title,
  description,

  backgroundColor = "#FAFAFA",
  borderColor = "#0A0B0D3D",
  titleColor = "#0A0B0D",
  descriptionColor = "#0A0B0D99",
  iconColor = "#FF8C00",
}) {
  return (
    <article
      style={{
        backgroundColor,
        borderColor,
      }}
      className="m-[10px] rounded-[20px] border p-[20px] transition-colors duration-300 hover:!border-[#FF8C00]"
    >
      <div className="flex flex-col gap-[15px]">
        {/* Icon */}
        <div>
          <CircleDot size={28} strokeWidth={2} style={{ color: iconColor }} />
        </div>

        {/* Title */}
        <h3
          style={{ color: titleColor }}
          className="m-0 mb-[5px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]"
        >
          {title}
        </h3>

        {/* Description */}
        <p
          style={{ color: descriptionColor }}
          className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal"
        >
          {description}
        </p>
      </div>
    </article>
  );
}
