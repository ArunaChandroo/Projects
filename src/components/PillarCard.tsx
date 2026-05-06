import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface PillarCardProps {
  icon: string;
  title: string;
  body: string;
}

export function PillarCard({ icon, title, body }: PillarCardProps) {
  return (
    <ModusWcCard customClass="h-full" padding="comfortable">
      <div className="flex flex-col gap-2 h-full">
        <Icon name={icon} size="xl" className="pillar-svg-icon" />
        <ModusWcTypography
          hierarchy="h4"
          size="lg"
          weight="semibold"
          label={title}
        />
        <ModusWcTypography hierarchy="p" size="md" weight="normal" label={body} />
      </div>
    </ModusWcCard>
  );
}
