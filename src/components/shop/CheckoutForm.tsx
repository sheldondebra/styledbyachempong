"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Loader2,
  MapPin,
  MessageSquare,
  Truck,
  User,
} from "lucide-react";
import {
  CheckoutDiscounts,
  type AppliedCoupon,
  type AppliedGiftCard,
} from "@/components/checkout/CheckoutDiscounts";
import { CheckoutEmpty } from "@/components/checkout/CheckoutEmpty";
import { CheckoutLoading } from "@/components/checkout/CheckoutLoading";
import { ProductImage } from "@/components/ui/ProductImage";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import {
  previewCheckoutPricing,
  recomputeAppliedCouponDiscount,
} from "@/lib/checkout-pricing-client";
import { type Address, type CartItem } from "@/lib/cart-types";
import { fromMinorUnits, parseCartPrice } from "@/lib/money";

const emptyAddress: Address = {
  first_name: "",
  last_name: "",
  address_1: "",
  address_2: "",
  city: "",
  state: "AA",
  postcode: "",
  country: "GH",
  email: "",
  phone: "",
};

const inputClass =
  "mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground/30";

const labelClass =
  "text-[11px] font-medium uppercase tracking-[0.12em] text-muted";

export function CheckoutForm() {
  const router = useRouter();
  const { cart, loading: cartLoading, refresh } = useCart();
  const { formatCartTotal, formatAmount, isBaseCurrency } = useCurrency();
  const [billing, setBilling] = useState<Address>({ ...emptyAddress });
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [shipping, setShipping] = useState<Address>({ ...emptyAddress });
  const [note, setNote] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(
    null
  );
  const [appliedGiftCard, setAppliedGiftCard] =
    useState<AppliedGiftCard | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cartTotalMinor = Number(cart?.totals.total_price ?? 0);

  const effectiveCoupon = useMemo(() => {
    if (!appliedCoupon) return null;
    const discountMinor = recomputeAppliedCouponDiscount(
      {
        discountType: appliedCoupon.discountType,
        discountValue: appliedCoupon.discountValue,
        maxDiscountAmount: appliedCoupon.maxDiscountAmount,
      },
      cartTotalMinor
    );
    return { ...appliedCoupon, discountMinor };
  }, [appliedCoupon, cartTotalMinor]);

  const pricing = previewCheckoutPricing(
    cartTotalMinor,
    effectiveCoupon,
    appliedGiftCard
  );

  const dueGhs = fromMinorUnits(pricing.payAmountMinor, 2);
  const couponDiscountGhs = fromMinorUnits(pricing.couponDiscountMinor, 2);
  const giftDiscountGhs = fromMinorUnits(pricing.giftRedemptionMinor, 2);
  const fullyCovered =
    pricing.payAmountMinor <= 0 &&
    (pricing.giftRedemptionMinor > 0 || pricing.couponDiscountMinor > 0);

  function updateBilling(field: keyof Address, value: string) {
    setBilling((prev) => ({ ...prev, [field]: value }));
  }

  function updateShipping(field: keyof Address, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }));
  }

  async function finalizeOrder(reference?: string) {
    const shippingAddress = sameAsShipping ? billing : shipping;

    const completeRes = await fetch("/api/paystack/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reference,
        billing_address: billing,
        shipping_address: shippingAddress,
        customer_note: note,
        gift_card_code: appliedGiftCard?.code,
        coupon_code: effectiveCoupon?.code,
      }),
    });

    const orderData = await completeRes.json();
    if (!completeRes.ok) {
      throw new Error(orderData.message ?? "Order completion failed");
    }

    await refresh();
    const refParam = reference ? `&ref=${reference}` : "";
    router.push(
      `/order-confirmation?order=${orderData.order_number}&key=${orderData.order_key}&paid=1${refParam}`
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const initRes = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: billing.email,
          first_name: billing.first_name,
          last_name: billing.last_name,
          phone: billing.phone,
          gift_card_code: appliedGiftCard?.code,
          coupon_code: effectiveCoupon?.code,
        }),
      });

      const initData = await initRes.json();
      if (!initRes.ok) {
        throw new Error(initData.message ?? "Could not start payment");
      }

      if (initData.free_order) {
        await finalizeOrder();
        return;
      }

      const { default: PaystackPop } = await import("@paystack/inline-js");
      const paystack = new PaystackPop();
      await new Promise<void>((resolve, reject) => {
        paystack.resumeTransaction(initData.access_code, {
          onSuccess: async (transaction) => {
            try {
              await finalizeOrder(transaction.reference);
              resolve();
            } catch (err) {
              reject(err);
            }
          },
          onCancel: () => reject(new Error("Payment cancelled")),
          onError: (err) =>
            reject(new Error(err.message ?? "Payment failed")),
        });
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      if (message !== "Payment cancelled") {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  if (cartLoading) {
    return <CheckoutLoading />;
  }

  if (!cart?.items.length) {
    return <CheckoutEmpty />;
  }

  const itemCount = cart.items_count ?? cart.items.length;

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_420px]">
        <div className="space-y-6">
          <div className="mb-2 border-b border-border pb-4 lg:hidden">
            <h2 className="font-serif text-xl font-light">Your details</h2>
            <p className="mt-1 text-[13px] text-muted">
              Secure checkout · Paystack
            </p>
          </div>

          <CheckoutSection
            icon={User}
            title="Contact"
            description="Order confirmation and updates go here."
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="First name"
                required
                value={billing.first_name}
                onChange={(v) => updateBilling("first_name", v)}
                autoComplete="given-name"
              />
              <Field
                label="Last name"
                required
                value={billing.last_name}
                onChange={(v) => updateBilling("last_name", v)}
                autoComplete="family-name"
              />
            </div>
            <Field
              label="Email"
              type="email"
              required
              value={billing.email ?? ""}
              onChange={(v) => updateBilling("email", v)}
              autoComplete="email"
            />
            <Field
              label="Phone"
              type="tel"
              required
              value={billing.phone ?? ""}
              onChange={(v) => updateBilling("phone", v)}
              autoComplete="tel"
              placeholder="024 XXX XXXX"
            />
          </CheckoutSection>

          <CheckoutSection
            icon={MapPin}
            title="Billing address"
            description="Where your payment is registered."
          >
            <Field
              label="Address"
              required
              value={billing.address_1}
              onChange={(v) => updateBilling("address_1", v)}
              autoComplete="street-address"
            />
            <Field
              label="Apartment, suite, etc."
              value={billing.address_2 ?? ""}
              onChange={(v) => updateBilling("address_2", v)}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="City"
                required
                value={billing.city}
                onChange={(v) => updateBilling("city", v)}
                autoComplete="address-level2"
              />
              <Field
                label="Postcode"
                value={billing.postcode}
                onChange={(v) => updateBilling("postcode", v)}
                autoComplete="postal-code"
              />
            </div>
          </CheckoutSection>

          <CheckoutSection
            icon={Truck}
            title="Shipping"
            description="Where your order will be delivered."
          >
            <label className="flex cursor-pointer items-start gap-3 border border-border bg-surface/30 px-4 py-3.5">
              <input
                type="checkbox"
                checked={sameAsShipping}
                onChange={(e) => setSameAsShipping(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-foreground"
              />
              <span className="text-[13px] leading-snug">
                Same as billing address
              </span>
            </label>

            {!sameAsShipping && (
              <div className="space-y-5 border border-border border-t-0 bg-surface/20 p-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="First name"
                    required
                    value={shipping.first_name}
                    onChange={(v) => updateShipping("first_name", v)}
                  />
                  <Field
                    label="Last name"
                    required
                    value={shipping.last_name}
                    onChange={(v) => updateShipping("last_name", v)}
                  />
                </div>
                <Field
                  label="Address"
                  required
                  value={shipping.address_1}
                  onChange={(v) => updateShipping("address_1", v)}
                />
                <Field
                  label="City"
                  required
                  value={shipping.city}
                  onChange={(v) => updateShipping("city", v)}
                />
                <Field
                  label="Phone"
                  required
                  value={shipping.phone ?? ""}
                  onChange={(v) => updateShipping("phone", v)}
                />
              </div>
            )}
          </CheckoutSection>

          <CheckoutSection
            icon={MessageSquare}
            title="Order notes"
            description="Sizing, delivery instructions, or a gift message."
          >
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={4}
              placeholder="Any special instructions for your order…"
              className={`${inputClass} mt-0 resize-none`}
            />
          </CheckoutSection>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-border bg-background shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
            <div className="border-b border-border px-5 py-4 md:px-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                Order summary
              </p>
              <p className="mt-1 font-serif text-lg font-light">
                {itemCount} item{itemCount === 1 ? "" : "s"}
              </p>
            </div>

            <ul className="max-h-[min(36vh,280px)] divide-y divide-border overflow-y-auto px-5 md:px-6">
              {cart.items.map((item) => (
                <OrderLineItem key={item.key} item={item} />
              ))}
            </ul>

            <CheckoutDiscounts
              appliedCoupon={effectiveCoupon}
              appliedGiftCard={appliedGiftCard}
              onApplyCoupon={setAppliedCoupon}
              onRemoveCoupon={() => setAppliedCoupon(null)}
              onApplyGiftCard={setAppliedGiftCard}
              onRemoveGiftCard={() => setAppliedGiftCard(null)}
              couponDiscountMinor={pricing.couponDiscountMinor}
              giftRedemptionMinor={pricing.giftRedemptionMinor}
            />

            <div className="space-y-3 border-t border-border px-5 py-5 md:px-6">
              <div className="flex justify-between text-[13px] text-muted">
                <span>Subtotal</span>
                <span className="tabular-nums">
                  {formatCartTotal(cart.totals)}
                </span>
              </div>
              {couponDiscountGhs > 0 && effectiveCoupon && (
                <div className="flex justify-between text-[13px]">
                  <span className="text-emerald-700">
                    Promo ({effectiveCoupon.code})
                  </span>
                  <span className="tabular-nums font-medium text-emerald-700">
                    −{formatAmount(couponDiscountGhs)}
                  </span>
                </div>
              )}
              {giftDiscountGhs > 0 && (
                <div className="flex justify-between text-[13px] text-muted">
                  <span>Gift card</span>
                  <span className="tabular-nums">
                    −{formatAmount(giftDiscountGhs)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[13px] text-muted">
                <span>Shipping</span>
                <span>{itemCount >= 3 ? "Free" : "Included"}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-4 text-[15px] font-medium">
                <span>Total due</span>
                <span className="tabular-nums">{formatAmount(dueGhs)}</span>
              </div>
            </div>

            {!fullyCovered && (
              <div className="border-t border-border bg-surface/40 px-5 py-4 md:px-6">
                <div className="flex items-start gap-3">
                  <CreditCard
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-[13px] font-medium">Pay with Paystack</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      Card, mobile money, or bank transfer — encrypted and
                      secure.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!isBaseCurrency && (
              <p className="border-t border-border px-5 py-3 text-[11px] leading-relaxed text-muted md:px-6">
                Charged in GHS (₵) via Paystack. Displayed total is converted
                for reference only.
              </p>
            )}

            {error && (
              <p className="border-t border-border px-5 py-3 text-[13px] text-red-600 md:px-6">
                {error}
              </p>
            )}

            <div className="border-t border-border p-5 md:p-6">
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 bg-foreground py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-background transition-colors hover:bg-foreground/90 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing…
                  </>
                ) : fullyCovered ? (
                  <>Complete order</>
                ) : (
                  <>
                    Pay {formatAmount(dueGhs)}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-[11px] text-muted">
                <Link
                  href="/cart"
                  className="underline-offset-4 hover:underline"
                >
                  Return to cart
                </Link>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}

function CheckoutSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-border bg-background">
      <div className="flex gap-4 border-b border-border px-5 py-4 md:px-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-surface/60">
          <Icon className="h-[18px] w-[18px] text-muted" strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="text-[14px] font-medium">{title}</h2>
          <p className="mt-0.5 text-[12px] text-muted">{description}</p>
        </div>
      </div>
      <div className="space-y-5 p-5 md:p-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function OrderLineItem({ item }: { item: CartItem }) {
  const { formatAmount } = useCurrency();
  const lineTotal = parseCartPrice(item.totals.line_total, 2);
  const imageSrc = item.images[0]?.thumbnail ?? item.images[0]?.src ?? "";

  return (
    <li className="flex gap-3 py-4">
      <Link
        href={`/shop/${item.slug}`}
        className="relative h-[4.5rem] w-16 shrink-0 overflow-hidden bg-surface"
      >
        {imageSrc ? (
          <ProductImage
            src={imageSrc}
            alt={item.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[10px] text-muted">
            —
          </div>
        )}
      </Link>
      <div className="min-w-0 flex-1">
        <Link
          href={`/shop/${item.slug}`}
          className="block truncate font-serif text-[14px] font-light transition-opacity hover:opacity-70"
        >
          {item.name}
        </Link>
        <p className="mt-0.5 text-[12px] text-muted">Qty {item.quantity}</p>
      </div>
      <span className="shrink-0 text-[13px] tabular-nums">
        {formatAmount(lineTotal)}
      </span>
    </li>
  );
}
