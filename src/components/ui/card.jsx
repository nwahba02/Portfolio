export function Card({ children, className = "" }) {
  return <div className={`rounded-xl border bg-white dark:bg-neutral-900 dark:border-neutral-800 shadow ${className}`}>{children}</div>
}

export function CardHeader({ children, className = "" }) {
  return <div className={`p-4 border-b dark:border-neutral-800 ${className}`}>{children}</div>
}

export function CardTitle({ children, className = "" }) {
  return <h3 className={`font-semibold ${className}`}>{children}</h3>
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>
}
