import type { ReactNode } from 'react';
import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';

export interface SlideProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Slide({ eyebrow, title, subtitle, children }: SlideProps) {
  return (
    <section className="flex flex-col gap-3 w-full">
      <header className="flex flex-col gap-1">
        {eyebrow ? (
          <ModusWcTypography
            customClass="slide-eyebrow"
            hierarchy="p"
            size="sm"
            weight="semibold"
            label={eyebrow}
          />
        ) : null}
        <ModusWcTypography hierarchy="h1" size="3xl" weight="bold" label={title} />
        {subtitle ? (
          <ModusWcTypography hierarchy="p" size="lg" weight="normal" label={subtitle} />
        ) : null}
      </header>
      <div className="flex flex-col gap-3 w-full">{children}</div>
    </section>
  );
}
