import { Product } from "@/types/product";

export const mockProducts: Product[] = [
  {
    id: "p1",
    name: "Ultra-Armor MagSafe Case",
    slug: "ultra-armor-magsafe-case",
    category: "Protection",
    description:
      "Military-grade drop protection with integrated magnetic alignment and a reinforced metallic finish.",
    basePrice: "$49.99",
    imageUrl:
      "https://au.tech21.com/cdn/shop/files/T21-11374_iphone17pro_evodusk-ms_titanium_D_1_76a9210b-2b3f-4a48-9e5e-c21a839b3e70.jpg?v=1757116102",
    compatibleModels: [
      "iPhone 15 Pro",
      "iPhone 15 Pro Max",
      "Samsung S24 Ultra",
    ],
    features: [
      "12ft Drop Protection Certified",
      "Integrated MagSafe Alignment",
      "Anti-Yellowing Material",
    ],
    variants: [{ color: "Carbon Black" }, { color: "Titanium Gray" }],
    isTrending: true,
    availability: "In Stock",
  },
  {
    id: "p2",
    name: "HyperCharge 65W GaN Adapter",
    slug: "hypercharge-65w-gan-adapter",
    category: "Power",
    description:
      "Compact Gallium Nitride (GaN) charger delivering fast, safe power to multiple devices simultaneously.",
    basePrice: "$39.99",
    imageUrl:
      "https://image.made-in-china.com/2f0j00zqkhtCvdZTMV/GaN-Charger-USB-a-USB-C-65W-Factory-Pd-Three-Ports-for-Quick-Charging-HS-Code-Adapter-Power-Adaptor-Mobilephone-Accessories-Cell-Phone-Charger-Phone-Charger.jpg",
    compatibleModels: ["Universal Type-C", "MacBook Air", "iPad Pro"],
    features: [
      "Dual USB-C PD Ports",
      "Smart Thermal Management",
      "Foldable Design",
    ],
    variants: [],
    isTrending: true,
    availability: "In Stock",
  },
  {
    id: "p3",
    name: "High-Capacity Replacement Battery",
    slug: "premium-replacement-battery-iphone13",
    category: "Batteries",
    description:
      "Zero-cycle, high-density battery engineered to match original manufacturer specifications.",
    basePrice: "$55.00",
    imageUrl:
      "https://cdn-ijlmj.nitrocdn.com/oBrbkZFPsqYboHsNmfSRLloOmMoDxvdo/assets/images/optimized/rev-d962037/mophoneparts.com/wp-content/uploads/2025/10/fc400cd29b20bb80e13ad2b2487d4b2f.jpg",
    compatibleModels: ["iPhone 13", "iPhone 13 Pro"],
    features: [
      "OEM Capacity Standard",
      "Safety Protection Circuitry",
      "Includes Adhesive Strips",
    ],
    variants: [{ capacity: "3227mAh" }],
    isTrending: false,
    availability: "In Stock",
  },
  {
    id: "p4",
    name: "Super AMOLED Replacement Panel",
    slug: "amoled-panel-s23-ultra",
    category: "Panels",
    description:
      "Grade-A touch display assembly featuring true-black pixel density and vivid color reproduction.",
    basePrice: "$189.99",
    imageUrl:
      "https://fonepro.pk/wp-content/uploads/2022/06/Hcdff05b90aca4fe1b5858b7a7f04fce2U.png",
    compatibleModels: ["Samsung S23 Ultra"],
    features: [
      "120Hz Refresh Rate",
      "True-Black Contrast",
      "Oleophobic Coating",
    ],
    variants: [{ panelType: "Super AMOLED" }],
    isTrending: true,
    availability: "Limited",
  },
];
