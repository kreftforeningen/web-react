import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Page,
  VStack,
} from "@/lib/main";

export default function AccordionDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 id="accordion">Accordion</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Single</h3>
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It follows the WAI-ARIA accordion pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it styled?</AccordionTrigger>
              <AccordionContent>
                Yes. It uses the design tokens from web-css.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Can it be animated?</AccordionTrigger>
              <AccordionContent>
                The content region expands and collapses with the trigger.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </VStack>
        <VStack gap={3}>
          <h3>Multiple</h3>
          <Accordion type="multiple" defaultValue={["shipping"]}>
            <AccordionItem value="shipping">
              <AccordionTrigger>Shipping</AccordionTrigger>
              <AccordionContent>
                Orders placed before 14:00 are sent the same day.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
              <AccordionTrigger>Returns</AccordionTrigger>
              <AccordionContent>
                You can return unused items within 30 days.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
