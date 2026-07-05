import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About Us — من نحن",
  description:
    "Energia Masr is an integrated Egyptian energy company. Learn about our mission, vision, values, and why industrial and government clients across Egypt choose us.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutPage />;
}
