import { AspectRatio, Page, VStack } from "@/lib/main";

const ratios = [
  { label: "16 / 9", ratio: 16 / 9, id: 237 },
  { label: "21 / 9", ratio: 21 / 9, id: 260 },
  { label: "1 / 1", ratio: 1 / 1, id: 292 },
];

export default function AspectRatioDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Aspect Ratio</h2>
      <VStack gap={8}>
        {ratios.map((item) => (
          <VStack key={item.label} gap={3}>
            <h3>{item.label}</h3>
            <AspectRatio ratio={item.ratio}>
              <img
                src={`https://picsum.photos/id/${item.id}/1600/900`}
                alt=""
                className="app-media-rounded"
              />
            </AspectRatio>
          </VStack>
        ))}
      </VStack>
    </Page.Block>
  );
}
