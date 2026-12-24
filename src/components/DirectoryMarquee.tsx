"use client";

import Link from "next/link";

export type DirectoryMarqueeItem = {
  label: string;
  href: string;
  qualifier?: string;
};

type DirectoryMarqueeProps = {
  eyebrow: string;
  context: string;
  ariaLabel: string;
  items: DirectoryMarqueeItem[];
};

export default function DirectoryMarquee({
  eyebrow,
  context,
  ariaLabel,
  items,
}: DirectoryMarqueeProps) {
  return (
    <section className="directory-marquee" aria-label={ariaLabel}>
      <div className="container directory-marquee-heading">
        <p className="eyebrow">{eyebrow}</p>
        <p className="mono directory-marquee-context">{context}</p>
      </div>

      <div className="directory-marquee-mask">
        <div className="directory-marquee-track" role="group" aria-label={`${ariaLabel} links`}>
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="directory-marquee-set"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {items.map((item) => (
                <Link
                  key={`${copy}-${item.href}`}
                  href={item.href}
                  tabIndex={copy === 1 ? -1 : undefined}
                  aria-label={item.qualifier ? `${item.label} — ${item.qualifier}` : undefined}
                  className="directory-marquee-link"
                  onClick={(event) => {
                    // Keep same-page category jumps native so ProjectArchive can react to hashchange.
                    if (
                      event.defaultPrevented || event.button !== 0 || event.metaKey ||
                      event.ctrlKey || event.shiftKey || event.altKey
                    ) return;
                    const hashIndex = item.href.indexOf("#");
                    if (hashIndex < 0) return;
                    const pathname = item.href.slice(0, hashIndex) || window.location.pathname;
                    const normalizePath = (value: string) => value.length > 1 ? value.replace(/\/+$/, "") : value;
                    if (normalizePath(pathname) !== normalizePath(window.location.pathname)) return;
                    event.preventDefault();
                    const nextHash = item.href.slice(hashIndex);
                    if (window.location.hash === nextHash) {
                      window.dispatchEvent(new Event("hashchange"));
                    } else {
                      window.location.hash = nextHash;
                    }
                  }}
                >
                  <span>{item.label}</span>
                  {item.qualifier && (
                    <span className="directory-marquee-qualifier">{item.qualifier}</span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
