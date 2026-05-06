import { ModusWcTypography } from '@trimble-oss/moduswebcomponents-react';

export interface BulletListProps {
  items: string[];
  /** Kept for backward compatibility - ignored, native bullets are used. */
  icon?: string;
}

export function BulletList({ items }: BulletListProps) {
  return (
    <ul className="bullet-list">
      {items.map((item, i) => (
        <li key={i}>
          <ModusWcTypography
            hierarchy="p"
            size="md"
            weight="normal"
            label={item}
          />
        </li>
      ))}
    </ul>
  );
}
