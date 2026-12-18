import { Page, Slider, VStack } from "@/lib/main";

export default function SliderDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Slider</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <Slider defaultValue={[40]} max={100} step={1} />
        </VStack>
        <VStack gap={3}>
          <h3>Range</h3>
          <Slider defaultValue={[20, 80]} max={100} step={1} />
        </VStack>
        <VStack gap={3}>
          <h3>Disabled</h3>
          <Slider defaultValue={[60]} max={100} disabled />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
