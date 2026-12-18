import {
  Button,
  Page,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/lib/main";

const sides = ["top", "right", "bottom", "left"] as const;

export default function SheetDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Sheet</h2>
      <div className="app-button-row">
        {sides.map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline">{side}</Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>{side} sheet</SheetTitle>
                <SheetDescription>
                  This sheet slides in from the {side}.
                </SheetDescription>
              </SheetHeader>
              <SheetFooter>
                <SheetClose asChild>
                  <Button variant="outline">Close</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
      </div>
    </Page.Block>
  );
}
