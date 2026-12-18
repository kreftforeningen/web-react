import { HStack, Page, Skeleton, VStack } from "@/lib/main";

export default function SkeletonDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Skeleton</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Card</h3>
          <HStack>
            <Skeleton style={{ width: "48px", height: "48px", borderRadius: "9999px" }} />
            <VStack gap={2}>
              <Skeleton style={{ width: "160px", height: "16px" }} />
              <Skeleton style={{ width: "220px", height: "14px" }} />
            </VStack>
          </HStack>
        </VStack>
        <VStack gap={3}>
          <h3>Blocks</h3>
          <Skeleton style={{ width: "100%", height: "120px" }} />
          <HStack>
            <Skeleton style={{ width: "100px", height: "100px" }} />
            <Skeleton style={{ width: "100px", height: "100px" }} />
            <Skeleton style={{ width: "100px", height: "100px" }} />
          </HStack>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
