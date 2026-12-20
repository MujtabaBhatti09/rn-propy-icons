# rn-propy-icons

One `<Icon/>` for everything SVG in React Native:

1. **Imported `.svg` files**: `import Login from '../../assets/svg/login.svg'`
2. **Path data**: `<Icon path="M12 2 …" />`
3. **Raw SVG strings**
4. **74 bundled icons** by name (converted from the original `icons/` folder)

---

## Installation
```sh
npm i rn-propy-icons react-native-svg
# for importing .svg files as components:
npm i -D react-native-svg-transformer
cd ios && pod install
```

### Enable `import X from './file.svg'`
**metro.config.js**
```js
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const def = getDefaultConfig(__dirname);

module.exports = mergeConfig(def, {
  transformer: { babelTransformerPath: require.resolve('react-native-svg-transformer/react-native') },
  resolver: {
    assetExts: def.resolver.assetExts.filter(ext => ext !== 'svg'),
    sourceExts: [...def.resolver.sourceExts, 'svg'],
  },
});
```
**declarations.d.ts** (project root, TypeScript)
```ts
declare module '*.svg' {
  import type { FC } from 'react';
  import type { SvgProps } from 'react-native-svg';
  const content: FC<SvgProps>;
  export default content;
}
```
Restart Metro with `--reset-cache`.

---

## Usage

### 1. Imported SVG files
```tsx
import Login from '../../assets/svg/login.svg';
import { Icon } from 'rn-propy-icons';

<Icon icon={Login} size={24} color="#111" />
<Icon icon={Login} size={20} stroke="#FF8D28" />     // for outline icons
```
**To make `color` work**, the SVG must use `currentColor`:
```xml
<path d="…" fill="currentColor"/>       <!-- or stroke="currentColor" -->
```
`Icon` passes `color`, `fill` and `fillColor` to the component, so it also works with the original hand-written icon components that take `fillColor`.

### 2. Path data
```tsx
<Icon path="M12 2L2 22h20L12 2z" color="red" />                         // filled
<Icon path={['M3 12h18', 'M12 3v18']} stroke="#333" strokeWidth={2} />   // stroked, multiple paths
<Icon path={d} viewBox="0 0 16 16" size={16} />                           // non-24 grid
```

### 3. Raw SVG string
```tsx
<Icon icon={`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>`} color="teal" />
```

### 4. Bundled icons
```tsx
<Icon icon="Bell" color="orange" />
<Icon icon="MapLeft" size={32} />
```
Available names: `Object.keys(icons)`. They include `AR, Arrow, Back, Bell, BoxUnity, CalendarDate, ChatBubble, Chevron, ClockOutline, Clock, Close, Compass, DirectionArrow, Direction, Disclaimer, EyeClose, EyeShow, Filter, Flash, Gallery, Gear, GeoLocation, Globe, Heart, Info, Key, Language, LocationColoredPin, LocationFilled, Location, LogoutOutline, Logout, MailOutline, Mail, Map, MicrophoneMute, Microphone, NavigationArrow, NavigationOutline, Pedesterian, PenOutline, PhoneOutline, Phone, Play, PlusMedical, QR, Refresh, Route, Search, SpeakerMuted, Speaker, Star, Success, SwitchCamera, Ticket, Trash, UserOutlineHalf, VolumeMax, Wallet, Wave`, plus map arrows (`MapLeft, MapRight, MapStraight, MapUTurnLeft, MapFork, …`).

Each entry is `{ color, size, xml(size, color) }`, so you can also render it yourself:
```tsx
import { icons } from 'rn-propy-icons';
<SvgXml xml={icons.Bell.xml(24, '#000')} />
```

### Pre-bound icons
```tsx
const LoginIcon = createIcon(Login, { size: 20, color: '#555' });
<LoginIcon />            <LoginIcon color="red" />
```

---

## Props
| Prop | Type | Default | |
|---|---|---|---|
| `icon` | `Component \| string \| IconName` | — | imported SVG component, raw `<svg>` string, or bundled name |
| `path` | `string \| string[]` | — | path data (used instead of `icon`) |
| `viewBox` | `string` | `"0 0 24 24"` | for `path` |
| `size` | `number \| string` | `24` (bundled: original size) | width & height |
| `color` | `string` | — | fill / `currentColor` |
| `stroke` | `string` | — | stroke colour (path icons become outline) |
| `strokeWidth` | `number` | `1.5` | for `path` + `stroke` |
| `...SvgProps` | | | passed to the SVG (`style`, `opacity`, `onPress`, …) |

## Notes
- Multi-colour bundled icons were collapsed to a single `color`.
- Not converted (built their markup differently): Calendar, Facebook, Google, Stop, Home. Export them as `.svg` files and use option 1.

## License
MIT © MujtabaBhatti09
