"use client";

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";

const RadioGroupGlobalStyles = createGlobalStyle`
  .kf-radio-group {
    font-family: var(--kf-font-sans);
    display: grid;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-radio-group__item {
    position: relative;
    aspect-ratio: 1 / 1;
    width: calc(var(--kf-spacing, 0.25rem) * 6);
    height: calc(var(--kf-spacing, 0.25rem) * 6);
    flex-shrink: 0;
    border-radius: 9999px;
    border: var(--kf-border-2, 2px) solid var(--kf-color-gray-500, #6b7280);
    background: transparent;
    outline: none;
    transition:
      background-color 120ms var(--kf-ease-in-out, ease),
      box-shadow 120ms var(--kf-ease-in-out, ease),
      border-color 120ms var(--kf-ease-in-out, ease);
    cursor: pointer;
  }

  .dark .kf-radio-group__item {
    border-color: var(--kf-color-gray-400, #9ca3af);
  }

  .kf-radio-group__item[data-state="checked"] {
    background: var(--kf-color-blue-700, #1d4ed8);
    border-color: var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-radio-group__item[data-state="checked"] {
    background: var(--kf-color-blue-400, #60a5fa);
    border-color: var(--kf-color-blue-400, #60a5fa);
  }

  .kf-radio-group__item[aria-invalid="true"] {
    border-color: var(--kf-color-red-700, #b91c1c);
  }

  .kf-radio-group__item[aria-invalid="true"]:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-red-700, #b91c1c);
  }

  .dark .kf-radio-group__item[aria-invalid="true"]:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-red-400, #f87171);
  }

  .kf-radio-group__item:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-radio-group__item:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-radio-group__item:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <>
      <RadioGroupGlobalStyles />
      <RadioGroupPrimitive.Root
        data-slot="radio-group"
        className={cn("kf-radio-group", className)}
        {...props}
      />
    </>
  );
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn("kf-radio-group__item", className)}
      {...props}
    />
  );
}

export { RadioGroup, RadioGroupItem };
