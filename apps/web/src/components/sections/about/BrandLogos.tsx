import Image from 'next/image';
import type { CSSProperties } from 'react';
import { MarqueeTrack } from '@/components/ui/MarqueeTrack';
import { logoSizes, type BrandLogo } from '@/content/brands';
import { cn } from '@/lib/cn';

/** Höchste Logohöhe in px (Reihe ab lg, 4rem) – Grundlage für `sizes`. */
const LOGO_MAX_HEIGHT = 64;
/** So oft steht die Logofolge in jeder Spur: Eine Spur muss breiter sein als der Container, sonst klafft eine Lücke. */
const REPEAT = 3;

/** Eine Spur: die Logofolge `REPEAT`-mal. Bei „Bewegung reduzieren“ bleibt nur die erste Folge als ruhige Reihe. */
function Track({ logos, copy }: { logos: readonly BrandLogo[]; copy: boolean }) {
  return (
    <ul
      className={cn(
        'flex shrink-0 items-center motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-12 motion-reduce:gap-y-6 lg:motion-reduce:gap-x-16',
        copy && 'motion-reduce:hidden',
      )}
    >
      {Array.from({ length: REPEAT }, (_, round) =>
        logos.map((logo) => (
          <li
            key={`${round}-${logo.src}`}
            className={cn(
              // Abstand nur im Laufband (Innenabstand statt gap – so bleibt auch der Übergang zwischen den Spuren gleich)
              'shrink-0 motion-safe:px-6 sm:motion-safe:px-8 lg:motion-safe:px-10',
              round > 0 && 'motion-reduce:hidden',
            )}
          >
            <Image
              src={logo.src}
              alt=""
              width={logo.width}
              height={logo.height}
              sizes={logoSizes(logo, LOGO_MAX_HEIGHT)}
              quality={90}
              draggable={false}
              className="h-[calc(var(--logo-h)*var(--logo-scale,1))] w-auto"
              style={logo.scale ? ({ '--logo-scale': logo.scale } as CSSProperties) : undefined}
            />
          </li>
        )),
      )}
    </ul>
  );
}

/**
 * Die Herstellerlogos: Überschrift mittig, darunter das Logo-Laufband ohne Rahmen und Linien, endlos von rechts nach
 * links, an den Rändern weich ausgeblendet. Beim Überfahren bremst es ab (`MarqueeTrack`); bei „Bewegung reduzieren“
 * steht eine ruhige, mittige Reihe. Zwei identische Spuren für die nahtlose Schleife; Screenreader bekommen die Namen
 * einmal.
 */
export function BrandLogos({
  logos,
  label,
  className,
}: {
  logos: readonly BrandLogo[];
  label: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="text-center text-display-sm font-medium text-balance">{label}</h3>
      <p className="sr-only">{logos.map((logo) => logo.name).join(', ')}</p>
      <div
        aria-hidden
        className="mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] py-2 [--logo-h:3rem] motion-reduce:[mask-image:none] sm:mt-14 sm:[--logo-h:3.5rem] lg:mt-16 lg:[--logo-h:4rem]"
      >
        {/* Tempo: Standard-Laufzeit von `animate-marquee` (48 s je Spur ≈ 43 px/s ab lg) */}
        <MarqueeTrack className="motion-reduce:w-auto">
          <Track logos={logos} copy={false} />
          <Track logos={logos} copy />
        </MarqueeTrack>
      </div>
    </div>
  );
}
