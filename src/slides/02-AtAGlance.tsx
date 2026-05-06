import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { BulletList } from '../components/BulletList';

export function AtAGlanceSlide() {
  return (
    <Slide
      eyebrow="At a glance"
      title="Viewpoint Field View"
      subtitle="A cloud + offline mobile solution that replaces pen and paper in the field - so site teams can capture, share and report data without leaving the jobsite."
    >
      <div className="flex flex-col gap-3">
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3 h-full">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="What it does"
            />
            <BulletList
              items={[
                'Forms, tasks, inspections and snags - all on site',
                'Works offline; syncs the moment connectivity is back',
                'Photos, mark-ups and e-signatures attached to records',
                'Dashboards and reports that surface field data to the office',
              ]}
            />
          </div>
        </ModusWcCard>
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3 h-full">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Who uses it"
            />
            <BulletList
              items={[
                'Tier 1 General Contractors (over $100M GAR)',
                'Tier 2 specialty subcontractors',
                'Strong UK and EMEA footprint',
              ]}
              icon="circle-outline"
            />
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label="KEY CUSTOMERS"
            />
            <div className="flex flex-wrap gap-2">
              {['Wates', 'Mace', 'Willmott Dixon', 'Gamuda'].map((name) => (
                <span key={name} className="customer-pill">
                  <ModusWcTypography
                    hierarchy="p"
                    size="sm"
                    weight="semibold"
                    label={name}
                  />
                </span>
              ))}
            </div>
          </div>
        </ModusWcCard>
      </div>
    </Slide>
  );
}
