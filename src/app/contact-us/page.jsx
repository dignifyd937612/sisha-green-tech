import CommonHeroSection from "@/sections/about-us/CommonHeroSection";
import ContactSection from "@/sections/contact-us/ContactSection";

const ContactUsPage = () => {
  return (
    <>
      <CommonHeroSection
        badgeText={"Contact Us"}
        primaryHeadingText={"A bigger vision."}
        secondaryHeadingText={"starts with you."}
        descriptionText={
          "Have a product in mind or a challenge to solve? Tell us what you’re working on. Let’s explore the possibilities together."
        }
      />
      <ContactSection />
    </>
  );
};

export default ContactUsPage;
