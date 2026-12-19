export type Branch = {
  id: string;
  name: string;
  area: string;
  description: string;
  image: string;
  alt: string;
  /** Paste the verified Google Maps link here. Until then "Explore Location" asks for it on WhatsApp. */
  mapUrl?: string;
};

export const branches: Branch[] = [
  {
    id: "atom", name: "ATOM FIT", area: "Keeranatham",
    description: "Your neighbourhood fitness destination, designed to support strength development, endurance and everyday fitness goals.",
    image: "/images/atom-dumbbells.jpg", alt: "Close view of a long rack of dumbbells in a gym",
  },
  {
    id: "pulze", name: "PULZE FIT", area: "Periyanaickenpalayam",
    description: "A dedicated fitness space for individuals looking to build strength, improve fitness and maintain an active lifestyle.",
    image: "/images/pulze-fit.jpg", alt: "Spacious gym hall with benches, racks and roof skylights",
  },
  {
    id: "volt", name: "VOLT FIT", area: "Saravanampatti",
    description: "Train with intensity. Build consistency. Push your performance further in a motivating fitness environment.",
    image: "/images/volt-fit.jpg", alt: "Rows of cable and weight-stack strength machines",
  },
  {
    id: "aura", name: "AURA FIT", area: "Ganapathy",
    description: "Make fitness part of your everyday routine with a dedicated space to train, progress and stay consistent.",
    image: "/images/aura-fit.jpg", alt: "Free-weight corner with dumbbells and a loaded barbell in window light",
  },
];

export const branchOption = (b: Branch) => `${b.name} – ${b.area}`;
