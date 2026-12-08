import Footer from "@/components/common/Footer";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import BackToTop from "@/components/common/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata = {
  title: "Sisha Green Tech",
  description:
    "SGT connects lighting, EV charging, sensors and energy data in a platform-oriented approach. Bringing systems together can make operations easier to monitor and decisions easier to understand.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className={`${inter.variable} ${bricolage.variable}`}>
        <main>
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
        </main>
      </body>
    </html>
  );
}
