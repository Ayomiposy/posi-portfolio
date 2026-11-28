"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import projectOne from "../../images/project-1.png";
import projectTwo from "../../images/project-2.png";
import projectThree from "../../images/project-3.png";
import projectFour from "../../images/project-4.png";

export type ProjectLink = {
  label: string;
  href: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
  /** Tools and technologies used, shown as a list in the detail card */
  stack: string[];
  /** The first link is the main button. The rest sit beside it. */
  links: ProjectLink[];
};
export type GalleryTab = { id: string; label: string; images: GalleryImage[] };

type ProjectInput = Omit<GalleryImage, "src" | "alt"> & { src?: string };

const projectImages = [projectOne, projectTwo, projectThree, projectFour];

const make = (items: ProjectInput[]): GalleryImage[] =>
  items.map((p, i) => ({
    ...p,
    src: p.src ?? projectImages[i],
    alt: p.title,
  }));

const DEFAULT_TABS: GalleryTab[] = [
  {
    id: "projects",
    label: "Project",
    images: make([
      {
        title: "Brand Mason",
        description: `Implemented a responsive corporate website from
designs supplied by a UI/UX designer, translating the approved visual
direction into an interactive frontend experience. 
Collaborated with the UI/UX designer to understand the designs and page
flow, built reusable layouts and responsive navigation, implemented
interactive service sections, image galleries and leadership profiles, integrated a server-side contact form using Resend and added SEO and
social-sharing metadata.`,
        stack: [
          "React",
          "TypeScript",
          "TanStack Start",
          "TanStack Router",
          "Tailwind CSS",
          "Resend",
        ],
        links: [
          { label: "Visit now", href: "https://brand-mason.vercel.app" },
          { label: "GitHub", href: "https://github.com/Ayomiposy/BrandMason" },
        ],
      },
      {
        title: "Codix Bio",
        description: `Built the frontend for a charity foundation website in
collaboration with a designer, contributing design direction and
implementing an engaging responsive experience.  Worked
with a designer on the visual direction and website flow, implemented
responsive pages and interactive sections, added motion and image
transitions with Framer Motion, built a multi-step form and integrated
serverless email workflows with Resend and supported email delivery with
PDF attachment functionality.`,
        stack: [
          "React",
          "JavaScript",
          "React Router",
          "TailwindCSS",
          "Framer Motion",
          "Resend",
        ],
        links: [
          { label: "Visit now", href: "https://codix-charity-six.vercel.app" },
          {
            label: "GitHub",
            href: "https://github.com/Ayomiposy/codixCharity",
          },
        ],
      },
      {
        title: "TEC",
        description: `Designed and developed a responsive website for an inclusive
education organisation. Used visual references from Behance to shape the
visual direction, then translated those ideas into a functional website.
`,
        stack: ["React", "TanStack Start", "Resend", "Tailwind CSS"],
        links: [
          { label: "Visit now", href: "https://theenabledchild.vercel.app" },
          {
            label: "GitHub",
            href: "https://github.com/Ayomiposy/theenabledchild",
          },
        ],
      },
      {
        title: "DevFriendly",
        description: `A developer
portfolio and blog application built as a capstone project, focused on
reusable frontend architecture, routing and content presentation.`,
        stack: ["React", "Node.js", "PostgreSQL"],
        links: [
          {
            label: "Visit now",
            href: "https://dev-friendly-frontend.vercel.app",
          },
          {
            label: "GitHub",
            href: "https://github.com/Ayomiposy/DevFriendly-frontend",
          },
        ],
      },
    ]),
  },
];

type Selected = { img: GalleryImage; eyebrow: string };

// Tab row: images enter one after another, and leave in reverse order
const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
  exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 48, scale: 0.94, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 220, damping: 26 },
  },
  exit: {
    opacity: 0,
    y: -32,
    scale: 0.96,
    filter: "blur(8px)",
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const fly = { type: "spring", stiffness: 260, damping: 32 } as const;

const isExternal = (href: string) => /^https?:\/\//.test(href);

export default function Project({
  tabs = DEFAULT_TABS,
}: {
  tabs?: GalleryTab[];
}) {
  const [sel, setSel] = useState<Selected | null>(null);
  const active = tabs[0];
  const close = () => setSel(null);

  // Esc closes the panel and the page behind stops scrolling
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [sel]);

  return (
    <section
      id="work"
      className="container scroll-mt-24 grid min-h-screen grid-rows-[auto_1fr] gap-8 bg-background pb-[clamp(32px,8vh,56px)] text-foreground"
    >
      <h2 className="pt-12 font-chillax-medium sm:text-3xl lg:pt-30 lg:text-4xl text-primary">
        My Projects
      </h2>

      <div className="flex min-h-0 min-w-0 items-start justify-center lg:items-center">
        <AnimatePresence mode="wait">
          <motion.ul
            key={active.id}
            className="m-0 grid w-full min-w-0 list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[clamp(8px,1.2vw,14px)]"
            variants={list}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {active.images.map((img, i) => (
              <motion.li
                key={img.src}
                className="aspect-3/2 w-full bg-warm"
                variants={item}
              >
                {sel?.img.src !== img.src && (
                  <motion.button
                    type="button"
                    layoutId={`card-${img.src}`}
                    transition={fly}
                    className="group block size-full cursor-pointer overflow-hidden border-0 bg-transparent p-0"
                    aria-label={`Open ${img.title}`}
                    onClick={() =>
                      setSel({
                        img,
                        eyebrow: `${active.label} · ${String(i + 1).padStart(2, "0")}`,
                      })
                    }
                  >
                    <img
                      className="block size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                      src={img.src}
                      alt={img.alt}
                      draggable={false}
                    />
                  </motion.button>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {/* <div
        className="flex justify-center gap-1"
        role="tablist"
        aria-label="Gallery categories"
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={selected}
              className="relative cursor-pointer border-0 bg-transparent px-3 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors"
              onClick={() => setActiveId(tab.id)}
            >
              {selected && (
                <motion.span
                  layoutId="tg-pill"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span
                className={`relative z-10 ${
                  selected
                    ? "text-background"
                    : "text-stone-500 hover:text-foreground"
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div> */}

      <AnimatePresence>
        {sel && (
          // The overlay scrolls on small screens. The card itself does not clip,
          // so the image can still fly in from the list.
          <motion.div
            className="fixed inset-0 z-100 overflow-y-auto overscroll-contain"
            onClick={close}
          >
            <motion.div
              className="fixed inset-0 bg-[rgba(19,18,21,0.9)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
            <div className="relative flex min-h-full items-center justify-center p-[clamp(12px,4vw,40px)]">
              <div
                className="relative flex w-full max-w-230 flex-col border border-foreground/10 bg-background text-foreground shadow-2xl"
                role="dialog"
                aria-modal="true"
                aria-label={sel.img.title}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  layoutId={`card-${sel.img.src}`}
                  transition={fly}
                  className="h-[clamp(12rem,55vw,25rem)] w-full flex-none overflow-hidden"
                >
                  <img
                    className="block size-full object-cover"
                    src={sel.img.src}
                    alt={sel.img.alt}
                  />
                </motion.div>

                <motion.div
                  className="flex min-w-0 flex-1 flex-col p-8 max-sm:p-5"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    transition: { delay: 0.2, duration: 0.35 },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500">
                    {sel.eyebrow}
                  </span>
                  <h2 className="mb-4 mt-3.5 text-[22px] font-bold tracking-[-0.01em] text-foreground">
                    {sel.img.title}
                  </h2>

                  <p className="mb-6 w-full text-sm leading-relaxed text-foreground/80">
                    {sel.img.description}
                  </p>

                  <span className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500">
                    Stack
                  </span>
                  <ul className="m-0 flex list-none flex-wrap gap-2 border-t border-foreground/15 p-0 pt-4">
                    {sel.img.stack.map((tool) => (
                      <li
                        key={tool}
                        className="border border-foreground/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-foreground"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <button
                      type="button"
                      className="cursor-pointer border-0 bg-transparent py-3 font-mono text-xs font-bold uppercase tracking-[0.08em] text-foreground hover:text-primary"
                      onClick={close}
                      autoFocus
                    >
                      Close
                    </button>
                    {sel.img.links.map((link, i) => {
                      const external = isExternal(link.href);
                      return (
                        <a
                          key={link.label + link.href}
                          href={link.href}
                          {...(external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          className={
                            i === 0
                              ? "bg-foreground px-4.5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                              : "border border-foreground/25 px-4.5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-foreground"
                          }
                        >
                          {link.label}
                          {external ? " ↗" : ""}
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
