import { Page, Progress, VStack } from "@/lib/main";

export default function ProgressDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Progress</h2>
      <VStack gap={6}>
        <VStack gap={2}>
          <h3>Empty</h3>
          <Progress value={0} />
        </VStack>
        <VStack gap={2}>
          <h3>Partial</h3>
          <Progress value={33} />
          <Progress value={66} />
        </VStack>
        <VStack gap={2}>
          <h3>Complete</h3>
          <Progress value={100} />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
