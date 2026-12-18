import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Page,
  VStack,
} from "@/lib/main";

export default function DialogDemo() {
  return (
    <Page.Block width="xl" gutters>
      <h2>Dialog</h2>
      <div className="app-button-row">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Edit profile</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile. Save when you are done.
              </DialogDescription>
            </DialogHeader>
            <VStack gap={3}>
              <VStack gap={2}>
                <Label htmlFor="dialog-name">Name</Label>
                <Input id="dialog-name" defaultValue="Ada Lovelace" />
              </VStack>
              <VStack gap={2}>
                <Label htmlFor="dialog-username">Username</Label>
                <Input id="dialog-username" defaultValue="@ada" />
              </VStack>
            </VStack>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">Delete account</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you absolutely sure?</DialogTitle>
              <DialogDescription>
                This will permanently delete the account and remove the data
                from our servers.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button variant="destructive">Delete</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </Page.Block>
  );
}
