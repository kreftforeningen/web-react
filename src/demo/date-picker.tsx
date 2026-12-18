import { useState } from "react";

import { DatePicker, DatePickerContent, DatePickerTrigger, Page, VStack } from "@/lib/main";

export default function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <Page.Block width="3xl" gutters>
      <h2>Date picker</h2>
      <VStack>
        <section>
          <h3>Single date</h3>
          <DatePicker value={date} onValueChange={setDate}>
            <DatePickerTrigger placeholder="Velg en dato" />
            <DatePickerContent />
          </DatePicker>
          <p className="app-muted-text-sm">
            {date ? date.toLocaleDateString("nb-NO") : "Ingen dato valgt."}
          </p>
        </section>
      </VStack>
    </Page.Block>
  );
}
