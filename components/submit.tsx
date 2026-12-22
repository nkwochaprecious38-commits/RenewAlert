"use client";
import { useFormStatus } from "react-dom";
import type { ComponentProps } from "react";

export function Submit({ children, className = "btn", ...props }: ComponentProps<"button">) {
  const { pending } = useFormStatus();
  return <button {...props} className={className} disabled={pending || props.disabled}>{pending ? "Working…" : children}</button>;
}
