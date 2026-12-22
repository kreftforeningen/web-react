import * as React from "react";
import { useLocation } from "react-router-dom";
import { MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react";

import { Button, Page } from "@/lib/main";
import { useTheme } from "@/theme-provider/use-theme";
import type { Theme } from "@/theme-provider/context";

import "./viewport.css";

const STORAGE_KEY = "web-react-demo-viewport";
const THEME_STORAGE_KEY = "vite-ui-theme";

const viewports = {
  desktop: { label: "Desktop", width: "100%", icon: MonitorIcon },
  tablet: { label: "Tablet", width: "48rem", icon: TabletIcon },
  mobile: { label: "Mobile", width: "24.375rem", icon: SmartphoneIcon },
} as const;

type Viewport = keyof typeof viewports;

function isViewport(value: string | null): value is Viewport {
  return value === "desktop" || value === "tablet" || value === "mobile";
}

function isTheme(value: string | null): value is Theme {
  return value === "dark" || value === "light" || value === "system";
}

function readStoredViewport(): Viewport {
  if (typeof window === "undefined") return "desktop";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isViewport(stored) ? stored : "desktop";
}

function DemoThemeSync() {
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY || !isTheme(event.newValue)) return;
      setTheme(event.newValue);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [setTheme]);

  return null;
}

function DemoViewport() {
  const location = useLocation();
  const [viewport, setViewport] = React.useState<Viewport>(readStoredViewport);
  const src = `${location.pathname}${location.search}${location.hash}`;
  const preview = viewports[viewport];

  return (
    <Page.Block width="3xl" gutters className="app-demo-viewport">
      <div className="app-demo-viewport__toolbar">
        <p className="app-demo-viewport__label" id="app-demo-viewport-label">
          Preview
        </p>
        <div
          className="app-demo-viewport__options"
          role="group"
          aria-labelledby="app-demo-viewport-label"
        >
          {(Object.keys(viewports) as Viewport[]).map((key) => {
            const option = viewports[key];
            const Icon = option.icon;
            const selected = viewport === key;
            return (
              <Button
                key={key}
                type="button"
                variant={selected ? "default" : "outline"}
                aria-pressed={selected}
                onClick={() => {
                  setViewport(key);
                  window.localStorage.setItem(STORAGE_KEY, key);
                }}
              >
                <Icon aria-hidden="true" />
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="app-demo-viewport__stage">
        <div
          className="app-demo-viewport__frame"
          data-viewport={viewport}
          style={{ width: preview.width }}
        >
          <iframe
            className="app-demo-viewport__iframe"
            title={`${preview.label} component preview`}
            src={src}
          />
        </div>
      </div>
    </Page.Block>
  );
}

export { DemoThemeSync, DemoViewport };
