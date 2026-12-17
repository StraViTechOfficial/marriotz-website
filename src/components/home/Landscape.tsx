import s from "./Journey.module.css";

// Layers drawn by tools/draw/power.ts. Decorative here: the words beside it carry the content.
function Layer({ name }: { name: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/scene/${name}.svg`} alt="" width={3000} height={900} />;
}

export function Landscape() {
  return (
    <div className={s.picture} aria-hidden="true">
      <div className={s.layer} data-depth="0.1"><Layer name="hills-far" /></div>
      <div className={s.layer} data-depth="0.32"><Layer name="hills-near" /></div>
      <div className={s.layer} data-depth="1">
        <Layer name="line" />
        <Layer name="wires-dead" />
        <div className={s.live} data-live>
          <div><Layer name="wires-live" /></div>
        </div>
      </div>
      <div className={s.layer} data-depth="1.6"><Layer name="verge" /></div>
    </div>
  );
}
