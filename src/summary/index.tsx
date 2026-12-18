"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { Button } from "@/button";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible";

const SummaryStyles = createGlobalStyle`
  .kf-summary {
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-blue-100, #dbeafe);
    color: var(--kf-color-gray-950, #0f172a);
    padding: calc(var(--kf-spacing, 0.25rem) * 6);
  }

  @media (min-width: var(--kf-breakpoint-md, 48rem)) {
    .kf-summary {
      padding: calc(var(--kf-spacing, 0.25rem) * 8);
    }
  }

  .dark .kf-summary {
    background: var(--kf-color-blue-950, #172554);
    color: var(--kf-color-gray-50, #f8fafc);
  }

  .kf-summary__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
  }

  .kf-summary__title {
    margin: 0;
    font-family: var(--kf-font-condensed);
    font-size: var(--kf-text-2xl, 1.5rem);
    line-height: var(--kf-text-2xl--line-height, 1.3333333333);
    font-weight: 700;
  }

  .kf-summary__content {
    overflow: hidden;
  }

  .kf-summary__content[data-state="open"] {
    animation: kf-summary-down 200ms var(--kf-ease-out, ease-out);
  }

  .kf-summary__content[data-state="closed"] {
    animation: kf-summary-up 200ms var(--kf-ease-in, ease-in);
  }

  .kf-summary__content-inner {
    padding-top: calc(var(--kf-spacing, 0.25rem) * 4);
    font-size: var(--kf-text-base, 1rem);
    line-height: var(--kf-text-base--line-height, 1.5);
  }

  .kf-summary__content-inner :is(p, ul, ol) {
    margin: 0;
  }

  .kf-summary__content-inner :is(p, ul, ol) + :is(p, ul, ol) {
    margin-top: calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-summary__content-inner :is(ul, ol) {
    padding-inline-start: 1.4em;
  }

  .kf-summary__content-inner li + li {
    margin-top: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-summary__trigger svg {
    transition: transform 180ms var(--kf-ease-in-out, ease);
  }

  .kf-summary__trigger[data-state="open"] svg {
    transform: rotate(180deg);
  }

  .kf-summary__name {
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

  @keyframes kf-summary-down {
    from {
      height: 0;
      opacity: 0;
    }
    to {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
  }

  @keyframes kf-summary-up {
    from {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
    to {
      height: 0;
      opacity: 0;
    }
  }
`;

type SummaryContextValue = {
  titleId: string;
  contentId: string;
  open: boolean;
  title?: string;
};

const SummaryContext = React.createContext<SummaryContextValue | null>(null);

function useSummaryContext() {
  const context = React.useContext(SummaryContext);
  if (!context) {
    throw new Error("Summary parts must be rendered inside Summary.");
  }
  return context;
}

type SummaryProps = Omit<
  React.ComponentProps<"section">,
  "title" | "content"
> & {
  title?: string;
  content?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Summary({
  title,
  content,
  defaultOpen = false,
  open,
  onOpenChange,
  children,
  className,
  ...props
}: SummaryProps) {
  const autoId = React.useId();
  const titleId = `${autoId}-title`;
  const contentId = `${autoId}-content`;
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const currentOpen = open ?? uncontrolledOpen;

  const handleOpenChange = (next: boolean) => {
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return (
    <SummaryContext.Provider
      value={{ titleId, contentId, open: currentOpen, title }}
    >
      <SummaryStyles />
      <Collapsible asChild open={currentOpen} onOpenChange={handleOpenChange}>
        <section
          data-slot="summary"
          aria-labelledby={title || children ? titleId : undefined}
          className={cn("kf-summary", className)}
          {...props}
        >
          {children ?? (
            <>
              <SummaryHeader>
                {title ? <SummaryTitle>{title}</SummaryTitle> : null}
                <SummaryTrigger />
              </SummaryHeader>
              <SummaryContent>{content}</SummaryContent>
            </>
          )}
        </section>
      </Collapsible>
    </SummaryContext.Provider>
  );
}

function SummaryHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="summary-header"
      className={cn("kf-summary__header", className)}
      {...props}
    />
  );
}

function SummaryTitle({
  className,
  id,
  ...props
}: React.ComponentProps<"h2">) {
  const { titleId } = useSummaryContext();
  return (
    <h2
      data-slot="summary-title"
      id={id ?? titleId}
      className={cn("kf-summary__title", className)}
      {...props}
    />
  );
}

function SummaryTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { contentId, open, title } = useSummaryContext();
  const label = open
    ? `Hide ${title ?? "summary"}`
    : `Show ${title ?? "summary"}`;

  return (
    <CollapsibleTrigger asChild>
      <Button
        type="button"
        size="icon"
        variant="default"
        data-slot="summary-trigger"
        className={cn("kf-summary__trigger", className)}
        aria-controls={contentId}
        {...props}
      >
        <ChevronDown aria-hidden="true" focusable="false" />
        <span className="kf-summary__name">{children ?? label}</span>
      </Button>
    </CollapsibleTrigger>
  );
}

function SummaryContent({
  className,
  children,
  id,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  const { contentId } = useSummaryContext();
  return (
    <CollapsibleContent
      data-slot="summary-content"
      id={id ?? contentId}
      className={cn("kf-summary__content", className)}
      {...props}
    >
      <div className="kf-summary__content-inner">{children}</div>
    </CollapsibleContent>
  );
}

export {
  Summary,
  SummaryHeader,
  SummaryTitle,
  SummaryTrigger,
  SummaryContent,
};
export type { SummaryProps };
