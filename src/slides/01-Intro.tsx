import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';

interface ProjectRowProps {
  logo: string;
  alt: string;
  body: string;
}

function ProjectRow({ logo, alt, body }: ProjectRowProps) {
  return (
    <ModusWcCard padding="comfortable">
      <div className="flex items-center gap-4">
        <div className="intro-logo">
          <img src={logo} alt={alt} />
        </div>
        <div className="flex flex-col gap-1 flex-1 min-w-0">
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

export function IntroSlide() {
  return (
    <Slide
      eyebrow="Walkthrough"
      title="The two projects I work on"
      subtitle="A quick tour of Field View and Project Mosaic - what they are, where they're going, and what I'm building."
    >
      <div className="flex flex-col gap-3">
        <ProjectRow
          logo="/assets/logos/field-view.png"
          alt="Trimble Field View"
          body="A mature field-management product. I'm helping move features from Classic to the new web - currently focused on the User Management area."
        />
        <ProjectRow
          logo="/assets/logos/trimble-forms.png"
          alt="Project Mosaic"
          body="A new AI-powered forms experience. Originally planned standalone, now landing first inside ProjectSight to replace its checklist module."
        />
      </div>
    </Slide>
  );
}
