import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { PillarCard } from '../components/PillarCard';

const FOCUS_AREAS = [
  {
    icon: 'template',
    title: 'Bring forms into ProjectSight',
    body: "Field View's biggest differentiator is its forms - configurable, mobile-first, audit-ready. The plan is to lift that capability into ProjectSight rather than rebuild it.",
  },
  {
    icon: 'flowchart',
    title: 'Bring processes across',
    body: "A Process groups a series of tasks into one reusable workflow that can be dropped onto any project - a Field View signature. The plan is to make it first-class in ProjectSight so teams keep the way they work.",
  },
  {
    icon: 'person-edit',
    title: 'Keep existing customers steady',
    body: 'Targeted enhancements for Field View users today - performance, user management, the everyday papercuts - so the experience improves while the bigger move plays out.',
  },
];

export function FutureFieldViewSlide() {
  return (
    <Slide
      eyebrow="Field View - what's next"
      title="Future of Field View"
      subtitle="Trimble is consolidating around one project management tool - ProjectSight. Field View's strongest capabilities move with us."
    >
      <div className="flex flex-col gap-3 w-full">
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label="NEAR-TERM FOCUS AREAS"
            />
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Where Field View work goes from here"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 equal-row">
              {FOCUS_AREAS.map((f) => (
                <PillarCard key={f.title} {...f} />
              ))}
            </div>
          </div>
        </ModusWcCard>
      </div>
    </Slide>
  );
}
