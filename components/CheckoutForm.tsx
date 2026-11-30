
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CheckoutForm() {
  const router = useRouter();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("delivery");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cash");

  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your shopping cart is empty.");
      return;
    }

    if (!name.trim() || !phone.trim()) {
      setError("Please complete your personal information.");
      return;
    }

    if (method === "delivery" && !address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    const order = {
      orderNumber: `SW-${Date.now()}`,
      customer: name,
      phone,
      method,
      address: method === "delivery" ? address : "Store pickup",
      payment,
      items: cartItems,
      total: cartTotal,
      createdAt: new Date().toISOString(),
    };

    sessionStorage.setItem("sweetshop-order", JSON.stringify(order));

    clearCart();

    router.push("/order-confirmation");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-[#493746]">
          Customer Information
        </h2>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#493746]">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#493746]">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              required
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-[#493746]">
          How would you like to receive your order?
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={`cursor-pointer rounded-2xl border p-5 ${
            method === "delivery"
              ? "border-pink-500 bg-pink-50"
              : "border-pink-100"
          }`}>
            <input
              type="radio"
              name="method"
              value="delivery"
              checked={method === "delivery"}
              onChange={() => setMethod("delivery")}
            />
            <span className="ml-3 font-semibold text-[#493746]">
              Home Delivery 🚚
            </span>
          </label>

          <label className={`cursor-pointer rounded-2xl border p-5 ${
            method === "pickup"
              ? "border-pink-500 bg-pink-50"
              : "border-pink-100"
          }`}>
            <input
              type="radio"
              name="method"
              value="pickup"
              checked={method === "pickup"}
              onChange={() => setMethod("pickup")}
            />
            <span className="ml-3 font-semibold text-[#493746]">
              Store Pickup 🏪
            </span>
          </label>
        </div>

        {method === "delivery" && (
          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-[#493746]">
              Delivery Address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your complete address"
              required
              rows={3}
              className="w-full rounded-xl border border-pink-100 px-4 py-3 outline-none focus:border-pink-400"
            />
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-[#493746]">
          Payment Method
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={`cursor-pointer rounded-2xl border p-5 ${
            payment === "cash"
              ? "border-pink-500 bg-pink-50"
              : "border-pink-100"
          }`}>
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={payment === "cash"}
              onChange={() => setPayment("cash")}
            />
            <span className="ml-3 font-semibold text-[#493746]">
              Cash 💵
            </span>
          </label>

          <label className={`cursor-pointer rounded-2xl border p-5 ${
            payment === "online"
              ? "border-pink-500 bg-pink-50"
              : "border-pink-100"
          }`}>
            <input
              type="radio"
              name="payment"
              value="online"
              checked={payment === "online"}
              onChange={() => setPayment("online")}
            />
            <span className="ml-3 font-semibold text-[#493746]">
              Online Payment 💳
            </span>
          </label>
        </div>

        {payment === "online" && (
          <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            Online payment is currently a demo option.
            No money will be charged.
          </p>
        )}
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-[#493746]">
          Order Summary
        </h2>

        <div className="mt-5 space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between gap-4 text-sm">
              <span className="text-[#806b7a]">
                {item.name} × {item.quantity}
              </span>
              <span className="font-semibold text-[#493746]">
                {(item.price * item.quantity).toLocaleString()} MRU
              </span>
            </div>
          ))}
        </div>

        <div className="my-5 border-t border-pink-100" />

        <div className="flex justify-between text-lg font-bold text-[#493746]">
          <span>Subtotal</span>
          <span>{cartTotal.toLocaleString()} MRU</span>
        </div>

        <p className="mt-2 text-xs text-[#806b7a]">
          Delivery charges, if applicable, will be confirmed separately.
        </p>
      </section>

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={cartItems.length === 0}
        className="w-full rounded-full bg-pink-500 py-4 font-bold text-white transition hover:bg-pink-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Place My Order ♡
      </button>

    </form>
  );
}
