import { CourseGridSection, HeroSection } from "@/components/home/HomeSections";
import { PublicLayout } from "@/components/layout/PublicLayout";

export default function HomePage() {
  return (
    <PublicLayout activeLink={undefined}>
      <main>
        <HeroSection />
        <CourseGridSection />
      </main>
    </PublicLayout>
  );
}
