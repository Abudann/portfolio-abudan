import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { TrackRecord } from "@/components/sections/track-record";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { getAllProjects } from "@/lib/mdx";

export default async function Home() {
  const projects = getAllProjects();

  return (
    <div className="flex flex-col">
      <Hero />
      <Projects projects={projects} />
      <Skills />
      <TrackRecord />
      <About />
      <Contact />
    </div>
  );
}
