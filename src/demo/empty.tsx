import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Page,
  VStack,
} from "@/lib/main";
import { ArrowUpRightIcon, FolderCodeIcon, InboxIcon } from "lucide-react";

export default function EmptyDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Empty</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>With actions</h3>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderCodeIcon />
              </EmptyMedia>
              <EmptyTitle>No projects yet</EmptyTitle>
              <EmptyDescription>
                You haven&apos;t created any projects yet. Get started by creating
                your first project.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <div className="app-inline-gap-sm">
                <Button>Create project</Button>
                <Button variant="outline">Import project</Button>
              </div>
            </EmptyContent>
            <Button variant="link" asChild size="sm" className="app-muted-text">
              <a href="#">
                Learn more <ArrowUpRightIcon />
              </a>
            </Button>
          </Empty>
        </VStack>
        <VStack gap={3}>
          <h3>Muted</h3>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <InboxIcon />
              </EmptyMedia>
              <EmptyTitle>Inbox zero</EmptyTitle>
              <EmptyDescription>New messages will show up here.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
