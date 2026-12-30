"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, type ButtonProps } from "./Button";

/**
 * A button that asks for an inline confirmation before a destructive action
 * (no blocking browser dialogs).
 */
export function ConfirmButton({
  onConfirm,
  confirmLabel,
  cancelLabel,
  children,
  ...buttonProps
}: ButtonProps & { onConfirm: () => void; confirmLabel: string; cancelLabel: string; children: ReactNode }) {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!asking) return;
    const timer = window.setTimeout(() => setAsking(false), 5000);
    return () => window.clearTimeout(timer);
  }, [asking]);

  if (asking) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <Button
          variant="danger"
          size={buttonProps.size ?? "sm"}
          onClick={() => {
            setAsking(false);
            onConfirm();
          }}
        >
          {confirmLabel}
        </Button>
        <Button variant="ghost" size={buttonProps.size ?? "sm"} onClick={() => setAsking(false)}>
          {cancelLabel}
        </Button>
      </span>
    );
  }

  return (
    <Button {...buttonProps} onClick={() => setAsking(true)}>
      {children}
    </Button>
  );
}

export default ConfirmButton;
