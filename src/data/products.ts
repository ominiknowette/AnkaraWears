export type ProductSize = {
  label: "S" | "M" | "L" | "XL" | "XXL";
  available: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "ankara" | "gown" | "top" | "trouser" | "skirt";
  price: number;
  compareAtPrice?: number;
  images: string[];
  description: string;
  details: string;
  fit: string;
  sizes: ProductSize[];
  status?: "new" | "best-seller" | "limited";
  featured?: boolean;
};

const sizes = (unavailable: ProductSize["label"][] = []): ProductSize[] =>
  (["S", "M", "L", "XL", "XXL"] as const).map((label) => ({
    label,
    available: !unavailable.includes(label),
  }));

export const products: Product[] = [
  {
    id: "p1",
    slug: "amara-ankara-dress",
    name: "Amara Ankara Dress",
    category: "ankara",
    price: 38500,
    images: ["/images/amara.jpg", "/images/hero.jpg"],
    description: "A one-shoulder Ankara dress with a clean waist and a full, easy-moving skirt.",
    details: "Printed cotton. Concealed side zip. Side pockets. Lined bodice.",
    fit: "Defined at the waist with a relaxed skirt. Model wears size M.",
    sizes: sizes(["XXL"]),
    status: "new",
    featured: true,
  },
  {
    id: "p2",
    slug: "zuri-panel-gown",
    name: "Zuri Panel Gown",
    category: "gown",
    price: 42000,
    compareAtPrice: 46500,
    images: ["/images/hero.jpg", "/images/amara.jpg"],
    description: "A floor-skimming panel gown shaped with a single shoulder and generous volume.",
    details: "Printed cotton blend. Side zip. Fully lined. Floor length.",
    fit: "Close through the bodice, full through the hem. Model wears size S.",
    sizes: sizes(["S"]),
    status: "best-seller",
    featured: true,
  },
  {
    id: "p3",
    slug: "naya-ankara-top",
    name: "Naya Ankara Top",
    category: "top",
    price: 24500,
    images: ["/images/naya.jpg", "/images/teni.jpg"],
    description: "A structured Ankara top with a softly sculpted neckline and an easy cropped length.",
    details: "Printed cotton. Back zip. Lightly structured bodice.",
    fit: "Close fit. If between sizes, choose the larger size.",
    sizes: sizes(["XL"]),
    status: "new",
    featured: true,
  },
  {
    id: "p4",
    slug: "imani-wide-leg-trousers",
    name: "Imani Wide-Leg Trousers",
    category: "trouser",
    price: 32000,
    images: ["/images/imani.jpg", "/images/teni.jpg"],
    description: "High-waisted printed trousers cut wide through the leg for an assured silhouette.",
    details: "Printed cotton. Front fastening. Side pockets. Unlined.",
    fit: "High rise with a long, wide leg. Model wears size M.",
    sizes: sizes(["S", "XXL"]),
    featured: true,
  },
  {
    id: "p5",
    slug: "sade-midi-skirt",
    name: "Sade Midi Skirt",
    category: "skirt",
    price: 28500,
    images: ["/images/teni.jpg", "/images/imani.jpg"],
    description: "A full midi skirt balanced by a neat waistband and practical side pockets.",
    details: "Printed cotton. Back zip. Side pockets. Unlined.",
    fit: "Fitted at the waist and full through the skirt.",
    sizes: sizes(["XXL"]),
    status: "best-seller",
  },
  {
    id: "p6",
    slug: "dara-wrap-dress",
    name: "Dara Wrap Dress",
    category: "gown",
    price: 40500,
    images: ["/images/dara.jpg", "/images/amara.jpg"],
    description: "A fluid floral wrap dress with a one-shoulder line and softly gathered waist.",
    details: "Printed lightweight fabric. Wrap fastening. Asymmetric hem.",
    fit: "Adjustable wrap fit. Falls loosely from the hip.",
    sizes: sizes(["S"]),
    status: "limited",
  },
  {
    id: "p7",
    slug: "teni-structured-top",
    name: "Teni Structured Top",
    category: "top",
    price: 26000,
    images: ["/images/teni.jpg", "/images/naya.jpg"],
    description: "A precise cropped top that brings clean structure to expressive Ankara print.",
    details: "Printed cotton. Back zip. Fully lined.",
    fit: "Close fit through the bodice. Model wears size S.",
    sizes: sizes(["L"]),
    status: "new",
  },
  {
    id: "p8",
    slug: "ayo-pleated-skirt",
    name: "Ayo Pleated Skirt",
    category: "skirt",
    price: 29500,
    images: ["/images/imani.jpg", "/images/teni.jpg"],
    description: "A high-waisted pleated skirt with movement, volume, and a crisp midi finish.",
    details: "Printed cotton. Side zip. Deep pleats. Side pockets.",
    fit: "True to size at the waist with a full skirt.",
    sizes: sizes(["XL", "XXL"]),
    status: "best-seller",
  },
];

export const categoryNames: Record<Product["category"], string> = {
  ankara: "Ankara",
  gown: "Gowns",
  top: "Tops",
  trouser: "Trousers",
  skirt: "Skirts",
};

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
