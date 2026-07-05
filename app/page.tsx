import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";

export const metadata: Metadata = {
  title: "Energia Masr | Powering Egypt's Sustainable Future — إنيرجيا مصر",
  description:
    "Energia Masr delivers solar energy, electrical infrastructure, power distribution, and turnkey EPC projects across Egypt. 500+ projects, 250 MW+ installed capacity.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
