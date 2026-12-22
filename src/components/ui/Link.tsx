import NextLink from "next/link";
import type { ComponentProps } from "react";
import { LOCKED } from "@/content/locked";

/** Pages that stay open while the site is locked for the client preview (tools/pages.sh). */
const open = (href: string) => (!!href && !href.startsWith("/")) || /^\/(about|(services|projects)(\/[^?#]*)?)?([?#].*)?$/.test(href);

/** For server parts that hand addresses to the browser: a hidden page's address becomes empty, so it is never sent. */
export const visible = (href: string) => (LOCKED && !open(href) ? "" : href);

/**
 * The site's only internal link: use this, never next/link directly. While the site is locked, a link to a hidden page
 * keeps its look but carries no address and no click: nothing to follow, open in a new tab, copy or read in the source.
 */
export default function Link({ href, prefetch, replace, scroll, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  if (LOCKED && !open(href)) {
    const { onClick: _click, style, as: _as, shallow: _shallow, passHref: _pass, legacyBehavior: _old, onNavigate: _nav, ...a } = rest;
    return <a {...a} style={{ cursor: "default", ...style }} />;
  }
  return <NextLink href={href} prefetch={prefetch} replace={replace} scroll={scroll} {...rest} />;
}
