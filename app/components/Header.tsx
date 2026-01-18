import Link from "next/link";
import { tools } from "@/app/config/tools.config";

export default function Header() {
  const popularTools = tools.filter((t) => t.popular);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-black">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-black dark:text-white"
        >
          Image Tools
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          {popularTools.map((tool) => (
            <Link
              key={tool.key}
              href={tool.slug}
              className="hover:text-black dark:hover:text-white"
            >
              {tool.name}
            </Link>
          ))}

          <Link
            href="/"
            className="rounded-md bg-black px-3 py-1.5 text-white text-xs hover:bg-zinc-800 dark:bg-white dark:text-black"
          >
            All Tools
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <div className="sm:hidden">
          <Link
            href="/"
            className="text-sm font-medium text-black dark:text-white"
          >
            Tools
          </Link>
        </div>
      </div>
    </header>
  );
}
