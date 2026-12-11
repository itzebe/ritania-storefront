import { studioLabel } from "./brand";

export type DeliveryZone = { id: string; label: string; fee: number; eta: string };

export const deliveryZones: DeliveryZone[] = [
  { id: "lagos-island", label: "Lagos Island / Victoria Island / Lekki", fee: 2500, eta: "1–2 working days" },
  { id: "lagos-mainland", label: "Lagos mainland (Ikeja, Surulere, Yaba…)", fee: 3000, eta: "1–2 working days" },
  { id: "southwest", label: "Ogun, Oyo, Osun, Ondo, Ekiti", fee: 4500, eta: "2–3 working days" },
  { id: "abuja", label: "Abuja (FCT)", fee: 5500, eta: "2–3 working days" },
  { id: "south-south", label: "Rivers, Delta, Edo, Akwa Ibom, Cross River", fee: 6000, eta: "3–4 working days" },
  { id: "southeast", label: "Enugu, Anambra, Imo, Abia, Ebonyi", fee: 6000, eta: "3–4 working days" },
  { id: "north", label: "Northern states (Kano, Kaduna, Plateau…)", fee: 7000, eta: "3–5 working days" },
  { id: "pickup", label: `Pick up at the ${studioLabel}`, fee: 0, eta: "Ready in 24 hours" },
];

export function findZone(id: string): DeliveryZone | undefined {
  return deliveryZones.find((z) => z.id === id);
}

/** Free delivery on Lagos orders over this amount. */
export const FREE_DELIVERY_THRESHOLD = 150_000;
