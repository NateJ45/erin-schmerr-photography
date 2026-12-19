// Safe to edit by hand
// =============================================================================
// This site's own icon art for the Studio (PORTS.md card 119)
// =============================================================================
// NOT PORTABLE: every fork rewrites it. The registry in src/sanity/brandIcons.tsx draws every
// meaning with @sanity/icons; a meaning listed in BRAND_ICON_ART is drawn with this site's art
// instead, everywhere the Studio uses it. The menu's own icons are exported by name and placed
// in src/sanity/studioInterface.config.ts.
//
// The set comes from a photographer's table (docs/agent/studio-design.md, "Shape, icons and
// movement"): prints, strips, frames. 24px, a 1.5px line, square joins, currentColor. Check
// every icon at 16, 20 and 24px in light AND dark.
// =============================================================================

import { forwardRef, type ReactNode, type SVGProps } from 'react';
import type { BrandIconKey } from '../lib/studio-icons';
import type { BrandIcon } from './artIcon';

function line(name: string, art: ReactNode): BrandIcon {
  const Icon = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(function Icon(props, ref) {
    return (
      <svg
        ref={ref}
        data-sanity-icon={name}
        width="1em"
        height="1em"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinejoin="miter"
        strokeLinecap="butt"
        aria-hidden
        {...props}
      >
        {art}
      </svg>
    );
  });
  Icon.displayName = `LightTable(${name})`;
  return Icon;
}

/** Two frames side by side, the right one a step lower: the website's opening pair. */
export const PairIcon = line('pair', <path d="M3.5 4.5h7.5v12H3.5zM13 7.5h7.5v12H13z" />);
/** A stack of prints. */
export const PrintsIcon = line('prints', <path d="M4.5 7.5h11v13h-11zM7.5 7.5v-4h12v13h-4" />);
/** A contact strip: the photo library. */
export const StripIcon = line(
  'strip',
  <path d="M2.5 6.5h19v11h-19zM8.8 6.5v11M15.2 6.5v11M5 4v2.5M12 4v2.5M19 4v2.5M5 17.5V20M12 17.5V20M19 17.5V20" />,
);
/** An open magazine. */
export const MagazineIcon = line(
  'magazine',
  <path d="M12 6.5C9.5 4.8 6.5 4.5 3 5v13.5c3.500-.5 6.500-.2 9 1.500 2.500-1.700 5.500-2 9-1.500V5c-3.500-.5-6.500-.2-9 1.500zM12 6.500V20M5.800 9h3.400M5.800 12h3.400" />,
);
/** A name and the line under it: a credit. */
export const CreditIcon = line('credit', <path d="M8.500 5h7v6.500h-7zM4 15.500h16M7 19.500h10" />);
/** An envelope: somebody wrote. */
export const RequestIcon = line('request', <path d="M3 6h18v12.500H3zM3 6.500l9 7 9-7" />);
/** Three small frames: the mini dates. */
export const MinisIcon = line(
  'minis',
  <path d="M2.750 7.500h5v9h-5zM9.500 7.500h5v9h-5zM16.250 7.500h5v9h-5z" />,
);
/** A price card. */
export const PriceCardIcon = line(
  'price card',
  <path d="M5.500 3.500h13v17h-13zM8.500 8h7M8.500 12h4M8.500 16h4M14.500 12h1M14.500 16h1" />,
);
/** A quotation mark. */
export const QuoteIcon = line(
  'quote',
  <path d="M4 7h6.500v6c0 2.500-1.500 4.200-4.500 4.800M13.500 7H20v6c0 2.500-1.500 4.200-4.500 4.800" />,
);

export const BRAND_ICON_ART: Partial<Record<BrandIconKey, BrandIcon>> = {
  home: PairIcon,
  image: PrintsIcon,
  message: RequestIcon,
  testimonial: QuoteIcon,
  post: MagazineIcon,
  person: CreditIcon,
};
