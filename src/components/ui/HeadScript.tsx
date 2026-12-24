"use client";
import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

// Puts a small script at the top of the page's HTML, ahead of the header, so it runs before anything is painted.
// Only when the page is opened from outside; moves between pages inside the site do not run it.
export function HeadScript({ html }: { html: string }) {
  const done = useRef(false);
  useServerInsertedHTML(() => {
    if (done.current) return null;
    done.current = true;
    return <script dangerouslySetInnerHTML={{ __html: html }} />;
  });
  return null;
}
