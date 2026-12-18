"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";

const MessageGlobalStyles = createGlobalStyle`
  .kf-message-group {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
  }

  .kf-message {
    font-family: var(--kf-font-sans);
    display: flex;
    width: 100%;
    min-width: 0;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
    align-items: flex-end;
  }

  .kf-message[data-align="end"] {
    flex-direction: row-reverse;
  }

  .kf-message__avatar {
    display: flex;
    width: calc(var(--kf-spacing, 0.25rem) * 8);
    height: calc(var(--kf-spacing, 0.25rem) * 8);
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 9999px;
    background: var(--kf-color-gray-200, #e5e7eb);
    color: var(--kf-color-gray-900, #111827);
    font-size: var(--kf-text-sm, 0.875rem);
    font-weight: 600;
  }

  .dark .kf-message__avatar {
    background: var(--kf-color-gray-700, #374151);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-message__content {
    display: flex;
    width: fit-content;
    max-width: min(36rem, 100%);
    min-width: 0;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 1);
    overflow-wrap: anywhere;
  }

  .kf-message[data-align="end"] .kf-message__content {
    align-items: flex-end;
  }

  .kf-message__header,
  .kf-message__footer {
    display: flex;
    max-width: 100%;
    min-width: 0;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    font-size: var(--kf-text-sm, 0.875rem);
    color: var(--kf-color-gray-700, #374151);
  }

  .dark .kf-message__header,
  .dark .kf-message__footer {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-message[data-align="end"] .kf-message__footer {
    justify-content: flex-end;
  }
`;

function MessageGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <>
      <MessageGlobalStyles />
      <div
        data-slot="message-group"
        className={cn("kf-message-group", className)}
        {...props}
      />
    </>
  );
}

function Message({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <>
      <MessageGlobalStyles />
      <div
        data-slot="message"
        data-align={align}
        className={cn("kf-message", className)}
        {...props}
      />
    </>
  );
}

function MessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn("kf-message__avatar", className)}
      {...props}
    />
  );
}

function MessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn("kf-message__content", className)}
      {...props}
    />
  );
}

function MessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn("kf-message__header", className)}
      {...props}
    />
  );
}

function MessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn("kf-message__footer", className)}
      {...props}
    />
  );
}

export {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
};
