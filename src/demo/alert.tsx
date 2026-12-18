import { Alert, AlertDescription, AlertTitle, Page, VStack } from "@/lib/main";
import { CircleAlert, CircleCheck } from "lucide-react";

export default function AlertDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Alert</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Default</h3>
          <Alert>
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              You can add components and dependencies to your app using the CLI.
            </AlertDescription>
          </Alert>
        </VStack>
        <VStack gap={3}>
          <h3>Destructive</h3>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription>
              Your session expired. Sign in again to continue.
            </AlertDescription>
          </Alert>
        </VStack>
        <VStack gap={3}>
          <h3>Success</h3>
          <Alert variant="success">
            <CircleCheck />
            <AlertTitle>Saved</AlertTitle>
            <AlertDescription>Your changes have been stored.</AlertDescription>
          </Alert>
        </VStack>
        <VStack gap={3}>
          <h3>Description only</h3>
          <Alert>
            <AlertDescription>
              A short note without a title still lines up with the rest of the page.
            </AlertDescription>
          </Alert>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
