import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | Image Tools",
  description: "Thank you for contacting Image Tools. We’ve received your message.",
};

export default function ContactThankYou() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-black dark:text-white">
        Thank You!
      </h1>

      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Your message has been sent successfully. We appreciate you taking the
        time to reach out.
      </p>

      <p className="mt-2 text-sm text-zinc-500">
        If your message requires a response, we’ll get back to you soon.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-black px-6 py-3 text-white hover:bg-zinc-800"
        >
          Back to Home
        </Link>

        <Link
          href="/contact"
          className="rounded-lg border px-6 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          Contact Again
        </Link>
      </div>
    </section>
  );
}
