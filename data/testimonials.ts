export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Aisha M.",
    location: "Ikeja, Lagos",
    rating: 5,
    text: "Very professional and accurate results. The staff are friendly and professional. I got my results within the promised time frame.",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&h=60&fit=crop&q=80",
  },
  {
    name: "John D.",
    location: "Bariga, Lagos",
    rating: 5,
    text: "I always visit Caris Lab for my family health checkups. Highly recommended! Clean environment and very knowledgeable staff.",
    avatar: "https://images.unsplash.com/photo-1614289371518-722f2615943d?w=60&h=60&fit=crop&q=80",
  },
  {
    name: "Olanrewaju K.",
    location: "Somolu, Lagos",
    rating: 5,
    text: "Results delivered on time with great customer service. I've had the best lab experience I've had in all my years.",
    avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=60&h=60&fit=crop&q=80",
  },
  {
    name: "Tunde A.",
    location: "Yaba, Lagos",
    rating: 5,
    text: "Clean, organized and reliable. As someone with a chronic condition, I need consistent and accurate testing. Caris never disappoints.",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=60&h=60&fit=crop&q=80",
  },
  {
    name: "Chidinma O.",
    location: "Lagos Island",
    rating: 5,
    text: "The WhatsApp booking is so convenient! I booked my test from home, walked in, got tested, and received my results all within a day.",
    avatar: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=60&h=60&fit=crop&q=80",
  },
];
