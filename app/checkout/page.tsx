
import CheckoutForm from "@/components/CheckoutForm";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#fff8fb] px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/cart"
          className="text-sm font-medium text-pink-600 hover:underline"
        >
          ← Back to Cart
        </Link>

        <div className="mb-10 mt-8">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-pink-500">
            Almost there!
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#493746]">
            Checkout ♡
          </h1>

          <p className="mt-3 text-[#806b7a]">
            Complete your details and get ready for something delicious.
          </p>
        </div>

        <CheckoutForm />
      </div>
    </main>
  );
}
