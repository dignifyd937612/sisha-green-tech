import { Mail, Phone, MapPin } from "lucide-react";

const icons = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};

export default function ContactInfoItem({
  type,
  title,
  description,
  className = "",
}) {
  const Icon = icons[type];

  return (
    <article
      className={`w-full rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px] ${className} `}
    >
      <div className="flex items-center gap-[15px]">
        <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] bg-[#FF8C00] text-white">
          <Icon size={24} strokeWidth={1.8} />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="mb-[5px] font-[family-name:var(--font-bricolage)] text-[20px] leading-[25px] font-medium text-[#0A0B0D] max-[767px]:text-[20px] max-[767px]:leading-[20px] min-[768px]:max-[1024px]:text-[25px] min-[768px]:max-[1024px]:leading-[25px]">
            {title}
          </h3>

          <p className="m-0 font-[family-name:var(--font-inter)] text-[16px] leading-normal font-normal break-words text-[#0A0B0D99]">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
