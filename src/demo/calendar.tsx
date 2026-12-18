import * as React from "react";

import { Calendar, Page, VStack } from "@/lib/main";

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [dropdownDate, setDropdownDate] = React.useState<Date | undefined>(
    new Date()
  );

  return (
    <Page.Block width="3xl" gutters>
      <h2>Calendar</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Single date</h3>
          <Calendar mode="single" selected={date} onSelect={setDate} />
        </VStack>
        <VStack gap={3}>
          <h3>Dropdown caption</h3>
          <Calendar
            mode="single"
            captionLayout="dropdown"
            selected={dropdownDate}
            onSelect={setDropdownDate}
          />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
