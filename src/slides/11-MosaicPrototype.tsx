import { Slide } from '../components/Slide';
import { VideoSlot } from '../components/VideoSlot';

interface PrototypeClip {
  src: string;
  caption: string;
}

const CLIPS: PrototypeClip[] = [
  {
    src: '/assets/mosaic/clip-1.mp4',
    caption: 'Clip 1',
  },
  {
    src: '/assets/mosaic/clip-2.mp4',
    caption: 'Clip 2',
  },
];

export function MosaicPrototypeSlide() {
  return (
    <Slide
      eyebrow="Project Mosaic - prototype"
      title="A look at the prototype"
      subtitle="Short clips that show how Mosaic comes together end to end."
    >
      <div className="flex flex-col gap-3">
        {CLIPS.map((c, i) => (
          <VideoSlot key={i} src={c.src} caption={c.caption} />
        ))}
      </div>
    </Slide>
  );
}
