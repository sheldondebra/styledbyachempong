const PAYSTACK_BASE = "https://api.paystack.co";

function getSecretKey() {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) {
    throw new Error("Paystack is not configured. Set PAYSTACK_SECRET_KEY.");
  }
  return key;
}

export type PaystackInitializeResult = {
  access_code: string;
  authorization_url: string;
  reference: string;
};

export type PaystackVerifyResult = {
  status: "success" | "failed" | "abandoned" | string;
  reference: string;
  amount: number;
  currency: string;
  paid_at: string | null;
  channel: string;
};

type PaystackResponse<T> = {
  status: boolean;
  message: string;
  data: T;
};

async function paystackRequest<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${PAYSTACK_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${getSecretKey()}`,
      "Content-Type": "application/json",
      ...(init?.headers as Record<string, string>),
    },
    cache: "no-store",
  });

  const payload = (await res.json()) as PaystackResponse<T>;

  if (!res.ok || !payload.status) {
    throw new Error(payload.message ?? "Paystack request failed");
  }

  return payload.data;
}

export function createPaymentReference() {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  return `ac_${Date.now()}_${suffix}`;
}

export async function initializeTransaction(input: {
  email: string;
  amount: number;
  currency: string;
  reference: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  metadata?: Record<string, unknown>;
}) {
  return paystackRequest<PaystackInitializeResult>("/transaction/initialize", {
    method: "POST",
    body: JSON.stringify({
      email: input.email,
      amount: input.amount,
      currency: input.currency,
      reference: input.reference,
      first_name: input.firstName,
      last_name: input.lastName,
      phone: input.phone,
      metadata: input.metadata,
    }),
  });
}

export async function verifyTransaction(reference: string) {
  return paystackRequest<PaystackVerifyResult>(
    `/transaction/verify/${encodeURIComponent(reference)}`
  );
}
