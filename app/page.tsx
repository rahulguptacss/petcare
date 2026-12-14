import type { ReactNode } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChoose from "@/components/sections/WhyChoose";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Faq from "@/components/sections/Faq";
import Packages from "@/components/sections/Packages";
import Locations from "@/components/sections/Locations";
import Reveal from "@/components/sections/Reveal";
import { pages, sections } from "@/components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  About: <About data={sections.about} />,
  Services: <Services data={sections.services} />,
  WhyChoose: <WhyChoose data={sections.whyChoose} />,
  Testimonials: <Testimonials data={sections.testimonials} />,
  Gallery: <Gallery data={sections.gallery} />,
  Faq: <Faq data={sections.faq} />,
  Packages: <Packages data={sections.packages} />,
  Locations: <Locations data={sections.locations} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <main className="flex-1">
      {pages.home.components.map((block, idx) => (
        <div key={block.key}>
          {idx === 0 ? (
            sectionMap[block.component]
          ) : (
            <Reveal>{sectionMap[block.component]}</Reveal>
          )}
        </div>
      ))}
    </main>
  );
}
