"use client";

import * as React from "react";
import { ExternalLinkIcon } from "lucide-react";
import { createGlobalStyle } from "styled-components";

import { Button } from "@/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
} from "@/item";
import { cn } from "@/lib/utils";
import defaultImageSrc from "./logo-symbol.svg?inline";

const DEFAULT_HREF =
  "https://www.google.com/preferences/source?q=kreftforeningen.no";
const DEFAULT_IMAGE_SRC = defaultImageSrc;
const DEFAULT_ACTION_LABEL = "Legg til som favoritt";

const FavoriteBoxGlobalStyles = createGlobalStyle`
  .kf-favorite-box-wrap {
    container-type: inline-size;
    container-name: favorite-box;
    box-sizing: border-box;
    width: 100%;
  }

  .kf-item.kf-favorite-box {
    width: 100%;
    background: var(--kf-color-white, #ffffff);
    color: var(--kf-color-gray-950, #0f172a);
    box-shadow: var(
      --kf-shadow-sm,
      0 1px 3px 0 rgb(15 23 42 / 0.1),
      0 1px 2px -1px rgb(15 23 42 / 0.1)
    );
  }

  .dark .kf-item.kf-favorite-box {
    background: var(--kf-color-gray-900, #111827);
    color: var(--kf-color-gray-50, #f9fafb);
  }

  .kf-item.kf-favorite-box:hover {
    background: var(--kf-color-white, #ffffff);
  }

  .dark .kf-item.kf-favorite-box:hover {
    background: var(--kf-color-gray-900, #111827);
  }

  .kf-favorite-box__image img {
    display: block;
    width: calc(var(--kf-spacing, 0.25rem) * 12);
    height: calc(var(--kf-spacing, 0.25rem) * 12);
    max-width: none;
    border-radius: var(--kf-radius-md, 0.375rem);
    object-fit: contain;
  }

  .kf-favorite-box__content {
    min-width: 0;
    gap: calc(var(--kf-spacing, 0.25rem) * 0.5);
  }

  .kf-favorite-box__title {
    margin: 0;
    font-size: var(--kf-font-size-md, 1rem);
    line-height: var(--kf-text-sm--line-height, 1.4285714286);
    font-weight: 500;
    color: inherit;
  }

  .kf-favorite-box .kf-item-description.kf-favorite-box__description {
    display: block;
    overflow: visible;
    -webkit-line-clamp: unset;
    color: var(--kf-color-gray-700, #374151);
  }

  .dark .kf-favorite-box .kf-item-description.kf-favorite-box__description {
    color: var(--kf-color-gray-300, #d1d5db);
  }

  @container favorite-box (max-width: 35rem) {
    .kf-item.kf-favorite-box {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      column-gap: calc(var(--kf-spacing, 0.25rem) * 4);
      row-gap: calc(var(--kf-spacing, 0.25rem) * 2);
    }

    .kf-favorite-box__content {
      display: contents;
    }

    .kf-favorite-box__image {
      grid-column: 1;
      grid-row: 1;
      align-self: center;
    }

    .kf-favorite-box:has(.kf-favorite-box__title):has(.kf-favorite-box__description)
      .kf-favorite-box__image {
      grid-row: 1 / span 2;
    }

    .kf-favorite-box__title,
    .kf-favorite-box__description {
      grid-column: 2;
    }

    .kf-favorite-box .kf-item-actions {
      grid-column: 1 / -1;
      width: 100%;
      margin-block-start: calc(var(--kf-spacing, 0.25rem) * 2);
    }

    .kf-favorite-box .kf-item-actions .kf-btn {
      width: 100%;
      height: auto;
      min-height: var(--kf-btn-height-md, 44px);
      padding-block: calc(var(--kf-spacing, 0.25rem) * 2);
      white-space: normal;
      text-align: center;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .kf-item.kf-favorite-box {
      transition: none;
    }
  }
`;

type FavoriteBoxProps = Omit<React.ComponentPropsWithoutRef<"article">, "title"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  actionLabel?: React.ReactNode;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
};

function FavoriteBox({
  className,
  title,
  description,
  actionLabel = DEFAULT_ACTION_LABEL,
  href = DEFAULT_HREF,
  imageSrc = DEFAULT_IMAGE_SRC,
  imageAlt = "",
  children,
  ...props
}: FavoriteBoxProps) {
  return (
    <div className="kf-favorite-box-wrap">
      <FavoriteBoxGlobalStyles />
      <Item
        asChild
        variant="outline"
        className={cn("kf-favorite-box", className)}
      >
        <article data-slot="favorite-box" {...props}>
          {children ?? (
            <>
              <FavoriteBoxImage src={imageSrc} alt={imageAlt} />
              <FavoriteBoxContent>
                {title ? <FavoriteBoxTitle>{title}</FavoriteBoxTitle> : null}
                {description ? (
                  <FavoriteBoxDescription>{description}</FavoriteBoxDescription>
                ) : null}
              </FavoriteBoxContent>
              <FavoriteBoxAction href={href}>{actionLabel}</FavoriteBoxAction>
            </>
          )}
        </article>
      </Item>
    </div>
  );
}

function FavoriteBoxImage({
  className,
  src = DEFAULT_IMAGE_SRC,
  alt = "",
  ...props
}: React.ComponentProps<"img">) {
  return (
    <ItemMedia
      data-slot="favorite-box-image"
      className={cn("kf-favorite-box__image", className)}
    >
      <img src={src} alt={alt} width={48} height={48} {...props} />
    </ItemMedia>
  );
}

function FavoriteBoxContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <ItemContent
      data-slot="favorite-box-content"
      className={cn("kf-favorite-box__content", className)}
      {...props}
    />
  );
}

function FavoriteBoxTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      data-slot="favorite-box-title"
      className={cn("kf-item-title", "kf-favorite-box__title", className)}
      {...props}
    />
  );
}

function FavoriteBoxDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"p">) {
  return (
    <ItemDescription
      data-slot="favorite-box-description"
      className={cn("kf-favorite-box__description", className)}
      {...props}
    />
  );
}

function FavoriteBoxAction({
  className,
  href = DEFAULT_HREF,
  children = DEFAULT_ACTION_LABEL,
  ...props
}: React.ComponentPropsWithoutRef<"a">) {
  return (
    <ItemActions data-slot="favorite-box-actions">
      <Button variant="outline" asChild>
        <a
          data-slot="favorite-box-action"
          className={className}
          href={href}
          {...props}
        >
          {children}
          <ExternalLinkIcon aria-hidden="true" focusable="false" />
        </a>
      </Button>
    </ItemActions>
  );
}

export {
  FavoriteBox,
  FavoriteBoxImage,
  FavoriteBoxContent,
  FavoriteBoxTitle,
  FavoriteBoxDescription,
  FavoriteBoxAction,
};
export type { FavoriteBoxProps };
