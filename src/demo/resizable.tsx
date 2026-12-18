import {
  Page,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  VStack,
} from "@/lib/main";

export default function ResizableDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Resizable</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Horizontal</h3>
          <div className="app-resizable-example">
            <ResizablePanelGroup orientation="horizontal">
              <ResizablePanel defaultSize={50}>
                <div className="app-panel-centered">
                  <span className="app-font-semibold">One</span>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50}>
                <div className="app-panel-centered">
                  <span className="app-font-semibold">Two</span>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </VStack>
        <VStack gap={3}>
          <h3>Vertical</h3>
          <div className="app-resizable-example">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize={30}>
                <div className="app-panel-centered">
                  <span className="app-font-semibold">Header</span>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={70}>
                <div className="app-panel-centered">
                  <span className="app-font-semibold">Content</span>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
