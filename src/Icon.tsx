declare const __DEV__: boolean;
import React from 'react';
import { SvgXml } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';
import { icons, IconName } from './icons';

/** Anything react-native-svg-transformer produces: `import Star from './star.svg'` */
export type SvgComponent = React.ComponentType<SvgProps & Record<string, any>>;

export interface IconProps extends Omit<SvgProps, 'color'> {
  /**
   * What to draw:
   *  - an imported .svg file (component via react-native-svg-transformer)
   *  - any React component that accepts width/height/color
   *  - a raw SVG string (`<svg …>`)
   *  - the name of a bundled icon (see `icons`)
   */
  icon?: SvgComponent | IconName | (string & {});
  /** raw path data, e.g. "M0 0L10 10" — drawn in `viewBox` (default "0 0 24 24") */
  path?: string | string[];
  viewBox?: string;
  strokeWidth?: number;
  /** width & height, default 24 */
  size?: number | string;
  /** applied as `color`, `fill` and `fillColor`; for stroke icons use `stroke` */
  color?: string;
  /** set when the SVG is stroke-based (also sets `stroke`) */
  stroke?: string;
}

/**
 * <Icon icon={require('./home.svg').default} size={20} color="#111" />
 * import Home from './home.svg';  <Icon icon={Home} />
 * <Icon icon="Bell" color="orange" />
 * <Icon icon={'<svg …/>'} />
 */
export function Icon({ icon, path, viewBox = '0 0 24 24', strokeWidth = 1.5, size, color, stroke, ...rest }: IconProps) {
  if (path) {
    const s = size ?? 24;
    const ds = Array.isArray(path) ? path : [path];
    const fill = stroke ? 'none' : (color ?? 'currentColor');
    const xml = `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${ds
      .map((d) => `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"` : ''}/>`)
      .join('')}</svg>`;
    return <SvgXml xml={xml} width={s} height={s} color={color} {...rest} />;
  }
  if (!icon) return null;
  if (typeof icon === 'string') {
    if (icon.trimStart().startsWith('<')) {
      const s = size ?? 24;
      return <SvgXml xml={color ? icon.replace(/currentColor/g, color) : icon} width={s} height={s} {...rest} />;
    }
    const def = (icons as Record<string, (typeof icons)[IconName]>)[icon];
    if (!def) {
      if (__DEV__) console.warn(`[rn-propy-icons] Unknown icon "${icon}"`);
      return null;
    }
    const s = size ?? def.size;
    return <SvgXml xml={def.xml(s, color ?? def.color)} width={s} height={s} {...rest} />;
  }
  const Svg = icon;
  const s = size ?? 24;
  const colorProps = color ? { color, fill: color, fillColor: color } : {};
  const strokeProps = stroke ? { stroke } : {};
  return <Svg width={s} height={s} {...colorProps} {...strokeProps} {...rest} />;
}

/** Wrap a component/xml once to get a reusable, pre-bound icon. */
export function createIcon(icon: SvgComponent | string, defaults: Omit<IconProps, 'icon'> = {}) {
  return (props: Omit<IconProps, 'icon'>) => <Icon icon={icon} {...defaults} {...props} />;
}
