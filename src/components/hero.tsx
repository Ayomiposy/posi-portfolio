import { useEffect, useRef, useState, type CSSProperties } from "react";
import Posi2 from "../assests/josh2.jpeg";
import Posi3 from "../assests/josh3.jpeg";

export type HeroPanel = {
  title: string;
  text: string;
  /** Full-screen image URL. Leave out for the gradient panel. */
  image?: string | null;
};

type ScrollHeroProps = {
  panels?: HeroPanel[];
  ctaLabel?: string;
  onCtaClick?: () => void;
};

const DEFAULT_PANELS: HeroPanel[] = [
  {
    title: "Frontend Developer React & TypeScript",
    text: "I’m Ayomiposi, a frontend developer focused on building responsive, user-centred web applications with React and TypeScript.",
  },
  {
    title: "Web experiences with purpose.",
    text: "Building responsive digital platforms that help organisations communicate, connect, and make an impact.",
    image: Posi2,
  },
  {
    title: "From design to real products.",
    text: "Turning ideas and UI designs into polished, accessible, and interactive web experiences.",
  },
  {
    title: "Code that solves real problems.",
    text: "Developing functional applications with React, TypeScript, API integration, and thoughtful user experiences.",
    image: Posi3,
  },
];

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export default function Hero({
  panels = DEFAULT_PANELS,
  ctaLabel = "View my work",
  onCtaClick,
}: ScrollHeroProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
  }, []);

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString());
    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      setProgress(total > 0 ? clamp(-rect.top / total) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const n = panels.length;
  const t = progress * (n - 1); // 0 to n-1
  const active = Math.round(t);
  // Hold on each panel, then move to the next one smoothly
  const base = Math.floor(t);
  const x = clamp((t - base - 0.2) / 0.6);
  const te = base + x * x * (3 - 2 * x);

  return (
    <section
      ref={wrapRef}
      className="relative bg-background"
      style={{ height: `${n * 100}svh` } as CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-x-0 top-20 z-50 sm:top-32">
          <div className="container pointer-events-auto mx-auto flex items-center justify-between font-chillax-medium text-foreground">
            <div className="flex gap-4 items-center">
              <div className="flex size-2 items-center justify-center rounded-full bg-emerald-500/30 shadow-2xl">
                <div className="size-1.5 rounded-full bg-emerald-400" />
              </div>
              <p>Available For Work</p>
            </div>
            <div className="flex flex-col gap-1 text-right text-sm opacity-80">
              <p>{date}</p>
              <p>{time}</p>
            </div>
          </div>
        </div>
        {panels.map((p, i) => {
          const d = te - i; // negative = arriving, 0 = showing, positive = leaving
          const arriving = clamp(-d); // 1 to 0 while this panel comes in
          const leaving = clamp(d); // 0 to 1 while this panel goes out
          const onImage = Boolean(p.image);
          const mediaStyle: CSSProperties = {
            transform: `scale(${1 + arriving * 0.12 + leaving * 0.08})`,
            filter:
              arriving > 0 || leaving > 0
                ? `blur(${(arriving + leaving) * 10}px)`
                : "none",
          };
          const textOpacity = d < 0 ? clamp((d + 0.5) * 2) : clamp(1 - d * 2.5);

          return (
            <div
              key={i}
              className="absolute inset-0 flex items-end will-change-[opacity]"
              style={{
                zIndex: i + 1,
                opacity: d < 0 ? clamp(1 + d) : 1, // new panel fades in on top of the old one
                visibility: d <= -1 || d >= 1 ? "hidden" : "visible",
              }}
            >
              {p.image ? (
                <div
                  className="absolute inset-0 bg-cover bg-center will-change-transform motion-reduce:!transform-none motion-reduce:!filter-none"
                  style={{
                    ...mediaStyle,
                    backgroundImage: `url("${p.image}")`,
                  }}
                />
              ) : (
                <div
                  className="absolute inset-0 animate-hero-drift bg-[radial-gradient(60%_60%_at_20%_20%,var(--color-primary)_0%,transparent_70%),radial-gradient(50%_50%_at_85%_85%,#7c2d12_0%,transparent_70%),linear-gradient(135deg,var(--color-primary)_0%,var(--color-background)_85%)] bg-[length:140%_140%,140%_140%,100%_100%] will-change-transform motion-reduce:animate-none motion-reduce:!transform-none motion-reduce:!filter-none"
                  style={mediaStyle}
                />
              )}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${
                  onImage
                    ? "from-stone-950/85 via-stone-950/25"
                    : "from-background/85 via-background/20"
                } to-transparent`}
              />

              <div className="container relative flex flex-col">
                <div
                  className={`relative max-w-[880px] pb-[clamp(64px,12vh,120px)] motion-reduce:!transform-none ${
                    onImage ? "text-stone-100" : "text-foreground"
                  }`}
                  style={{
                    opacity: textOpacity,
                    transform: `translateY(${Math.abs(d) * 16}px)`,
                  }}
                >
                  <span className="mb-4 inline-block text-[13px] font-semibold tracking-[0.14em] text-primary">
                    0{i + 1} / 0{n}
                  </span>
                  <h1 className="mb-4 break-words font-chillax-medium text-[clamp(2.5rem,10vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
                    {p.title}
                  </h1>
                  <p className="mb-7 max-w-[480px] text-[clamp(15px,1.6vw,18px)] leading-[1.55] opacity-85">
                    {p.text}
                  </p>
                  {i === 0 && onCtaClick && (
                    <button
                      className={`cursor-pointer rounded-full px-7 py-3.5 text-[15px] font-semibold transition-transform hover:-translate-y-0.5 ${
                        onImage
                          ? "bg-stone-100 text-stone-900"
                          : "bg-foreground text-background"
                      }`}
                      onClick={onCtaClick}
                    >
                      {ctaLabel}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div
          className="absolute right-[clamp(16px,3vw,40px)] top-1/2 z-50 flex -translate-y-1/2 flex-col gap-2.5 rounded-full bg-stone-900/35 px-1.5 py-2.5 backdrop-blur-md"
          aria-hidden="true"
        >
          {panels.map((_, i) => (
            <span
              key={i}
              className={`size-2 rounded-full transition-all ${
                i === active
                  ? "scale-125 bg-primary opacity-100"
                  : "bg-stone-200 opacity-45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
