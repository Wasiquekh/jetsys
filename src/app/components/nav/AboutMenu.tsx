"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PAGE_LABELS } from "@/lib/page-labels";

/**
 * The About Us parent and its children.
 *
 * Products and Solutions were the only parents in the header with child lists;
 * About Us was a plain link, so the two pages under it had no route in from the
 * navigation at all.
 *
 * A child only renders if its route really exists. PAGE_LABELS is generated
 * from the routes that have a page.tsx - the same source the sitemap and the
 * breadcrumbs read - so a child listed here before its page ships is dropped
 * rather than published as a dead link, and appears by itself once the page
 * does. That is also why this list carries no hand-written labels for routes
 * that are not in it.
 */
const CHILDREN = [
  { label: "Leadership & Engineering Team", href: "/about-us/leadership" },
  { label: "Manufacturing Facility", href: "/about-us/manufacturing-facility" },
];

export const ABOUT_CHILDREN = CHILDREN.filter(({ href }) => Boolean(PAGE_LABELS[href]));

export default function AboutMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, []);

  // With no published child this is the plain link it has always been.
  if (!ABOUT_CHILDREN.length) {
    return (
      <Link href="/about-us" className="mr-5 hover:text-secondary">
        ABOUT US
      </Link>
    );
  }

  return (
    <div className="relative mr-5 inline-block" onMouseLeave={() => setOpen(false)}>
      <Link
        ref={triggerRef}
        href="/about-us"
        className={`uppercase transition-colors ${open ? "text-white" : "hover:text-secondary"}`}
        onMouseEnter={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        aria-expanded={open}
      >
        About Us
      </Link>

      {open && (
        <div
          className="absolute left-1/2 -translate-x-1/2 top-full h-2 w-[280px]"
          onMouseEnter={() => setOpen(true)}
        />
      )}

      {open && (
        <div
          className="absolute left-1/2 -translate-x-1/2 top-full w-[280px] rounded-xl bg-white shadow-2xl ring-1 ring-black/10 overflow-hidden z-50"
          onMouseEnter={() => setOpen(true)}
        >
          <ul className="py-2">
            {ABOUT_CHILDREN.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block px-4 py-3 text-sm font-semibold text-black transition hover:bg-primary hover:text-white md:text-base"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
