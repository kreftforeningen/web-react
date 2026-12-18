import * as React from "react";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Page,
  VStack,
} from "@/lib/main";
import { ChevronsUpDown } from "lucide-react";

export default function CollapsibleDemo() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Page.Block width="3xl" gutters>
      <h2>Collapsible</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Closed by default</h3>
          <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="app-feature-list-compact"
          >
            <div className="app-collapsible-header">
              <h4 className="app-text-semibold">
                @peduarte starred 3 repositories
              </h4>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Toggle">
                  <ChevronsUpDown />
                </Button>
              </CollapsibleTrigger>
            </div>
            <div className="app-code-chip">@radix-ui/primitives</div>
            <CollapsibleContent>
              <div className="app-code-chip">@radix-ui/colors</div>
              <div className="app-code-chip">@stitches/react</div>
            </CollapsibleContent>
          </Collapsible>
        </VStack>
        <VStack gap={3}>
          <h3>Open by default</h3>
          <Collapsible defaultOpen className="app-feature-list-compact">
            <div className="app-collapsible-header">
              <h4 className="app-text-semibold">Release notes</h4>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm">
                  Toggle
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
              <p>The timeline connector now meets the dots.</p>
            </CollapsibleContent>
          </Collapsible>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
