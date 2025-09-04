export function ToastProvider({ children }) { return children; }
export function Toast({ children }) { return <div className="p-3">{children}</div>; }
export function ToastTitle({ children }) { return <div className="font-semibold">{children}</div>; }
export function ToastDescription({ children }) { return <div className="text-sm opacity-80">{children}</div>; }
