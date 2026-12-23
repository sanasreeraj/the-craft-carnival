export interface CraftBooth {
  id: string;
  boothNumber: string;
  title: string;
  shortLabel: string;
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
  price: "TBD",
} as const;

export const CRAFT_BOOTHS: CraftBooth[] = [
  {
    id: "calligraphy",
    boothNumber: "Booth 01",
    title: "Old English Calligraphy",
    shortLabel: "Calligraphy (Old English)",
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
    tagline: "3D raised relief art on metal & foil sheets",
    description:
      "Trace, press, and sculpt soft metal sheets or thick foil paper until your design pops into stunning 3D relief. Discover timeless repoussé techniques to create gleaming medallions and wall art.",
    image: "/images/craft-metal-embossing.jpg",
    sticker: "3D Foil Relief",
    accentColor: "#D97706",
  },
  {
    id: "gouache-art",
    boothNumber: "Booth 03",
    title: "Gouache Art",
    shortLabel: "Gouache Art",
    tagline: "Velvety, opaque pigment & rich matte layers",
    description:
      "Explore the magic of gouache — an opaque, matte water-based paint loved by vintage poster artists. Learn color mixing, crisp layering, and expressive brushwork on textured cotton paper.",
    image: "/images/craft-gouache.svg",
    sticker: "Matte Color",
    accentColor: "#1F6E78",
  },
  {
    id: "paper-cut-illustrations",
    boothNumber: "Booth 04",
    title: "Paper-Cut Illustrations",
    shortLabel: "Illustrations (Paper Cutting)",
    tagline: "Layered silhouettes & dimensional paper scenes",
    description:
      "Turn simple cardstock into storybook 3D illustrations using precision paper-cutting. Design layered silhouettes, depth-filled frames, and whimsical carnival scenes that cast delicate shadows.",
    image: "/images/craft-papercut.jpg",
    sticker: "Layered Art",
    accentColor: "#9E1B24",
  },
];

export const MATERIALS_STATUS = {
  comingSoon: true,
  note: "Our complete, booth-by-booth materials checklist is being finalized by Potnuru Krutika & Tangudu Tanisha and will be shared with all registered participants before 25 Dec!",
  items: [] as string[],
};
