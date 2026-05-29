import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const SelectInput = ({ name, value, onChange, options, placeholder = "Select…", required, className = "" }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = options.find((o) => o.value === value);

  const choose = (val) => {
    onChange({ target: { name, value: val } });
    setOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between bg-surface border rounded-lg pl-3.5 pr-3.5 py-2.5 text-[14px] transition-colors focus:outline-none ${
          open
            ? "border-accent ring-2 ring-accent-soft"
            : "border-line hover:border-accent-line"
        }`}
      >
        <span className={selected ? "text-ink" : "text-ink-3"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-ink-3 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-1 bg-surface border border-line rounded-lg shadow-lg overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => choose(opt.value)}
              className={`w-full text-left px-3.5 py-2.5 text-[13.5px] transition-colors ${
                value === opt.value
                  ? "bg-accent-soft text-accent font-semibold"
                  : "text-ink hover:bg-s2"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectInput;
