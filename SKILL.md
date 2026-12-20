---
name: rn-propy-icons
description: Render icons in React Native with one <Icon> component - imported .svg files, raw SVG strings, path data, or 74 bundled icons by name - via react-native-svg, sized and coloured by props. Use when a React Native project depends on rn-propy-icons or needs SVG icons.
---

# rn-propy-icons: agent guide

Requires `react-native-svg`. To use `import X from './x.svg'`, also set up `react-native-svg-transformer` in metro.config.js and add a `declare module '*.svg'` d.ts. See the README.

```tsx
import { Icon, icons, createIcon } from 'rn-propy-icons';
import Login from '../../assets/svg/login.svg';

<Icon icon={Login} size={24} color="#111" />                 // imported svg file
<Icon icon="Bell" size={20} color="#F97316" />              // bundled icon name (autocompletes, 74 names)
<Icon icon={'<svg viewBox="0 0 24 24">…</svg>'} size={24} /> // raw xml string
<Icon path="M4 12h16M12 4v16" viewBox="0 0 24 24" strokeWidth={2} size={24} color="black" />
const Bell = createIcon('Bell', { size: 20 });               // pre-bound component
```

## Rules

- `size` is in px.
- `color` replaces the icon's colour. With `stroke`, the icon is stroked.
- Bundled names are case-sensitive. Ctrl+Space inside `icon=""` lists them, and `Object.keys(icons)` gives them at runtime.
- Don't wrap Icon in Text. Put it inside a View/Row next to the text.
