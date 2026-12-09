import DitherRenderer from './DitherRenderer';
import ditherLandscape from '../assets/dither-landscape.jpg';

export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0a]"
    >
      <DitherRenderer
        src={ditherLandscape}
        pixelSize={4}
        pointerRadius={200}
        focusScale={0.35}
        revealColor={true}
        darkColor="#0a0a0a"
        lightColor="#f4f4f5"
      />
    </div>
  );
}
