import { brand, replyTime } from "./brand";

export const faqs = [
  {
    q: "How do I know which size to order?",
    a: "Every piece lists the sizes it comes in. Ask us for the measurements of the piece you want — bust, waist, hip, length — and we will send them before you pay. Your size is confirmed on WhatsApp before the order is packed.",
  },
  {
    q: "How can I pay?",
    a: "On the site by card, bank transfer or USSD through Paystack, or by ordering on WhatsApp and paying by transfer. Prices are in Naira and nothing is packed until the payment is confirmed.",
  },
  {
    q: "Do you deliver outside Lagos?",
    a: "Yes. We deliver across Nigeria — by courier inside Lagos and by waybill to other states. You get the tracking details on WhatsApp the day the piece is sent.",
  },
  {
    q: "How much does delivery cost?",
    a: "Lagos and close by is ₦2,500–₦3,000. Outside Lagos by waybill is ₦3,500–₦4,000. It depends on your area, so the exact fee is confirmed on WhatsApp before the piece is sent.",
  },
  {
    q: "Can I return a piece?",
    a: "We do not refund for a change of mind. If the piece you ordered is not available, or the mistake is ours — wrong item, wrong size, a fault — message us the day it arrives with photos and we will replace it or refund you.",
  },
  {
    q: "Will sold-out pieces come back?",
    a: "Sometimes, but not always in the same cloth. We work in small runs, so once a print is finished it rarely returns. If a piece you want is sold out, ask us — it may be possible to make it again.",
  },
  {
    q: "Can you make a piece in my size?",
    a: "Ask us on WhatsApp with the piece and your measurements. It depends on the style and the fabric left, so we will tell you honestly whether it can be done and how long it takes.",
  },
  {
    q: "Where are you based?",
    a: `${brand.name} is a ${brand.city} label and sells online only. There is no walk-in shop: you order here or on WhatsApp, and we deliver or send the piece by waybill.`,
  },
  {
    q: "How do I track my order?",
    a: "You get the tracking details on WhatsApp the day your order leaves us. You can also message us with your order reference at any time.",
  },
  {
    q: "How do I reach you?",
    a: `WhatsApp is fastest — ${replyTime}. You can also email ${brand.email} or follow the label on TikTok.`,
  },
];
