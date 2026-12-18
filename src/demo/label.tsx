import { Checkbox, Input, Label, Page, VStack } from "@/lib/main";

export default function LabelDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Label</h2>
      <VStack gap={8}>
        <VStack gap={2}>
          <h3>With an input</h3>
          <Label htmlFor="demo-label-input">Email</Label>
          <Input id="demo-label-input" placeholder="you@example.com" />
        </VStack>
        <VStack gap={2}>
          <h3>With a checkbox</h3>
          <div className="app-inline-space">
            <Checkbox id="demo-label-check" />
            <Label htmlFor="demo-label-check">Accept the terms</Label>
          </div>
        </VStack>
        <VStack gap={2}>
          <h3>Disabled field</h3>
          <Label htmlFor="demo-label-disabled">Username</Label>
          <Input id="demo-label-disabled" disabled defaultValue="ada" />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
