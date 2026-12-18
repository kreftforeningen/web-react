"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";
import { ArrowDownIcon } from "lucide-react";

import { Button } from "@/button";
import { cn } from "@/lib/utils";

const MessageScrollerGlobalStyles = createGlobalStyle`
  .kf-message-scroller {
    position: relative;
    display: flex;
    min-height: 0;
    height: 20rem;
    flex-direction: column;
    overflow: hidden;
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    box-shadow: var(--kf-shadow-sm, 0 1px 2px 0 rgb(15 23 42 / 0.06));
  }

  .dark .kf-message-scroller {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-message-scroller__viewport {
    min-height: 0;
    height: 100%;
    overflow-y: auto;
  }

  .kf-message-scroller__content {
    display: flex;
    min-height: 100%;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
    padding: calc(var(--kf-spacing, 0.25rem) * 4);
  }

  .kf-message-scroller__button {
    position: absolute;
    left: 50%;
    bottom: calc(var(--kf-spacing, 0.25rem) * 3);
    transform: translateX(-50%);
  }
`;

type MessageScrollerContextValue = {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  atEnd: boolean;
  scrollToEnd: () => void;
  update: () => void;
};

const MessageScrollerContext = React.createContext<MessageScrollerContextValue | null>(null);

function useMessageScroller() {
  const context = React.useContext(MessageScrollerContext);
  if (!context) {
    throw new Error("Message scroller parts must be used inside MessageScroller");
  }
  return context;
}

function MessageScroller({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const [atEnd, setAtEnd] = React.useState(true);

  const update = React.useCallback(() => {
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    setAtEnd(element.scrollHeight - element.scrollTop - element.clientHeight < 24);
  }, []);

  const scrollToEnd = React.useCallback(() => {
    const element = viewportRef.current;
    element?.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, []);

  React.useLayoutEffect(() => {
    const element = viewportRef.current;
    if (!element) {
      return;
    }
    element.scrollTop = element.scrollHeight;
    update();
  }, [update]);

  return (
    <MessageScrollerContext.Provider value={{ viewportRef, atEnd, scrollToEnd, update }}>
      <MessageScrollerGlobalStyles />
      <div
        data-slot="message-scroller"
        role="region"
        aria-label="Messages"
        className={cn("kf-message-scroller", className)}
        {...props}
      >
        {children}
      </div>
    </MessageScrollerContext.Provider>
  );
}

function MessageScrollerViewport({
  className,
  onScroll,
  ...props
}: React.ComponentProps<"div">) {
  const { viewportRef, update } = useMessageScroller();
  return (
    <div
      ref={viewportRef}
      data-slot="message-scroller-viewport"
      className={cn("kf-message-scroller__viewport", className)}
      onScroll={(event) => {
        onScroll?.(event);
        update();
      }}
      {...props}
    />
  );
}

function MessageScrollerContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller-content"
      className={cn("kf-message-scroller__content", className)}
      {...props}
    />
  );
}

function MessageScrollerItem({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="message-scroller-item"
      className={cn(className)}
      {...props}
    />
  );
}

function MessageScrollerButton({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { atEnd, scrollToEnd } = useMessageScroller();
  if (atEnd) {
    return null;
  }
  return (
    <Button
      type="button"
      data-slot="message-scroller-button"
      variant="secondary"
      size="icon"
      className={cn("kf-message-scroller__button", className)}
      aria-label="Scroll to end"
      onClick={scrollToEnd}
      {...props}
    >
      {children ?? <ArrowDownIcon />}
    </Button>
  );
}

export {
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
};
