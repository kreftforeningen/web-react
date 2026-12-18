import React from "react";

import { Page, ScrollArea, ScrollBar, Separator, VStack } from "@/lib/main";

const tags = Array.from({ length: 20 }).map(
  (_, index, array) => `v1.2.0-beta.${array.length - index}`
);

const artworks = [
  "Abstract",
  "Coast",
  "Forest",
  "Harbor",
  "Meadow",
  "Night",
  "Studio",
];

export default function ScrollAreaDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Scroll Area</h2>
      <VStack gap={8}>
        <VStack gap={3}>
          <h3>Vertical</h3>
          <ScrollArea style={{ height: "12rem" }} className="app-padding-md">
            <div className="app-padding-md">
              <h4 className="app-list-heading">Tags</h4>
              {tags.map((tag) => (
                <React.Fragment key={tag}>
                  <div className="app-text-sm">{tag}</div>
                  <Separator />
                </React.Fragment>
              ))}
            </div>
          </ScrollArea>
        </VStack>
        <VStack gap={3}>
          <h3>Horizontal</h3>
          <ScrollArea style={{ width: "100%", whiteSpace: "nowrap" }}>
            <div style={{ display: "flex", width: "max-content", gap: "1rem", padding: "1rem" }}>
              {artworks.map((artwork) => (
                <div
                  key={artwork}
                  style={{
                    width: "8rem",
                    height: "5rem",
                    display: "grid",
                    placeItems: "center",
                    border: "1px solid var(--kf-color-gray-300, #d1d5db)",
                    borderRadius: "0.75rem",
                  }}
                >
                  {artwork}
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </VStack>
      </VStack>
    </Page.Block>
  );
}
