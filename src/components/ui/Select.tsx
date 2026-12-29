"use client";

import { useEffect, useId, useRef, useState } from "react";

/** Hộp chọn theo màu và font của trang, dùng được bằng bàn phím (mũi tên, Enter, Esc). */
export function Select({ name, label, options, onChange }: { name: string; label: string; options: readonly string[]; onChange?: (index: number) => void }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => {
    setActive(value);
    setOpen(true);
  };
  const pick = (i: number) => {
    setValue(i);
    onChange?.(i);
    setOpen(false);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") return setOpen(false);
    const last = options.length - 1;
    const step: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter" || e.key === " ") {
      if (open) pick(active);
      else show();
    } else if (e.key in step) {
      if (open) setActive(step[e.key]);
      else show();
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={box} className="relative">
      <span id={`${id}-label`} className="field-label">{label}</span>
      <input type="hidden" name={name} value={options[value]} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="field flex items-center justify-between text-left"
      >
        <span id={`${id}-value`}>{options[value]}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`size-5 text-blue transition-transform duration-400 ease-out-soft ${open ? "rotate-180" : ""}`}>
          <path d="m5 9 7 7 7-7" />
        </svg>
      </button>
      <ul
        id={`${id}-list`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        className={`absolute inset-x-0 top-full z-20 mt-2 origin-top rounded-xl bg-white p-1.5 text-ink shadow-[0_18px_44px_rgb(11_22_80/0.22)] transition-[opacity,scale,visibility] duration-300 ease-out-soft ${open ? "visible opacity-100" : "invisible scale-y-90 opacity-0"}`}
      >
        {options.map((o, i) => (
          <li
            key={o}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === value}
            onPointerEnter={() => setActive(i)}
            onClick={() => pick(i)}
            className={`flex min-h-11 cursor-pointer items-center rounded-lg px-3.5 transition-colors ${i === value ? "bg-blue font-medium text-white" : i === active ? "bg-mist" : ""}`}
          >
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}
