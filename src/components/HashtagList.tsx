"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { HashtagTag } from "@/components/HashtagTag";

/** Time to cross the gap between the "+N" button and the popover. */
const CLOSE_DELAY_MS = 150;
const VIEWPORT_MARGIN = 8;

type HashtagListProps = {
  tags: string[];
  onTagClick: (tag: string) => void;
  /** Tags shown in the cell before the rest collapse into "+N". */
  max?: number;
  emphasized?: boolean;
};

export function HashtagList({
  tags,
  onTagClick,
  max = 2,
  emphasized,
}: HashtagListProps) {
  if (tags.length === 0) return <span className="text-[var(--muted)]">—</span>;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {tags.slice(0, max).map((tag) => (
        <HashtagTag
          key={tag}
          tag={tag}
          emphasized={emphasized}
          onClick={onTagClick}
        />
      ))}
      {tags.length > max ? (
        <MoreHashtags tags={tags} hidden={tags.length - max} onTagClick={onTagClick} />
      ) : null}
    </div>
  );
}

/**
 * "+N" button revealing every tag on hover, keyboard focus or tap. The native
 * popover sits in the top layer, so table overflow can't clip it, while staying
 * next to the button in the DOM keeps Tab order natural.
 */
function MoreHashtags({
  tags,
  hidden,
  onTagClick,
}: {
  tags: string[];
  hidden: number;
  onTagClick: (tag: string) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useLayoutEffect(() => {
    const popover = popoverRef.current;
    const button = buttonRef.current;
    if (!open || !popover || !button) return;
    popover.showPopover();
    const anchor = button.getBoundingClientRect();
    const { width, height } = popover.getBoundingClientRect();
    const left = Math.min(anchor.left, window.innerWidth - width - VIEWPORT_MARGIN);
    const below = anchor.bottom + 6;
    const fitsBelow = below + height <= window.innerHeight - VIEWPORT_MARGIN;
    const top = fitsBelow ? below : anchor.top - height - 6;
    popover.style.left = `${Math.max(VIEWPORT_MARGIN, left)}px`;
    popover.style.top = `${Math.max(VIEWPORT_MARGIN, top)}px`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (popoverRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      close();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onScroll = (e: Event) => {
      if (!popoverRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <span
      ref={rootRef}
      className="inline-flex"
      onClick={(e) => e.stopPropagation()}
      onPointerEnter={(e) => {
        clearTimeout(closeTimer.current);
        if (e.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Show all ${tags.length} hashtags`}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        className="type-btn-s rounded-md border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setOpen(true);
        }}
        onClick={() => setOpen(true)}
      >
        +{hidden}
      </button>
      {open ? (
        <div
          ref={popoverRef}
          id={id}
          popover="manual"
          role="group"
          aria-label="All hashtags"
          className="inset-auto m-0 max-h-60 w-max max-w-[min(20rem,calc(100vw-1rem))] overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 whitespace-normal shadow-xl"
        >
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <HashtagTag
                key={tag}
                tag={tag}
                onClick={(t) => {
                  setOpen(false);
                  onTagClick(t);
                }}
              />
            ))}
          </div>
        </div>
      ) : null}
    </span>
  );
}
