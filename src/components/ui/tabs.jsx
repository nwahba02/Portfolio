import { createContext, useContext, useMemo, useState } from "react";

const TabsCtx = createContext(null);

export function Tabs({ defaultValue, value, onValueChange, children }) {
  const [internal, setInternal] = useState(defaultValue || "");
  const active = value ?? internal;
  const api = useMemo(() => ({
    value: active,
    setValue: (v) => (onValueChange ? onValueChange(v) : setInternal(v)),
  }), [active, onValueChange]);

  return (
    <TabsCtx.Provider value={api}>
      <div className="w-full">{children}</div>
    </TabsCtx.Provider>
  );
}

export function TabsList({ children, className = "" }) {
  return (
    <div className={`inline-flex rounded-lg border bg-white dark:bg-neutral-900 dark:border-neutral-800 p-1 ${className}`}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children }) {
  const { value: active, setValue } = useContext(TabsCtx);
  const isActive = active === value;
  return (
    <button
      type="button"
      onClick={() => setValue(value)}
      className={`px-3 py-1.5 text-sm rounded-md transition
        ${isActive
          ? "bg-indigo-600 text-white"
          : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"}`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className = "" }) {
  const { value: active } = useContext(TabsCtx);
  if (active !== value) return null;
  return <div className={className}>{children}</div>;
}
