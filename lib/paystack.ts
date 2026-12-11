import "server-only";

const BASE = "https://api.paystack.co";

export function paystackConfigured(): boolean {
  return Boolean(process.env.PAYSTACK_SECRET_KEY);
}

function key(): string {
  const k = process.env.PAYSTACK_SECRET_KEY;
  if (!k) throw new Error("PAYSTACK_NOT_CONFIGURED");
  return k;
}

type InitInput = {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl: string;
  metadata: Record<string, unknown>;
};

export async function initializeTransaction(input: InitInput) {
  const res = await fetch(`${BASE}/transaction/initialize`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      email: input.email,
      amount: input.amountKobo,
      reference: input.reference,
      callback_url: input.callbackUrl,
      currency: "NGN",
      channels: ["card", "bank", "ussd", "bank_transfer", "mobile_money"],
      metadata: input.metadata,
    }),
    cache: "no-store",
  });
  const json = (await res.json()) as {
    status: boolean;
    message: string;
    data?: { authorization_url: string; access_code: string; reference: string };
  };
  if (!res.ok || !json.status || !json.data) {
    throw new Error(json.message || `Paystack rejected the transaction (${res.status})`);
  }
  return json.data;
}

export type VerifiedTransaction = {
  status: string;
  reference: string;
  amount: number;
  currency: string;
  channel?: string;
  customer?: { email?: string; name?: string; phone?: string };
  metadata?: Record<string, unknown>;
  paidAt?: string;
};

export async function verifyTransaction(reference: string): Promise<VerifiedTransaction> {
  const res = await fetch(`${BASE}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${key()}` },
    cache: "no-store",
  });
  const json = (await res.json()) as { status: boolean; message: string; data?: VerifiedTransaction };
  if (!res.ok || !json.status || !json.data) {
    throw new Error(json.message || `Could not verify payment (${res.status})`);
  }
  return json.data;
}
