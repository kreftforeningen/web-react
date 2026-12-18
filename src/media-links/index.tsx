"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";

const MediaLinksStyles = createGlobalStyle`
  .kf-media-links {
    container-type: inline-size;
    container-name: media-links;
  }

  .kf-media-links__panel {
    display: grid;
    gap: calc(var(--kf-spacing, 0.25rem) * 6);
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    padding: calc(var(--kf-spacing, 0.25rem) * 6);
    box-shadow: var(--kf-shadow-sm, 0 1px 3px 0 rgb(15 23 42 / 0.1), 0 1px 2px -1px rgb(15 23 42 / 0.1));
  }

  .dark .kf-media-links__panel {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  @container media-links (min-width: 40rem) {
    .kf-media-links__panel:has(> .kf-media-links__image) {
      grid-template-columns: minmax(12rem, 18rem) minmax(0, 1fr);
      align-items: start;
    }
  }

  .kf-media-links__image {
    width: 100%;
    max-height: 16rem;
    object-fit: cover;
    border-radius: var(--kf-radius-xl, 0.75rem);
    background: var(--kf-color-gray-200, #e5e7eb);
  }

  .dark .kf-media-links__image {
    background: var(--kf-color-gray-800, #1f2937);
  }

  @container media-links (min-width: 40rem) {
    .kf-media-links__image {
      max-height: none;
      aspect-ratio: 4 / 3;
    }
  }

  .kf-media-links__body {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
    min-width: 0;
  }

  .kf-media-links__title {
    margin: 0;
    font-family: var(--kf-font-condensed);
    font-size: var(--kf-text-2xl, 1.5rem);
    line-height: var(--kf-text-2xl--line-height, 1.3333333333);
    font-weight: 700;
  }

  .kf-media-links__description {
    color: var(--kf-color-gray-700, #374151);
    font-size: var(--kf-text-base, 1rem);
    line-height: var(--kf-text-base--line-height, 1.5);
  }

  .dark .kf-media-links__description {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-media-links__description :is(p, ul, ol) {
    margin: 0;
  }

  .kf-media-links__description :is(p, ul, ol) + :is(p, ul, ol) {
    margin-top: calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-media-links__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .kf-media-links__item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: calc(var(--kf-spacing, 0.25rem));
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    padding-block: calc(var(--kf-spacing, 0.25rem) * 3);
    border-top: 1px solid var(--kf-color-gray-300, #d1d5db);
    color: inherit;
    text-decoration: none;
  }

  .dark .kf-media-links__item {
    border-top-color: var(--kf-color-gray-700, #374151);
  }

  .kf-media-links__item:hover .kf-media-links__item-title {
    text-decoration: underline;
  }

  .kf-media-links__item:focus-visible {
    outline: none;
    border-radius: var(--kf-radius-md, 0.375rem);
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-media-links__item:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-media-links__item-title {
    display: inline-flex;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
    color: var(--kf-color-blue-800, #1e40af);
    font-weight: 600;
  }

  .dark .kf-media-links__item-title {
    color: var(--kf-color-blue-200, #bfdbfe);
  }

  .kf-media-links__item-title svg {
    width: 1rem;
    height: 1rem;
    flex-shrink: 0;
  }

  .kf-media-links__item-description {
    margin: 0;
    font-size: var(--kf-text-sm, 0.875rem);
    line-height: var(--kf-text-sm--line-height, 1.4285714286);
    color: var(--kf-color-gray-700, #374151);
  }

  .dark .kf-media-links__item-description {
    color: var(--kf-color-gray-300, #d1d5db);
  }
`;

type MediaImage = {
  src: string;
  alt: string;
};

type MediaLink = {
  title: string;
  description?: string;
  href: string;
};

type MediaLinksProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: string;
  description?: React.ReactNode;
  image?: MediaImage;
  items?: MediaLink[];
};

const MediaLinksTitleId = React.createContext<string | undefined>(undefined);

function MediaLinks({
  title,
  description,
  image,
  items,
  children,
  className,
  ...props
}: MediaLinksProps) {
  const titleId = React.useId();

  return (
    <MediaLinksTitleId.Provider value={titleId}>
      <div data-slot="media-links" className="kf-media-links">
      <MediaLinksStyles />
      <section
        aria-labelledby={title || children ? titleId : undefined}
        className={cn("kf-media-links__panel", className)}
        {...props}
      >
        {children ?? (
          <>
            {image ? <MediaLinksImage src={image.src} alt={image.alt} /> : null}
            <MediaLinksBody>
              {title ? <MediaLinksTitle id={titleId}>{title}</MediaLinksTitle> : null}
              {description ? (
                <MediaLinksDescription>{description}</MediaLinksDescription>
              ) : null}
              {items?.length ? (
                <MediaLinksList>
                  {items.map((item, index) => (
                    <MediaLinksItem
                      key={`${item.href}-${item.title}-${index}`}
                      href={item.href}
                    >
                      <MediaLinksItemTitle>{item.title}</MediaLinksItemTitle>
                      {item.description ? (
                        <MediaLinksItemDescription>
                          {item.description}
                        </MediaLinksItemDescription>
                      ) : null}
                    </MediaLinksItem>
                  ))}
                </MediaLinksList>
              ) : null}
            </MediaLinksBody>
          </>
        )}
      </section>
      </div>
    </MediaLinksTitleId.Provider>
  );
}

function MediaLinksImage({
  className,
  alt,
  ...props
}: Omit<React.ComponentProps<"img">, "alt"> & { alt: string }) {
  return (
    <img
      data-slot="media-links-image"
      className={cn("kf-media-links__image", className)}
      alt={alt}
      {...props}
    />
  );
}

function MediaLinksBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-links-body"
      className={cn("kf-media-links__body", className)}
      {...props}
    />
  );
}

function MediaLinksTitle({
  className,
  id,
  ...props
}: React.ComponentProps<"h2">) {
  const titleId = React.useContext(MediaLinksTitleId);
  return (
    <h2
      data-slot="media-links-title"
      id={id ?? titleId}
      className={cn("kf-media-links__title", className)}
      {...props}
    />
  );
}

function MediaLinksDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-links-description"
      className={cn("kf-media-links__description", className)}
      {...props}
    />
  );
}

function MediaLinksList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="media-links-list"
      className={cn("kf-media-links__list", className)}
      {...props}
    />
  );
}

function MediaLinksItem({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <li>
      <a
        data-slot="media-links-item"
        className={cn("kf-media-links__item", className)}
        {...props}
      >
        {children}
      </a>
    </li>
  );
}

function MediaLinksItemTitle({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="media-links-item-title"
      className={cn("kf-media-links__item-title", className)}
      {...props}
    >
      {children}
      <ArrowRight aria-hidden="true" focusable="false" />
    </span>
  );
}

function MediaLinksItemDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="media-links-item-description"
      className={cn("kf-media-links__item-description", className)}
      {...props}
    />
  );
}

export {
  MediaLinks,
  MediaLinksImage,
  MediaLinksBody,
  MediaLinksTitle,
  MediaLinksDescription,
  MediaLinksList,
  MediaLinksItem,
  MediaLinksItemTitle,
  MediaLinksItemDescription,
};
export type { MediaLinksProps, MediaLink, MediaImage as MediaLinksImageSource };
