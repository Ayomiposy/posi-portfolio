import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ThemeProvider } from "#/context/themeProvider";
import Lenis from "lenis";
import appCss from "../styles.css?url";
import favicon from "../../favicon.png";
import { useEffect } from "react";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Ayomiposi | Frontend Developer — React & TypeScript ",
      },
      {
        name: "description",
        content:
          "Explore the portfolio of Ayomiposi, a Frontend Developer focused on React and TypeScript. View selected web projects, skills, and writing.",
      },
      {
        name: "twitter:title",
        content: "Ayomiposi | Frontend Developer — React & TypeScript",
      },
      {
        name: "twitter:description",
        content:
          "Explore frontend projects, skills, and writing by Ayomiposi, a React and TypeScript Developer.",
      },
      {
        property: "og:url",
        content: "https://posi-portfolio.vercel.app/",
      },
      {
        rel: "canonical",
        href: "https://posi-portfolio.vercel.app/",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: favicon,
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.5,
      smoothWheel: true,
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          {children}
          <TanStackDevtools
            config={{
              position: "bottom-right",
            }}
            plugins={[
              {
                name: "Tanstack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  );
}
