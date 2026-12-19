"use client"; // Runs in the browser, so it can tell which page is open.

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const currentPage = usePathname();

  return (
    <header className="site-header">
      <div className="inner">
        <span className="site-name">IAS 1 to IFRS 18</span>
        <nav aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPage === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
