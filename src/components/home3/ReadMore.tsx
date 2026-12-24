"use client";
import { useState } from "react";

// Phones: opens the rest of a text that CSS holds to a few lines. The text itself is always whole in the HTML.
export function ReadMore({ className, controls }: { className: string; controls: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" className={className} aria-expanded={open} aria-controls={controls} onClick={() => setOpen(!open)}>
      {open ? "Show less" : "Read more"}
    </button>
  );
}
