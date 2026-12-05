# Gooee UI

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hilmanhaikal/gooee-ui/main/.github/assets/banner-dark.png">
  <img alt="Gooee UI: Parts that move like liquid. The name and logo in the middle of a grid of part drawings, one for each component." src="https://raw.githubusercontent.com/hilmanhaikal/gooee-ui/main/.github/assets/banner-light.png">
</picture>

React and Vue components that move like liquid. A button pours open into its panel, a pill grows into a card, a card into its page: the edges move and the words stay still. Black, white and grey with one blue accent, and copied into your app so the code is yours.

**[Docs](https://gooee.dev)** · [Installation](https://gooee.dev/installation) · [Components](https://gooee.dev/components) · [What's new](https://gooee.dev/changelog)

## Showcase

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hilmanhaikal/gooee-ui/main/.github/assets/showcase-dark.webp">
  <img alt="A grid of part drawings where six parts play live: a Dialog grows out of its button and folds back, a DeviceFrame morphs from phone to tablet to desktop, a SegmentedControl highlight flows from Day to Month, a Sparkline is scrubbed along its line, a HoldToConfirm button is held until it reads Deleted, and a Switch turns Wi-Fi on and off." src="https://raw.githubusercontent.com/hilmanhaikal/gooee-ui/main/.github/assets/showcase-light.webp">
</picture>

Recorded live: [Dialog](https://gooee.dev/dialog), [DeviceFrame](https://gooee.dev/device-frame) (Pro), [SegmentedControl](https://gooee.dev/segmented-control), [Sparkline](https://gooee.dev/sparkline), [HoldToConfirm](https://gooee.dev/hold-to-confirm) and [Switch](https://gooee.dev/switch). Every part has its live demo on [gooee.dev](https://gooee.dev/components).

## Install

From your app's folder, set it up once, then copy the components you need:

```sh
npx gooee@latest init
npx gooee@latest add button dialog
```

Import the styles once at your app root, then use a component:

```tsx
import './ui/tokens.css'
import './ui/base.css'
import { Button } from './ui/components/Button'

<Button onClick={save}>Save</Button>
```

Using Vue? Start with `npx gooee@latest init --vue`. Steps for Next.js, React Router and Nuxt, and every command and option, are in the [installation guide](https://gooee.dev/installation) and [getting started](https://gooee.dev/getting-started).

**With the shadcn CLI:** `npx shadcn@latest add @gooee/button`. If your CLI does not know `@gooee` yet, add `"registries": { "@gooee": "https://r.gooee.dev/{name}.json" }` to `components.json`, or use the full address: `npx shadcn@latest add https://r.gooee.dev/button.json`.

**With an AI assistant:** the MCP server lets Claude Code, Cursor, VS Code or any MCP tool look up components, props and install steps. It only reads and runs on your computer.

```sh
claude mcp add gooee -- npx -y gooee-mcp@latest
```

Other tools: [MCP setup](https://gooee.dev/mcp). Or point your assistant at [llms.txt](https://gooee.dev/llms.txt).

## What you get

- **The source, not a package.** Plain files in your app. Change anything.
- **77 free components**, from Button, Dialog, Select and Table to Toast and Retime. See [COMPONENTS.md](COMPONENTS.md).
- **One look, set by tokens.** Every colour, size and timing comes from `tokens.css`. Light and dark built in.
- **Accessible.** Keyboard support, visible focus, screen reader labels, reduced motion, and 44px touch targets.
- **Small.** React 19 or Vue 3.5 and CSS Modules. No animation library, no icon package.

## Pro

77 more components, such as DataGrid, Chart, Calendar and DeviceFrame, plus 29 page blocks, 4 templates and themes come with Gooee UI Pro. Try them all on [gooee.dev](https://gooee.dev).

## Licence

The free components, tokens and scripts here are [MIT](LICENSE): use them in any project, free or paid. Pro is not MIT. The licence covers the code, not the Gooee UI name or logo.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
