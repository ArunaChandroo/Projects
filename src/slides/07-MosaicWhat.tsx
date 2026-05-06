import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { BulletList } from '../components/BulletList';

export function MosaicWhatSlide() {
  return (
    <Slide
      eyebrow="Project Mosaic - at a glance"
      title="What Project Mosaic is"
      subtitle="A unified forms capability for Trimble Construction - taking Field View's forms strength and making it available wherever teams need it."
    >
      <div className="flex flex-col gap-3 w-full">
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="What it is"
            />
            <BulletList
              items={[
                "Takes Field View's strongest capability - forms - and turns it into a shared, reusable service",
                'Not a separate app: a forms engine other Trimble products plug into',
                'Carries forward the configurable, mobile-first, audit-ready DNA',
                'Adds AI on top - turn legacy paper PDFs into digital forms in minutes',
              ]}
            />
          </div>
        </ModusWcCard>

        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Where it lives"
            />
            <BulletList
              items={[
                'Lands first inside ProjectSight - replacing the existing checklist module',
                'ProjectSight customers immediately get richer, more capable forms',
                'Designed to extend to other apps over time (e.g. B2W, future products)',
                'This is the "forms" half of the Field View consolidation into ProjectSight',
              ]}
            />
          </div>
        </ModusWcCard>
      </div>
    </Slide>
  );
}
