import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { Icon } from '../components/Icon';

interface FeatureRowProps {
  icon: string;
  title: string;
  body: string;
}

function FeatureRow({ icon, title, body }: FeatureRowProps) {
  return (
    <ModusWcCard padding="comfortable">
      <div className="flex items-start gap-4">
        <Icon name={icon} size="lg" className="feature-svg-icon" />
        <div className="flex flex-col gap-1 flex-1 min-w-0">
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

const FEATURES: FeatureRowProps[] = [
  {
    icon: 'clipboard-actions',
    title: 'Forms',
    body: 'Custom or pre-configured digital forms - photos, mark-up, e-signatures and supporting docs, all attached to the right record.',
  },
  {
    icon: 'check-circle',
    title: 'Tasks',
    body: 'Snags and punch-list items captured on site, assigned to teams or subcontractors, tracked end-to-end with full visibility.',
  },
  {
    icon: 'bar-graph',
    title: 'Dashboards',
    body: 'Real-time field data surfaced as charts, KPIs and grids - so the office and clients can see exactly what is happening on site.',
  },
  {
    icon: 'flowchart',
    title: 'Processes',
    body: 'Group a series of related tasks into one Process, then drop that Process onto any project - same steps, same status colour-coding, every time. A Field View signature.',
  },
];

export function FieldViewWhatSlide() {
  return (
    <Slide
      eyebrow="Field View - what it is"
      title="Replacing pen and paper on the jobsite"
      subtitle="A cloud + offline mobile solution for snagging, quality, H&S, project delivery and closeout."
    >
      <div className="flex flex-col gap-2">
        {FEATURES.map((f) => (
          <FeatureRow key={f.title} {...f} />
        ))}
      </div>
    </Slide>
  );
}
