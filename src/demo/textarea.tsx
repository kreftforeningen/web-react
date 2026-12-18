import { Label, Page, Textarea, VStack } from "@/lib/main";

export default function TextareaDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Textarea</h2>
      <VStack gap={8}>
        <VStack gap={2}>
          <h3>Default</h3>
          <Label htmlFor="demo-textarea">Message</Label>
          <Textarea id="demo-textarea" placeholder="Write a message..." />
        </VStack>
        <VStack gap={2}>
          <h3>With value</h3>
          <Label htmlFor="demo-textarea-value">Notes</Label>
          <Textarea
            id="demo-textarea-value"
            defaultValue="Remember to follow up after the meeting."
          />
        </VStack>
        <VStack gap={2}>
          <h3>Disabled</h3>
          <Label htmlFor="demo-textarea-disabled">Locked</Label>
          <Textarea id="demo-textarea-disabled" disabled defaultValue="This note cannot be edited." />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
