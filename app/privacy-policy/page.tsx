import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Rise High AI collects and uses information submitted through enquiries."
};

const sections = [
  {
    title: "Information We Collect",
    paragraphs: [
      "Rise High AI only collects personal information that you choose to provide through our consultation form or when contacting us directly by email or LinkedIn. This may include your name, contact details, company information, and details about your enquiry."
    ]
  },
  {
    title: "How We Use Information",
    paragraphs: [
      "Information is used only to review and respond to enquiries, arrange consultations, understand potential project requirements, and communicate about services you have requested.",
      "Rise High AI does not sell, rent, or trade personal information to third parties."
    ]
  },
  {
    title: "Data Handling",
    paragraphs: [
      "Reasonable measures are used to protect information from unauthorized access or disclosure. Information is retained only for as long as reasonably necessary to respond to your enquiry or meet applicable legal obligations."
    ]
  },
  {
    title: "Your Choices",
    paragraphs: [
      "You may request access to, correction of, or deletion of information you have submitted by emailing info@risehighhq.com."
    ]
  },
  {
    title: "Contact",
    paragraphs: [
      "Questions about this Privacy Policy may be sent to info@risehighhq.com."
    ]
  }
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      introduction="This policy explains how Rise High AI handles information submitted through this website."
      sections={sections}
    />
  );
}
