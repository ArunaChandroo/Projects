import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface PersonaChipProps {
  name: string;
  role: string;
  icon?: string;
}

export function PersonaChip({ name, role, icon = 'person' }: PersonaChipProps) {
  return (
    <span className="persona-chip">
      <Icon name={icon} size="sm" />
      <span className="flex flex-col leading-tight">
        <ModusWcTypography
          hierarchy="p"
          size="sm"
          weight="semibold"
          label={name}
        />
        <ModusWcTypography
          customClass="slide-eyebrow"
          hierarchy="p"
          size="xs"
          weight="normal"
          label={role}
        />
      </span>
    </span>
  );
}
