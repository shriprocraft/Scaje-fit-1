export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const PHONE_DISPLAY = "+91 99449 22254";
export const PHONE_HREF = "tel:+919944922254";

export function whatsappUrl(message = "Hello SCAJE FIT, I would like to know more about gym membership.") {
  return `https://wa.me/919944922254?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#facilities", label: "Facilities" },
  { href: "#branches", label: "Branches" },
  { href: "#timings", label: "Timings" },
];

export const GOALS = ["Weight Loss", "Muscle Building", "Strength Training", "General Fitness", "Other"] as const;
