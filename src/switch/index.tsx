"use client";

import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";

const SwitchGlobalStyles = createGlobalStyle`
  .kf-switch {
    --kf-switch-thumb: calc(var(--kf-spacing, 0.25rem) * 4);
    --kf-switch-pad: 2px;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    width: calc(var(--kf-switch-thumb) * 2 + var(--kf-switch-pad) * 2);
    height: calc(var(--kf-switch-thumb) + var(--kf-switch-pad) * 2);
    border-radius: var(--kf-radius-full, 9999px);
    border: none;
    background: var(--kf-color-gray-400, oklch(0.85 0 0));
    cursor: pointer;
    transition: background 120ms var(--kf-ease-in-out, ease);
    outline: none;
    position: relative;
    box-sizing: border-box;
  }

  .dark .kf-switch {
    background: var(--kf-color-gray-700, oklch(0.3 0 0));
  }

  .kf-switch[data-state="checked"] {
    background: var(--kf-color-blue-600, oklch(0.18 0 0));
  }

  .dark .kf-switch[data-state="checked"] {
    background: var(--kf-color-blue-100, #e6f0ff);
  }

  .kf-switch:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-switch:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-switch[data-disabled="true"] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .kf-switch__thumb {
    pointer-events: none;
    width: var(--kf-switch-thumb);
    height: var(--kf-switch-thumb);
    border-radius: var(--kf-radius-full, 9999px);
    background: var(--kf-color-white, #ffffff);
    position: absolute;
    left: var(--kf-switch-pad);
    top: var(--kf-switch-pad);
    transition: left 120ms var(--kf-ease-in-out, ease), background 120ms var(--kf-ease-in-out, ease);
  }

  .kf-switch[data-state="checked"] .kf-switch__thumb {
    left: calc(100% - var(--kf-switch-thumb) - var(--kf-switch-pad));
    background: var(--kf-color-white, #ffffff);
  }

  @media (prefers-reduced-motion: reduce) {
    .kf-switch,
    .kf-switch__thumb {
      transition: none;
    }
  }

  .dark .kf-switch[data-state="checked"] .kf-switch__thumb {
    background: var(--kf-color-blue-950, oklch(0.18 0 0));
  }
`;

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <>
      <SwitchGlobalStyles />
      <SwitchPrimitive.Root
        data-slot="switch"
        className={cn("kf-switch", className)}
        {...props}
      >
        <SwitchPrimitive.Thumb
          data-slot="switch-thumb"
          className="kf-switch__thumb"
        />
      </SwitchPrimitive.Root>
    </>
  );
}

export { Switch };
