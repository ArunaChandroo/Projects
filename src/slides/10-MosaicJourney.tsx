import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { Icon } from '../components/Icon';

interface JourneyRowProps {
  step: string;
  persona: string;
  icon: string;
  title: string;
  body: string;
}

function JourneyRow({ step, persona, icon, title, body }: JourneyRowProps) {
  return (
    <ModusWcCard padding="comfortable">
      <div className="journey-row">
        <Icon name={icon} size="lg" className="pillar-svg-icon" />
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label={step}
            />
            <span className="persona-chip">
              <Icon name="person" size="sm" />
              <ModusWcTypography
                hierarchy="p"
                size="xs"
                weight="semibold"
                label={persona}
              />
            </span>
          </div>
          <ModusWcTypography
            hierarchy="h4"
            size="lg"
            weight="semibold"
            label={title}
          />
          <ModusWcTypography
            hierarchy="p"
            size="md"
            weight="normal"
            label={body}
          />
        </div>
      </div>
    </ModusWcCard>
  );
}

const STEPS: JourneyRowProps[] = [
  {
    step: 'STEP 1 - SETUP',
    persona: 'Marina',
    icon: 'upload',
    title: 'Drop in a PDF, get a draft form',
    body: 'Marina uploads a legacy inspection PDF. AI suggests fields, types and validation. She tweaks, then publishes - in minutes, not hours.',
  },
  {
    step: 'STEP 2 - ON SITE',
    persona: 'Alina',
    icon: 'hard-hat',
    title: 'Fill it in, even with no signal',
    body: 'Alina opens the form on site - no Wi-Fi, no problem. She answers questions, snaps a photo of a defect, signs and walks on. Sync happens automatically.',
  },
  {
    step: 'STEP 3 - SIGN OFF',
    persona: 'Sarah',
    icon: 'lock',
    title: 'Lock it, hand it over with confidence',
    body: 'Sarah reviews the submission with full history. Once signed off the form is locked - audit-ready, no late edits, nothing lost.',
  },
];

export function MosaicJourneySlide() {
  return (
    <Slide
      eyebrow="Project Mosaic - the experience"
      title="The forms journey, end to end"
      subtitle="Three moments that show how Mosaic feels to use - from setting up a form, to filling it on site, to closing it out."
    >
      <div className="flex flex-col gap-1">
        {STEPS.map((s, i) => (
          <div key={s.step} className="flex flex-col gap-1">
            <JourneyRow {...s} />
            {i < STEPS.length - 1 ? (
              <div className="journey-arrow">
                <Icon name="arrow-down" size="md" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Slide>
  );
}
