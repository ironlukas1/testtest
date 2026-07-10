export type Review = {
  id: string;
  quote: string;
  who: string;
  where: string;
  /** Each card is painted in one of the four jewel tones, or cream. */
  bg: string;
  fg: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    quote:
      "I bought the Oxblood one for my mum and now I don’t get it back. Worth every penny of the guilt.",
    who: "Priya R.",
    where: "Leeds",
    bg: "#0d5350",
    fg: "#efe6d5",
  },
  {
    id: "r2",
    quote:
      "It weighs about as much as a small dog and I mean that as the highest compliment.",
    who: "Marcus T.",
    where: "Portland",
    bg: "#efe6d5",
    fg: "#17110f",
  },
  {
    id: "r3",
    quote:
      "Ordered the teal on a grey week. Genuinely helped. The colour is unreal in person.",
    who: "Elin S.",
    where: "Gothenburg",
    bg: "#6b1f28",
    fg: "#efe6d5",
  },
  {
    id: "r4",
    quote:
      "The herringbone is so subtle you keep tilting it to the light. Quietly the nicest thing I own.",
    who: "Dan K.",
    where: "Bristol",
    bg: "#efe6d5",
    fg: "#17110f",
  },
  {
    id: "r5",
    quote:
      "Emerald waffle, spring naps, no regrets. It breathes but still keeps you honest.",
    who: "Noor A.",
    where: "Rotterdam",
    bg: "#1d6a45",
    fg: "#efe6d5",
  },
  {
    id: "r6",
    quote:
      "Took weeks to arrive and I’d wait double. You can feel it was made by one person who cared.",
    who: "Sofia L.",
    where: "Turin",
    bg: "#17110f",
    fg: "#efe6d5",
  },
];

export const REVIEWS_PER_PAGE = 3;
