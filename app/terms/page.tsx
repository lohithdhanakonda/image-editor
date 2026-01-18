import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Image Tools",
  description:
    "Terms and conditions for using Image Tools online utilities.",
};

export default function TermsAndConditions() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-black dark:text-white">
        Terms & Conditions
      </h1>

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <div className="mt-8 space-y-6 text-sm text-zinc-700 dark:text-zinc-300 leading-7">
        <p>
          Welcome to <strong>Image Tools</strong>. By accessing and using this
          website, you accept and agree to be bound by the terms and conditions
          described below.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          1. Use of the Website
        </h2>
        <p>
          Image Tools provides free online utilities for image conversion,
          compression, resizing, cropping, and related features. You agree to
          use these tools only for lawful purposes.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          2. No File Storage
        </h2>
        <p>
          All image processing is performed directly in your browser. We do not
          upload, store, or retain any images or files on our servers.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          3. Disclaimer
        </h2>
        <p>
          Image Tools is provided on an “as is” and “as available” basis. We make
          no warranties, expressed or implied, regarding accuracy, reliability,
          or availability of the service.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          4. Limitation of Liability
        </h2>
        <p>
          Image Tools shall not be held liable for any direct, indirect,
          incidental, or consequential damages resulting from the use or
          inability to use the website or its tools.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          5. Intellectual Property
        </h2>
        <p>
          All content, branding, and website design are the property of Image
          Tools unless otherwise stated. You may not reproduce or redistribute
          any part of the website without permission.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          6. Third-Party Links
        </h2>
        <p>
          Image Tools may contain links to third-party websites. We are not
          responsible for the content or privacy practices of these websites.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          7. Changes to These Terms
        </h2>
        <p>
          We reserve the right to update or modify these Terms & Conditions at
          any time. Continued use of the website after changes implies
          acceptance of the updated terms.
        </p>

        <h2 className="text-lg font-semibold text-black dark:text-white">
          8. Contact
        </h2>
        <p>
          If you have any questions regarding these Terms & Conditions, please
          contact us through the Contact page.
        </p>
      </div>
    </section>
  );
}
