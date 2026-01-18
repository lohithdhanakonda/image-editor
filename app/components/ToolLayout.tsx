import Script from "next/script";
import { tools } from "@/app/config/tools.config";
import Link from "next/link";

type FAQItem = {
  question: string;
  answer: string;
};

type Props = {
  toolKey: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function ToolLayout({
  toolKey,
  title,
  description,
  children,
}: Props) {
  const tool = tools.find((t) => t.key === toolKey);

  const relatedTools = tools.filter(
    (t) => t.category === tool?.category && t.key !== toolKey
  );

  const faq: FAQItem[] = tool?.faq ?? [];

  /* ---------- FAQ Schema ---------- */
  const faqSchema =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  /* ---------- SoftwareApplication Schema ---------- */
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: title,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All",
    description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <section className="mx-auto max-w-4xl px-3 py-8 sm:px-6 sm:py-10">
      {/* Schemas */}
      {faqSchema && (
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Script
        id="software-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
        {title}
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-2xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
        {description}
      </p>

      {/* Tool UI */}
      <div className="mt-8">{children}</div>

      {/* FAQ */}
      {faq.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-black dark:text-white">
            Frequently Asked Questions
          </h2>

          <div className="mt-4 space-y-4">
            {faq.map((item, index) => (
              <div key={index}>
                <h3 className="font-medium text-black dark:text-white">
                  {item.question}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-black dark:text-white">
            Related Tools
          </h2>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedTools.map((t) => (
              <Link
                key={t.key}
                href={t.slug}
                className="
                  rounded-lg
                  border
                  px-4
                  py-3
                  text-sm
                  transition
                  hover:bg-zinc-100
                  dark:hover:bg-zinc-900
                "
              >
                <div className="font-medium text-black dark:text-white">
                  {t.name}
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400">
                  {t.shortDescription}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
