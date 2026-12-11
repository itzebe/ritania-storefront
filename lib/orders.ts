import "server-only";
import { readJson, writeText } from "./storage";
import type { Order } from "./types";

const FILE = "data/orders.json";

export async function getOrders(): Promise<Order[]> {
  const list = await readJson<Order[]>(FILE, []);
  return list.sort((a, b) => (a.paidAt < b.paidAt ? 1 : -1));
}

/** Idempotent: a re-visited receipt page never duplicates the order. */
export async function recordOrder(order: Order): Promise<Order> {
  const list = await readJson<Order[]>(FILE, []);
  const existing = list.find((o) => o.reference === order.reference);
  if (existing) return existing;
  await writeText(FILE, JSON.stringify([order, ...list], null, 2) + "\n", `Order ${order.reference} paid`);
  return order;
}
