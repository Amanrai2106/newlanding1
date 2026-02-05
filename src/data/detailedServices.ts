export interface DetailedService {
  id: string;
  title: string;
  description: string;
  src: string;
  category: string; // "INDOOR SIGNS", "OUTDOOR SIGNS", etc.
  subcategory: string; // "Lobby Signs & Reception Branding", etc.
}

export const detailedServices: DetailedService[] = [
  // INDOOR SIGNS (Category)
  {
    id: "lobby-lux",
    title: "Luxury Lobby Branding",
    description: "Premium metal and acrylic 3D lettering for corporate headquarters.",
    src: "/imgs/img-1.png",
    category: "INDOOR SIGNS",
    subcategory: "Lobby Signs & Reception Branding"
  },
  {
    id: "lobby-tech",
    title: "Tech Hub Reception",
    description: "Illuminated reception signage with integrated digital display.",
    src: "/imgs/img-2.png",
    category: "INDOOR SIGNS",
    subcategory: "Lobby Signs & Reception Branding"
  },
  {
    id: "wayfinding-hosp",
    title: "Hospital Wayfinding System",
    description: "Comprehensive directional signage for a multi-wing medical center.",
    src: "/imgs/img-3.png",
    category: "INDOOR SIGNS",
    subcategory: "Directional & Wayfinding Systems"
  },
  {
    id: "ada-office",
    title: "Office ADA Suite",
    description: "Braille and tactile room identification signs compliant with regulations.",
    src: "/imgs/img-4.jpeg",
    category: "INDOOR SIGNS",
    subcategory: "ADA Compliant Signage"
  },
  
  // OUTDOOR SIGNS (Category)
  {
    id: "channel-retail",
    title: "Retail Park Channel Letters",
    description: "Large-scale LED illuminated channel letters for a shopping complex.",
    src: "/dev/p-1.jpeg",
    category: "OUTDOOR SIGNS",
    subcategory: "Channel Letters & Illuminated Signs"
  },
  {
    id: "monument-corp",
    title: "Corporate Park Monument",
    description: "Stone and steel monument sign for business park entry.",
    src: "/dev/p-2.jpeg",
    category: "OUTDOOR SIGNS",
    subcategory: "Monument & Pylon Signs"
  },
  {
    id: "pylon-mall",
    title: "Mall Pylon Sign",
    description: "50ft high pylon sign with multi-tenant lightboxes.",
    src: "/imgs/img-1.png",
    category: "OUTDOOR SIGNS",
    subcategory: "Monument & Pylon Signs"
  },
  
  // BRAND ENVIRONMENTS (Category)
  {
    id: "culture-wall-fin",
    title: "Fintech Culture Wall",
    description: "Vinyl wall graphics and dimensional elements showcasing company values.",
    src: "/imgs/img-2.png",
    category: "BRAND ENVIRONMENTS",
    subcategory: "Office Branding & Culture Walls"
  },
  {
    id: "trade-booth",
    title: "Tech Expo Booth",
    description: "Modular trade show booth with fabric displays and interactive kiosks.",
    src: "/imgs/img-3.png",
    category: "BRAND ENVIRONMENTS",
    subcategory: "Trade Show Booths & Exhibits"
  }
];
