export function Badge({ children, className = "", variant = "default" }) {
  const styles = {
    default: "bg-indigo-600 text-white",
    secondary: "bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}
