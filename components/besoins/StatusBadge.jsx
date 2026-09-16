export function StatusBadge({ status, urgent = false, size = "sm" }) {
  const sizing = size === "md" ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-1 text-xs";

  if (status === "termine") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full bg-ink text-plaster font-medium ${sizing}`}
      >
        <CheckIcon />
        Terminé
      </span>
    );
  }
  if (urgent) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-henna text-henna font-medium ${sizing}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-henna" aria-hidden />
        Urgent
      </span>
    );
  }
  return null;
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 6.5l2.5 2.5 4.5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
