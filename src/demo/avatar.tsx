import { Avatar, AvatarFallback, AvatarImage, HStack, Page, VStack } from "@/lib/main";

export default function AvatarDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Avatar</h2>
      <VStack gap={8} align="start">
        <VStack gap={3} align="start">
          <h3>Image</h3>
          <HStack>
            <Avatar>
              <AvatarImage src="https://robohash.org/CN?set=set4" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src="https://robohash.org/ER?set=set4" alt="@evilrabbit" />
              <AvatarFallback>ER</AvatarFallback>
            </Avatar>
          </HStack>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Fallback</h3>
          <Avatar>
            <AvatarImage src="" alt="" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </VStack>
        <VStack gap={3} align="start">
          <h3>Group</h3>
          <HStack>
            {["Ada", "Lin", "Max"].map((name) => (
              <Avatar key={name}>
                <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
              </Avatar>
            ))}
          </HStack>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
