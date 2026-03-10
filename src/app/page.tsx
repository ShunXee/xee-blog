import { Hero } from "@/components/home/hero";
import { HeroAside } from "@/components/home/hero-aside";
import { RecentPosts } from "@/components/home/recent-posts";
import { HomeBackground } from "@/components/home/home-background";


export default function Home() {
  return (
    <main className="pt-2 pb-16">
      <HomeBackground />
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <Hero />
        {/* <HeroAside /> */}
      </section>
      <RecentPosts />
    </main>
  );
}
