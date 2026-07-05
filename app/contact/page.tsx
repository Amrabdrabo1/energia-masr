import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us — اتصل بنا",
  description:
    "Contact Energia Masr for solar energy, electrical infrastructure, and EPC projects in Egypt. Our engineering team responds within one business day.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
