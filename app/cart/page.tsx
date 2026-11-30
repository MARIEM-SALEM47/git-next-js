
"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
    clearCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#fff8fb] px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-pink-500">
            Your sweet selection
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#493746]">
            Shopping Cart
          </h1>
          <p className="mt-2 text-[#806b7a]">
            Everything delicious, all in one place.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="text-6xl">🧁</div>
            <h2 className="mt-5 text-2xl font-bold text-[#493746]">
              Your cart is empty
            </h2>
            <p className="mt-3 text-[#806b7a]">
              Looks like you haven't added any treats yet.
            </p>

            <Link
              href="/menu"
              className="mt-7 inline-block rounded-full bg-pink-500 px-8 py-3 font-semibold text-white transition hover:bg-pink-600"
            >
              Explore our desserts
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

            <section className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-full rounded-xl object-cover sm:w-28"
                  />

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#493746]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-pink-600 font-semibold">
                      {item.price.toLocaleString()} MRU
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-3 text-sm text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="h-9 w-9 rounded-full bg-pink-100 text-pink-700 disabled:opacity-40"
                    >
                      −
                    </button>

                    <span className="font-semibold text-[#493746]">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="h-9 w-9 rounded-full bg-pink-100 text-pink-700"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-bold text-[#493746] sm:w-28 sm:text-right">
                    {(item.price * item.quantity).toLocaleString()} MRU
                  </p>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-red-500 hover:underline"
              >
                Clear entire cart
              </button>
            </section>

            <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#493746]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-[#806b7a]">
                <span>Subtotal</span>
                <span>{cartTotal.toLocaleString()} MRU</span>
              </div>

              <div className="mt-4 flex justify-between text-[#806b7a]">
                <span>Delivery</span>
                <span>Calculated later</span>
              </div>

              <div className="my-5 border-t border-pink-100" />

              <div className="flex justify-between text-lg font-bold text-[#493746]">
                <span>Total</span>
                <span>{cartTotal.toLocaleString()} MRU</span>
              </div>

              <Link
                href="/checkout"
                className="mt-7 block rounded-full bg-pink-500 py-3 text-center font-semibold text-white transition hover:bg-pink-600"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/menu"
                className="mt-4 block text-center text-sm text-pink-600 hover:underline"
              >
                Continue shopping
              </Link>
            </aside>

          </div>
        )}
      </div>
    </main>
  );
}
