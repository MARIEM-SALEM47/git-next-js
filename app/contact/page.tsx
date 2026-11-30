
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-pink-50 px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-pink-500">
            We'd love to hear from you
          </p>

          <h1 className="mb-4 text-4xl font-bold text-gray-800">
            Get in Touch ♡
          </h1>

          <p className="text-gray-600">
            Have a question or suggestion?
            Send us a message!
          </p>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
