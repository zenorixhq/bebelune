"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Tag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { storeConfig } from "@/config/store.config";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [region, setRegion] = useState<"kerala" | "outside">("kerala");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "cod" | "whatsapp">("upi");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const couponObj = storeConfig.commerce.activeCoupons.find(
    (c) => c.code === appliedCoupon
  );
  const discountTotal = couponObj
    ? couponObj.discountType === "percentage"
      ? Math.round((subtotal * couponObj.amount) / 100)
      : couponObj.amount
    : 0;
  const shippingFee =
    subtotal >= storeConfig.commerce.freeShippingThreshold
      ? 0
      : region === "kerala"
      ? storeConfig.commerce.shippingFeeKerala
      : storeConfig.commerce.shippingFeeOutsideKerala;
  const grandTotal = Math.max(0, subtotal - discountTotal + shippingFee);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const found = storeConfig.commerce.activeCoupons.find((c) => c.code === code);
    if (!found) {
      setCouponMsg("Invalid coupon code.");
      return;
    }
    if (found.minSpend && subtotal < found.minSpend) {
      setCouponMsg(`Minimum spend of ${formatPrice(found.minSpend)} required.`);
      return;
    }
    setAppliedCoupon(found.code);
    setCouponMsg(`Applied ${found.code}: ${found.description}`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          shippingAddress: address,
          region,
          paymentMethod,
          items: items.map((i) => ({
            title: i.title,
            size: i.size,
            quantity: i.quantity,
            price: i.price,
          })),
          subtotal,
          discountTotal,
          shippingFee,
          grandTotal,
        }),
      });
      const created = res.ok ? await res.json() : { orderNumber: `BL-${Date.now().toString().slice(-4)}` };
      setOrderNumber(created.orderNumber);
      clearCart();
    } finally {
      setSubmitting(false);
    }
  };

  if (orderNumber) {
    return (
      <div className="container py-20 max-w-lg text-center space-y-4">
        <CheckCircle2 className="w-14 h-14 mx-auto text-[#4A6741]" />
        <h1 className="font-serif text-4xl font-medium text-espresso">
          Thank you for your order!
        </h1>
        <p className="text-sm text-taupe">
          Your order <strong className="text-espresso">{orderNumber}</strong> has been
          received. We&apos;ll prepare your little package with care.
        </p>
        <div className="pt-4 flex justify-center gap-3">
          <Link
            href="/products"
            className="px-6 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
          >
            Continue Shopping
          </Link>
          <Link
            href="/admin"
            className="px-6 py-2.5 rounded-full border border-espresso text-espresso text-sm font-medium"
          >
            View in Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 sm:py-12">
      <h1 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mb-8">
        Checkout
      </h1>

      {items.length === 0 ? (
        <div className="bg-card border border-border rounded-3xl p-12 text-center space-y-4">
          <p className="text-taupe">Your shopping bag is empty.</p>
          <Link
            href="/products"
            className="inline-block px-7 py-3 rounded-full bg-espresso text-cream text-sm font-medium"
          >
            Explore Shop All
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 bg-card border border-border rounded-3xl p-6 space-y-5">
            <h2 className="font-serif text-2xl font-medium">Delivery Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-taupe">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-taupe">
                  Phone Number
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-taupe">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-taupe">
                Full Shipping Address
              </label>
              <textarea
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-cream text-sm outline-none focus:border-espresso"
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-taupe block">
                Shipping Region
              </span>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "kerala", label: "Inside Kerala (Rs. 50)" },
                  { id: "outside", label: "Outside Kerala (Rs. 80)" },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRegion(r.id as "kerala" | "outside")}
                    className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium ${
                      region === r.id
                        ? "border-espresso bg-sand text-espresso"
                        : "border-border bg-cream text-taupe"
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-taupe block">
                Payment Method
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "upi", label: "UPI / Card" },
                  { id: "cod", label: "Cash on Delivery" },
                  { id: "whatsapp", label: "WhatsApp Assist" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as "upi" | "cod" | "whatsapp")}
                    className={`py-2.5 px-2 rounded-xl border text-xs font-medium ${
                      paymentMethod === m.id
                        ? "border-espresso bg-sand text-espresso"
                        : "border-border bg-cream text-taupe"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-card border border-border rounded-3xl p-6 space-y-5">
            <h2 className="font-serif text-2xl font-medium">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex gap-3 items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-16 rounded-lg object-cover border border-border"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-taupe">
                      {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon */}
            <div className="pt-3 border-t border-border space-y-2">
              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 bg-cream border border-border rounded-full px-3.5 py-2">
                  <Tag className="w-3.5 h-3.5 text-taupe" />
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (BEBELUNE5)"
                    className="bg-transparent text-xs outline-none w-full uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="px-4 py-2 rounded-full border border-espresso text-xs font-medium hover:bg-espresso hover:text-cream transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponMsg && <p className="text-xs text-espresso">{couponMsg}</p>}
            </div>

            <div className="space-y-2 text-sm pt-3 border-t border-border">
              <div className="flex justify-between">
                <span className="text-taupe">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discountTotal > 0 && (
                <div className="flex justify-between text-[#4A6741]">
                  <span>Discount ({appliedCoupon})</span>
                  <span>−{formatPrice(discountTotal)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-taupe">Shipping</span>
                <span>{shippingFee === 0 ? "Free" : formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-border">
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors disabled:opacity-60"
            >
              {submitting ? "Placing Order..." : `Place Order · ${formatPrice(grandTotal)}`}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
