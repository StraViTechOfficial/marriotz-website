import { Approvals } from "@/components/home/Approvals";
import { Descent } from "@/components/home/Descent";
import { Enquiry } from "@/components/home/Enquiry";
import { Firm } from "@/components/home/Firm";
import { Journey } from "@/components/home/Journey";
import { Opening } from "@/components/home/Opening";
import { Projects } from "@/components/home/Projects";
import { Word } from "@/components/home/Word";

export default function Home() {
  return (
    <main>
      <Opening />
      <Journey />
      <Descent />
      <Projects />
      <Approvals />
      <Word />
      <Firm />
      <Enquiry />
    </main>
  );
}
