"use client";

import * as React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible";

const TableOfContentsStyles = createGlobalStyle`
  .kf-toc {
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    box-shadow: var(--kf-shadow-sm, 0 1px 3px 0 rgb(15 23 42 / 0.1), 0 1px 2px -1px rgb(15 23 42 / 0.1));
    padding-inline: calc(var(--kf-spacing, 0.25rem) * 6);
  }

  .dark .kf-toc {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-toc__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
    width: 100%;
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    padding-block: calc(var(--kf-spacing, 0.25rem) * 4);
    border: 0;
    background: transparent;
    color: inherit;
    font-family: var(--kf-font-condensed);
    font-size: var(--kf-text-xl, 1.25rem);
    line-height: var(--kf-text-xl--line-height, 1.4);
    font-weight: 700;
    text-align: left;
    cursor: pointer;
  }

  .kf-toc__trigger:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-toc__trigger:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-toc__trigger svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
    color: var(--kf-color-blue-700, #1d4ed8);
    transition: transform 180ms var(--kf-ease-in-out, ease);
  }

  .dark .kf-toc__trigger svg {
    color: var(--kf-color-blue-200, #bfdbfe);
  }

  .kf-toc__trigger[data-state="open"] svg {
    transform: rotate(180deg);
  }

  .kf-toc__content {
    overflow: hidden;
  }

  .kf-toc__content[data-state="open"] {
    animation: kf-toc-down 200ms var(--kf-ease-out, ease-out);
  }

  .kf-toc__content[data-state="closed"] {
    animation: kf-toc-up 200ms var(--kf-ease-in, ease-in);
  }

  .kf-toc__list {
    list-style: none;
    margin: 0;
    padding: 0 0 calc(var(--kf-spacing, 0.25rem) * 3);
    border-top: 1px solid var(--kf-color-gray-300, #d1d5db);
  }

  .dark .kf-toc__list {
    border-top-color: var(--kf-color-gray-700, #374151);
  }

  .kf-toc__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    padding-block: calc(var(--kf-spacing, 0.25rem) * 2);
    color: var(--kf-color-blue-800, #1e40af);
    font-size: var(--kf-text-base, 1rem);
    line-height: var(--kf-text-base--line-height, 1.5);
    text-decoration: none;
    border-radius: var(--kf-radius-md, 0.375rem);
  }

  .dark .kf-toc__link {
    color: var(--kf-color-blue-200, #bfdbfe);
  }

  .kf-toc__link:hover {
    text-decoration: underline;
  }

  .kf-toc__link:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-toc__link:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-toc__link svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }

  @keyframes kf-toc-down {
    from {
      height: 0;
      opacity: 0;
    }
    to {
      height: var(--radix-collapsible-content-height);
      opacity: 1;
    }
  }

  @keyframes kf-toc-up {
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

type TableOfContentsLink = {
  title: string;
  href: string;
};

type TableOfContentsProps = Omit<React.ComponentProps<"nav">, "title"> & {
  title: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: TableOfContentsLink[];
};

function TableOfContents({
  title,
  defaultOpen = false,
  open,
  onOpenChange,
  items,
  children,
  className,
  ...props
}: TableOfContentsProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const currentOpen = open ?? uncontrolledOpen;

  const handleOpenChange = (next: boolean) => {
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return (
    <>
      <TableOfContentsStyles />
      <Collapsible asChild open={currentOpen} onOpenChange={handleOpenChange}>
        <nav
          data-slot="table-of-contents"
          aria-label={title}
          className={cn("kf-toc", className)}
          {...props}
        >
          {children ?? (
            <>
              <TableOfContentsTrigger>{title}</TableOfContentsTrigger>
              {items?.length ? (
                <TableOfContentsContent>
                  {items.map((item, index) => (
                    <TableOfContentsItem
                      key={`${item.href}-${item.title}-${index}`}
                      href={item.href}
                    >
                      {item.title}
                    </TableOfContentsItem>
                  ))}
                </TableOfContentsContent>
              ) : null}
            </>
          )}
        </nav>
      </Collapsible>
    </>
  );
}

function TableOfContentsTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <CollapsibleTrigger
      type="button"
      data-slot="table-of-contents-trigger"
      className={cn("kf-toc__trigger", className)}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown aria-hidden="true" focusable="false" />
    </CollapsibleTrigger>
  );
}

function TableOfContentsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent
      data-slot="table-of-contents-content"
      className={cn("kf-toc__content", className)}
      {...props}
    >
      <ul className="kf-toc__list">{children}</ul>
    </CollapsibleContent>
  );
}

function TableOfContentsItem({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <li>
      <a
        data-slot="table-of-contents-item"
        className={cn("kf-toc__link", className)}
        {...props}
      >
        <span>{children}</span>
        <ArrowRight aria-hidden="true" focusable="false" />
      </a>
    </li>
  );
}

export {
  TableOfContents,
  TableOfContentsTrigger,
  TableOfContentsContent,
  TableOfContentsItem,
};
export type { TableOfContentsProps, TableOfContentsLink };
