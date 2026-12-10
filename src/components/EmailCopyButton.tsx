"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export interface EmailCopyButtonProps {
  emailAddress: string;
}

export function EmailCopyButton({ emailAddress }: EmailCopyButtonProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setFailed(false);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-2 pl-4 shadow-sm transition-colors duration-200 ease-in-out hover:border-primary/60">
        <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />

        <a
          href={`mailto:${emailAddress}`}
          className="min-w-0 flex-1 truncate text-sm font-medium text-foreground underline-offset-4 transition-colors duration-200 hover:text-primary hover:underline"
        >
          {emailAddress}
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={t.contact.copyEmailAria}
          className={[
            "inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            copied
              ? "bg-green-500/15 text-green-700 dark:text-green-300"
              : "bg-primary text-primary-foreground hover:opacity-90",
          ].join(" ")}
        >
          {copied ? (
            <Check aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Copy aria-hidden="true" className="h-4 w-4" />
          )}
          <span>{copied ? t.contact.emailCopied : t.contact.copyEmail}</span>
        </button>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t.contact.emailCopiedStatus : ""}
      </span>

      {failed && (
        <p
          role="status"
          aria-live="polite"
          className="max-w-md text-sm text-muted-foreground"
        >
          {t.contact.copyFailed}
        </p>
      )}
    </div>
  );
}
