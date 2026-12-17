import Image from "next/image";
import { photos } from "@/content/photos";
import s from "./Descent.module.css";

// The route after the tower line. Each column sits lower than the last, as the voltage falls.
const STEPS = [
  { reading: "132/22 kV", name: "The substation", text: "Yard, bays, control room and power transformer. At Kesurdi we worked on the supply that takes Iljin from 22 kV up to 132 kV.", photo: photos.yardControlRoom },
  { reading: "22 kV", name: "Switchgear and cable", text: "Outdoor VCB panels, ring main units, metering kiosks, and the HT cable in the trench between them.", photo: photos.cableTrench },
  { reading: "433 V", name: "Bus duct and panels", text: "Distribution transformers, LT panels and bus duct. White Hills has a 6,300 A outdoor run.", photo: photos.busDuct },
  { reading: "230 V", name: "Boards and lighting", text: "Cable trays, distribution boards, earthing, lights and sockets, as at Capgemini in Hinjewadi.", photo: photos.breakerBoard },
];

export function Descent() {
  return (
    <section className={s.descent}>
      <h2>Then we bring it down to 230&nbsp;volts</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step.reading}>
            <Image src={step.photo.src} alt={step.photo.alt} width={step.photo.width} height={step.photo.height} sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 25vw" />
            <p className={s.reading}>{step.reading}</p>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
