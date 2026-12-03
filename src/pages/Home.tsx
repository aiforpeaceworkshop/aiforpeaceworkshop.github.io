import { Program } from "@/components/Program";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { CallForPresentations } from "@/components/CallForPresentations";
import { AcceptedTalks } from "@/components/AcceptedTalks";
import { Speakers } from "@/components/Speakers";
import { Organizers } from "@/components/Organizers";
import { FirstEditionTeaser } from "@/components/FirstEditionTeaser";

export default function Home() {
  return (
    <>
      <Hero />
      <Program />
      <About />
      <CallForPresentations />
      <Speakers />
      <AcceptedTalks />
      <Organizers />
      <FirstEditionTeaser />
    </>
  );
}
