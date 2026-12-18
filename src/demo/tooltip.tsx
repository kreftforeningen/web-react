import {
  Button,
  Page,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/lib/main";
import { PlusIcon } from "lucide-react";

export default function TooltipDemo() {
  return (
    <Page.Block width="xl" gutters>
      <h2>Tooltip</h2>
      <TooltipProvider delayDuration={0}>
        <div className="app-button-row">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">Hover</Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Add to library</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button size="icon" variant="outline" aria-label="Add">
                <PlusIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Add a new item</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </Page.Block>
  );
}
