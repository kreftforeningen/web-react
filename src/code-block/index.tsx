"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/button";
import { cn } from "@/lib/utils";

type CodeBlockVariant = "default" | "destructive";
type CodeBlockSize = "default" | "sm";
type CodeBlockLineVariant = "default" | "added" | "removed" | "highlighted";

const CodeBlockGlobalStyles = createGlobalStyle`
  .kf-code-block {
    font-family: var(--kf-font-sans);
    position: relative;
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    box-shadow: var(--kf-shadow-sm, 0 1px 2px 0 rgb(15 23 42 / 0.06));
  }

  .dark .kf-code-block {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-code-block[data-variant="destructive"] {
    box-shadow: inset 0 0 0 2px var(--kf-color-red-700, #b91c1c);
  }

  .kf-code-block__header,
  .kf-code-block__footer {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    padding: calc(var(--kf-spacing, 0.25rem) * 2) calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-code-block__title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--kf-text-sm, 0.875rem);
    font-weight: 500;
  }

  .kf-code-block[data-variant="destructive"] .kf-code-block__title {
    color: var(--kf-color-red-700, #b91c1c);
  }

  .dark .kf-code-block[data-variant="destructive"] .kf-code-block__title {
    color: var(--kf-color-red-300, #fca5a5);
  }

  .kf-code-block__actions {
    margin-inline-start: auto;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 1);
  }

  .kf-code-block__content {
    margin: 0;
    min-width: 0;
    overflow: auto;
    padding: calc(var(--kf-spacing, 0.25rem) * 3);
    text-align: start;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.8125rem;
    line-height: 1.6;
    outline: none;
    white-space: pre;
    color: var(--kf-color-gray-950, #0f172a);
  }

  .dark .kf-code-block__content {
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-code-block__content:focus-visible {
    outline: none;
    box-shadow:
      inset 0 0 0 2px var(--kf-color-gray-50, #ffffff),
      inset 0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-code-block__content:focus-visible {
    box-shadow:
      inset 0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      inset 0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-code-block[data-size="sm"] .kf-code-block__content {
    font-size: 0.75rem;
    padding: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-code-block__content[data-wrap] {
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .kf-code-block__code {
    display: block;
  }

  .kf-code-block__line {
    display: block;
    min-height: 1.6em;
  }

  .kf-code-block__content[data-numbered] .kf-code-block__line {
    display: grid;
    grid-template-columns: 2.25rem minmax(0, 1fr);
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-code-block__content[data-numbered] .kf-code-block__line::before {
    counter-increment: line;
    content: counter(line);
    color: var(--kf-color-gray-700, #374151);
    text-align: right;
    user-select: none;
  }

  .dark .kf-code-block__content[data-numbered] .kf-code-block__line::before {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-code-block__line[data-variant="added"] {
    background: color-mix(in srgb, var(--kf-color-green-500, #22c55e) 16%, transparent);
  }

  .kf-code-block__line[data-variant="removed"] {
    background: color-mix(in srgb, var(--kf-color-red-700, #b91c1c) 16%, transparent);
  }

  .kf-code-block__line[data-variant="highlighted"] {
    background: color-mix(in srgb, var(--kf-color-blue-400, #60a5fa) 18%, transparent);
  }

  .kf-code-block .kf-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: CodeBlockVariant;
  size?: CodeBlockSize;
}) {
  return (
    <>
      <CodeBlockGlobalStyles />
      <div
        data-slot="code-block"
        data-variant={variant}
        data-size={size}
        className={cn("kf-code-block", className)}
        {...props}
      />
    </>
  );
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn("kf-code-block__header", className)}
      {...props}
    />
  );
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn("kf-code-block__title", className)}
      {...props}
    />
  );
}

function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn("kf-code-block__actions", className)}
      {...props}
    />
  );
}

function CodeBlockCopyButton({
  value,
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & { value: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) {
      return;
    }
    const timeout = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  return (
    <>
      <Button
        type="button"
        data-slot="code-block-copy-button"
        variant="ghost"
        size="icon"
        aria-label={copied ? "Copied" : "Copy code"}
        className={cn(className)}
        onClick={(event) => {
          onClick?.(event);
          navigator.clipboard
            .writeText(value)
            .then(() => setCopied(true))
            .catch(() => {});
        }}
        {...props}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <span className="kf-sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<"pre"> & {
  wrap?: boolean;
  lineNumbers?: boolean;
  startLine?: number;
}) {
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      aria-label="Code"
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn("kf-code-block__content", className)}
      {...props}
    >
      <code data-slot="code-block-code" className="kf-code-block__code">
        {lineNumbers && typeof children === "string"
          ? children
              .replace(/\n$/, "")
              .split("\n")
              .map((line, index) => (
                <CodeBlockLine key={index}>{line}</CodeBlockLine>
              ))
          : children}
      </code>
    </pre>
  );
}

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & { variant?: CodeBlockLineVariant }) {
  const empty =
    children === undefined ||
    children === null ||
    children === "" ||
    (Array.isArray(children) && children.length === 0);

  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn("kf-code-block__line", className)}
      {...props}
    >
      <span>{empty ? "\n" : children}</span>
    </span>
  );
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn("kf-code-block__footer", className)}
      {...props}
    />
  );
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
};
