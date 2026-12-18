import * as React from "react";

import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Page,
  VStack,
} from "@/lib/main";
import {
  Calendar as CalendarIcon,
  Calculator,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react";

export default function CommandDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <Page.Block width="3xl" gutters>
      <h2>Command</h2>

      <VStack gap={8} align="start">
      <VStack gap={3} align="start">
        <h3>Dialog</h3>
      <Button onClick={() => setOpen(true)} variant="outline" className="w-fit">
        Open Menu
      </Button>
      </VStack>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <CalendarIcon />
              <span>Calendar</span>
            </CommandItem>
            <CommandItem>
              <Smile />
              <span>Search Emoji</span>
            </CommandItem>
            <CommandItem disabled>
              <Calculator />
              <span>Calculator</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>
              <User />
              <span>Profile</span>
              <CommandShortcut>⌘P</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <CreditCard />
              <span>Billing</span>
              <CommandShortcut>⌘B</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <Settings />
              <span>Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
      <VStack gap={3} align="start">
        <h3>Inline</h3>
        <Command style={{ border: "1px solid var(--kf-color-gray-300, #d1d5db)", borderRadius: "0.75rem", maxWidth: "24rem" }}>
          <CommandInput placeholder="Search components..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Components">
              <CommandItem>Accordion</CommandItem>
              <CommandItem>Button</CommandItem>
              <CommandItem>Dialog</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </VStack>
      </VStack>
    </Page.Block>
  );
}
