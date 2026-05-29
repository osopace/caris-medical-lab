export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FAQ[] = [
  {
    question: "Do I need an appointment for a test?",
    answer:
      "No appointment is necessary for most tests. You can walk in during our operating hours (Monday–Saturday, 7:00 AM – 6:00 PM). However, for corporate screenings or specialized panels, booking in advance via WhatsApp is recommended to minimize wait time.",
    category: "General",
  },
  {
    question: "How long does it take to get results?",
    answer:
      "Most routine tests such as Full Blood Count, Malaria, and Widal are available within 2–24 hours. More complex tests like blood cultures, hormonal panels, or specialized screens may take 24–72 hours. You will be notified via WhatsApp or email as soon as your results are ready.",
    category: "Results",
  },
  {
    question: "Do you offer home or office sample collection?",
    answer:
      "Yes. We offer sample collection at your home or office for an additional convenience fee. This service is available within Bariga and surrounding areas in Lagos. Contact us on WhatsApp to schedule a home collection.",
    category: "Services",
  },
  {
    question: "Do I need to fast before a blood test?",
    answer:
      "It depends on the test. Tests like Fasting Blood Glucose, Lipid Profile, and Liver Function Tests typically require 8–12 hours of fasting. Many other tests, such as FBC, HIV, and thyroid tests, do not require fasting. When booking, we'll inform you of any preparation needed.",
    category: "Preparation",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, bank transfers, and major debit/credit cards. For corporate clients, we also accommodate invoice-based billing. All payments can be confirmed before or after your test session.",
    category: "Payment",
  },
  {
    question: "Is my test result confidential?",
    answer:
      "Absolutely. Patient confidentiality is a core principle at Caris Medical Lab. Your results are shared only with you and only by secure channels (WhatsApp, email, or physical printout). We do not share results with any third parties without your explicit written consent.",
    category: "Privacy",
  },
  {
    question: "Can I walk in for a test without a doctor's referral?",
    answer:
      "Yes. You do not need a doctor's referral to access most of our tests. You can self-request tests based on your needs or symptoms. However, for prescription-only tests or if you require interpretation support, consulting your doctor beforehand is advisable.",
    category: "General",
  },
  {
    question: "How do I receive my test results?",
    answer:
      "Results can be received via WhatsApp (PDF report), email, or collected in person at our lab. For clients who booked via WhatsApp, results are sent directly to the booking number. You can choose your preferred delivery method when booking.",
    category: "Results",
  },
  {
    question: "Do you offer repeat or bulk test discounts?",
    answer:
      "Yes. We offer loyalty discounts for regular patients and volume discounts for corporate clients. Family packages and comprehensive health check bundles are also available at reduced rates. Ask about current promotions when booking.",
    category: "Payment",
  },
  {
    question: "What is the address and how do I get there?",
    answer:
      "We are located at 57 Odunsi Street, Bariga, Lagos, Nigeria. We are accessible by road and public transport within Bariga and surrounding areas. For precise directions, send us a message on WhatsApp and we'll guide you.",
    category: "General",
  },
];
