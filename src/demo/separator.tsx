import { HStack, Page, Separator, VStack } from "@/lib/main";

export default function SeparatorDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Separator</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Horizontal</h3>
          <div>
            <p>Kreftforeningen</p>
            <Separator />
            <p>Design system</p>
          </div>
        </VStack>
        <VStack gap={3}>
          <h3>Vertical</h3>
          <HStack style={{ height: "2rem" }}>
            <span>Blog</span>
            <Separator orientation="vertical" />
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Source</span>
          </HStack>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
