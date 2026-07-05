"use client";

import { useLanguage } from "@/components/LanguageProvider";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

const content = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated: January 2026",
    sections: [
      {
        h: "Information We Collect",
        p: "When you contact us through our website, we collect the information you provide: your name, email address, phone number, company name, and the content of your message. We also collect standard technical data such as browser type and pages visited to improve our website.",
      },
      {
        h: "How We Use Your Information",
        p: "We use your information solely to respond to your inquiries, prepare proposals you request, and — if you subscribe to our newsletter — send you occasional updates about our services and the energy sector in Egypt. We never sell or rent your personal data to third parties.",
      },
      {
        h: "Data Storage & Security",
        p: "Contact form submissions are processed securely by our form provider. We retain inquiry data only as long as necessary to serve you and comply with Egyptian legal requirements. Appropriate technical and organizational measures protect your data against unauthorized access.",
      },
      {
        h: "Your Rights",
        p: "You may request access to, correction of, or deletion of your personal data at any time by emailing info@energiamasr.com. You may unsubscribe from the newsletter using the link included in every email.",
      },
      {
        h: "Contact",
        p: "For any privacy-related questions, contact us at info@energiamasr.com.",
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: يناير 2026",
    sections: [
      {
        h: "المعلومات التي نجمعها",
        p: "عند تواصلك معنا عبر موقعنا، نجمع المعلومات التي تقدمها: اسمك وبريدك الإلكتروني ورقم هاتفك واسم شركتك ومحتوى رسالتك. كما نجمع بيانات تقنية قياسية مثل نوع المتصفح والصفحات التي تمت زيارتها لتحسين موقعنا.",
      },
      {
        h: "كيف نستخدم معلوماتك",
        p: "نستخدم معلوماتك فقط للرد على استفساراتك وإعداد العروض التي تطلبها، وإذا اشتركت في نشرتنا البريدية، لإرسال تحديثات دورية عن خدماتنا وقطاع الطاقة في مصر. لا نبيع بياناتك الشخصية أو نؤجرها لأطراف ثالثة أبداً.",
      },
      {
        h: "تخزين البيانات وأمنها",
        p: "تتم معالجة نماذج التواصل بشكل آمن عبر مزود النماذج الخاص بنا. نحتفظ ببيانات الاستفسارات فقط للمدة اللازمة لخدمتك والامتثال للمتطلبات القانونية المصرية. وتحمي تدابير تقنية وتنظيمية مناسبة بياناتك من الوصول غير المصرح به.",
      },
      {
        h: "حقوقك",
        p: "يمكنك طلب الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها في أي وقت عبر مراسلتنا على info@energiamasr.com. ويمكنك إلغاء الاشتراك في النشرة البريدية عبر الرابط المرفق في كل رسالة.",
      },
      {
        h: "التواصل",
        p: "لأي استفسارات تتعلق بالخصوصية، راسلنا على info@energiamasr.com.",
      },
    ],
  },
};

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const c = content[lang];

  return (
    <>
      <PageHero title={c.title} subtitle={c.updated} />
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {c.sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.05}>
              <div className="mb-10">
                <h2 className="text-xl font-bold text-navy-700">{s.h}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
