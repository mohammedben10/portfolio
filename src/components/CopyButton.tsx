'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Check, Copy } from '@/components/icons';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  /** Hide the text label and show only the icon. */
  iconOnly?: boolean;
}

async function writeToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className,
  iconOnly = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={(event) => {
        const button = event.currentTarget;
        const labelSpan = button.querySelector('span');
        if (labelSpan) labelSpan.textContent = copiedLabel;
        setCopied(true);
        void writeToClipboard(text).finally(() => {
          if (timer.current) clearTimeout(timer.current);
          timer.current = setTimeout(() => {
            setCopied(false);
            if (labelSpan) labelSpan.textContent = label;
          }, 2000);
        });
      }}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-[12.5px] font-medium text-slate-300 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white',
        iconOnly ? 'h-8 w-8' : 'px-3 py-1.5',
        className,
      )}
      aria-label={iconOnly ? (copied ? copiedLabel : label) : undefined}
    >
      {copied ? (
        <Check width={14} height={14} className="text-accent-mint" />
      ) : (
        <Copy width={14} height={14} />
      )}
      {iconOnly ? null : <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}
