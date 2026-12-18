import { useState } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  Page,
  VStack,
} from "@/lib/main";

const frameworks = ["Next.js", "SvelteKit", "Nuxt", "Remix", "Astro"];

export default function ComboboxDemo() {
  const [value, setValue] = useState("");

  return (
    <Page.Block width="3xl" gutters>
      <h2>Combobox</h2>
      <VStack>
        <section>
          <h3>Framework</h3>
          <Combobox value={value} onValueChange={setValue}>
            <ComboboxTrigger>
              <ComboboxValue placeholder="Select a framework" />
            </ComboboxTrigger>
            <ComboboxContent>
              <ComboboxInput placeholder="Search frameworks..." />
              <ComboboxList>
                <ComboboxEmpty>No framework found.</ComboboxEmpty>
                <ComboboxGroup>
                  {frameworks.map((framework) => (
                    <ComboboxItem key={framework} value={framework}>
                      {framework}
                    </ComboboxItem>
                  ))}
                </ComboboxGroup>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <p className="app-muted-text-sm">Selected: {value || "none"}</p>
        </section>
      </VStack>
    </Page.Block>
  );
}
