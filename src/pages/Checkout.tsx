import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, LoaderCircle, ShieldCheck } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { useCart } from "../context/CartContext";
import { createOrder, type CreatedOrder } from "../lib/commerce";

const initialForm = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  postalCode: "",
};

export const Checkout: React.FC = () => {
  const { cartItems, subtotal, shippingFee, total, giftNote, ritualWrapping, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [order, setOrder] = useState<CreatedOrder | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const created = await createOrder({
        ...form,
        giftNote,
        ritualWrapping,
        items: cartItems.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
      });
      setOrder(created);
      clearCart();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "We could not place your order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <PageTransition>
        <section className="max-w-xl mx-auto px-6 py-24 text-center">
          <CheckCircle2 className="w-16 h-16 text-rose-gold mx-auto mb-6" />
          <p className="text-xs uppercase tracking-[0.2em] text-cacao/50 font-bold">Order confirmed</p>
          <h1 className="font-heading text-4xl text-cacao mt-2">Thank you for your order</h1>
          <p className="text-cacao/70 mt-5">Your order number is <strong>{order.orderNumber}</strong>.</p>
          <p className="text-cacao/70 mt-2">Total: <strong>₹{order.total}</strong> · Cash on delivery</p>
          <p className="text-sm text-cacao/55 mt-5">We’ll contact you on the supplied phone number before dispatch.</p>
          <Link to="/shop" className="inline-block rounded-full bg-cacao text-ivory px-7 py-3 mt-8 font-semibold">Continue shopping</Link>
        </section>
      </PageTransition>
    );
  }

  if (cartItems.length === 0) {
    return (
      <PageTransition>
        <section className="max-w-xl mx-auto px-6 py-24 text-center">
          <h1 className="font-heading text-4xl text-cacao">Your cart is empty</h1>
          <Link to="/shop" className="inline-block rounded-full bg-cacao text-ivory px-7 py-3 mt-8 font-semibold">Browse the boutique</Link>
        </section>
      </PageTransition>
    );
  }

  const update = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-6 py-14">
        <h1 className="font-heading text-4xl sm:text-5xl text-cacao text-left mb-10">Checkout</h1>
        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          <section className="bg-white border border-border/60 rounded-[2rem] p-6 sm:p-8 text-left">
            <h2 className="font-heading text-2xl text-cacao mb-6">Delivery details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="sm:col-span-2 text-sm text-cacao/70">Email<input required name="email" type="email" autoComplete="email" value={form.email} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="text-sm text-cacao/70">First name<input required name="firstName" autoComplete="given-name" maxLength={80} value={form.firstName} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="text-sm text-cacao/70">Last name<input required name="lastName" autoComplete="family-name" maxLength={80} value={form.lastName} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="sm:col-span-2 text-sm text-cacao/70">Phone<input required name="phone" type="tel" autoComplete="tel" pattern="[0-9+() \-]{8,24}" value={form.phone} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="sm:col-span-2 text-sm text-cacao/70">Address<input required name="address1" autoComplete="address-line1" maxLength={160} value={form.address1} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="sm:col-span-2 text-sm text-cacao/70">Apartment, suite, etc. (optional)<input name="address2" autoComplete="address-line2" maxLength={160} value={form.address2} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="text-sm text-cacao/70">City<input required name="city" autoComplete="address-level2" maxLength={80} value={form.city} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="text-sm text-cacao/70">State<input required name="state" autoComplete="address-level1" maxLength={80} value={form.state} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
              <label className="text-sm text-cacao/70">PIN code<input required name="postalCode" autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} value={form.postalCode} onChange={update} className="mt-1 w-full rounded-xl border border-border px-4 py-3 text-cacao" /></label>
            </div>
          </section>

          <aside className="bg-white border border-border/60 rounded-[2rem] p-7 text-left lg:sticky lg:top-28">
            <h2 className="font-heading text-2xl text-cacao mb-5">Order summary</h2>
            <ul className="space-y-3 border-b border-border/50 pb-5">
              {cartItems.map((item) => <li key={item.product.id} className="flex justify-between gap-4 text-sm"><span>{item.product.name} × {item.quantity}</span><strong>₹{item.product.price * item.quantity}</strong></li>)}
            </ul>
            <div className="space-y-2 py-5 text-sm border-b border-border/50">
              <p className="flex justify-between"><span>Subtotal</span><strong>₹{subtotal}</strong></p>
              <p className="flex justify-between"><span>Shipping</span><strong>{shippingFee ? `₹${shippingFee}` : "Free"}</strong></p>
              {ritualWrapping && <p className="flex justify-between"><span>Gift wrapping</span><strong>₹149</strong></p>}
            </div>
            <p className="flex justify-between text-xl font-heading py-5"><span>Total</span><strong>₹{total}</strong></p>
            <div className="rounded-xl bg-ivory p-4 text-sm text-cacao/70 flex gap-3 mb-5"><ShieldCheck className="w-5 h-5 text-rose-gold shrink-0" /><span><strong className="block text-cacao">Cash on delivery</strong>Pay when your order arrives.</span></div>
            {error && <p role="alert" className="rounded-xl bg-red-50 text-red-800 p-3 text-sm mb-4">{error}</p>}
            <button disabled={submitting} className="w-full rounded-full bg-cacao text-ivory py-4 font-semibold disabled:opacity-60 flex items-center justify-center gap-2">
              {submitting && <LoaderCircle className="w-4 h-4 animate-spin" />}
              {submitting ? "Placing order…" : "Place COD order"}
            </button>
            <p className="text-[11px] text-cacao/50 mt-4 text-center">By ordering, you agree to our store policies.</p>
          </aside>
        </form>
      </div>
    </PageTransition>
  );
};
