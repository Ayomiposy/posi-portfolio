import { createFileRoute } from "@tanstack/react-router";
import { DesktopNavigation } from "#/components/desktopNav";
import Hero from "#/components/hero";
import Project from "#/components/projects";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <section>
      <header className="sticky inset-0 z-50 border-white/10">
        <DesktopNavigation />
      </header>
      <main>
        <section>
          <Hero />
          <Project />
        </section>
      </main>
    </section>
  );
}
