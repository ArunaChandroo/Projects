import {
  ModusWcCard,
  ModusWcTypography,
} from '@trimble-oss/moduswebcomponents-react';
import { Slide } from '../components/Slide';
import { BulletList } from '../components/BulletList';
import { ImageSlot } from '../components/ImageSlot';

export function MyFocusSlide() {
  return (
    <Slide
      eyebrow="My focus on Field View"
      title="Classic to New web - User Management"
      subtitle="Migrating screens out of the legacy 'Classic' Field View into the new web app, starting with the User Management area."
    >
      <div className="flex flex-col gap-3 w-full">
        <ModusWcCard padding="comfortable">
          <div className="flex flex-col gap-3">
            <ModusWcTypography
              hierarchy="h3"
              size="lg"
              weight="semibold"
              label="Current focus"
            />
            <BulletList
              items={[
                'Project user management screens rebuilt on the new web stack',
                'Cleaner roles, permissions and assignment flows',
                'Visual + interaction parity with the rest of the new web app',
                "Tighter UX vs the 'tea-time slow' classic builder users complain about",
              ]}
            />
          </div>
        </ModusWcCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex flex-col gap-2">
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label="CLASSIC - WHAT USERS SEE TODAY"
            />
            <ImageSlot
              src="/assets/field-view-classic/user-list.png"
              alt="Classic Field View - business user invitations list"
              caption="User invitations list"
            />
            <ImageSlot
              src="/assets/field-view-classic/add-user.png"
              alt="Classic Field View - add user modal"
              caption="Add user modal"
            />
          </div>

          <div className="flex flex-col gap-2">
            <ModusWcTypography
              customClass="slide-eyebrow"
              hierarchy="p"
              size="xs"
              weight="semibold"
              label="NEW WEB - WHAT WE'RE SHIPPING"
            />
            <ImageSlot
              src="/assets/field-view-new/user-list.png"
              alt="New web Field View - business users list"
              caption="Business users list"
            />
            <ImageSlot
              src="/assets/field-view-new/add-user.png"
              alt="New web Field View - add user modal"
              caption="Add new business user modal"
            />
          </div>
        </div>
      </div>
    </Slide>
  );
}
