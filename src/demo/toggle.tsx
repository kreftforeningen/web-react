import { Page, Toggle, VStack } from "@/lib/main";
import { BoldIcon, ItalicIcon } from "lucide-react";

export default function ToggleDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Toggle</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Variant</h3>
          <div className="app-button-row">
            <Toggle aria-label="Bold">
              <BoldIcon />
            </Toggle>
            <Toggle variant="outline" aria-label="Italic">
              <ItalicIcon />
            </Toggle>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Size</h3>
          <div className="app-button-row">
            <Toggle size="sm" variant="outline">
              Small
            </Toggle>
            <Toggle variant="outline">Default</Toggle>
            <Toggle size="lg" variant="outline">
              Large
            </Toggle>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Disabled</h3>
          <Toggle disabled variant="outline">
            Disabled
          </Toggle>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
