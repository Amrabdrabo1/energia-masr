import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services — خدماتنا",
  description:
    "Solar energy, electrical infrastructure, power distribution, industrial electrical works, EPC projects, smart energy systems, energy efficiency, O&M, and renewable energy consulting in Egypt.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
