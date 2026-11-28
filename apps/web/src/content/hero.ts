import { getService, services, type Service } from '@ccs/shared';
import { brandLogos } from './brands';
import { bannerFilm, handWashHero, videoLabels } from './media';

export const hero = {
  /** Teil der H1 (SEO), visuell als Eyebrow über der Headline. */
  eyebrow: 'Fahrzeugaufbereitung & Autohandwäsche in Düsseldorf',
  /** Auf dem Smartphone – eine Zeile. */
  eyebrowShort: 'Autohandwäsche in Düsseldorf',
  /** Jede Zeile wird einzeln animiert. */
  headline: ['Showroom-Glanz.', 'Von Hand gemacht.'],
  /** Das eine Akzentwort (Verlaufstext) der Headline – die Handarbeit ist der Kern der Marke. */
  accent: 'Hand',
  lead: 'Professionelle Handwäsche, Polster- & Lederpflege und Aufbereitung für Fahrzeuge, die mehr verdienen als eine Waschstraße.',
  /**
   * Produktszene des Banner-Films (`bannerFilm.productScene`): Eyebrow, Headline, Lead und CTAs treten zurück, an
   * ihrer Stelle steht dieser Satz – Auftakt klein wie die Eyebrow, der Rest groß in Versalien –, darunter ab
   * Sekunde 3 die Logos der Hersteller. Danach kehrt der Hero-Text zurück.
   */
  productLine: {
    lead: 'Wir arbeiten mit',
    statement: 'professionellen Produkten von:',
    /** Das eine Wort mit Verlaufstext. */
    accent: 'professionellen',
    /** Herstellerlogos in einer Reihe (erscheinen nacheinander) – dieselben wie im Logo-Laufband in „Über uns“. */
    logos: brandLogos,
  },
  primaryCta: { label: 'Termin anfragen', href: '/#kontakt' },
  secondaryCta: { label: 'Leistungen entdecken', href: '/#leistungen' },
  offer: {
    label: 'Handwäsche innen & außen',
    prefix: 'ab',
    price: 89,
    /** Das rote Preis-Badge der Banner, neu interpretiert – führt zur Preis-Sektion. */
    href: '/#preise',
  },
  /** H.264, ohne Ton, 15,3 s Loop – Hero-Banner; auf dem Smartphone der Handwäsche-Film (siehe content/media.ts). */
  video: {
    ...bannerFilm,
    phone: handWashHero,
    pauseLabel: videoLabels.pause,
    playLabel: videoLabels.play,
  },
  scrollCue: { label: 'Scrollen', href: '/#ueber-uns', srLabel: 'Weiter zu „Über uns“' },
} as const;

/**
 * Laufband direkt unter dem Hero. Zuerst `lead` in genau dieser Reihenfolge – ein Slug zeigt die Leistung aus
 * @ccs/shared, ein Objekt einen Eintrag nur fürs Laufband (Sky + Weiß). Danach die übrigen Leistungen und `extras`.
 */
export const marquee = {
  label: 'Leistungen im Überblick',
  lead: [
    { top: 'Leasing', bottom: 'Aufbereitung' },
    'smart-repair',
    'fahrzeugaufbereitung',
    { top: 'Felgen', bottom: 'Reparatur' },
  ],
  extras: ['Trockendampf', 'Versiegelung'],
} as const;

/** Eine Leistung in der Zweiton-Typografie der Banner. */
export interface ServiceLine {
  /** Obere Bannerzeile – Sky, leicht. */
  top: string;
  /** Untere Bannerzeile – Weiß, kräftig. */
  bottom?: string;
}

const fromService = (service: Service): ServiceLine => ({
  top: service.eyebrow,
  bottom: service.title,
});

/** Leistungen, die schon in `marquee.lead` stehen – sie erscheinen danach nicht noch einmal. */
const leadSlugs = new Set<string>(marquee.lead.filter((entry) => typeof entry === 'string'));

/** Alle Leistungen in Laufband-Reihenfolge – für das Laufband und die Liste neben dem Statement in „Über uns“. */
export const serviceLineup: readonly ServiceLine[] = [
  ...marquee.lead.map((entry) =>
    typeof entry === 'string' ? fromService(getService(entry)) : entry,
  ),
  ...services.filter((service) => !leadSlugs.has(service.slug)).map(fromService),
  ...marquee.extras.map((word) => ({ top: word })),
];
