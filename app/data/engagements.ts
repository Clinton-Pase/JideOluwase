
export type Engagement = {
  id: number;
  title: string;
  slug: string;
  category: string;
  date: string;
  location: string;
  description: string;
  image: string;
  featured: boolean;
  gallery: string[];
};



export const albums: Engagement[] = [
  {
    id: 1,
    title: "Mandela Washington Fellowship",
    slug: "mandela-washington-fellowship",
    category: "Fellowship",
    date: "Add date",
    location: "Add location",
    description: "Add event description.",
    image: "/images/event1.jpg",
    featured: true,
    gallery: [
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
    ],
  },
  {
    id: 2,
    title: "Global Shapers Community",
    slug: "global-shapers",
    category: "Community",
    date: "Add date",
    location: "Lagos, Nigeria",
    description: "Add event description.",
    image: "/images/event2.jpg",
    featured: true,
    gallery: [
      "/images/event2.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
    ],
  },
  {
    id: 3,
    title: "Tony Elumelu Foundation",
    slug: "tony-elumelu-foundation",
    category: "Entrepreneurship",
    date: "Add date",
    location: "Add location",
    description: "Add event description.",
    image: "/images/event3.jpg",
    featured: true,
    gallery: [
      "/images/event3.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
    ],
  },
  {
    id: 4,
    title: "Earth Charter",
    slug: "earth-charter",
    category: "Sustainability",
    date: "Add date",
    location: "Add location",
    description: "Add event description.",
    image: "/images/event4.jpg",
    featured: true,
    gallery: [
      "/images/event4.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
    ],
  },
  {
    id: 5,
    title: "Youth Advisory Committee",
    slug: "youth-advisory-committee",
    category: "Leadership",
    date: "Add date",
    location: "Add location",
    description: "Add event description.",
    image: "/images/event5.jpg",
    featured: true,
    gallery: [
      "/images/event5.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
      "/images/event1.jpg",
    ],
  },
];
