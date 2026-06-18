"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type FilterDropdownProps = {
  items: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  triggerLabel?: string;
  leadingIcon?: string;
  className?: string;
};

export function FilterDropdown({
  items,
  value,
  onChange,
  ariaLabel,
  triggerLabel,
  leadingIcon,
  className,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const activeLabel =
    items.find((item) => item.value === value)?.label ?? items[0]?.label ?? "";
  const displayLabel =
    triggerLabel && value === items[0]?.value
      ? triggerLabel
      : triggerLabel
        ? `${triggerLabel}: ${activeLabel}`
        : activeLabel;

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
  }

  return (
    <div
      ref={rootRef}
      className={cn("relative w-full sm:w-[200px]", className)}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-medium transition-colors",
          open
            ? "border-primary bg-surface-container-lowest text-primary ring-2 ring-primary/20"
            : "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary",
        )}
      >
        <span className="flex items-center gap-2 min-w-0">
          {leadingIcon && (
            <Icon name={leadingIcon} size={20} className="shrink-0" />
          )}
          <span className="truncate">{displayLabel}</span>
        </span>
        <Icon
          name="expand_more"
          size={22}
          className={cn(
            "text-on-surface-variant transition-transform shrink-0",
            open && "rotate-180 text-primary",
          )}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute z-50 top-[calc(100%+8px)] start-0 end-0 rounded-xl border border-outline-variant bg-surface-container-lowest shadow-[0_12px_32px_rgba(53,37,205,0.12)] overflow-hidden"
        >
          <div className="category-dropdown-list max-h-60 overflow-y-auto overscroll-contain p-1.5">
            {items.map((item) => {
              const isActive = value === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelect(item.value)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-start transition-colors",
                    isActive
                      ? "bg-primary text-on-primary"
                      : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary",
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && <Icon name="check" size={18} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
