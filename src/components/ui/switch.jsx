import { useState } from "react";

export function Switch({ checked: checkedProp, onChange, ...props }) {
  const [checked, setChecked] = useState(checkedProp || false);
  const toggle = () => {
    const val = !checked;
    setChecked(val);
    onChange?.(val);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${checked ? "bg-indigo-600" : "bg-neutral-400"}`}
      {...props}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${checked ? "translate-x-4" : "translate-x-1"}`}
      />
    </button>
  );
}
