"use client";

import { Deck, type DeckSlide } from "@/components/Deck";
import { TitleScreen } from "@/components/slides/TitleScreen";
import { WhoWeAre } from "@/components/slides/WhoWeAre";
import { OurServices } from "@/components/slides/OurServices";
import { WhatWeHeard } from "@/components/slides/WhatWeHeard";
import { Differentiators } from "@/components/slides/Differentiators";
import { Roadmap } from "@/components/slides/Roadmap";
import { CaseStudies } from "@/components/slides/CaseStudies";
import { ThankYou } from "@/components/slides/ThankYou";

const slides: DeckSlide[] = [
  {
    id: "title",
    label: "Intro",
    render: (active) => <TitleScreen active={active} />,
  },
  {
    id: "who-we-are",
    label: "Who We Are",
    render: (active) => <WhoWeAre active={active} />,
  },
  {
    id: "our-services",
    label: "Our Services",
    render: (active) => <OurServices active={active} />,
  },
  {
    id: "about-axxonsolution",
    label: "About Axxon",
    render: (active) => <WhatWeHeard active={active} />,
  },
  {
    id: "differentiators",
    label: "Why Orbis",
    render: (active) => <Differentiators active={active} />,
  },
  {
    id: "roadmap",
    label: "Roadmap",
    render: (active) => <Roadmap active={active} />,
  },
  {
    id: "case-studies",
    label: "Case Studies",
    render: (active) => <CaseStudies active={active} />,
  },
  {
    id: "thank-you",
    label: "Thank You",
    render: (active) => <ThankYou active={active} />,
  },
];

export default function Home() {
  return <Deck slides={slides} />;
}
