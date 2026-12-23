export interface CraftBooth {
  id: string;
  boothNumber: string;
  title: string;
  shortLabel: string;
  price: number;
  tagline: string;
  description: string;
  image: string;
  sticker: string;
  accentColor: string;
}

export const CARNIVAL_INFO = {
  title: "The Craft Carnival",
  subtitle: "A 7-Day Vintage Fairground Art & Craft Workshop",
  dates: "25 Dec – 31 Dec",
  time: "03:00 – 06:00 PM",
  hosts: "Potnuru Krutika & Tangudu Tanisha",
  contactDisplay: "+91 9438765520",
  whatsappNumber: "919438765520",
  location: "Maharani Peta, Jeypore - 764001",
  ages: "12+",
  price: "₹350 – ₹500",
} as const;

export const CRAFT_BOOTHS: CraftBooth[] = [
  {
    id: "calligraphy",
    boothNumber: "Booth 01",
    title: "Old English Calligraphy",
    shortLabel: "Calligraphy (Old English)",
    price: 500,
    tagline: "Gothic strokes, dramatic flourishes & classic nibs",
    description:
      "Master the bold, rhythmic strokes of traditional Old English (Blackletter) script. Learn how to hold a broad-edge nib, control ink flow, and craft ornate medieval-inspired letters and monograms.",
    image: "/images/craft-calligraphy.jpg",
    sticker: "Ink & Nib",
    accentColor: "#B22222",
  },
  {
    id: "metal-embossing",
    boothNumber: "Booth 02",
    title: "Metal Embossing",
    shortLabel: "Metal Embossing",
    price: 350,
    tagline: "3D raised relief art on metal & foil sheets",
    description:
      "Trace, press, and sculpt soft metal sheets or thick foil paper until your design pops into stunning 3D relief. Discover timeless repoussé techniques to create gleaming medallions and wall art.",
    image: "/images/craft-metal-embossing.jpg",
    sticker: "3D Foil Relief",
    accentColor: "#D97706",
  },
  {
    id: "paper-cut-illustrations",
    boothNumber: "Booth 03",
    title: "Paper-Cut Illustrations",
    shortLabel: "Illustrations (Paper Cutting)",
    price: 500,
    tagline: "Layered silhouettes & dimensional paper scenes",
    description:
      "Turn simple cardstock into storybook 3D illustrations using precision paper-cutting. Design layered silhouettes, depth-filled frames, and whimsical carnival scenes that cast delicate shadows.",
    image: "/images/craft-papercut.jpg",
    sticker: "Layered Art",
    accentColor: "#9E1B24",
  },
];

export function calculateTotalFee(interests: string[]): number {
  return interests.reduce((sum, label) => {
    const booth = CRAFT_BOOTHS.find(
      (b) => b.shortLabel === label || b.title === label || b.id === label
    );
    return sum + (booth?.price ?? 500);
  }, 0);
}

export interface MaterialGroup {
  category: string;
  accentColor: string;
  items: string[];
}

export const MATERIALS_GROUPS: MaterialGroup[] = [
  {
    category: "Metal Embossing",
    accentColor: "#E8A838",
    items: [
      "Aluminium sheets",
      "Embossing tools",
      "Foam mats",
      "Tracing designs",
    ],
  },
  {
    category: "Old-School Calligraphy",
    accentColor: "#C82333",
    items: ["Dip pens and nibs", "Calligraphy ink", "Practice sheets"],
  },
  {
    category: "Doodling",
    accentColor: "#2A7B76",
    items: [
      "A4 drawing sheets",
      "Black fineliner pens",
      "Alcohol markers",
      "Poster colours",
      "Acrylic paints (optional)",
      "Colour pencils",
      "Black markers",
      "Pencils and erasers",
      "Ruler",
    ],
  },
  {
    category: "Common Materials",
    accentColor: "#1A2238",
    items: [
      "Pencils and erasers",
      "Scissors and glue",
      "Masking tape",
      "Water containers",
      "Tissues",
      "Table covers and aprons",
    ],
  },
];
