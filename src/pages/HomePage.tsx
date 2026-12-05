import { PageTransition } from '../components/layout/PageTransition';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { ClosingSection } from '../components/sections/ClosingSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { StorySection } from '../components/sections/StorySection';
import { TeamSection } from '../components/sections/TeamSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Team Synapz — Collective Digital Portfolio',
    'Built to Think. Driven to Create. Designed to Disrupt. Official digital portfolio of Team Synapz—hackathon victories, engineering projects, and individual builders.'
  );

  return (
    <PageTransition>
      <main>
        <HeroSection />
        <StorySection />
        <AchievementsSection />
        <ProjectsSection />
        <TeamSection />
        <ClosingSection />
      </main>
    </PageTransition>
  );
}
