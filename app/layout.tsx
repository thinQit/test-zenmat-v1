import type { Metadata } from "next";
import { Anton, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const headingFont = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

const bodyFont = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "ZenMat Yoga | Boutique Yoga + Pilates Studio in River North",
  description:
    "ZenMat Yoga is a boutique yoga and pilates studio in River North, Chicago. Explore class schedules, meet instructors, view membership pricing, read student testimonials, and book a free trial class.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-body bg-background text-foreground`}>
        <Navbar
          logo="ZenMat Yoga"
          navItems={[
            { label: "Home", href: "/" },
            { label: "Schedule", href: "/schedule" },
            { label: "Pricing", href: "/pricing" },
            { label: "About", href: "/about" },
            { label: "Book Trial", href: "/contact" },
          ]}
          ctaLabel="Book Free Trial"
          ctaHref="/contact"
        />
        {children}
        <Footer
          brand="ZenMat Yoga"
          description="Stronger core. Calmer mind. Boutique Yoga + Pilates in River North."
          columns={[
            {
              title: "Explore",
              links: [
                { label: "Home", href: "/" },
                { label: "Schedule", href: "/schedule" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
              ],
            },
            {
              title: "Studio",
              links: [
                { label: "214 W Huron St, Chicago, IL 60654", href: "/contact" },
                { label: "(312) 555-0198", href: "tel:+13125550198" },
                { label: "hello@zenmatyoga.com", href: "mailto:hello@zenmatyoga.com" },
              ],
            },
          ]}
          copyright="© 2026 ZenMat Yoga. All rights reserved."
        />
      </body>
    </html>
  );
}
