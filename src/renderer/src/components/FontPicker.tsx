import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "lucide-react";
import { COMMON_FONTS, useSystemFonts } from "../editor/fonts";

type Props = { value: string; onChange: (font: string) => void };

/**
 * Searchable list of installed fonts, each shown in its own typeface. The up
 * and down arrows step through the fonts, both in the open list (trying each
 * on the label as you go) and on the closed picker.
 */
export function FontPicker({ value, onChange }: Props) {
  const fonts = useSystemFonts();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  // The font before the list opened, so Escape can put it back after arrowing around.
  const original = useRef(value);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [open]);

  const { common, rest } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (f: string) => !q || f.toLowerCase().includes(q);
    const names = fonts.map((f) => f.family);
    const installed = new Set(names);
    const common = COMMON_FONTS.map((f) => f.family).filter((f) => installed.has(f) && match(f));
    return { common, rest: names.filter((f) => match(f) && !common.includes(f)) };
  }, [fonts, query]);
  const shown = useMemo(() => [...common, ...rest], [common, rest]);

  // Keep the highlighted font in view as the arrows move it.
  useEffect(() => {
    if (open && active >= 0) list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openMenu = () => {
    original.current = value;
    setActive(shown.indexOf(value));
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setQuery("");
    // Back to the picker, so the arrows keep stepping through fonts instead of nudging the label.
    button.current?.focus();
  };
  const pick = (font: string) => {
    if (font !== value) onChange(font);
    close();
  };
  // Step through the list, trying each font on the label as you go.
  const step = (by: number) => {
    if (!shown.length) return;
    const next = active < 0 ? (by > 0 ? 0 : shown.length - 1) : Math.max(0, Math.min(shown.length - 1, active + by));
    setActive(next);
    if (shown[next] !== value) onChange(shown[next]);
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const page = 8;
    const moves: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, PageDown: page, PageUp: -page };
    if (e.key in moves) {
      e.preventDefault();
      e.stopPropagation();
      step(moves[e.key]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (value !== original.current) onChange(original.current);
      close();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const font = shown[active] ?? shown[0];
      if (font) pick(font);
      else close();
    }
  };

  // On the closed picker, the arrows change the font directly, like a dropdown.
  const onButtonKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    e.stopPropagation();
    if (!shown.length) return;
    const at = shown.indexOf(value);
    const next = at < 0 ? 0 : Math.max(0, Math.min(shown.length - 1, at + (e.key === "ArrowDown" ? 1 : -1)));
    if (shown[next] !== value) onChange(shown[next]);
  };

  let index = 0;
  const option = (f: string) => {
    const i = index++;
    return <FontOption key={f} font={f} index={i} selected={f === value} highlighted={i === active} onPick={pick} onHover={() => setActive(i)} />;
  };

  return (
    <div className="font-picker" ref={root}>
      <button
        ref={button}
        type="button"
        className="font-current"
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={onButtonKey}
        aria-expanded={open}
        title="Use the up and down arrows to try other fonts"
      >
        <span style={{ fontFamily: `"${value}"` }}>{value}</span>
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className="font-menu" onKeyDown={onMenuKey}>
          <div className="search">
            <Search size={15} />
            <input
              autoFocus
              placeholder={`Search ${fonts.length} fonts`}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(e.target.value.trim() ? 0 : -1);
              }}
            />
          </div>
          <div className="font-list" role="listbox" ref={list}>
            {common.length > 0 && <span className="font-group">Popular</span>}
            {common.map(option)}
            {rest.length > 0 && <span className="font-group">All fonts</span>}
            {rest.map(option)}
            {!shown.length && <p className="muted empty">No fonts match.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

type OptionProps = { font: string; index: number; selected: boolean; highlighted: boolean; onPick: (f: string) => void; onHover: () => void };

function FontOption({ font, index, selected, highlighted, onPick, onHover }: OptionProps) {
  return (
    <button
      type="button"
      role="option"
      tabIndex={-1}
      data-index={index}
      aria-selected={selected}
      className={`font-option${selected ? " active" : ""}${highlighted ? " highlighted" : ""}`}
      onClick={() => onPick(font)}
      onPointerMove={highlighted ? undefined : onHover}
    >
      <span style={{ fontFamily: `"${font}"` }}>{font}</span>
    </button>
  );
}
