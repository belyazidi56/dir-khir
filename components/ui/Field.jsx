/** Champ de formulaire : label + input/textarea/select cohérents. */
const base =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-soft/60 focus:border-ink focus:outline-none";

export function Field({ label, id, hint, as = "input", className = "", children, ...props }) {
  const Tag = as;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <Tag id={id} name={id} className={`${base} mt-1.5`} {...props}>
        {children}
      </Tag>
      {hint && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
    </div>
  );
}
