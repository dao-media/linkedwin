import type { LucideIcon } from "lucide-react";

/** Table row action. The label collapses to icon-only in mid-width tables. */
export function RowActionButton({
  icon: Icon,
  label,
  description,
  primary = false,
  danger = false,
  disabled,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  /** Accessible name naming the post, e.g. "Edit: My post". */
  description: string;
  /** Keeps its label longer as the table narrows. */
  primary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      title={label}
      aria-label={description}
      className={`type-btn-s inline-flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg border bg-white px-2 disabled:opacity-50 ${
        danger
          ? "border-red-200 text-red-700 hover:border-red-400 hover:bg-red-50"
          : "border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Icon className="size-3.5 shrink-0" strokeWidth={1.2} aria-hidden />
      <span
        className={`@3xl:hidden ${primary ? "@4xl:inline" : "@6xl:inline"}`}
      >
        {label}
      </span>
    </button>
  );
}
