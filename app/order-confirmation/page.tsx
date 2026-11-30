
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type Order = {
  orderNumber: string;
  customer: string;
  phone: string;
  method: string;
  address: string;
  payment: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
};

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("sweetshop-order");

    if (savedOrder) {
      try {
        setOrder(JSON.parse(savedOrder) as Order);
      } catch {
        setOrder(null);
      }
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff8fb]">
        <p className="text-[#806b7a]">Loading your order...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fff8fb] px-6 py-12">
        <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-6xl">🧁</div>
          <h1 className="mt-5 text-2xl font-bold text-[#493746]">
            No order found
          </h1>
          <p className="mt-3 text-[#806b7a]">
            You don't have a recent order to display.
          </p>
          <Link
            href="/menu"
            className="mt-7 inline-block rounded-full bg-pink-500 px-8 py-3 font-semibold text-white hover:bg-pink-600"
          >
            Explore Desserts
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8fb] px-6 py-12">
      <div className="mx-auto max-w-3xl">

        {/* Success Header */}
        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
            ✓
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-pink-500">
            Sweet Success!
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#493746]">
            Order Confirmed!
          </h1>

          <p className="mx-auto mt-4 max-w-md text-[#806b7a]">
            Thank you for choosing us, {order.customer}!
            Your delicious treats are one step closer.
          </p>
        </div>

        {/* Order Number */}
        <section className="mt-10 rounded-3xl bg-white p-6 text-center shadow-sm">
          <p className="text-sm text-[#806b7a]">
            Your Order Number
          </p>
          <h2 className="mt-2 text-2xl font-bold text-pink-600">
            {order.orderNumber}
          </h2>
          <p className="mt-3 text-xs text-[#806b7a]">
            Please keep this number for your reference.
          </p>
        </section>

        {/* Customer Details */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-[#493746]">
            Customer Details
          </h2>

          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#806b7a]">Name</span>
              <span className="font-semibold text-[#493746]">
                {order.customer}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#806b7a]">Phone</span>
              <span className="font-semibold text-[#493746]">
                {order.phone}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#806b7a]">Receiving Method</span>
              <span className="font-semibold text-[#493746]">
                {order.method === "delivery" ? "Home Delivery" : "Store Pickup"}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#806b7a]">
                {order.method === "delivery" ? "Address" : "Pickup"}
              </span>
              <span className="max-w-[60%] text-right font-semibold text-[#493746]">
                {order.address}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#806b7a]">Payment</span>
              <span className="font-semibold text-[#493746]">
                {order.payment === "cash" ? "Cash" : "Online Payment"}
              </span>
            </div>
          </div>
        </section>

        {/* Ordered Desserts */}
        <section className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-[#493746]">
            Your Desserts 🍰
          </h2>

          <div className="mt-6 space-y-5">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-[#493746]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#806b7a]">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-[#493746]">
                  {(item.price * item.quantity).toLocaleString()} MRU
                </p>
              </div>
            ))}
          </div>

          <div className="my-6 border-t border-pink-100" />

          <div className="flex justify-between text-lg font-bold text-[#493746]">
            <span>Total</span>
            <span>{order.total.toLocaleString()} MRU</span>
          </div>
        </section>

        {/* Back to Shop */}
        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-block rounded-full bg-pink-500 px-10 py-4 font-semibold text-white transition hover:bg-pink-600"
          >
            Continue Shopping ♡
          </Link>

          <p className="mt-5 text-sm text-[#806b7a]">
            Made with love and a little sugar. ♡
          </p>
        </div>

      </div>
    </main>
  );
}
