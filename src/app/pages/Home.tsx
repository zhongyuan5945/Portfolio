import { HomeHero } from '../components/HomeHero';
import { ProjectSections } from '../components/ProjectSections';

export function Home() {
  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <HomeHero />
      <section className="editorial-work px-6 sm:px-8 md:px-12 pt-8 md:pt-12 pb-16 md:pb-20">
        <div className="max-w-[1600px] mx-auto">
          <ProjectSections />
        </div>
      </section>
    </div>
  );
}
