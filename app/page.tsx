import Link from "next/link";
import { tools } from "./config/tools.config";

export default function Home() {
  const popularTools = tools.filter((t) => t.popular);
  const allTools = tools;

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      {/* Hero */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-black dark:text-white">
          Free Online Image Tools
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          Convert, compress, resize, crop, and edit images directly in your
          browser. No uploads. No signup.
        </p>
      </div>

      {/* Popular Tools */}
      {popularTools.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-black dark:text-white">
            Popular Tools
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {popularTools.map((tool) => (
              <Link
                key={tool.key}
                href={tool.slug}
                className="
                  rounded-xl
                  border
                  bg-white
                  p-5
                  text-left
                  transition
                  hover:shadow-md
                  dark:bg-zinc-900
                "
              >
                <h3 className="font-medium text-black dark:text-white">
                  {tool.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {tool.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* All Tools */}
      <div className="mt-14">
        <h2 className="mb-4 text-lg font-semibold text-black dark:text-white">
          All Image Tools
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allTools.map((tool) => (
            <Link
              key={tool.key}
              href={tool.slug}
              className="
                rounded-lg
                border
                px-4
                py-3
                text-sm
                text-black
                transition
                hover:bg-zinc-100
                dark:text-white
                dark:hover:bg-zinc-900
              "
            >
              {tool.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
