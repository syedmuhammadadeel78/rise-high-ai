import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing use of the Rise High AI website and service information."
};

const sections = [
  {
    title: "Website Usage",
    paragraphs: [
      "This website is provided for general information about Rise High AI and its automation consulting services. You may use the website only for lawful purposes and must not attempt to disrupt, damage, or gain unauthorized access to it."
    ]
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, the website design, written content, branding, graphics, and original materials are owned by Rise High AI. They may not be copied, reproduced, or distributed for commercial use without prior written permission."
    ]
  },
  {
    title: "Service Information",
    paragraphs: [
      "Information on this website describes services in general terms and does not constitute a binding offer, guarantee, or professional advice.",
      "Each client receives a separate proposal and project agreement describing scope, deliverables, fees, responsibilities, and applicable terms before work begins."
    ]
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "Rise High AI aims to keep website information accurate and available but does not guarantee that all content will always be complete, current, or uninterrupted. To the extent permitted by law, Rise High AI is not liable for indirect or consequential loss arising from use of this website."
    ]
  },
  {
    title: "External Links",
    paragraphs: [
      "Links to third-party services are provided for convenience. Rise High AI is not responsible for the content, availability, or privacy practices of external websites."
    ]
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about these Terms & Conditions may be sent to info@risehighhq.com."
    ]
  }
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      introduction="These terms govern your use of the Rise High AI website and the service information presented here."
      sections={sections}
    />
  );
}
