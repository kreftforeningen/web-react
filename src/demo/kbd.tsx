import { Kbd, KbdGroup, VStack } from "@/lib/main";

export default function KbdDemo() {
  return (
    <>
      <h2>Kbd</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Group</h3>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>⇧</Kbd>
            <Kbd>⌥</Kbd>
            <Kbd>⌃</Kbd>
          </KbdGroup>
        </VStack>
        <VStack gap={3} align="start">
          <h3>In a sentence</h3>
          <p>
            Press{" "}
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <span>+</span>
              <Kbd>B</Kbd>
            </KbdGroup>{" "}
            to toggle the sidebar.
          </p>
        </VStack>
      </VStack>
    </>
  );
}
