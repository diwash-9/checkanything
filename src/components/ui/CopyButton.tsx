import { useState } from "react";
import Button from "./Button";

export interface CopyButtonProps {
  value: string;
  label?: string;
}

export default function CopyButton({ value, label = "Copy result" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable (non-secure context/permissions); ignore.
    }
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => void handleCopy()}
      disabled={!value}
      aria-label={label}
      title={label}
    >
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}
