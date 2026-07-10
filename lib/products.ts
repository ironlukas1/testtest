export type Product = {
  id: string;
  name: string;
  /** Colourway shown under the product name, e.g. "Oxblood cable knit". */
  color: string;
  price: string;
  material: string;
  /** Fills the tile behind the photograph, and stands in when the photo is absent. */
  swatch: string;
  blurb: string;
  /** Path under public/, without a leading slash. */
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "The Heirloom",
    color: "Oxblood cable knit",
    price: "$168",
    material: "Merino cable",
    swatch: "#6b1f28",
    blurb: "The heavy one. Dense enough to pin you to the couch.",
    image: "img/p1.png",
    imageAlt: "oxblood blanket",
  },
  {
    id: "p2",
    name: "Deep Harbor",
    color: "Teal chunky knit",
    price: "$156",
    material: "Chunky wool",
    swatch: "#0d5350",
    blurb: "A cold-water teal that reads almost black at night.",
    image: "img/p2.png",
    imageAlt: "teal blanket",
  },
  {
    id: "p3",
    name: "Sunday Meadow",
    color: "Emerald waffle weave",
    price: "$142",
    material: "Cotton waffle",
    swatch: "#1d6a45",
    blurb: "Lighter, for spring naps that shouldn’t have happened.",
    image: "img/p3.png",
    imageAlt: "emerald blanket",
  },
  {
    id: "p4",
    name: "Midnight Study",
    color: "Ink herringbone",
    price: "$164",
    material: "Wool herringbone",
    swatch: "#17110f",
    blurb: "Nearly black, with a herringbone you only see up close.",
    image: "img/p4.png",
    imageAlt: "ink blanket",
  },
  {
    id: "p5",
    name: "Rosewood",
    color: "Faded rose loose weave",
    price: "$134",
    material: "Alpaca blend",
    swatch: "#8a4a4f",
    blurb: "The softest of the lot. Fades beautifully with washing.",
    image: "img/p5.png",
    imageAlt: "rose blanket",
  },
  {
    id: "p6",
    name: "Fern & Fold",
    color: "Sage ribbed knit",
    price: "$138",
    material: "Ribbed cotton",
    swatch: "#3c5a45",
    blurb: "A quiet green. Goes with rooms that can’t decide.",
    image: "img/p6.png",
    imageAlt: "sage blanket",
  },
];
