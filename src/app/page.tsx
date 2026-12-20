import { SideIndex } from "@/components/SideIndex";
import {
  Achievements,
  counts,
  Education,
  Experience,
  Footer,
  Hero,
  OpenSource,
  Projects,
  Skills,
} from "@/components/sections";
import { Divider } from "@/components/ui";
import { sections } from "@/lib/data";
import { getContributions, getMergedPRs, getRepos } from "@/lib/github";

export default async function Home() {
  const [stats, contrib, repos] = await Promise.all([getMergedPRs(), getContributions(), getRepos()]);
  const c = counts(stats);

  return (
    <div className="overflow-x-clip">
      <main className="relative mx-auto max-w-[37rem]">
        <div aria-hidden className="rail pointer-events-none absolute inset-y-0 -left-px w-px" />
        <div aria-hidden className="rail pointer-events-none absolute inset-y-0 -right-px w-px" />
        <Hero c={c} />
        <Experience c={c} stats={stats} />
        <OpenSource stats={stats} contrib={contrib} />
        <Projects repos={repos} />
        <Achievements />
        <Skills />
        <Education />
        <Divider />
        <Footer />
      </main>
      <SideIndex sections={sections} />
    </div>
  );
}
