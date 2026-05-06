import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Icon } from './Icon';

export interface LinkCardProps {
  icon: string;
  label: string;
  description?: string;
  href: string;
  external?: boolean;
}

export function LinkCard({
  icon,
  label,
  description,
  href,
  external = true,
}: LinkCardProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="link-card-anchor"
      aria-label={label}
    >
      <ModusWcCard customClass="link-card" padding="compact">
        <div className="flex items-center gap-3 w-full">
          <Icon name={icon} size="md" className="link-card-svg-icon" />
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <ModusWcTypography
              hierarchy="p"
              size="md"
              weight="semibold"
              label={label}
            />
            {description ? (
              <ModusWcTypography
                customClass="link-card-desc"
                hierarchy="p"
                size="sm"
                weight="normal"
                label={description}
              />
            ) : null}
          </div>
          <Icon name="launch" size="sm" />
        </div>
      </ModusWcCard>
    </a>
  );
}
