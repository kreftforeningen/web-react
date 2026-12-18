import { Page, ToggleGroup, ToggleGroupItem, VStack } from "@/lib/main";

export default function ToggleGroupDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Toggle Group</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Single</h3>
          <ToggleGroup type="single" variant="outline" defaultValue="center">
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Multiple</h3>
          <ToggleGroup type="multiple" variant="outline" defaultValue={["bold"]}>
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
            <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
          </ToggleGroup>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Disabled item</h3>
          <ToggleGroup type="single" defaultValue="a">
            <ToggleGroupItem value="a">A</ToggleGroupItem>
            <ToggleGroupItem value="b" disabled>
              B
            </ToggleGroupItem>
            <ToggleGroupItem value="c">C</ToggleGroupItem>
          </ToggleGroup>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
