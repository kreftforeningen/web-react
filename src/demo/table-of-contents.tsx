import {
  Page,
  TableOfContents,
  TableOfContentsContent,
  TableOfContentsItem,
  TableOfContentsTrigger,
  VStack,
} from "@/lib/main";

const chapters = [
  { title: "Undersøkelse og diagnose", href: "#undersokelse" },
  { title: "Behandling", href: "#behandling" },
  { title: "Etter behandling og kontroller", href: "#etter-behandling" },
];

export default function TableOfContentsDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <VStack gap={10}>
        <h2>Table of contents</h2>
        <VStack gap={4}>
          <h3>Open by default</h3>
          <TableOfContents
            title="Innhold på siden"
            defaultOpen
            items={chapters}
          />
        </VStack>
        <VStack gap={4}>
          <h3>Collapsed</h3>
          <TableOfContents title="Innhold på siden">
            <TableOfContentsTrigger>Innhold på siden</TableOfContentsTrigger>
            <TableOfContentsContent>
              {chapters.map((chapter) => (
                <TableOfContentsItem key={chapter.href} href={chapter.href}>
                  {chapter.title}
                </TableOfContentsItem>
              ))}
            </TableOfContentsContent>
          </TableOfContents>
        </VStack>
        {chapters.map((chapter) => (
          <section
            key={chapter.href}
            id={chapter.href.slice(1)}
            style={{ scrollMarginTop: "5rem" }}
          >
            <h3>{chapter.title}</h3>
            <p>
              Dette avsnittet er målet for lenken {chapter.title.toLowerCase()}.
            </p>
          </section>
        ))}
      </VStack>
    </Page.Block>
  );
}
