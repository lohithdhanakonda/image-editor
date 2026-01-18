import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Image Tools",
  description:
    "Get in touch with Image Tools for questions, feedback, or suggestions.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-black dark:text-white">
        Contact Us
      </h1>

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
        Have a question, feedback, or suggestion? Fill out the form below and
        we’ll review your message.
      </p>

      {/* Contact Form */}
      <form
        action="https://formspree.io/f/xbddgwlv"
        method="POST"
        className="mt-8 space-y-5"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea
            name="message"
            required
            rows={4}
            className="w-full rounded-md border px-3 py-2 text-sm"
            placeholder="Your message..."
          />
        </div>

        {/* Optional hidden field */}
        <input
          type="hidden"
          name="_redirect"
          value="https://imagetools.co.in/contact/thank-you"
        />

        <button
          type="submit"
          className="
      w-full sm:w-auto
      rounded-lg
      bg-black
      px-6
      py-3
      text-white
      transition
      hover:bg-zinc-800
    "
        >
          Send Message
        </button>
      </form>

      {/* Honest Note */}
      <p className="mt-6 text-xs text-zinc-500 leading-6">
        Note: This contact form is provided for general inquiries and feedback.
        Image Tools does not store or process uploaded images. Responses may not
        be immediate.
      </p>
    </section>
  );
}
