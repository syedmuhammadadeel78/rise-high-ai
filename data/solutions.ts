import {
  BarChart3,
  Bot,
  CalendarCheck,
  MessagesSquare,
  RefreshCw,
  UserRoundSearch
} from "lucide-react";

export const solutions = [
  {
    title: "AI Workflow Automation",
    icon: RefreshCw,
    problem: "Manual handoffs slow teams down and create costly mistakes.",
    solution: "Connected workflows move data and trigger actions automatically.",
    benefit: "Fewer admin hours, faster delivery, and consistent execution."
  },
  {
    title: "Lead Generation Automation",
    icon: UserRoundSearch,
    problem: "Valuable leads go cold while teams qualify them manually.",
    solution: "AI captures, enriches, scores, and routes every new enquiry.",
    benefit: "Faster response times and more qualified sales conversations."
  },
  {
    title: "CRM Automation",
    icon: RefreshCw,
    problem: "Customer records become incomplete, stale, and hard to trust.",
    solution: "Every touchpoint updates your CRM and triggers the right follow-up.",
    benefit: "A clean pipeline with less data entry and clearer next actions."
  },
  {
    title: "Customer Support AI",
    icon: MessagesSquare,
    problem: "Teams repeat the same answers while customers wait.",
    solution: "A trained assistant handles common questions and routes exceptions.",
    benefit: "Always-on service without losing the human touch."
  },
  {
    title: "Appointment Automation",
    icon: CalendarCheck,
    problem: "Scheduling, reminders, and no-shows drain productive time.",
    solution: "Automated booking journeys qualify, schedule, and remind customers.",
    benefit: "More attended appointments with almost no calendar admin."
  },
  {
    title: "Business Reporting",
    icon: BarChart3,
    problem: "Decisions are delayed by scattered data and manual reports.",
    solution: "Live reporting brings core metrics into one decision-ready view.",
    benefit: "Clearer priorities and faster, evidence-based decisions."
  }
] as const;
