import { HeroCinematic } from "@/components/home/HeroCinematic";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { StatsSection } from "@/components/home/StatsSection";
import { ProjectsGallery } from "@/components/home/ProjectsGallery";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { ReferralTeaser } from "@/components/home/ReferralTeaser";
import { BlogPreview } from "@/components/home/BlogPreview";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <ServicesGrid />
      <StatsSection />
      <ProjectsGallery />
      <ProcessPreview />
      <TestimonialsCarousel />
      <ReferralTeaser />
      <BlogPreview />
      <FinalCta />
    </>
  );
}
