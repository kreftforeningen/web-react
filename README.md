# @kreftforeningen/web-react

A modern, accessible, and customizable React component library built with [Radix UI](https://www.radix-ui.com/) and [Vite](https://vitejs.dev/), powered by Kreftforeningen design tokens. Perfect for building beautiful, production-ready UIs with speed and consistency.

## Features

- **Accessible**: Built on top of Radix UI primitives for accessibility out of the box.
- **Customizable**: Override styles with CSS variables and design tokens.
- **Comprehensive**: Includes Accordions, Alerts, Badges, Buttons, Cards, Carousels, Dropdowns, Forms, Tables, Tooltips, and more.
- **Type-safe**: Written in TypeScript with full type definitions.
- **Fast**: Powered by Vite for instant HMR and fast builds.

## Installation

```bash
pnpm add @kreftforeningen/web-react

```

## Usage

Import components directly from the library:

```tsx
import {
  Button,
  Card,
  Badge,
  Accordion,
  Alert,
  // ...and more
} from "@kreftforeningen/web-react";
```

Example:

```tsx
import { Button, Card, Badge } from "@kreftforeningen/web-react";

function Example() {
  return (
    <Card>
      <Badge>New</Badge>
      <h2>Card Title</h2>
      <Button>Click me</Button>
    </Card>
  );
}
```

## Components

- Accordion, Alert, AlertDialog, AspectRatio, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, CodeBlock, Collapsible, Combobox, Command, ContextMenu, DatePicker, Dialog, Drawer, DropdownMenu, HoverCard, Input, InputOTP, Label, MediaContactCard, MediaLinks, Menubar, Message, MessageScroller, NavigationMenu, Pagination, Popover, Progress, Questionnaire, RadioGroup, Resizable, ScrollArea, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Summary, Switch, Table, TableOfContents, Tabs, Textarea, Toaster, Toggle, ToggleGroup, Tooltip, Trace, and more.

See the [source code](./src/lib/main.ts) for a full list of exports.

## Theming

All components rely on CSS custom properties (the `--kf-*` tokens) and authored styles.  
You can override styles using the `className` prop, extend the provided variables, or supply your own tokens.

## Development

### Scripts

- `pnpm dev` – Start the development server
- `pnpm build` – Build the library for production
- `pnpm lint` – Lint the source code
- `pnpm check-types` – Type-check the codebase
- `pnpm test` – Run tests

### Requirements

- Node.js 18+
- pnpm

## Daily Development

This project uses a feature-branch workflow. Branch off `main`, do the work, and open a pull request when it is ready to deploy. `main` is protected, so a direct push is rejected. Merging the pull request pushes `main`, and the Release action publishes to npm.

### Development Workflow

1. Start from `main`

   ```bash
   git checkout main
   git pull origin main
   ```

2. Create a branch for your work

   ```bash
   git checkout -b feature/new-component
   # or: git checkout -b fix/button-styling
   ```

3. Implement and commit on the branch. Leave the version unchanged until deploy.

   ```bash
   # edit files...
   git add .
   git commit -m "Implement feature"
   ```

4. When the work should be deployed, bump `package.json` `version` to the next patch above the version published on npm. The `build` check fails otherwise.

   ```bash
   pnpm install --lockfile-only --ignore-scripts
   git add package.json pnpm-lock.yaml
   git commit -m "chore: release vX.Y.Z"
   git push -u origin HEAD
   ```

5. Open a pull request into `main`. Wait for the `build` check, then merge.

6. Merging publishes the package. The Release action runs on every push to `main`.

Notes:

- `package.json` has a `packageManager` field. Run `corepack enable` locally to use the pinned pnpm version.
- Prefer regenerating the lockfile over manual conflict resolution.

### Branch Strategy

- **`main`** - Source of truth & release branch
- **`feature/*`** - Feature development branches
- **`fix/*`** - Bug fix branches
- **`docs/*`** - Documentation update branches

## Contributing

1. Fork the repo and create your branch.
2. Run `pnpm install` to install dependencies.
3. Run `pnpm dev` to start the playground.
4. Submit a pull request!

## License

MIT

## Author

Asbjørn Ness, Kreftforeningen.
