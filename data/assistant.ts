export type AssistantTopic = {
  label: string;
  keywords: string[];
  answer: string;
};

export const assistantTopics: AssistantTopic[] = [
  {
    label: "What can you automate?",
    keywords: ["automate", "automation", "workflow", "tasks"],
    answer:
      "We automate repeatable work across lead capture, CRM updates, follow-ups, support, appointments, reporting, and internal operations."
  },
  {
    label: "How does a project start?",
    keywords: ["start", "process", "project", "begin"],
    answer:
      "We begin with a short discovery call, map the highest-value workflow, design the system, then launch and optimize it with your team."
  },
  {
    label: "Will this work with my tools?",
    keywords: ["tools", "integrate", "crm", "software"],
    answer:
      "Usually, yes. We connect common CRMs, forms, calendars, inboxes, spreadsheets, ad platforms, and AI tools using secure workflow automation."
  },
  {
    label: "Book a consultation",
    keywords: ["book", "call", "consultation", "contact", "price", "cost"],
    answer:
      "Great—use the Book Consultation button below and tell us which repetitive process is slowing your business down. We’ll help identify the best first automation."
  }
];
