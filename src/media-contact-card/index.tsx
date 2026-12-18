"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { cn } from "@/lib/utils";

const MediaContactCardStyles = createGlobalStyle`
  .kf-media-contact {
    container-type: inline-size;
    container-name: media-contact;
  }

  .kf-media-contact__panel {
    display: grid;
    gap: calc(var(--kf-spacing, 0.25rem) * 6);
    border-radius: var(--kf-radius-2xl, 1rem);
    background: var(--kf-color-gray-100, #f3f4f6);
    color: var(--kf-color-gray-950, #0f172a);
    padding: calc(var(--kf-spacing, 0.25rem) * 6);
    box-shadow: var(--kf-shadow-sm, 0 1px 3px 0 rgb(15 23 42 / 0.1), 0 1px 2px -1px rgb(15 23 42 / 0.1));
  }

  .dark .kf-media-contact__panel {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  @container media-contact (min-width: 40rem) {
    .kf-media-contact__panel:has(> .kf-media-contact__image) {
      grid-template-columns: minmax(12rem, 18rem) minmax(0, 1fr);
      align-items: start;
    }
  }

  .kf-media-contact__image {
    width: 100%;
    max-height: 16rem;
    object-fit: cover;
    border-radius: var(--kf-radius-xl, 0.75rem);
    background: var(--kf-color-gray-200, #e5e7eb);
  }

  .dark .kf-media-contact__image {
    background: var(--kf-color-gray-800, #1f2937);
  }

  @container media-contact (min-width: 40rem) {
    .kf-media-contact__image {
      max-height: none;
      aspect-ratio: 4 / 3;
    }
  }

  .kf-media-contact__body {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 4);
    min-width: 0;
  }

  .kf-media-contact__title {
    margin: 0;
    font-family: var(--kf-font-condensed);
    font-size: var(--kf-text-2xl, 1.5rem);
    line-height: var(--kf-text-2xl--line-height, 1.3333333333);
    font-weight: 700;
  }

  .kf-media-contact__description {
    color: var(--kf-color-gray-700, #374151);
    font-size: var(--kf-text-base, 1rem);
    line-height: var(--kf-text-base--line-height, 1.5);
  }

  .dark .kf-media-contact__description {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  .kf-media-contact__description :is(p, ul, ol) {
    margin: 0;
  }

  .kf-media-contact__description :is(p, ul, ol) + :is(p, ul, ol) {
    margin-top: calc(var(--kf-spacing, 0.25rem) * 3);
  }

  .kf-media-contact__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem) * 2);
  }

  .kf-media-contact__item {
    display: flex;
    align-items: center;
    gap: calc(var(--kf-spacing, 0.25rem) * 3);
    min-height: calc(var(--kf-spacing, 0.25rem) * 11);
    padding: calc(var(--kf-spacing, 0.25rem) * 3);
    border-radius: var(--kf-radius-xl, 0.75rem);
    background: var(--kf-color-gray-50, #f9fafb);
    color: inherit;
    text-decoration: none;
  }

  .dark .kf-media-contact__item {
    background: var(--kf-color-gray-800, #1f2937);
  }

  .kf-media-contact__item:hover {
    background: var(--kf-color-gray-200, #e5e7eb);
  }

  .dark .kf-media-contact__item:hover {
    background: var(--kf-color-gray-700, #374151);
  }

  .kf-media-contact__item:hover .kf-media-contact__item-title {
    text-decoration: underline;
  }

  .kf-media-contact__item:focus-visible {
    outline: none;
    box-shadow:
      0 0 0 2px var(--kf-color-gray-50, #ffffff),
      0 0 0 4px var(--kf-color-blue-700, #1d4ed8);
  }

  .dark .kf-media-contact__item:focus-visible {
    box-shadow:
      0 0 0 2px var(--kf-color-gray-950, #0b0b0b),
      0 0 0 4px var(--kf-color-blue-400, #60a5fa);
  }

  .kf-media-contact__icon,
  .kf-media-contact__arrow {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .kf-media-contact__icon {
    width: calc(var(--kf-spacing, 0.25rem) * 10);
    height: calc(var(--kf-spacing, 0.25rem) * 10);
    border-radius: var(--kf-radius-full, 9999px);
    background: var(--kf-color-blue-700, #1d4ed8);
    color: var(--kf-color-blue-50, #eff6ff);
  }

  .kf-media-contact__icon svg,
  .kf-media-contact__arrow {
    width: 1rem;
    height: 1rem;
  }

  .kf-media-contact__arrow {
    color: var(--kf-color-blue-800, #1e40af);
  }

  .dark .kf-media-contact__arrow {
    color: var(--kf-color-blue-200, #bfdbfe);
  }

  .kf-media-contact__item-copy {
    display: flex;
    flex-direction: column;
    gap: calc(var(--kf-spacing, 0.25rem));
    min-width: 0;
  }

  .kf-media-contact__item-title {
    font-weight: 600;
    color: var(--kf-color-blue-800, #1e40af);
  }

  .dark .kf-media-contact__item-title {
    color: var(--kf-color-blue-200, #bfdbfe);
  }

  .kf-media-contact__item-description {
    margin: 0;
    font-size: var(--kf-text-sm, 0.875rem);
    line-height: var(--kf-text-sm--line-height, 1.4285714286);
    color: var(--kf-color-gray-700, #374151);
  }

  .dark .kf-media-contact__item-description {
    color: var(--kf-color-gray-300, #d1d5db);
  }
`;

type MediaImage = {
  src: string;
  alt: string;
};

type MediaContactLink = {
  title: string;
  description?: string;
  href: string;
  icon?: React.ReactNode;
};

type MediaContactCardProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: string;
  description?: React.ReactNode;
  image?: MediaImage;
  items?: MediaContactLink[];
};

const MediaContactCardTitleId = React.createContext<string | undefined>(
  undefined
);

function MediaContactCard({
  title,
  description,
  image,
  items,
  children,
  className,
  ...props
}: MediaContactCardProps) {
  const titleId = React.useId();

  return (
    <MediaContactCardTitleId.Provider value={titleId}>
      <div data-slot="media-contact-card" className="kf-media-contact">
      <MediaContactCardStyles />
      <section
        aria-labelledby={title || children ? titleId : undefined}
        className={cn("kf-media-contact__panel", className)}
        {...props}
      >
        {children ?? (
          <>
            {image ? (
              <MediaContactCardImage src={image.src} alt={image.alt} />
            ) : null}
            <MediaContactCardBody>
              {title ? (
                <MediaContactCardTitle id={titleId}>{title}</MediaContactCardTitle>
              ) : null}
              {description ? (
                <MediaContactCardDescription>
                  {description}
                </MediaContactCardDescription>
              ) : null}
              {items?.length ? (
                <MediaContactCardList>
                  {items.map((item, index) => (
                    <MediaContactCardItem
                      key={`${item.href}-${item.title}-${index}`}
                      href={item.href}
                      icon={item.icon}
                    >
                      <MediaContactCardItemTitle>
                        {item.title}
                      </MediaContactCardItemTitle>
                      {item.description ? (
                        <MediaContactCardItemDescription>
                          {item.description}
                        </MediaContactCardItemDescription>
                      ) : null}
                    </MediaContactCardItem>
                  ))}
                </MediaContactCardList>
              ) : null}
            </MediaContactCardBody>
          </>
        )}
      </section>
      </div>
    </MediaContactCardTitleId.Provider>
  );
}

function MediaContactCardImage({
  className,
  alt,
  ...props
}: Omit<React.ComponentProps<"img">, "alt"> & { alt: string }) {
  return (
    <img
      data-slot="media-contact-card-image"
      className={cn("kf-media-contact__image", className)}
      alt={alt}
      {...props}
    />
  );
}

function MediaContactCardBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-contact-card-body"
      className={cn("kf-media-contact__body", className)}
      {...props}
    />
  );
}

function MediaContactCardTitle({
  className,
  id,
  ...props
}: React.ComponentProps<"h2">) {
  const titleId = React.useContext(MediaContactCardTitleId);
  return (
    <h2
      data-slot="media-contact-card-title"
      id={id ?? titleId}
      className={cn("kf-media-contact__title", className)}
      {...props}
    />
  );
}

function MediaContactCardDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="media-contact-card-description"
      className={cn("kf-media-contact__description", className)}
      {...props}
    />
  );
}

function MediaContactCardList({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="media-contact-card-list"
      className={cn("kf-media-contact__list", className)}
      {...props}
    />
  );
}

function MediaContactCardItem({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"a"> & { icon?: React.ReactNode }) {
  return (
    <li>
      <a
        data-slot="media-contact-card-item"
        className={cn("kf-media-contact__item", className)}
        {...props}
      >
        {icon ? (
          <span className="kf-media-contact__icon" aria-hidden="true">
            {icon}
          </span>
        ) : (
          <ArrowRight className="kf-media-contact__arrow" aria-hidden="true" />
        )}
        <span className="kf-media-contact__item-copy">{children}</span>
      </a>
    </li>
  );
}

function MediaContactCardItemTitle({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="media-contact-card-item-title"
      className={cn("kf-media-contact__item-title", className)}
      {...props}
    />
  );
}

function MediaContactCardItemDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="media-contact-card-item-description"
      className={cn("kf-media-contact__item-description", className)}
      {...props}
    />
  );
}

export {
  MediaContactCard,
  MediaContactCardImage,
  MediaContactCardBody,
  MediaContactCardTitle,
  MediaContactCardDescription,
  MediaContactCardList,
  MediaContactCardItem,
  MediaContactCardItemTitle,
  MediaContactCardItemDescription,
};
export type { MediaContactCardProps, MediaContactLink, MediaImage };
