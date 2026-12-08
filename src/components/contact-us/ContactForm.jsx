"use client";

import { sendApiRequest } from "@/helpers/sendApiRequest";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";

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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const BASE_URL = process.env.NEXT_PUBLIC_URL;
  const submitEnquiry = async (data) => {
    console.log("Form Data:", data);

    const response = await sendApiRequest({
      api_url: `${BASE_URL}/contact`,
      method: "POST",
      data,
    });

    console.log("API Response:", response);

    if (response.success) {
      toast.success("Enquiry submitted successfully!");
      reset();
    } else {
      toast.error(response.message);
      reset();
    }
  };
  return (
    <div className="w-full rounded-[20px] border border-[#0A0B0D3D] bg-white p-[20px]">
      <form onSubmit={handleSubmit(submitEnquiry)}>
        <label className={labelClass}>
          <span className="block">Your Name*</span>

          <input
            type="text"
            placeholder="Full Name"
            maxLength={400}
            className={inputClass}
            {...register("name", {
              required: "Name is required",
            })}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </label>

        <label className={labelClass}>
          <span className="block">Your Email*</span>

          <input
            type="email"
            placeholder="test@gmail.com"
            className={inputClass}
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </label>

        <label className={labelClass}>
          <span className="block">Phone*</span>

          <input
            type="number"
            inputMode="numeric"
            placeholder="Phone number"
            className={inputClass}
            {...register("phone", {
              required: "Phone number is required",
            })}
          />

          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </label>

        <label className={labelClass}>
          <span className="block">I'm interested in*</span>

          <select
            defaultValue=""
            className={inputClass}
            {...register("enquiryType", {
              required: "Enquiry type is required",
            })}
          >
            <option value="" disabled>
              Select
            </option>

            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p className="text-red-500 text-sm mt-1">
              {errors.enquiryType.message}
            </p>
          )}
        </label>

        <label className={labelClass}>
          <span className="block">Your Message</span>

          <textarea
            name="textarea-418"
            placeholder="Tell us about your project"
            maxLength={2000}
            className={`${inputClass} h-[124px]`}
            {...register("message", {})}
          />
        </label>

        <button
          type="submit"
          className="block w-full rounded-full border-0 bg-[#0A0B0D] px-[40px] py-[16px] font-[family-name:var(--font-inter)] text-[13px] leading-normal font-semibold tracking-[3px] text-white uppercase transition-colors duration-300 [word-spacing:2px] hover:bg-[#FF8C00]"
        >
          Submit Enquiry
        </button>
      </form>
      <Toaster />
    </div>
  );
}
