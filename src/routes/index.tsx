import { createFileRoute } from "@tanstack/react-router";
import { DesktopNavigation } from "#/components/desktopNav";
import Hero from "#/components/hero";
import Project from "#/components/projects";
import { Publications } from "#/components/writing";
import { About } from "#/components/about";
import { Contact } from "#/components/contact";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <section className="">
      <header className="sticky top-0 z-50 border-white/10">
        <DesktopNavigation />
      </header>
      <main>
        <section>
          <Hero />
          <Project />
          <About />
          <Publications />
          <Contact />
        </section>
      </main>
    </section>
  );
}
