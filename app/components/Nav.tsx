"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", icon: "/game.svg", label: "Game" },
  { href: "/explore", icon: "/search.svg", label: "Explore" },
];

export default function Nav() {
  const pathname = usePathname();

  const activeIndex = Math.max(
    0,
    links.findIndex(({ href }) =>
      href === "/" ? pathname === "/" : pathname.startsWith(href)
    )
  );

  return (
    <nav className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <ul className="relative flex rounded-full border border-white/20 bg-white/10 p-2 shadow-lg shadow-black/20 backdrop-blur-md">
        {/* Sliding selector */}
        <span
          aria-hidden
          className="absolute left-2 top-2 h-14 w-14 rounded-full bg-white/25 shadow-inner transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        {links.map(({ href, icon, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-label={label}
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full"
            >
              <img
                src={icon}
                alt=""
                className={`h-6 w-6 transition-opacity duration-300 ${
                  pathname === href || (href !== "/" && pathname.startsWith(href))
                    ? "opacity-100"
                    : "opacity-60"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}