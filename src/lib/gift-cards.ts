import { createAdminClient } from "@/lib/supabase/admin";
import { fromMinorUnits, toMinorUnits } from "@/lib/money";
import { formatGiftCardCode } from "@/lib/gift-cards-shared";

export {
  GIFT_CARD_MAX_FALLBACK as GIFT_CARD_MAX,
  formatGiftCardCode,
  getGiftCardPricing,
} from "@/lib/gift-cards-shared";
export type { GiftCardPricing } from "@/lib/gift-cards-shared";

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export type GiftCardRecord = {
  id: string;
  code: string;
  initial_balance: number;
  balance: number;
  currency: string;
  status: string;
  purchaser_email: string;
  purchaser_name: string | null;
  recipient_email: string | null;
  recipient_name: string | null;
  personal_message: string | null;
  payment_reference: string | null;
  expires_at: string | null;
  created_at: string;
};

export type ValidateGiftCardResult =
  | { valid: true; id: string; code: string; balance: number; currency: string }
  | { valid: false; message: string };

function randomSegment(length: number) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
}

export async function generateUniqueGiftCardCode(maxAttempts = 8) {
  const admin = createAdminClient();

  for (let i = 0; i < maxAttempts; i++) {
    const code = `SBAC-${randomSegment(4)}-${randomSegment(4)}`;
    const { data } = await admin
      .from("gift_cards")
      .select("id")
      .eq("code", code)
      .maybeSingle();

    if (!data) return code;
  }

  throw new Error("Could not generate a unique gift card code");
}

export async function validateGiftCard(rawCode: string): Promise<ValidateGiftCardResult> {
  const code = formatGiftCardCode(rawCode);
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("gift_cards")
    .select("id, code, balance, currency, status, expires_at")
    .eq("code", code)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return { valid: false, message: "Gift card not found" };
  if (data.status === "disabled") {
    return { valid: false, message: "This gift card is no longer active" };
  }
  if (data.status === "depleted" || Number(data.balance) <= 0) {
    return { valid: false, message: "This gift card has no remaining balance" };
  }
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return { valid: false, message: "This gift card has expired" };
  }

  return {
    valid: true,
    id: data.id,
    code: data.code,
    balance: Number(data.balance),
    currency: data.currency,
  };
}

export type CreateGiftCardInput = {
  amountGhs: number;
  purchaserEmail: string;
  purchaserName?: string;
  recipientEmail?: string;
  recipientName?: string;
  personalMessage?: string;
  paymentReference: string;
};

export async function createGiftCard(input: CreateGiftCardInput) {
  const admin = createAdminClient();
  const code = await generateUniqueGiftCardCode();

  const expiresAt = new Date();
  expiresAt.setFullYear(expiresAt.getFullYear() + 1);

  const { data, error } = await admin
    .from("gift_cards")
    .insert({
      code,
      initial_balance: input.amountGhs,
      balance: input.amountGhs,
      currency: "GHS",
      status: "active",
      purchaser_email: input.purchaserEmail,
      purchaser_name: input.purchaserName ?? null,
      recipient_email: input.recipientEmail ?? null,
      recipient_name: input.recipientName ?? null,
      personal_message: input.personalMessage ?? null,
      payment_reference: input.paymentReference,
      expires_at: expiresAt.toISOString(),
    })
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to create gift card");
  }

  return data as GiftCardRecord;
}

export async function getGiftCardByReference(reference: string) {
  const admin = createAdminClient();
  const { data } = await admin
    .from("gift_cards")
    .select("*")
    .eq("payment_reference", reference)
    .maybeSingle();

  return (data as GiftCardRecord | null) ?? null;
}

export type CheckoutGiftCardResolution = {
  payAmountMinor: number;
  giftRedemptionMinor: number;
  giftCardId: string | null;
  giftCardCode: string | null;
};

export async function resolveCheckoutGiftCard(
  cartTotalMinor: number,
  rawCode?: string | null
): Promise<CheckoutGiftCardResolution> {
  if (!rawCode?.trim()) {
    return {
      payAmountMinor: cartTotalMinor,
      giftRedemptionMinor: 0,
      giftCardId: null,
      giftCardCode: null,
    };
  }

  const validation = await validateGiftCard(rawCode);
  if (!validation.valid) {
    throw new Error(validation.message);
  }

  const balanceMinor = toMinorUnits(validation.balance, 2);
  const giftRedemptionMinor = Math.min(balanceMinor, cartTotalMinor);

  return {
    payAmountMinor: cartTotalMinor - giftRedemptionMinor,
    giftRedemptionMinor,
    giftCardId: validation.id,
    giftCardCode: validation.code,
  };
}

export async function redeemGiftCard(
  giftCardId: string,
  amountGhs: number,
  orderId: string
) {
  const admin = createAdminClient();

  const { data: card, error: fetchError } = await admin
    .from("gift_cards")
    .select("id, balance, status")
    .eq("id", giftCardId)
    .single();

  if (fetchError || !card) throw new Error("Gift card not found");
  if (card.status !== "active") throw new Error("Gift card is not active");

  const balance = Number(card.balance);
  if (amountGhs > balance) {
    throw new Error("Gift card balance is insufficient");
  }

  const newBalance = Math.round((balance - amountGhs) * 100) / 100;

  const { error: updateError } = await admin
    .from("gift_cards")
    .update({
      balance: newBalance,
      status: newBalance <= 0 ? "depleted" : "active",
    })
    .eq("id", giftCardId);

  if (updateError) throw new Error(updateError.message);

  const { error: redemptionError } = await admin
    .from("gift_card_redemptions")
    .insert({
      gift_card_id: giftCardId,
      order_id: orderId,
      amount: amountGhs,
    });

  if (redemptionError) throw new Error(redemptionError.message);
}

export function giftRedemptionGhs(minorUnits: number) {
  return fromMinorUnits(minorUnits, 2);
}
