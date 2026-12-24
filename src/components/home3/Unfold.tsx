"use client";
import { useState } from "react";

// Phones: the invisible button over a service tile's photo. It opens and closes the tile it sits in; the plus is CSS.
export function Unfold({ className, name, first }: { className: string; name: string; first: boolean }) {
  const [open, setOpen] = useState(first);
  return (
    <button type="button" className={className} aria-expanded={open} aria-label={`${name}: ${open ? "hide" : "show"} what it includes`}
      onClick={(e) => { e.currentTarget.closest("[data-tile]")?.toggleAttribute("data-open", !open); setOpen(!open); }} />
  );
}
