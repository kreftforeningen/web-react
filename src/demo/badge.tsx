import { Badge, Page, VStack } from "@/lib/main";
import { CircleCheck } from "lucide-react";

export default function BadgeDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Badge</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Variant</h3>
          <div className="app-flex-row-wrap">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>With icon</h3>
          <Badge variant="secondary">
            <CircleCheck />
            Verified
          </Badge>
        </VStack>
        <VStack gap={3} align="start">
          <h3>As a link</h3>
          <Badge asChild>
            <a href="#badge-link">Open docs</a>
          </Badge>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
