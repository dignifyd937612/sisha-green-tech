import { sustainability } from "@/data/about-us/sustainability";
import { values } from "@/data/about-us/values";
import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import AboutIntroSection from "@/sections/about-us/AboutIntroSection";
import MissionVisionSection from "@/sections/about-us/MissionVisionSection";
import PeopleSection from "@/sections/about-us/PeopleSection";
import ValuesSection from "@/sections/about-us/ValuesSection";
import CertificationsSection from "@/sections/home/CertificationsSection";

const AboutUsPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"About Us"}
        primaryHeadingText={"Sisha Green Tech."}
        secondaryHeadingText={"A bigger vision."}
        descriptionText={
          "Indian engineering. Clean-tech thinking. A shared commitment to a greener, smarter tomorrow"
        }
      />
      <AboutIntroSection />
      <MissionVisionSection />
      <ValuesSection
        badgeText={"Values in practice"}
        headingText={"How we approach the work."}
        descriptionText={
          "The way we collaborate is as important as the products we build."
        }
        values={values}
      />
      <PeopleSection />
      <ValuesSection
        badgeText={"Sustainability through technology"}
        headingText={"A practical contribution to a cleaner future."}
        descriptionText={
          "Efficient lighting, electric mobility and intelligent energy controls offer different ways to reduce unnecessary resource use. We focus on technologies that support these transitions in real operating environments."
        }
        values={sustainability}
        backgroundColor="#FAFAFA"
      />
      <CertificationsSection />
    </>
  );
};

export default AboutUsPage;
