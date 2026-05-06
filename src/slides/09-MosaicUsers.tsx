import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { Icon } from '../components/Icon';

interface PersonaProps {
  icon: string;
  name: string;
  role: string;
  pain: string;
  gain: string;
}

function PersonaRow({ icon, name, role, pain, gain }: PersonaProps) {
  return (
    <ModusWcCard padding="comfortable">
      <div className="persona-row">
        <div className="persona-row-header">
          <Icon name={icon} size="lg" className="pillar-svg-icon" />
          <div className="flex flex-col">
            <ModusWcTypography
              hierarchy="h4"
              size="md"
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
          </div>
        </div>

        <div className="persona-row-side persona-row-today">
          <ModusWcTypography
            customClass="slide-eyebrow"
            hierarchy="p"
            size="xs"
            weight="semibold"
            label="TODAY"
          />
          <ModusWcTypography
            hierarchy="p"
            size="sm"
            weight="normal"
            label={pain}
          />
        </div>

        <div className="persona-row-arrow">
          <Icon name="arrow-right-circle" size="lg" />
        </div>

        <div className="persona-row-side persona-row-mosaic">
          <ModusWcTypography
            customClass="slide-eyebrow"
            hierarchy="p"
            size="xs"
            weight="semibold"
            label="WITH MOSAIC"
          />
          <ModusWcTypography
            hierarchy="p"
            size="sm"
            weight="normal"
            label={gain}
          />
        </div>
      </div>
    </ModusWcCard>
  );
}

const PERSONAS: PersonaProps[] = [
  {
    icon: 'shield',
    name: 'Sarah',
    role: 'Compliance / Quality admin',
    pain: 'Audit prep is manual - chasing forms, checking signatures, stitching evidence together by hand.',
    gain: 'Forms lock on signoff and the history is clean - the audit trail is just there when regulators ask.',
  },
  {
    icon: 'folder-open',
    name: 'Marina',
    role: 'Project administrator',
    pain: 'Builds forms one field at a time, copying from paper PDFs - hours of typing before a project even starts.',
    gain: 'Drops a PDF in, Mosaic drafts the digital form, she tweaks and publishes - minutes, not hours.',
  },
  {
    icon: 'hard-hat',
    name: 'Alina',
    role: 'Site supervisor',
    pain: "Apps freeze when there's no signal. Photos and answers get lost. Has to redo work back at the office.",
    gain: 'Fills the form on site, signal or not. Photos and signatures stay attached. Sync happens automatically.',
  },
];

export function MosaicUsersSlide() {
  return (
    <Slide
      eyebrow="Project Mosaic - users"
      title="Who we're designing it for"
      subtitle="Admins want fewer clicks. Field users want screens that don't lock up. Mosaic is shaped around both."
    >
      <div className="flex flex-col gap-2">
        {PERSONAS.map((p) => (
          <PersonaRow key={p.name} {...p} />
        ))}
      </div>
    </Slide>
  );
}
