"use client";
import { useEffect, useId, useRef, useState } from "react";
import s from "./Select.module.css";

export type Option = { value: string; label: string; disabled?: boolean };
type Props = {
  options: Option[];
  label: string; // what the field is, for screen readers: the same words as its visible label
  look?: "line" | "box"; // line: the enquiry form's underlined field. box: the project filters
  name?: string;
  value?: string; // controlled, with onChange
  defaultValue?: string;
  onChange?: (value: string) => void;
};

/*
  A choice from a short list. The browser's own <select> is always in the page: it carries the value into the form,
  works with no script, and is what phones and tablets use (their own picker is better under a thumb).
  With a mouse the same field opens our list instead: square, on the form's hairlines, the chosen row marked in amber.
  Keys as a select: arrows, Home, End, typing a name, Enter or Space to choose, Escape to leave, Tab to choose and go on.
*/
export function Select({ options, label, look = "line", name, value, defaultValue, onChange }: Props) {
  const id = useId();
  const native = useRef<HTMLSelectElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value ?? "");
  const [mouse, setMouse] = useState(false); // a pointer that hovers: our list. Touch, or no script: the browser's select
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const [at, setAt] = useState(0);
  const now = value ?? own;
  const chosen = Math.max(0, options.findIndex((o) => o.value === now));

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine)"), read = () => { setMouse(mq.matches); if (!mq.matches) setOpen(false); };
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);

  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    setOwn(o.value);
    onChange?.(o.value);
    shut();
  };
  const shut = (focus = true) => { setOpen(false); if (focus) button.current?.focus({ preventScroll: true }); };
  const show = (start = chosen) => {
    // open upwards when the list would run off the bottom of the window
    const r = button.current!.getBoundingClientRect(), need = Math.min(options.length * 42 + 10, 330);
    setUp(innerHeight - r.bottom < need && r.top > innerHeight - r.bottom);
    setAt(start);
    setOpen(true);
  };
  const step = (from: number, by: number) => {
    for (let i = from + by; i >= 0 && i < options.length; i += by) if (!options[i].disabled) return i;
    return from;
  };
  const edge = (last: boolean) => (last ? step(options.length, -1) : step(-1, 1));

  // outside press closes; the row in hand stays in view
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!button.current?.parentElement?.contains(e.target as Node)) shut(false); };
    addEventListener("pointerdown", out);
    return () => removeEventListener("pointerdown", out);
  }, [open]);
  useEffect(() => { if (open) list.current?.children[at]?.scrollIntoView({ block: "nearest" }); }, [open, at]);

  const key = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (!open) {
      if (k === "ArrowDown" || k === "ArrowUp" || k === "Enter" || k === " ") { e.preventDefault(); show(); }
      else if (k === "Home" || k === "End") { e.preventDefault(); show(edge(k === "End")); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { show(); type(k); }
      return;
    }
    if (k === "Escape") { e.preventDefault(); e.stopPropagation(); shut(); }
    else if (k === "ArrowDown") { e.preventDefault(); setAt((i) => step(i, 1)); }
    else if (k === "ArrowUp") { e.preventDefault(); setAt((i) => step(i, -1)); }
    else if (k === "Home" || k === "PageUp") { e.preventDefault(); setAt(edge(false)); }
    else if (k === "End" || k === "PageDown") { e.preventDefault(); setAt(edge(true)); }
    else if (k === "Enter" || k === " ") { e.preventDefault(); choose(at); }
    else if (k === "Tab") choose(at); // and the focus moves on, as a select does
    else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) type(k);
  };
  const type = (c: string) => {
    const t = typed.current, time = Date.now();
    t.text = time - t.at > 700 ? c.toLowerCase() : t.text + c.toLowerCase();
    t.at = time;
    const i = options.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(t.text));
    if (i >= 0) setAt(i);
  };

  return (
    <span className={`${s.wrap} ${s[look]}`} data-mouse={mouse || undefined} data-open={open || undefined} data-up={up || undefined}>
      <select ref={native} name={name} value={now} aria-label={label} tabIndex={mouse ? -1 : undefined} aria-hidden={mouse || undefined}
        onChange={(e) => { setOwn(e.target.value); onChange?.(e.target.value); }}
        // with a mouse our button stands in its place: a click on the field's label lands here, pass it on
        onFocus={() => { if (mouse) button.current?.focus(); }}>
        {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
      <button ref={button} type="button" className={s.button} role="combobox" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${at}` : undefined} tabIndex={mouse ? 0 : -1} aria-hidden={!mouse || undefined} onClick={() => (open ? shut() : show())} onKeyDown={key}
        onBlur={(e) => { if (open && !e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) setOpen(false); }}>
        <span>{options[chosen]?.label}</span>
      </button>
      <ul ref={list} id={`${id}-list`} className={s.list} role="listbox" aria-label={label} tabIndex={-1}>
        {options.map((o, i) => (
          <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={i === chosen} aria-disabled={o.disabled || undefined} data-at={i === at || undefined}
            onPointerMove={() => { if (!o.disabled && at !== i) setAt(i); }} onPointerDown={(e) => e.preventDefault() /* keep the focus on the field */} onClick={() => choose(i)}>
            {o.label}
          </li>
        ))}
      </ul>
    </span>
  );
}
