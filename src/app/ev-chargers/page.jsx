import { innovationValues } from "@/data/ev-chargers/innovation";
import { technologies } from "@/data/rd-capabilities/technologies";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import ChargerPlatformsSection from "@/sections/ev-chargers/ChargerPlatformsSection";
import VehicleIntegrationSection from "@/sections/ev-chargers/VehicleIntegrationSection";
import CertificationsSection from "@/sections/home/CertificationsSection";
import FAQSection from "@/sections/home/FAQSection";
import ProcessSection from "@/sections/home/ProcessSection";
import ConnectedApproachSection from "@/sections/our-solutions/ConnectedApproachSection";

const EvChargersPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"EV Chargers"}
        primaryHeadingText={"EV charging."}
        secondaryHeadingText={"Built for your platform."}
        descriptionText={
          "Application-focused charger platforms for two-wheelers, three-wheelers and the next generation of electric mobility."
        }
      />
      <ConnectedApproachSection
        badgeText="Start with your battery"
        headingText="The right charger starts with the right questions."
        descriptionText="Battery voltage, capacity, maximum charging current, target charging duration and communication requirements all influence charger selection. SGT’s published light-EV portfolio includes 1.5 kW, 2.2 kW and 3.3 kW platforms."
      />

      <ChargerPlatformsSection />
      <VehicleIntegrationSection />
      <ValuesSection
        badgeText={"Real-world applications"}
        headingText={"Innovation across industries."}
        descriptionText={
          "Our approach supports different energy and mobility environments, with product decisions guided by the way each system will be used."
        }
        values={innovationValues}
        backgroundColor="#000000"
        headingColor="#ffffff"
        descriptionColor="#ffffff"
        cardBackgroundColor="#0A0B0D99"
        cardHeadingColor="#FF8C00"
        cardDescriptionColor="#ffffff"
        cardIconColor="#FF8C00"
        showBottomContent={true}
        showBottomDivider={true}
        bottomDividerColor="#FFFFFF38"
        bottomContent={
          <div className="grid grid-cols-1 gap-[20px] min-[1025px]:grid-cols-3">
            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                Protection and certification.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                The published 1.5 kW platform includes IP67 and IK08 protection.
                Certification and rating claims should be checked against the
                current datasheet for the selected configuration and target
                market.
              </p>
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                Technical documentation.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                Ask SGT for the current datasheet, configuration options,
                installation requirements and compatibility information for your
                shortlisted charger.
              </p>
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-bricolage)] text-[20px] text-[#FF8C00]">
                OEM, ODM and customized supply.
              </h3>
              <p className="mt-5 font-[family-name:var(--font-inter)] text-[16px] text-white">
                SGT works with EV OEMs, manufacturers, fleet businesses,
                distributors and mobility companies. Share your battery
                specifications and commercial requirements to explore the right
                charger platform.
              </p>
            </div>
          </div>
        }
      />
      <CertificationsSection />
      <ProcessSection />
      <FAQSection />
    </>
  );
};

export default EvChargersPage;
