import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';

export interface StatTileProps {
  value: string;
  label: string;
  source?: string;
}

export function StatTile({ value, label, source }: StatTileProps) {
  return (
    <div className="stat-tile">
      <ModusWcTypography
        hierarchy="h3"
        size="3xl"
        weight="bold"
        label={value}
      />
      <ModusWcTypography
        hierarchy="p"
        size="md"
        weight="semibold"
        label={label}
      />
      {source ? (
        <ModusWcTypography
          customClass="slide-eyebrow"
          hierarchy="p"
          size="xs"
          weight="normal"
          label={source}
        />
      ) : null}
    </div>
  );
}
