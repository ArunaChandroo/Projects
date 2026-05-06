import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { PersonaChip } from '../components/PersonaChip';
import { PillarCard } from '../components/PillarCard';
import { BulletList } from '../components/BulletList';

const DIFFERENTIATORS = [
  {
    icon: 'hard-hat',
    title: 'Built for the field, not the back-office',
    body: 'Mobile-first, works offline on the jobsite, and survives bad signal - the office and site stay in sync the moment a device reconnects.',
  },
  {
    icon: 'template',
    title: 'Forms that adapt to the way you work',
    body: 'Customers configure their own forms, workflows and approvals - not bound to a vendor checklist. Photos, mark-up and e-signatures attach to the right record.',
  },
  {
    icon: 'shield',
    title: 'Audit-ready by default',
    body: 'Every action has a trail. Once a record is signed off it locks - no quiet edits, nothing lost. Trusted by Tier 1 GCs for H&S and QA on high-risk projects.',
  },
];

const COMPETITORS = [
  'Procore - all-in-one but modular pricing; US-centric',
  'Autodesk Build (ACC) - BIM-first, deep model coordination',
  'Fieldwire - mobile-first field execution, lighter on enterprise',
  'Dalux - friendly mobile UX but lighter customisation',
  'PlanRadar / SnagR - documentation and snagging niche tools',
];

export function FieldViewUsersSlide() {
  return (
    <Slide
      eyebrow="Field View - users and market"
      title="Who uses it, and why they pick it"
      subtitle="Built for the people running the jobsite - and trusted on the projects where mistakes are expensive."
    >
      <div className="flex flex-col gap-3 w-full">
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Primary users"
            />
            <div className="flex flex-wrap gap-2">
              <PersonaChip name="Project Manager" role="oversight + reporting" icon="person" />
              <PersonaChip name="Site Manager" role="day-to-day on jobsite" icon="hard-hat" />
              <PersonaChip name="QA Manager" role="quality and rework" icon="check-circle" />
              <PersonaChip name="H and S Manager" role="safety and compliance" icon="shield" />
              <PersonaChip name="Document Controller" role="forms and records" icon="folder-open" />
            </div>
          </div>
        </ModusWcCard>

        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label="WHAT MAKES FIELD VIEW DIFFERENT"
            />
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Three things customers tell us they can't get elsewhere"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 equal-row">
              {DIFFERENTIATORS.map((d) => (
                <PillarCard key={d.title} {...d} />
              ))}
            </div>
          </div>
        </ModusWcCard>

        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Competitors"
            />
            <BulletList items={COMPETITORS} />
          </div>
        </ModusWcCard>
      </div>
    </Slide>
  );
}
