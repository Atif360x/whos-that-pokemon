"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", icon: "/game.svg", label: "Game" },
  { href: "/explore", icon: "/search.svg", label: "Explore" },
  { href: "/dev", icon: "/dev.svg", label: "About dev" }, // distinct icon
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Nav() {
  const pathname = usePathname();
  const activeIndex = links.findIndex(({ href }) => isActive(pathname, href));

  return (
    <nav aria-label="Primary" className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
      <ul className="relative flex rounded-full border border-white/20 bg-white/10 p-2 shadow-lg shadow-black/20 backdrop-blur-md">
        {/* Sliding selector (hidden when no route matches) */}
        {activeIndex !== -1 && (
          <span
            aria-hidden
            className="absolute left-2 top-2 h-14 w-14 rounded-full bg-white/25 shadow-inner transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        )}

        {links.map(({ href, icon, label }, i) => (
          <li key={href}>
            <Link
              href={href}
              aria-label={label}
              aria-current={i === activeIndex ? "page" : undefined}
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={icon}
                alt=""
                className={`h-6 w-6 transition-opacity duration-300 ${
                  i === activeIndex ? "opacity-100" : "opacity-60"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}