import { Calendar, Mail, Phone } from "lucide-react";
import {
  MediaContactCard,
  MediaContactCardBody,
  MediaContactCardDescription,
  MediaContactCardItem,
  MediaContactCardItemDescription,
  MediaContactCardItemTitle,
  MediaContactCardList,
  MediaContactCardTitle,
  Page,
  VStack,
} from "@/lib/main";

export default function MediaContactCardDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <VStack gap={10}>
        <h2>Media contact card</h2>
        <VStack gap={4}>
          <h3>With image</h3>
          <MediaContactCard
            title="Kontakt oss"
            description={
              <p>
                Rådgiverne svarer på spørsmål om kreft, behandling og hverdagen
                etterpå.
              </p>
            }
            image={{
              src: "https://picsum.photos/id/1011/800/600",
              alt: "Rådgiver i samtale med en som ringer",
            }}
            items={[
              {
                title: "Ring oss",
                description: "21 49 49 21",
                href: "tel:21494921",
                icon: <Phone />,
              },
              {
                title: "Send e-post",
                description: "post@kreftforeningen.no",
                href: "mailto:post@kreftforeningen.no",
                icon: <Mail />,
              },
              {
                title: "Bestill time",
                description: "Ledige timer hos rådgiver",
                href: "/bestill-time",
                icon: <Calendar />,
              },
            ]}
          />
        </VStack>
        <VStack gap={4}>
          <h3>Composed, without image</h3>
          <MediaContactCard>
            <MediaContactCardBody>
              <MediaContactCardTitle>Snakk med en rådgiver</MediaContactCardTitle>
              <MediaContactCardDescription>
                <p>Alle henvendelser får et vanlig svar. Ingen chat.</p>
              </MediaContactCardDescription>
              <MediaContactCardList>
                <MediaContactCardItem href="tel:21494921" icon={<Phone />}>
                  <MediaContactCardItemTitle>Ring oss</MediaContactCardItemTitle>
                  <MediaContactCardItemDescription>
                    Hverdager 09–15
                  </MediaContactCardItemDescription>
                </MediaContactCardItem>
                <MediaContactCardItem href="/bestill-time">
                  <MediaContactCardItemTitle>Bestill time</MediaContactCardItemTitle>
                  <MediaContactCardItemDescription>
                    Vanlig lenke til timebestilling
                  </MediaContactCardItemDescription>
                </MediaContactCardItem>
              </MediaContactCardList>
            </MediaContactCardBody>
          </MediaContactCard>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
