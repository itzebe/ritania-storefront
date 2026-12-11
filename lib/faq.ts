import { brand, hasAddress } from "./brand";

export const faqs = [
  {
    q: "How do I know which size to order?",
    a: "Every piece runs XS to XL unless the product page says otherwise, and the size guide lists bust, waist and hip measurements in centimetres. If you are between two sizes, message us on WhatsApp with your measurements and we will tell you which one the model wore.",
  },
  {
    q: "How can I pay?",
    a: "You can pay on this site with a Nigerian debit or credit card (Verve, Mastercard, Visa), by bank transfer, or by USSD. All payments run through Paystack and are confirmed before we pack anything. Prices are in Naira.",
  },
  {
    q: "Do you deliver outside Lagos?",
    a: "Yes. We deliver to every state in Nigeria. Lagos orders arrive in one to two working days and other states in two to five working days, with a tracking number sent to you on WhatsApp.",
  },
  {
    q: "How much does delivery cost?",
    a: "Delivery starts at ₦2,500 inside Lagos and ranges from ₦4,500 to ₦7,000 for other states, depending on distance. Lagos delivery is free on orders over ₦150,000, and pickup at the Surulere studio is always free.",
  },
  {
    q: "Can I return a piece?",
    a: "Yes — unworn pieces with tags attached can be returned within seven days of delivery. Made-to-measure and bridal pieces are cut for you and cannot be returned. Return shipping is paid by the customer.",
  },
  {
    q: "Will sold-out pieces come back?",
    a: "Usually not in the same cloth. We cut in runs of twenty or fewer and buy fabric in small batches, so a sold-out print rarely returns. If a piece is sold out, ask us — we can often cut it to measure.",
  },
  {
    q: "Can you make a piece to my measurements?",
    a: "Yes. Made-to-measure is the same price as the listed size for most pieces, and takes seven to fourteen days. Send your bust, waist, hip and height on WhatsApp to start.",
  },
  {
    q: "Is the fabric really hand-made?",
    a: "Adire is hand-dyed and aso-oke is hand-woven, so colours vary slightly between pieces and no two lengths are identical. It is the reason a run is short.",
  },
  {
    q: "Do you have a shop I can visit?",
    a: hasAddress
      ? `The studio is at ${[brand.address.street, brand.address.locality, brand.address.region].filter(Boolean).join(", ")}${brand.hours ? `, open ${brand.hours}` : ""}. Message ahead and we will set pieces aside for you to try.`
      : "There is no walk-in shop listed yet — message us on WhatsApp and we will arrange a fitting or send your order.",
  },
  {
    q: "How do I track my order?",
    a: "You get a tracking number on WhatsApp the day your order leaves the studio. You can also reply to your Paystack receipt or message us with your order reference.",
  },
];
