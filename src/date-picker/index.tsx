"use client";

import * as React from "react";
import { format } from "date-fns";
import { nb } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/button";
import { Calendar } from "@/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/popover";
import { cn } from "@/lib/utils";

type DatePickerContextValue = {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DatePickerContext = React.createContext<DatePickerContextValue | null>(null);

function useDatePicker() {
  const context = React.useContext(DatePickerContext);
  if (!context) {
    throw new Error("Date picker components must be used inside DatePicker");
  }
  return context;
}

function DatePicker({
  value,
  defaultValue,
  onValueChange,
  children,
}: {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  children: React.ReactNode;
}) {
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const date = value ?? uncontrolled;

  const setDate = React.useCallback(
    (next: Date | undefined) => {
      if (value === undefined) {
        setUncontrolled(next);
      }
      onValueChange?.(next);
      setOpen(false);
    },
    [onValueChange, value],
  );

  return (
    <DatePickerContext.Provider value={{ date, setDate, open, setOpen }}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DatePickerContext.Provider>
  );
}

function DatePickerTrigger({
  className,
  placeholder = "Pick a date",
  ...props
}: React.ComponentProps<typeof Button> & { placeholder?: string }) {
  const { date } = useDatePicker();
  return (
    <PopoverTrigger asChild>
      <Button
        type="button"
        variant="outline"
        data-slot="date-picker-trigger"
        className={cn(className)}
        {...props}
      >
        <CalendarIcon />
        {date ? format(date, "PPP", { locale: nb }) : placeholder}
      </Button>
    </PopoverTrigger>
  );
}

function DatePickerContent({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect">) {
  const { date, setDate } = useDatePicker();
  return (
    <PopoverContent data-slot="date-picker-content" align="start" className={className}>
      <Calendar mode="single" selected={date} onSelect={setDate} {...props} />
    </PopoverContent>
  );
}

export { DatePicker, DatePickerTrigger, DatePickerContent };
