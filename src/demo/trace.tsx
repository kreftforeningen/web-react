import { TerminalIcon } from "lucide-react";

import {
  CodeBlock,
  CodeBlockContent,
  Page,
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
  VStack,
} from "@/lib/main";

export default function TraceDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Trace</h2>
      <VStack>
        <Trace>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon size={16} />
            </TraceIcon>
            <TraceTitle>Ran pnpm install</TraceTitle>
            <TraceDescription>2.4s</TraceDescription>
          </TraceLine>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine status="error">
                <TraceTitle>Failed to run pnpm build</TraceTitle>
                <TraceDescription>exit 1</TraceDescription>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <CodeBlock variant="destructive" size="sm">
                <CodeBlockContent wrap>
                  TypeError: Cannot read properties of undefined (reading &apos;map&apos;)
                </CodeBlockContent>
              </CodeBlock>
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine status="pending">
            <TraceTitle>Waiting for the next command</TraceTitle>
          </TraceLine>
        </Trace>
      </VStack>
    </Page.Block>
  );
}
