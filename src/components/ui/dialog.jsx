import { createContext, useContext, useMemo, useState } from "react";

const DialogCtx = createContext(null);

export function Dialog({ open, onOpenChange, children }) {
  const [internal, setInternal] = useState(false);
  const isOpen = open ?? internal;
  const api = useMemo(() => ({
    open: isOpen,
    setOpen: (v) => (onOpenChange ? onOpenChange(v) : setInternal(v)),
  }), [isOpen, onOpenChange]);

  return (
    <DialogCtx.Provider value={api}>
      {children}
    </DialogCtx.Provider>
  );
}

export function DialogTrigger({ asChild, children }) {
  const { setOpen } = useContext(DialogCtx);
  const props = { onClick: () => setOpen(true) };
  return asChild ? clone(children, props) : (
    <button type="button" {...props}>{children}</button>
  );
}

// tiny helper to clone when asChild=true
function clone(child, extra) {
  return Object.assign(
    {},
    child,
    { props: { ...(child.props || {}), ...extra } }
  );
}

export function DialogContent({ children, className = "" }) {
  const { open, setOpen } = useContext(DialogCtx);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => setOpen(false)}
      />
      <div className="relative z-10 mx-auto mt-24 w-[92%] max-w-2xl">
        <div className={`rounded-xl border bg-white dark:bg-neutral-900 dark:border-neutral-800 shadow-xl ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function DialogHeader({ children, className = "" }) {
  return <div className={`border-b p-4 dark:border-neutral-800 ${className}`}>{children}</div>;
}
export function DialogTitle({ children, className = "" }) {
  return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>;
}
