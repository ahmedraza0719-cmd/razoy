import { HeroSection } from "@/components/HeroSection";
import { Layout } from "@/components/Layout";
import { LookbookSection } from "@/components/LookbookSection";
import { StorySection } from "@/components/StorySection";
import { WaitlistSection } from "@/components/WaitlistSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <LookbookSection />
      <StorySection />
      <WaitlistSection />
    </Layout>
  );
}
