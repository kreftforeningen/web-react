import * as React from "react";
import { FolderKanban, LayoutDashboard, ListTodo, Settings } from "lucide-react";

import {
  Page,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/lib/main";

const navigation = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "A snapshot of the work happening this week.",
    items: ["12 open requests", "4 reviews waiting", "Campaign launches Monday"],
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderKanban,
    description: "Active work across the organisation.",
    items: ["Screening campaign", "Volunteer onboarding", "Research briefing"],
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: ListTodo,
    badge: "3",
    description: "Three tasks need attention.",
    items: [
      "Review the April newsletter",
      "Confirm the venue",
      "Send the speaker list",
    ],
  },
] as const;

const settings = {
  id: "settings",
  label: "Settings",
  description: "Workspace preferences for this demo.",
  items: ["Language: Norwegian", "Notifications: On", "Theme: Follows the page"],
};

export default function SidebarDemo() {
  const [active, setActive] = React.useState<(typeof navigation)[number]["id"] | "settings">(
    "dashboard"
  );
  const [query, setQuery] = React.useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visible = navigation.filter((item) =>
    item.label.toLowerCase().includes(normalizedQuery)
  );
  const section =
    active === "settings"
      ? settings
      : navigation.find((item) => item.id === active) ?? navigation[0];

  return (
    <Page.Block width="3xl" gutters>
      <h2>Sidebar</h2>
      <SidebarProvider
        className="app-sidebar-frame"
        style={{ height: "36rem", minHeight: 0 }}
      >
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <div className="app-sidebar-brand">
              <span className="app-sidebar-mark" aria-hidden="true">
                K
              </span>
              <span className="kf-sidebar__header-copy">
                <strong>Kreftforeningen</strong>
                <span>Workspace</span>
              </span>
            </div>
            <SidebarInput
              aria-label="Search"
              placeholder="Search..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {visible.map((item) => {
                    const Icon = item.icon;
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          isActive={active === item.id}
                          aria-current={active === item.id ? "page" : undefined}
                          onClick={() => setActive(item.id)}
                        >
                          <Icon aria-hidden="true" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                        {"badge" in item ? (
                          <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
                {visible.length === 0 ? (
                  <p className="app-sidebar-empty" role="status">
                    No matches.
                  </p>
                ) : null}
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  isActive={active === "settings"}
                  aria-current={active === "settings" ? "page" : undefined}
                  onClick={() => setActive("settings")}
                >
                  <Settings aria-hidden="true" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <div className="app-sidebar-toolbar">
            <SidebarTrigger />
            <h3>{section.label}</h3>
          </div>
          <div className="app-sidebar-panel">
            <p>{section.description}</p>
            <ul className="app-sidebar-list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </Page.Block>
  );
}
