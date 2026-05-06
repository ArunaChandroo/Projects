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
    icon: 'artificial-intelligence',
    title: 'AI does the heavy lifting',
    body: 'Drop in a paper PDF and Mosaic drafts a digital form for you. Admins review and tweak instead of typing every field from scratch.',
  },
  {
    icon: 'cloud-disconnected',
    title: 'Built for the field',
    body: 'Works on site without Wi-Fi. Snap a photo, fill the form, walk on. Everything syncs the moment connectivity is back.',
  },
  {
    icon: 'lock',
    title: 'Trust by default',
    body: "Once a form is signed off it's locked - no surprises, no rewrites. A clear, audit-ready trail teams can hand to clients.",
  },
];

export function MosaicFeaturesSlide() {
  return (
    <Slide
      eyebrow="Project Mosaic - the forms builder"
      title="What the forms builder does"
      subtitle="Less time setting up forms, more confidence in the data you get back."
    >
      <div className="flex flex-col gap-2">
        {FEATURES.map((f) => (
          <FeatureRow key={f.title} {...f} />
        ))}
      </div>
    </Slide>
  );
}
