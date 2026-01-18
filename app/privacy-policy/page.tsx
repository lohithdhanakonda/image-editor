import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Image Tools",
  description:
    "Privacy policy for Image Tools. Learn how we handle data, cookies, and user privacy.",
};

export default function PrivacyPolicy() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-black dark:text-white">
        Privacy Policy
      </h1>

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <div className="mt-8 space-y-6 text-sm text-zinc-700 dark:text-zinc-300 leading-7">
        <p>
          Welcome to <strong>Image Tools</strong>. Your privacy is important to
          us. This Privacy Policy document explains what information we collect
          and how we use it.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          1. Information We Do Not Collect
        </h2>
        <p>
          Image Tools does <strong>not</strong> collect or store your images,
          files, or personal data. All image processing (convert, compress,
          resize, crop, etc.) happens directly in your browser.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          2. Information We May Collect
        </h2>
        <p>
          We may collect non-personal information such as browser type, device
          type, and anonymous usage statistics to improve our website and user
          experience.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          3. Cookies
        </h2>
        <p>
          Image Tools may use cookies to store user preferences and to display
          relevant advertisements. Third-party vendors, including Google, may
          use cookies to serve ads based on a user’s prior visits to this or
          other websites.
        </p>

        <p>
          Users may opt out of personalized advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Google Ad Settings
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          4. Third-Party Services
        </h2>
        <p>
          We may use third-party services such as analytics or advertising
          networks. These services may collect information according to their
          own privacy policies.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          5. Children’s Information
        </h2>
        <p>
          Image Tools does not knowingly collect any Personal Identifiable
          Information from children under the age of 13.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          6. Consent
        </h2>
        <p>
          By using our website, you hereby consent to our Privacy Policy and
          agree to its terms.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          7. Contact Us
        </h2>
        <p>
          If you have any questions about this Privacy Policy, you can contact
          us via the Contact page.
        </p>
      </div>
    </section>
  );
}
