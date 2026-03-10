import { RecentPosts } from "@/components/home/recent-posts";
import { HomeBackground } from "@/components/home/home-background";
import { HeroScrollStage } from "@/components/home/hero-scroll-stage";


export default function Home() {
  return (
    <main className="pt-2 pb-16">
      <HomeBackground />
      <HeroScrollStage />
      <RecentPosts />
    </main>
  );
}
