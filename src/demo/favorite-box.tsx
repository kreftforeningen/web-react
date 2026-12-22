import {
  FavoriteBox,
  FavoriteBoxAction,
  FavoriteBoxContent,
  FavoriteBoxDescription,
  FavoriteBoxImage,
  FavoriteBoxTitle,
  Page,
  VStack,
} from "@/lib/main";

export default function FavoriteBoxDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2 className="margin">Favorite Box</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>With description</h3>
          <FavoriteBox
            title="Vil du se flere saker fra Kreftforeningen?"
            description="Velger du oss som favoritt, kan sakene våre dukke opp oftere i Google-søkene dine."
            actionLabel="Legg til som favoritt"
          />
        </VStack>

        <VStack gap={3}>
          <h3>Compact</h3>
          <FavoriteBox
            title="Se mer fra Kreftforeningen"
            actionLabel="Legg til som favoritt på Google"
          />
        </VStack>

        <VStack gap={3}>
          <h3>Compact with description</h3>
          <FavoriteBox
            description="Se mer fra Kreftforeningen"
            actionLabel="Legg til som favoritt på Google"
          />
        </VStack>

        <VStack gap={3}>
          <h3>Custom content</h3>
          <FavoriteBox>
            <FavoriteBoxImage />
            <FavoriteBoxContent>
              <FavoriteBoxTitle>
                Vil du se flere saker fra Kreftforeningen?
              </FavoriteBoxTitle>
              <FavoriteBoxDescription>
                Velger du oss som favoritt, kan sakene våre dukke opp oftere i
                Google-søkene dine.
              </FavoriteBoxDescription>
            </FavoriteBoxContent>
            <FavoriteBoxAction>Legg til som favoritt</FavoriteBoxAction>
          </FavoriteBox>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
