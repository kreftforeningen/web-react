"use client";

import * as React from "react";
import { Slot as SlotPrimitive } from "radix-ui";
import { PanelLeftIcon } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button } from "@/button";
import { Input } from "@/input";
import { Separator } from "@/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/sheet";
import { Skeleton } from "@/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/tooltip";

const SidebarGlobalStyles = createGlobalStyle`
  .kf-sidebar-wrapper {
    font-family: var(--kf-font-sans);
    position: relative;
    display: flex;
    align-items: stretch;
    width: 100%;
    min-height: 100svh;
    background: var(--kf-color-gray-50, #ffffff);
    color: var(--kf-color-gray-950, #0f172a);
  }

  .dark .kf-sidebar-wrapper {
    background: var(--kf-color-gray-950, #030712);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-sidebar {
    position: relative;
    display: none;
    flex: 0 0 auto;
    color: inherit;
  }

  .kf-sidebar--static {
    display: flex;
    width: var(--sidebar-width, 16rem);
    flex-direction: column;
  }

  @media (min-width: 48rem) {
    .kf-sidebar {
      display: flex;
    }
  }

  .kf-sidebar__gap {
    width: var(--sidebar-width, 16rem);
    flex: 0 0 auto;
    transition: width 200ms var(--kf-ease-linear, linear);
  }

  .kf-sidebar[data-collapsible="offcanvas"] .kf-sidebar__gap {
    width: 0;
  }

  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__gap,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__container {
    width: var(--sidebar-width-icon, 3rem);
  }

  .kf-sidebar__container {
    position: absolute;
    inset-block: 0;
    z-index: 10;
    display: flex;
    width: var(--sidebar-width, 16rem);
    transition:
      left 200ms var(--kf-ease-linear, linear),
      right 200ms var(--kf-ease-linear, linear),
      width 200ms var(--kf-ease-linear, linear);
  }

  .kf-sidebar[data-side="left"] .kf-sidebar__container {
    left: 0;
  }

  .kf-sidebar[data-side="right"] .kf-sidebar__container {
    right: 0;
  }

  .kf-sidebar[data-collapsible="offcanvas"][data-side="left"] .kf-sidebar__container {
    left: calc(var(--sidebar-width, 16rem) * -1);
  }

  .kf-sidebar[data-collapsible="offcanvas"][data-side="right"] .kf-sidebar__container {
    right: calc(var(--sidebar-width, 16rem) * -1);
  }

  .kf-sidebar__inner,
  .kf-sidebar__sheet,
  .kf-sidebar--static {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    min-height: 0;
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    overflow: hidden;
  }

  .kf-sidebar[data-side="left"] .kf-sidebar__inner {
    border-right: var(--kf-border-1, 1px) solid var(--kf-color-gray-200, #e5e7eb);
  }

  .kf-sidebar[data-side="right"] .kf-sidebar__inner {
    border-left: var(--kf-border-1, 1px) solid var(--kf-color-gray-200, #e5e7eb);
  }

  .dark .kf-sidebar__inner,
  .dark .kf-sidebar__sheet,
  .dark .kf-sidebar--static {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .dark .kf-sidebar[data-side="left"] .kf-sidebar__inner,
  .dark .kf-sidebar[data-side="right"] .kf-sidebar__inner {
    border-color: var(--kf-color-gray-800, #1f2937);
  }

  .kf-sidebar__inner[data-variant="floating"],
  .kf-sidebar__inner[data-variant="inset"] {
    margin: calc(var(--kf-spacing, 0.25rem) * 2);
    height: auto;
    border: var(--kf-border-1, 1px) solid var(--kf-color-gray-300, #d1d5db);
    border-radius: var(--kf-radius-xl, 0.75rem);
    box-shadow: var(--kf-shadow-sm, 0 1px 3px 0 rgb(15 23 42 / 0.1), 0 1px 2px -1px rgb(15 23 42 / 0.1));
  }

  .kf-sidebar__trigger {
    flex-shrink: 0;
  }

  .kf-sidebar__sr-only {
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

  .kf-sidebar__rail {
    position: absolute;
    inset-block: 0;
    z-index: 20;
    display: none;
    width: 1rem;
    transform: translateX(-50%);
    transition: all 200ms var(--kf-ease-linear, linear);
    background: transparent;
  }

  .kf-sidebar__rail::after {
    content: "";
    position: absolute;
    inset-block: 0;
    left: 50%;
    width: 2px;
    transform: translateX(-50%);
    background: transparent;
  }

  @media (min-width: 40rem) {
    .kf-sidebar__rail {
      display: flex;
    }
  }

  .kf-sidebar__rail:hover::after {
    background: var(--kf-color-gray-100, rgba(15, 23, 42, 0.16));
  }

  .kf-sidebar__inset {
    position: relative;
    display: flex;
    flex: 1 1 auto;
    min-width: 0;
    flex-direction: column;
    background: var(--kf-color-gray-50, #ffffff);
    color: var(--kf-color-gray-950, #0f172a);
  }

  .dark .kf-sidebar__inset {
    background: var(--kf-color-gray-950, #030712);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-sidebar__inset[data-variant="inset"] {
    margin: calc(var(--kf-spacing, 0.25rem) * 8);
    margin-left: 0;
    border-radius: var(--kf-radius-2xl, 1rem);
    box-shadow: var(--kf-shadow-sm, 0 1px 3px 0 rgb(15 23 42 / 0.1), 0 1px 2px -1px rgb(15 23 42 / 0.1));
  }

  .kf-sidebar__input {
    width: 100%;
    box-shadow: none;
  }

  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__input,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__header-copy,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__group-label,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__menu-badge,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__menu-sub,
  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__menu-button > span {
    display: none;
  }

  .kf-sidebar[data-collapsible="icon"] .kf-sidebar__menu-button {
    justify-content: center;
    padding-inline: 0;
  }

  .kf-sidebar__header,
  .kf-sidebar__footer {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    padding: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-sidebar__separator {
    margin-inline: calc(var(--kf-spacing, 0.25rem) * 2);
    width: auto;
    background: var(--kf-color-gray-100, rgba(15, 23, 42, 0.12));
  }

  .kf-sidebar__content {
    display: flex;
    min-height: 0;
    flex: 1 1 auto;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    overflow: auto;
  }

  .kf-sidebar__icon-collapsed .kf-sidebar__content {
    overflow: hidden;
  }

  .kf-sidebar__group {
    position: relative;
    display: flex;
    width: 100%;
    min-width: 0;
    flex-direction: column;
    padding: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-sidebar__group-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    padding: calc(var(--kf-spacing, 0.25rem) * 2);
    border-radius: var(--kf-radius-lg, 0.5rem);
    color: var(--kf-color-gray-700, #374151);
    font-size: var(--kf-text-xs, 0.75rem);
    font-weight: 600;
  }

  .dark .kf-sidebar__group-label {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-sidebar__group-label:has(:focus-visible) {
    outline: none;
    box-shadow: var(--kf-ring-offset-width, 0) var(--kf-ring-offset-color, transparent);
  }

  .kf-sidebar__group-content {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 1.5);
    padding: calc(var(--kf-spacing, 0.25rem) * 1);
  }

  .kf-sidebar__menu {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 0.5);
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .kf-sidebar__menu-item {
    position: relative;
    display: flex;
    align-items: center;
    color: inherit;
  }

  .kf-sidebar__menu-item:has(.kf-sidebar__menu-badge) .kf-sidebar__menu-button {
    padding-right: calc(var(--kf-spacing, 0.25rem) * 10);
  }

  .kf-sidebar__menu-button,
  .kf-sidebar__menu-link,
  .kf-sidebar__menu-sub-button {
    display: flex;
    width: 100%;
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    padding-inline: calc(var(--kf-spacing, 0.25rem) * 3);
    border-radius: var(--kf-radius-md, 0.375rem);
    background: transparent;
    border: none;
    color: inherit;
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    appearance: none;
    transition: background-color 120ms var(--kf-ease-in-out, ease);
  }

  .kf-sidebar__menu-button svg,
  .kf-sidebar__menu-link svg,
  .kf-sidebar__menu-sub-button svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }

  .kf-sidebar__menu-button:hover,
  .kf-sidebar__menu-link:hover,
  .kf-sidebar__menu-sub-button:hover {
    background: var(--kf-color-gray-200, #e5e7eb);
  }

  .dark .kf-sidebar__menu-button:hover,
  .dark .kf-sidebar__menu-link:hover,
  .dark .kf-sidebar__menu-sub-button:hover {
    background: var(--kf-color-gray-800, #1f2937);
  }

  .kf-sidebar__menu-button:focus-visible,
  .kf-sidebar__menu-link:focus-visible,
  .kf-sidebar__menu-sub-button:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-sidebar__menu-button:focus-visible,
  .dark .kf-sidebar__menu-link:focus-visible,
  .dark .kf-sidebar__menu-sub-button:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-sidebar__menu-button[data-active="true"],
  .kf-sidebar__menu-link[data-active="true"],
  .kf-sidebar__menu-sub-button[data-active="true"] {
    background: color-mix(in srgb, var(--kf-color-blue-700, #1d4ed8) 14%, var(--kf-color-gray-100, #f3f4f6));
    color: var(--kf-color-blue-800, #1e40af);
    font-weight: 600;
  }

  .dark .kf-sidebar__menu-button[data-active="true"],
  .dark .kf-sidebar__menu-link[data-active="true"],
  .dark .kf-sidebar__menu-sub-button[data-active="true"] {
    background: color-mix(in srgb, var(--kf-color-blue-400, #60a5fa) 24%, var(--kf-color-gray-900, #111827));
    color: var(--kf-color-blue-100, #dbeafe);
  }

  .kf-sidebar__menu-button[data-disabled="true"] {
    opacity: 0.5;
    pointer-events: none;
  }

  .kf-sidebar__menu-badge {
    position: absolute;
    top: 50%;
    right: calc(var(--kf-spacing, 0.25rem) * 2);
    transform: translateY(-50%);
    min-width: calc(var(--kf-spacing, 0.25rem) * 5);
    height: calc(var(--kf-spacing, 0.25rem) * 5);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: var(--kf-text-xs, 0.75rem);
    font-weight: 600;
    border-radius: var(--kf-radius-full, 9999px);
    padding-inline: calc(var(--kf-spacing, 0.25rem) * 1.5);
    background: var(--kf-color-gray-200, #e5e7eb);
    color: var(--kf-color-gray-800, #1f2937);
  }

  .dark .kf-sidebar__menu-badge {
    background: var(--kf-color-gray-700, #374151);
    color: var(--kf-color-gray-100, #f3f4f6);
  }

  .kf-sidebar__menu-sub {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 1);
    list-style: none;
    margin: 0;
    margin-left: calc(var(--kf-spacing, 0.25rem) * 5);
    padding: calc(var(--kf-spacing, 0.25rem) * 1) 0 calc(var(--kf-spacing, 0.25rem) * 1) calc(var(--kf-spacing, 0.25rem) * 3);
    border-left: var(--kf-border-1, 1px) solid var(--kf-color-gray-300, #d1d5db);
  }

  .dark .kf-sidebar__menu-sub {
    border-color: var(--kf-color-gray-700, #374151);
  }

  .kf-sidebar__skeleton {
    width: 100%;
    height: calc(var(--kf-spacing, 0.25rem) * 11);
    border-radius: var(--kf-radius-md, 0.375rem);
  }

  @media (prefers-reduced-motion: reduce) {
    .kf-sidebar__gap,
    .kf-sidebar__container,
    .kf-sidebar__menu-button,
    .kf-sidebar__menu-link,
    .kf-sidebar__menu-sub-button {
      transition: none;
    }
  }
`;

const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open]
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <SidebarGlobalStyles />
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn("kf-sidebar-wrapper", className)}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn("kf-sidebar kf-sidebar--static", className)}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div className="kf-sidebar__sheet">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className={cn("kf-sidebar", className)}
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
      {...props}
    >
      <div data-slot="sidebar-gap" className="kf-sidebar__gap" />
      <div data-slot="sidebar-container" className="kf-sidebar__container">
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          data-variant={variant}
          className="kf-sidebar__inner"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn("kf-sidebar__trigger", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <PanelLeftIcon aria-hidden="true" />
      <span className="kf-sidebar__sr-only">Toggle Sidebar</span>
    </Button>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn("kf-sidebar__rail", className)}
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn("kf-sidebar__inset", className)}
      {...props}
    />
  );
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("kf-sidebar__input", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("kf-sidebar__header", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("kf-sidebar__footer", className)}
      {...props}
    />
  );
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("kf-sidebar__separator", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn("kf-sidebar__content", className)}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("kf-sidebar__group", className)}
      {...props}
    />
  );
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? SlotPrimitive.Root : "div";

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn("kf-sidebar__group-label", className)}
      {...props}
    />
  );
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? SlotPrimitive.Root : "button";

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn("kf-sidebar__group-action", className)}
      {...props}
    />
  );
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("kf-sidebar__group-content", className)}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("kf-sidebar__menu", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("kf-sidebar__menu-item", className)}
      {...props}
    />
  );
}

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean;
  isActive?: boolean;
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
}) {
  const Comp = asChild ? SlotPrimitive.Root : "button";
  const { isMobile, state } = useSidebar();

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-variant={variant}
      data-size={size}
      data-active={isActive}
      className={cn("kf-sidebar__menu-button", className)}
      {...(!asChild ? { type: "button" as const } : {})}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  );
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean;
  showOnHover?: boolean;
}) {
  const Comp = asChild ? SlotPrimitive.Root : "button";

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      data-hover-only={showOnHover ? "true" : undefined}
      className={cn("kf-sidebar__menu-action", className)}
      {...props}
    />
  );
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn("kf-sidebar__menu-badge", className)}
      {...props}
    />
  );
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean;
}) {
  const id = React.useId();
  const width = React.useMemo(() => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = (hash << 5) - hash + id.charCodeAt(i);
      hash |= 0;
    }
    const n = Math.abs(hash) % 41;
    return `${50 + n}%`;
  }, [id]);

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("kf-sidebar__skeleton", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn("kf-sidebar__menu-sub", className)}
      {...props}
    />
  );
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("kf-sidebar__menu-item", className)}
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
  size?: "sm" | "md";
  isActive?: boolean;
}) {
  const Comp = asChild ? SlotPrimitive.Root : "a";

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn("kf-sidebar__menu-sub-button", className)}
      {...props}
    />
  );
}

export {
  useSidebar,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
};
