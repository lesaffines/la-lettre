import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Journal } from "@/components/home/journal";
import { Maker } from "@/components/home/maker";
import { Principles } from "@/components/home/principles";
import { Seasons } from "@/components/home/seasons";
import { SelectionFeature } from "@/components/home/selection-feature";
import { ThreeAges } from "@/components/home/three-ages";
import { LaLettre } from "@/components/la-lettre";
import { Marquee } from "@/components/marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Principles />
      <SelectionFeature />
      <ThreeAges />
      <Maker />
      <Journal />
      <Seasons />
      <Faq />
      <LaLettre />
    </>
  );
}
