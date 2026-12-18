import { HStack, Label, Page, Switch, VStack } from "@/lib/main";

export default function SwitchDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Switch</h2>
      <VStack gap={6} align="start">
        <HStack>
          <Switch id="switch-default" />
          <Label htmlFor="switch-default">Airplane mode</Label>
        </HStack>
        <HStack>
          <Switch id="switch-on" defaultChecked />
          <Label htmlFor="switch-on">Notifications</Label>
        </HStack>
        <HStack>
          <Switch id="switch-disabled" disabled />
          <Label htmlFor="switch-disabled">Disabled</Label>
        </HStack>
        <HStack>
          <Switch id="switch-disabled-on" defaultChecked disabled />
          <Label htmlFor="switch-disabled-on">Disabled and on</Label>
        </HStack>
      </VStack>
    </Page.Block>
  );
}
