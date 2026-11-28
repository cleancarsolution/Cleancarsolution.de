import { site } from '@ccs/shared';
import { Container } from '@/components/ui/Container';
import { about } from '@/content/about';
import { brandLogos } from '@/content/brands';
import { marquee, serviceLineup } from '@/content/hero';
import { BrandLogos } from './about/BrandLogos';
import { Facts } from './about/Facts';
import { Pillars } from './about/Pillars';
import { Statement } from './about/Statement';
import { StudioBand } from './about/StudioBand';
import { Reviews } from './Reviews';

/**
 * Über uns (#ueber-uns) – editorialer Auftakt:
 * Statement, das beim Scrollen Wort für Wort ausgeleuchtet wird (links daneben ab lg alle Leistungen, mittig dazu)
 * → Claim als drei Säulen → Kundenstimmen (Google-Rezensionen, eigene Sektion #kundenstimmen)
 * → cinematisches Filmband (Studio-Video) → Datenblatt-Zeile → „Wir arbeiten mit Produkten von“ mit Logo-Laufband.
 */
export function About() {
  return (
    <section
      id="ueber-uns"
      aria-labelledby="ueber-uns-title"
      className="relative overflow-x-clip bg-ink-950 py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <h2 id="ueber-uns-title" className="sr-only">
          {about.eyebrow}
        </h2>
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          {/* Zeilen 1fr · auto · 1fr: Claim oben, die Leistungen genau mittig zum Statement (gap = Mindestabstand) */}
          <div className="hidden lg:col-span-3 lg:grid lg:grid-rows-[1fr_auto_1fr] lg:gap-y-6">
            <p className="font-mono text-[0.6875rem] leading-relaxed tracking-[0.14em] text-fg-subtle uppercase">
              {site.claim}
              <br />
              {site.address.city}
            </p>
            <ul
              aria-label={marquee.label}
              className="space-y-3 border-l border-line-strong pl-5 font-mono text-[0.6875rem] leading-relaxed tracking-[0.14em] uppercase"
            >
              {serviceLineup.map((line) => (
                <li key={`${line.top}-${line.bottom ?? ''}`}>
                  <span className="text-sky-400">{line.top}</span>
                  {line.bottom ? <span className="text-fg-muted"> {line.bottom}</span> : null}
                </li>
              ))}
            </ul>
          </div>

          <Statement
            text={about.statement}
            glow={about.statementGlow}
            highlight={about.statementHighlight}
            className="text-[1.75rem] leading-[1.16] font-medium tracking-[-0.03em] text-fg sm:text-display-md sm:leading-[1.1] lg:col-span-9 xl:pr-16"
          />
        </div>

        <Pillars pillars={about.pillars} className="mt-20 sm:mt-24 lg:mt-36" />
      </Container>

      {/* Eigene Sektion mit eigenem Container – ihr Innenabstand (oben/unten) trennt Säulen und Filmband */}
      <Reviews />

      <Container>
        <StudioBand />

        <Facts facts={about.facts} className="mt-4 sm:mt-6" />

        <BrandLogos
          logos={brandLogos}
          label={about.brandsLabel}
          className="mt-16 sm:mt-20 lg:mt-24"
        />
      </Container>
    </section>
  );
}
