export type DeliveryZone = {
  id: string;
  label: string;
  /** Charged at checkout — the bottom of the owner's quoted range. */
  fee: number;
  /** Top of the range, shown to the customer as the confirmed ceiling. */
  feeMax: number;
  eta: string;
};

export const deliveryZones: DeliveryZone[] = [
  {
    id: "lagos",
    label: "Lagos and close by",
    fee: 2500,
    feeMax: 3000,
    eta: "1–2 working days",
  },
  {
    id: "nationwide",
    label: "Outside Lagos (waybill)",
    fee: 3500,
    feeMax: 4000,
    eta: "2–4 working days",
  },
];

export function findZone(id: string): DeliveryZone | undefined {
  return deliveryZones.find((z) => z.id === id);
}

/**
 * Delivery is priced by distance and confirmed per order, so the site charges the
 * bottom of the range and the owner settles the difference before dispatch.
 */
export const deliveryNote =
  "Lagos and close by is ₦2,500–₦3,000; outside Lagos by waybill is ₦3,500–₦4,000. We charge the lower fee now and confirm the exact one on WhatsApp before the piece is sent.";
