export type Facility = { title: string; text: string; image: string; alt: string };

export const facilities = {
  equipment: {
    title: "Modern gym equipment",
    text: "A range of equipment for strength training, muscle development and overall conditioning.",
    image: "/images/equipment.jpg", alt: "Athlete squatting inside a rack surrounded by gym equipment",
  },
  strength: {
    title: "Strength training",
    text: "Dedicated space to develop strength, improve endurance and build muscle.",
    image: "/images/strength-training.jpg", alt: "Man performing a barbell curl",
  },
  cardio: {
    title: "Cardio training",
    text: "Cardio equipment to support cardiovascular fitness and stamina.",
    image: "/images/cardio-training.jpg", alt: "Athlete training on a rowing machine",
  },
  changing: { title: "Changing & dressing rooms", text: "Dedicated spaces to freshen up before and after workouts." },
  bathroom: {
    title: "Bathroom facilities",
    text: "Convenient facilities to maintain comfort and hygiene.",
    image: "/images/bathroom.jpg", alt: "Clean bathroom with a glass shower and vanity",
  },
  training: {
    title: "Personal training",
    text: "Guidance to improve exercise technique and work towards your fitness goals.",
    image: "/images/personal-training.jpg", alt: "Trainer coaching a man through push-ups",
  },
  more: [
    { title: "Dedicated workout space", text: "Comfortable, organised areas for different routines and fitness levels." },
    { title: "Clean & maintained", text: "Cleanliness, equipment organisation and member comfort matter here." },
    { title: "Beginner-friendly", text: "A welcoming place to start and grow your fitness routine." },
  ],
};
