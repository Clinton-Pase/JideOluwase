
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
    image: "/images/frames (1).jpEg",
    featured: true,
    gallery: [
      "/images/frames (1).jpg",
    "/images/frames (9).jpg",
      "/images/frames (5).jpg",
    "/images/frames (3).jpg",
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
    image: "/images/frames (1).JPG",
    featured: true,
    gallery: [
     "/images/frames (3).jpeg",
     "/images/frames (1).jpEg",
       "/images/frames (4).jpeg",
         "/images/frames (4).JPG",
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
    image:   "/images/frames (11).JPG",
    featured: true,
    gallery: [
        "/images/frames (12).JPG",
       "/images/frames (8).JPG",
        "/images/frames (1).jpg",
       "/images/frames (9).JPG",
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
    image:   "/images/frames (7).JPG",
    featured: true,
    gallery: [
        "/images/frames (5).jpeg",
        "/images/frames (13).JPG",
        "/images/frames (6).jpg",
        "/images/frames (10).JPG",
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
    image:   "/images/frames (3).jpeg",
    featured: true,
    gallery: [
       "/images/frames (1).jpg",
        "/images/frames (1).JPG",
       "/images/frames (11).JPG",
        "/images/frames (4).jpeg",
    ],
  },
];
