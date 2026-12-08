import ChargingApplicationSection from "@/components/oem-odm-manufacturing/ChargingApplicationSection";

import chargingApplications from "@/data/oem-odm-manufacturing/chargingApplications";

export default function ApplicationsSection({ data = chargingApplications }) {
  return (
    <section className="bg-[#FAFAFA] py-[80px] max-[1024px]:py-[50px] max-[767px]:py-[20px]">
      <div className="mx-auto max-w-[1300px]">
        {data.map((application, index) => (
          <div
            key={application.id}
            className={`w-full ${index > 0 ? "mt-[60px] max-[1024px]:mt-[10px]" : ""} `}
          >
            <ChargingApplicationSection {...application} />
          </div>
        ))}
      </div>
    </section>
  );
}
