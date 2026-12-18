import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Page,
} from "@/lib/main";

export default function DrawerDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Drawer</h2>
      <div className="app-button-row">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Bottom</Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="app-centered-panel">
              <DrawerHeader>
                <DrawerTitle>Move goal</DrawerTitle>
                <DrawerDescription>Set your daily activity goal.</DrawerDescription>
              </DrawerHeader>
              <div className="app-panel-message">8,000 steps</div>
              <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
        <Drawer direction="right">
          <DrawerTrigger asChild>
            <Button variant="outline">Right</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>Narrow the list from the side.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </Page.Block>
  );
}
