import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  Page,
  VStack,
} from "@/lib/main";

const install = `$ pnpm add @kreftforeningen/web-react
Progress: resolved 120, reused 118, downloaded 2, added 2, done.`;

const source = `export function greet(name: string) {
  return \`Hello, \${name}\`;
}`;

const diff = [
  { variant: "default" as const, text: "export function greet(name: string) {" },
  { variant: "removed" as const, text: "  return name;" },
  { variant: "added" as const, text: "  return `Hello, ${name}!`;" },
  { variant: "default" as const, text: "}" },
];

export default function CodeBlockDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Code block</h2>
      <VStack>
        <section>
          <h3>Plain</h3>
          <CodeBlock>
            <CodeBlockContent>{install}</CodeBlockContent>
          </CodeBlock>
        </section>
        <section>
          <h3>Header and copy</h3>
          <CodeBlock>
            <CodeBlockHeader>
              <CodeBlockTitle>src/greet.ts</CodeBlockTitle>
              <CodeBlockActions>
                <CodeBlockCopyButton value={source} />
              </CodeBlockActions>
            </CodeBlockHeader>
            <CodeBlockContent lineNumbers>{source}</CodeBlockContent>
          </CodeBlock>
        </section>
        <section>
          <h3>Diff</h3>
          <CodeBlock>
            <CodeBlockContent>
              {diff.map((line) => (
                <CodeBlockLine key={line.text} variant={line.variant}>
                  {line.text}
                </CodeBlockLine>
              ))}
            </CodeBlockContent>
          </CodeBlock>
        </section>
        <section>
          <h3>Error</h3>
          <CodeBlock variant="destructive" size="sm">
            <CodeBlockHeader>
              <CodeBlockTitle>Build failed</CodeBlockTitle>
            </CodeBlockHeader>
            <CodeBlockContent wrap>
              TypeError: Cannot read properties of undefined (reading &apos;map&apos;)
            </CodeBlockContent>
          </CodeBlock>
        </section>
      </VStack>
    </Page.Block>
  );
}
