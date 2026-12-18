import { Input, Label, Page, VStack } from "@/lib/main";

export default function InputDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Input</h2>
      <VStack gap={8}>
        <VStack gap={2}>
          <h3>Default</h3>
          <Label htmlFor="demo-input">Email</Label>
          <Input id="demo-input" type="email" placeholder="you@example.com" />
        </VStack>
        <VStack gap={2}>
          <h3>File</h3>
          <Label htmlFor="demo-input-file">Upload</Label>
          <Input id="demo-input-file" type="file" />
        </VStack>
        <VStack gap={2}>
          <h3>Disabled</h3>
          <Label htmlFor="demo-input-disabled">Name</Label>
          <Input id="demo-input-disabled" disabled defaultValue="Ada Lovelace" />
        </VStack>
        <VStack gap={2}>
          <h3>Password</h3>
          <Label htmlFor="demo-input-password">Password</Label>
          <Input id="demo-input-password" type="password" defaultValue="secret" />
        </VStack>
      </VStack>
    </Page.Block>
  );
}
