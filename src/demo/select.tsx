import {
  Page,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  VStack,
} from "@/lib/main";

export default function SelectDemo() {
  return (
    <Page.Block width="xl" gutters>
      <h2>Select</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="orange">Orange</SelectItem>
            </SelectContent>
          </Select>
        </VStack>
        <VStack gap={3}>
          <h3>Size</h3>
          <Select>
            <SelectTrigger size="sm">
              <SelectValue placeholder="Small" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sm">Small</SelectItem>
              <SelectItem value="md">Default</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Default" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sm">Small</SelectItem>
              <SelectItem value="md">Default</SelectItem>
            </SelectContent>
          </Select>
        </VStack>
        <VStack gap={3}>
          <h3>Groups</h3>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a timezone" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Europe</SelectLabel>
                <SelectItem value="oslo">Oslo</SelectItem>
                <SelectItem value="stockholm">Stockholm</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>America</SelectLabel>
                <SelectItem value="new-york">New York</SelectItem>
                <SelectItem value="los-angeles">Los Angeles</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </VStack>
        <VStack gap={3}>
          <h3>Disabled</h3>
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder="Unavailable" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="one">One</SelectItem>
            </SelectContent>
          </Select>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
