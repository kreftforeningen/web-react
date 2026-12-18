import {
  MediaLinks,
  MediaLinksBody,
  MediaLinksDescription,
  MediaLinksImage,
  MediaLinksItem,
  MediaLinksItemDescription,
  MediaLinksItemTitle,
  MediaLinksList,
  MediaLinksTitle,
  Page,
  VStack,
} from "@/lib/main";

const links = [
  {
    title: "Undersøkelse og diagnose",
    description: "Slik foregår utredningen.",
    href: "/kreftformer/brystkreft#undersokelse-og-diagnose",
  },
  {
    title: "Behandling",
    description: "Operasjon, medisiner og stråling.",
    href: "/kreftformer/brystkreft#behandling",
  },
  {
    title: "Livet etter kreft",
    description: "Kontroller og senvirkninger.",
    href: "/kreftformer/brystkreft#livet-etter-kreft",
  },
];

export default function MediaLinksDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <VStack gap={10}>
        <h2>Media links</h2>
        <VStack gap={4}>
          <h3>With image</h3>
          <MediaLinks
            title="Les mer"
            description={
              <p>Utvalgte sider om brystkreft, med vanlig lenker.</p>
            }
            image={{
              src: "https://picsum.photos/id/1015/800/600",
              alt: "Illustrasjon av et stetoskop på et bord",
            }}
            items={links}
          />
        </VStack>
        <VStack gap={4}>
          <h3>Composed</h3>
          <MediaLinks>
            <MediaLinksImage
              src="https://picsum.photos/id/106/800/600"
              alt=""
            />
            <MediaLinksBody>
              <MediaLinksTitle>Nyttige lenker</MediaLinksTitle>
              <MediaLinksDescription>
                <p>Bildet er dekorativt. Lenkene har egen tekst.</p>
              </MediaLinksDescription>
              <MediaLinksList>
                {links.map((link) => (
                  <MediaLinksItem key={link.href} href={link.href}>
                    <MediaLinksItemTitle>{link.title}</MediaLinksItemTitle>
                    <MediaLinksItemDescription>
                      {link.description}
                    </MediaLinksItemDescription>
                  </MediaLinksItem>
                ))}
              </MediaLinksList>
            </MediaLinksBody>
          </MediaLinks>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
