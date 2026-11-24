/** Ein Herstellerlogo – Datei unter `/images/marken/` (docs/DESIGN.md §7). */
export interface BrandLogo {
  /** Name des Herstellers (Alt-Text). */
  name: string;
  src: string;
  width: number;
  height: number;
  /** Höhe relativ zur Logoreihe (Standard 1) – breite oder sehr kräftige Marken kleiner, damit sie nicht größer wirken. */
  scale?: number;
}

/**
 * Logos der Hersteller, mit denen Clean Car Solution arbeitet – hell auf transparent, eng beschnitten. Laufen in der
 * Produktszene des Hero (`hero.productLine.logos`) und als Logo-Laufband unter den Produktmarken in „Über uns“.
 * Weitere Logos genauso aufbereiten und anhängen.
 */
export const brandLogos: readonly BrandLogo[] = [
  { name: 'ServFaces', src: '/images/marken/servfaces.png', width: 285, height: 340 },
  {
    name: 'Koch-Chemie',
    src: '/images/marken/koch-chemie.png',
    width: 1199,
    height: 242,
    scale: 0.6,
  },
  {
    name: 'Labocosmetica #Derma Cleaner',
    src: '/images/marken/labocosmetica-derma.png',
    width: 1126,
    height: 1019,
  },
  { name: '3D', src: '/images/marken/3d.png', width: 811, height: 497, scale: 0.5 },
];

/** `sizes` für ein Logo: seine größte Breite bei `maxHeight` px Reihenhöhe, auf 10 px aufgerundet. */
export function logoSizes(logo: BrandLogo, maxHeight: number): string {
  return `${Math.ceil((maxHeight * (logo.scale ?? 1) * logo.width) / logo.height / 10) * 10}px`;
}
