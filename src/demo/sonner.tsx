import { Button, Toaster } from "@/lib/main";
import { toast } from "sonner";

export default function SonnerDemo() {
  return (
    <>
      <h2>Sonner</h2>
      <div className="app-button-row">
        <Button
          variant="outline"
          onClick={() =>
            toast("Event created", {
              description: "Sunday, December 03, 2023 at 9:00 AM",
            })
          }
        >
          Default
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.success("Profile saved")}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning("Your session is about to expire")}
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.error("Could not save", {
              description: "Check the connection and try again.",
            })
          }
        >
          Error
        </Button>
      </div>
      <Toaster position="top-center" richColors closeButton />
    </>
  );
}
