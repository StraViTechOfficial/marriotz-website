// What a photo's box shows until the photo arrives: a grey ground with a band of light crossing it. next/image puts it
// behind the picture and takes it away on load. It is one small SVG, so no script runs for it and nothing shifts.
// Grey and white at low strength, so it reads on white, paper and black alike. Still with reduced motion.
// Not for logos (they are see-through, it would show behind them) nor for thumbnails under about 150 px.
const svg =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>" +
  "<style>.b{animation:s 1.4s linear infinite}@keyframes s{to{transform:translateX(200px)}}@media (prefers-reduced-motion:reduce){.b{animation:none}}</style>" +
  "<linearGradient id='g'><stop offset='0' stop-color='#fff' stop-opacity='0'/><stop offset='.5' stop-color='#fff' stop-opacity='.4'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></linearGradient>" +
  "<rect width='100' height='100' fill='#8a9198' fill-opacity='.22'/><rect class='b' x='-100' width='100' height='100' fill='url(#g)'/></svg>";
export const SHIMMER = `data:image/svg+xml,${encodeURIComponent(svg)}` as const;
