import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface JourneyStepProps {
  step: string;
  persona: string;
  icon: string;
  title: string;
  body: string;
}

export function JourneyStep({ step, persona, icon, title, body }: JourneyStepProps) {
  return (
    <ModusWcCard padding="comfortable" customClass="h-full">
      <div className="flex flex-col gap-2 h-full">
        <div className="flex items-center justify-between gap-2">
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
        <Icon name={icon} size="lg" className="pillar-svg-icon" />
        <ModusWcTypography
          hierarchy="h4"
          size="md"
          weight="semibold"
          label={title}
        />
        <ModusWcTypography
          hierarchy="p"
          size="sm"
          weight="normal"
          label={body}
        />
      </div>
    </ModusWcCard>
  );
}
