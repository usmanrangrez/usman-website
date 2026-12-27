import { PORTFOLIO } from "@/data/portfolio";
import { getGithubContributions } from "@/lib/github";
import { PortfolioShell } from "@/components/PortfolioShell";
import { HalftoneHero } from "@/components/HalftoneHero";
import { ProjectsExperience } from "@/components/ProjectsExperience";
import { SkillsAndGithub } from "@/components/SkillsAndGithub";
import { AskAiSection } from "@/components/AskAiSection";
import { ContactFooter } from "@/components/ContactFooter";

export default async function HomePage() {
  const github = await getGithubContributions(PORTFOLIO.person.githubUsername);

  return (
    <PortfolioShell>
      <main>
        <HalftoneHero />
        <ProjectsExperience />
        <SkillsAndGithub github={github} />
        <AskAiSection />
      </main>
      <ContactFooter />
    </PortfolioShell>
  );
}
