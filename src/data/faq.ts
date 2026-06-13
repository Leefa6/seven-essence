export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do you accept walk-ins?",
    answer:
      "Seven Essence is appointment-focused to protect your time and ours. Same-day availability may be possible — call ahead.",
  },
  {
    id: "faq-2",
    question: "How long does builder gel last?",
    answer:
      "With proper care, most guests enjoy 2–3 weeks of wear. We recommend a fill or removal appointment to maintain nail health.",
  },
  {
    id: "faq-3",
    question: "What products do you use?",
    answer:
      "We select professional-grade, health-conscious formulas chosen for longevity, finish quality, and gentle prep protocols.",
  },
  {
    id: "faq-4",
    question: "Can I bring nail inspiration?",
    answer:
      "Absolutely. Share reference images at booking or arrival — our artists specialize in refined, editorial interpretations.",
  },
];
