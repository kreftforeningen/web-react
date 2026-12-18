import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  Page,
  VStack,
} from "@/lib/main";
import {
  BadgeCheckIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  PlusIcon,
  ShieldAlertIcon,
} from "lucide-react";

const people = [
  {
    name: "Sofia Nguyen",
    email: "sofia@example.com",
    seed: "sofia",
  },
  {
    name: "Jonas Berg",
    email: "jonas@example.com",
    seed: "jonas",
  },
  {
    name: "Maya Olsen",
    email: "maya@example.com",
    seed: "maya",
  },
];

export default function ItemDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Item</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Basic</h3>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Basic item</ItemTitle>
              <ItemDescription>
                A simple item with a title and a description.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm">
                Action
              </Button>
            </ItemActions>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Variant</h3>
          <Item>
            <ItemContent>
              <ItemTitle>Default</ItemTitle>
              <ItemDescription>Transparent background, no border.</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Outline</ItemTitle>
              <ItemDescription>A visible border around the item.</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>Muted</ItemTitle>
              <ItemDescription>A muted background for secondary content.</ItemDescription>
            </ItemContent>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Size</h3>
          <Item variant="outline">
            <ItemMedia variant="icon">
              <BadgeCheckIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Default size</ItemTitle>
              <ItemDescription>The standard size for most lists.</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline" size="sm">
            <ItemMedia variant="icon">
              <BadgeCheckIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Small size</ItemTitle>
              <ItemDescription>A compact row for dense layouts.</ItemDescription>
            </ItemContent>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Icon</h3>
          <Item variant="outline">
            <ItemMedia variant="icon">
              <ShieldAlertIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Security alert</ItemTitle>
              <ItemDescription>
                A new login was detected from an unknown device.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm">Review</Button>
            </ItemActions>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Avatar</h3>
          <Item variant="outline">
            <ItemMedia>
              <Avatar>
                <AvatarImage src="https://robohash.org/invite?set=set4" alt="" />
                <AvatarFallback>IN</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Invite your team</ItemTitle>
              <ItemDescription>
                Share this project so others can collaborate.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                <PlusIcon />
                Invite
              </Button>
            </ItemActions>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Image</h3>
          <Item variant="outline">
            <ItemMedia variant="image">
              <img
                src="https://picsum.photos/id/1011/80/80"
                alt="A person walking on a beach"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Coastal walk</ItemTitle>
              <ItemDescription>Image media inside an item row.</ItemDescription>
            </ItemContent>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Group</h3>
          <ItemGroup>
            {people.map((person, index) => (
              <div key={person.email}>
                <Item>
                  <ItemMedia>
                    <Avatar>
                      <AvatarImage
                        src={`https://robohash.org/${person.seed}?set=set4`}
                        alt=""
                      />
                      <AvatarFallback>{person.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{person.name}</ItemTitle>
                    <ItemDescription>{person.email}</ItemDescription>
                  </ItemContent>
                </Item>
                {index < people.length - 1 ? <ItemSeparator /> : null}
              </div>
            ))}
          </ItemGroup>
        </VStack>

        <VStack gap={3}>
          <h3>Header and footer</h3>
          <Item variant="outline">
            <ItemHeader>
              <ItemTitle>Model comparison</ItemTitle>
              <Badge variant="secondary">New</Badge>
            </ItemHeader>
            <ItemContent>
              <ItemDescription>
                Everyday tasks, longer reasoning, and an open model for everyone.
              </ItemDescription>
            </ItemContent>
            <ItemFooter>
              <span className="app-muted-text-sm">Updated today</span>
              <Button variant="outline" size="sm">
                Compare
              </Button>
            </ItemFooter>
          </Item>
        </VStack>

        <VStack gap={3}>
          <h3>Link</h3>
          <Item variant="outline" asChild>
            <a href="#item-link">
              <ItemMedia variant="icon">
                <BadgeCheckIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Your profile has been verified.</ItemTitle>
                <ItemDescription>
                  The hover and focus states apply to the link.
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <ChevronRightIcon />
              </ItemActions>
            </a>
          </Item>
          <Item variant="outline" asChild>
            <a href="https://ui.shadcn.com" target="_blank" rel="noreferrer">
              <ItemContent>
                <ItemTitle>Documentation</ItemTitle>
                <ItemDescription>Opens in a new tab.</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ExternalLinkIcon />
              </ItemActions>
            </a>
          </Item>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
