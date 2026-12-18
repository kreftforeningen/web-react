"use client";

import * as React from "react";
import { createGlobalStyle } from "styled-components";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { Button } from "@/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/popover";
import { cn } from "@/lib/utils";

const ComboboxGlobalStyles = createGlobalStyle`
  .kf-combobox__content {
    width: 16rem;
    padding: 0;
  }

  .kf-combobox__item {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-combobox__check {
    opacity: 0;
  }

  .kf-combobox__item[data-checked="true"] .kf-combobox__check {
    opacity: 1;
  }
`;

type ComboboxContextValue = {
  value: string;
  setValue: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  label: string;
  setLabel: (label: string) => void;
};

const ComboboxContext = React.createContext<ComboboxContextValue | null>(null);

function useCombobox() {
  const context = React.useContext(ComboboxContext);
  if (!context) {
    throw new Error("Combobox components must be used inside Combobox");
  }
  return context;
}

function Combobox({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const [label, setLabel] = React.useState("");
  const value = valueProp ?? uncontrolledValue;
  const open = openProp ?? uncontrolledOpen;

  const setValue = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) {
        setUncontrolledValue(next);
      }
      onValueChange?.(next);
    },
    [onValueChange, valueProp],
  );

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [onOpenChange, openProp],
  );

  return (
    <ComboboxContext.Provider
      value={{ value, setValue, open, setOpen, label, setLabel }}
    >
      <ComboboxGlobalStyles />
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </ComboboxContext.Provider>
  );
}

function ComboboxTrigger({
  className,
  children,
  placeholder = "Select an option",
  ...props
}: React.ComponentProps<typeof Button> & { placeholder?: string }) {
  const { label, value } = useCombobox();
  return (
    <PopoverTrigger asChild>
      <Button
        type="button"
        variant="outline"
        role="combobox"
        data-slot="combobox-trigger"
        className={cn(className)}
        {...props}
      >
        {children ?? (label || value || placeholder)}
        <ChevronsUpDownIcon />
      </Button>
    </PopoverTrigger>
  );
}

function ComboboxValue({ placeholder = "Select an option" }: { placeholder?: string }) {
  const { label, value } = useCombobox();
  return <span data-slot="combobox-value">{label || value || placeholder}</span>;
}

function ComboboxContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof PopoverContent>) {
  return (
    <PopoverContent
      data-slot="combobox-content"
      align="start"
      className={cn("kf-combobox__content", className)}
      {...props}
    >
      <Command>{children}</Command>
    </PopoverContent>
  );
}

function ComboboxInput(props: React.ComponentProps<typeof CommandInput>) {
  return <CommandInput data-slot="combobox-input" {...props} />;
}

function ComboboxList(props: React.ComponentProps<typeof CommandList>) {
  return <CommandList data-slot="combobox-list" {...props} />;
}

function ComboboxEmpty(props: React.ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty data-slot="combobox-empty" {...props} />;
}

function ComboboxGroup(props: React.ComponentProps<typeof CommandGroup>) {
  return <CommandGroup data-slot="combobox-group" {...props} />;
}

function ComboboxItem({
  className,
  value,
  children,
  onSelect,
  ...props
}: React.ComponentProps<typeof CommandItem>) {
  const combobox = useCombobox();
  const selected = combobox.value === value;

  React.useEffect(() => {
    if (selected && typeof children === "string") {
      combobox.setLabel(children);
    }
  }, [children, combobox, selected]);

  return (
    <CommandItem
      data-slot="combobox-item"
      data-checked={selected}
      value={value}
      className={cn("kf-combobox__item", className)}
      onSelect={(next) => {
        const label = typeof children === "string" ? children : next;
        combobox.setLabel(label);
        combobox.setValue(value ?? next);
        combobox.setOpen(false);
        onSelect?.(next);
      }}
      {...props}
    >
      <span>{children}</span>
      <CheckIcon className="kf-combobox__check" />
    </CommandItem>
  );
}

function ComboboxSeparator(props: React.ComponentProps<typeof CommandSeparator>) {
  return <CommandSeparator data-slot="combobox-separator" {...props} />;
}

export {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxContent,
  ComboboxInput,
  ComboboxList,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxItem,
  ComboboxSeparator,
};
