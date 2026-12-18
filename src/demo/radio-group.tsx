import { Label, Page, RadioGroup, RadioGroupItem, VStack } from "@/lib/main";

export default function RadioGroupDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Radio Group</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <RadioGroup defaultValue="comfortable">
            <div className="app-inline-space">
              <RadioGroupItem value="default" id="radio-default" />
              <Label htmlFor="radio-default">Default</Label>
            </div>
            <div className="app-inline-space">
              <RadioGroupItem value="comfortable" id="radio-comfortable" />
              <Label htmlFor="radio-comfortable">Comfortable</Label>
            </div>
            <div className="app-inline-space">
              <RadioGroupItem value="compact" id="radio-compact" />
              <Label htmlFor="radio-compact">Compact</Label>
            </div>
          </RadioGroup>
        </VStack>
        <VStack gap={3}>
          <h3>Disabled</h3>
          <RadioGroup defaultValue="selected" disabled>
            <div className="app-inline-space">
              <RadioGroupItem value="selected" id="radio-disabled-on" />
              <Label htmlFor="radio-disabled-on">Selected</Label>
            </div>
            <div className="app-inline-space">
              <RadioGroupItem value="other" id="radio-disabled-off" />
              <Label htmlFor="radio-disabled-off">Unavailable</Label>
            </div>
          </RadioGroup>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
