import {
  Page,
  Summary,
  SummaryContent,
  SummaryHeader,
  SummaryTitle,
  SummaryTrigger,
  VStack,
} from "@/lib/main";

const summaryItems = [
  "Brystkreft er den vanligste kreftformen hos kvinner i Norge.",
  "Mammografi kan oppdage kreft før den gir symptomer.",
  "De fleste som får behandling, lever lenge etterpå.",
];

export default function SummaryDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <VStack gap={10}>
        <h2>Summary</h2>
        <VStack gap={4}>
          <h3>Collapsed</h3>
          <Summary
            title="Kort fortalt"
            content={
              <ul>
                {summaryItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            }
          />
        </VStack>
        <VStack gap={4}>
          <h3>Open by default</h3>
          <Summary defaultOpen title="Kort fortalt">
            <SummaryHeader>
              <SummaryTitle>Kort fortalt</SummaryTitle>
              <SummaryTrigger />
            </SummaryHeader>
            <SummaryContent>
              <p>
                Tidlig oppdagelse gir flere valg i behandlingen. Ta kontakt med
                lege hvis du merker en kul, hudforandring eller væske fra
                brystvorten.
              </p>
              <ul>
                {summaryItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </SummaryContent>
          </Summary>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
