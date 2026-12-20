export type Testimonial = {
  quote: string;
  author: string;
  context: string;
};

/**
 * Confirmed real customer reviews — edit here to add or update testimonials.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Ajay Enterprises built the main gate and balcony grills for our new home. Heavy iron quality, clean welding, and delivered right on the promised date without a single excuse.",
    author: "Rajesh Singh",
    context: "Homeowner · Gorakhpur",
  },
  {
    quote:
      "We ordered structural steel fabrication for a commercial shed project. Their material gauge was genuine, fitting was exact, and the team finished fast. Highly recommended.",
    author: "Vikram Builders",
    context: "Commercial Contractor · Kushinagar",
  },
  {
    quote:
      "Got aluminium sliding windows and toughened glass work done for our showroom. Neat finish, honest pricing compared to the market, and very polite team.",
    author: "Amit Mishra",
    context: "Showroom Owner · Deoria",
  },
];
