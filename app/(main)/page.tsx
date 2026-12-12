import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { TrackRecord } from "@/components/sections/track-record";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { getAllProjectsByLocale } from "@/lib/mdx";

export default async function Home() {
  const projectsByLocale = getAllProjectsByLocale();

  return (
    <div className="flex flex-col">
      <Hero />
      <Projects projectsByLocale={projectsByLocale} />
      <Skills />
      <TrackRecord />
      <About />
      <Contact />
    </div>
  );
}
