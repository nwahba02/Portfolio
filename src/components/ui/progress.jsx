export function Progress({ value = 0, className = "" }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`w-full h-3 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden ${className}`}>
      <div
        className="h-full bg-indigo-600 transition-[width]"
        style={{ width: `${v}%` }}
      />
    </div>
  );
}
