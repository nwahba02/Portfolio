import { useState } from "react";

export function TooltipProvider({ children }) { return children; }

export function Tooltip({ children }) { return children; }

export function TooltipTrigger({ asChild, children, onShow }) {
  if (asChild) return children; // content attaches itself next to trigger in DOM usage below
  return <span>{children}</span>;
}

export function TooltipContent({ children }) {
  // Simple always-visible on hover via title fallback
  // You can enhance later; for now we render a small bubble next to children if used inline
  return (
    <span className="ml-2 rounded-md bg-black text-white text-xs px-2 py-1 whitespace-nowrap">
      {children}
    </span>
  );
}
