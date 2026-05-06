import type { DeckSlide } from '../components/Deck';
import { IntroSlide } from './01-Intro';
import { AtAGlanceSlide } from './02-AtAGlance';
import { FieldViewWhatSlide } from './03-FieldViewWhat';
import { FieldViewUsersSlide } from './04-FieldViewUsers';
import { MyFocusSlide } from './05-MyFocus';
import { FutureFieldViewSlide } from './06-FutureFieldView';
import { MosaicWhatSlide } from './07-MosaicWhat';
import { MosaicFeaturesSlide } from './08-MosaicFeatures';
import { MosaicUsersSlide } from './09-MosaicUsers';
import { MosaicJourneySlide } from './10-MosaicJourney';
import { MosaicPrototypeSlide } from './11-MosaicPrototype';

export const slides: DeckSlide[] = [
  { id: 'intro', Component: IntroSlide },
  { id: 'at-a-glance', Component: AtAGlanceSlide },
  { id: 'fv-what', Component: FieldViewWhatSlide },
  { id: 'fv-users', Component: FieldViewUsersSlide },
  { id: 'my-focus', Component: MyFocusSlide },
  { id: 'fv-future', Component: FutureFieldViewSlide },
  { id: 'mosaic-what', Component: MosaicWhatSlide },
  { id: 'mosaic-features', Component: MosaicFeaturesSlide },
  { id: 'mosaic-users', Component: MosaicUsersSlide },
  { id: 'mosaic-journey', Component: MosaicJourneySlide },
  { id: 'mosaic-prototype', Component: MosaicPrototypeSlide },
];
