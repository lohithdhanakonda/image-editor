import Link from "next/link";
import { tools } from "@/app/config/tools.config";

export default function Footer() {
  return (
    <footer className="border-t bg-white dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-semibold text-black dark:text-white">
              Image Tools
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-xs">
              Free online image tools to convert, compress, resize, crop, and
              edit images securely in your browser.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="mb-3 text-sm font-medium text-black dark:text-white">
              Tools
            </h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              {tools.map((tool) => (
                <li key={tool.key}>
                  <Link
                    href={tool.slug}
                    className="hover:text-black dark:hover:text-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-3 text-sm font-medium text-black dark:text-white">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <Link href="/privacy-policy" className="hover:text-black dark:hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-black dark:hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black dark:hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t pt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} Image Tools. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
