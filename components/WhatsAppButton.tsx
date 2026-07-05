"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/data";

/**
 * Floating WhatsApp button.
 * The number is configured in lib/data.ts (siteConfig.whatsappNumber)
 * or via the NEXT_PUBLIC_WHATSAPP_NUMBER environment variable.
 */
export default function WhatsAppButton() {
  const { t } = useLanguage();

  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    t.whatsapp.message
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      title={t.whatsapp.label}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/25 transition-shadow hover:shadow-2xl ltr:right-6 rtl:left-6"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20" />
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </motion.a>
  );
}
