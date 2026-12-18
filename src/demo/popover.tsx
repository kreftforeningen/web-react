import {
  Button,
  Input,
  Label,
  Page,
  Popover,
  PopoverContent,
  PopoverTrigger,
  VStack,
} from "@/lib/main";

export default function PopoverDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Popover</h2>
      <div className="app-button-row">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Dimensions</Button>
          </PopoverTrigger>
          <PopoverContent>
            <VStack gap={3}>
              <VStack gap={2}>
                <Label htmlFor="popover-width">Width</Label>
                <Input id="popover-width" defaultValue="100%" />
              </VStack>
              <VStack gap={2}>
                <Label htmlFor="popover-height">Height</Label>
                <Input id="popover-height" defaultValue="25px" />
              </VStack>
            </VStack>
          </PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Align start</Button>
          </PopoverTrigger>
          <PopoverContent align="start">
            The panel can align to the start of the trigger.
          </PopoverContent>
        </Popover>
      </div>
    </Page.Block>
  );
}
