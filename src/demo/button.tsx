import { Button, Page, VStack } from "@/lib/main";
import { MailIcon, PlusIcon } from "lucide-react";

export default function ButtonDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Button</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Variant</h3>
          <div className="app-button-row">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Size</h3>
          <div className="app-button-row">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Add">
              <PlusIcon />
            </Button>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>With icon</h3>
          <div className="app-button-row">
            <Button>
              <MailIcon />
              Login with email
            </Button>
            <Button variant="outline">
              <PlusIcon />
              New item
            </Button>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Disabled</h3>
          <div className="app-button-row">
            <Button disabled>Default</Button>
            <Button variant="outline" disabled>
              Outline
            </Button>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Shape</h3>
          <div className="app-button-row">
            <Button>Rounded</Button>
            <Button shape="square">Square</Button>
          </div>
        </VStack>
        <VStack gap={3} align="start">
          <h3>As a link</h3>
          <Button asChild>
            <a href="#button-link">Continue</a>
          </Button>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
