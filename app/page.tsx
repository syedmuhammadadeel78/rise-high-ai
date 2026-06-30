import { FloatingAssistant } from "@/components/FloatingAssistant";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Solutions } from "@/components/sections/Solutions";
import { siteConfig } from "@/data/site";
import { getProjects } from "@/lib/projects";

export default function Home() {
  const projects = getProjects();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    areaServed: "Worldwide",
    serviceType: [
      "AI Workflow Automation",
      "CRM Automation",
      "Lead Generation Automation",
      "Business Process Automation"
    ]
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Projects projects={projects} />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingAssistant />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
