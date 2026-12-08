"use client";

const inputClass = `
  block w-full
  rounded-[2px]
  border border-[#0A0B0D36]
  bg-white
  p-[0.75em]
  font-[family-name:var(--font-inter)]
  text-[14px] font-normal
  capitalize leading-normal
  tracking-normal
  text-[#666666]
  transition-all duration-200
  focus:border-[#FF8C00]
  focus:outline-none
`;

const labelClass = `
  mb-[20px] block
  font-[family-name:var(--font-inter)]
  text-[13px] font-bold
  capitalize leading-normal
  text-[#0A0B0D]
`;

const options = [
  "OEM & ODM Manufacturing",
  "Research & Development",
  "Technology Platform",
  "EV Chargers",
  "General Enquiry",
  "Career Opportunity",
];

export default function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="w-full rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px]">
      <form onSubmit={handleSubmit}>
        <label className={labelClass}>
          <span className="block">Your Name*</span>

          <input
            type="text"
            name="text-908"
            placeholder="Full Name"
            maxLength={400}
            required
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          <span className="block">Your Email*</span>

          <input
            type="email"
            name="email-999"
            placeholder="test@gmail.com"
            maxLength={400}
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          <span className="block">Company*</span>

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            maxLength={400}
            required
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          <span className="block">I'm interested in*</span>

          <select
            name="select-552"
            defaultValue="Select"
            required
            className={inputClass}
          >
            <option value="Select">Select</option>

            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          <span className="block">Your Message</span>

          <textarea
            name="textarea-418"
            placeholder="Tell us about your project"
            maxLength={2000}
            className={` ${inputClass} h-[124px]`}
          />
        </label>

        <button
          type="submit"
          className="block w-full rounded-full border-0 bg-[#0A0B0D] px-[40px] py-[16px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-white uppercase transition-colors duration-300 [word-spacing:2px] hover:bg-[#FF8C00]"
        >
          Submit Enquiry
        </button>
      </form>
    </div>
  );
}
