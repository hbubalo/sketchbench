import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Boards, Compare, Faq, Projects, Sketch, Uses } from "@/components/Sections";
import Closing from "@/components/Closing";
import HeroEntrance from "@/components/HeroEntrance";
import { SITE } from "@/lib/content";

// The page as screens (taste-skill layout-v4): hero, boards, compare, sketch, projects (dark band),
// uses, faq, then the close and footer as one last screen.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Boards />
        <Compare />
        <Sketch />
        <Projects />
        <Uses />
        <Faq />
      </main>
      <Closing />
      <HeroEntrance />
      {/* phone action bar: system.js shows it once the hero's button has scrolled away */}
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={SITE.mainHref}>{SITE.mainAction}</a>
      </nav>
    </>
  );
}
