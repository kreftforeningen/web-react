import { Button, Page, Spinner, VStack } from "@/lib/main";

export default function SpinnerDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Spinner</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Standalone</h3>
          <Spinner />
        </VStack>
        <VStack gap={3} align="start">
          <h3>Inside a button</h3>
          <div className="app-button-row">
            <Button disabled size="sm">
              <Spinner />
              Saving
            </Button>
            <Button disabled>
              <Spinner />
              Loading
            </Button>
            <Button disabled size="lg">
              <Spinner />
              Please wait
            </Button>
          </div>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
