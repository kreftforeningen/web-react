"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";
import { ChevronRightIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/collapsible";
import { cn } from "@/lib/utils";

const TraceGlobalStyles = createGlobalStyle`
  .kf-trace {
    font-family: var(--kf-font-sans);
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-trace__line {
    display: inline-flex;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    color: var(--kf-color-gray-700, #374151);
    text-align: left;
  }

  .dark .kf-trace__line {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-trace__line[data-status="error"] {
    color: var(--kf-color-red-700, #b91c1c);
  }

  .dark .kf-trace__line[data-status="error"] {
    color: var(--kf-color-red-300, #fca5a5);
  }

  .kf-trace__line[data-status="pending"] {
    color: var(--kf-color-gray-600, #4b5563);
  }

  .dark .kf-trace__line[data-status="pending"] {
    color: var(--kf-color-gray-400, #9ca3af);
  }

  .kf-trace__icon {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
  }

  .kf-trace__title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .kf-trace__description {
    flex-shrink: 0;
    color: var(--kf-color-gray-700, #374151);
    font-variant-numeric: tabular-nums;
  }

  .dark .kf-trace__description {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-trace__trigger {
    display: inline-flex;
    width: fit-content;
    max-width: 100%;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 1);
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    text-align: left;
    border-radius: var(--kf-radius-md, 0.375rem);
  }

  .kf-trace__trigger:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-trace__trigger:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-trace__chevron {
    transition: transform 150ms var(--kf-ease-out, ease-out);
  }

  .kf-trace__trigger[data-state="open"] .kf-trace__chevron {
    transform: rotate(90deg);
  }

  .kf-trace__content {
    min-width: 0;
    padding-inline-start: calc(var(--kf-spacing, 0.25rem) * 6);
    color: var(--kf-color-gray-700, #374151);
    overflow-wrap: anywhere;
  }

  .dark .kf-trace__content {
    color: var(--kf-color-gray-300, #d1d5db);
  }
`;

function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <>
      <TraceGlobalStyles />
      <div data-slot="trace" className={cn("kf-trace", className)} {...props} />
    </>
  );
}

function TraceLine({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & {
  status?: "running" | "error" | "pending";
}) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn("kf-trace__line", className)}
      {...props}
    />
  );
}

function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn("kf-trace__icon", className)}
      {...props}
    />
  );
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-title"
      className={cn("kf-trace__title", className)}
      {...props}
    />
  );
}

function TraceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-description"
      className={cn("kf-trace__description", className)}
      {...props}
    />
  );
}

function TraceCollapsible({
  className,
  ...props
}: React.ComponentProps<typeof Collapsible>) {
  return (
    <Collapsible
      data-slot="trace-collapsible"
      className={cn(className)}
      {...props}
    />
  );
}

function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn("kf-trace__trigger", className)}
      {...props}
    >
      {children}
      <TraceIcon>
        <ChevronRightIcon className="kf-trace__chevron" />
      </TraceIcon>
    </CollapsibleTrigger>
  );
}

function TraceCollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
      <div className={cn("kf-trace__content", className)}>{children}</div>
    </CollapsibleContent>
  );
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
};
