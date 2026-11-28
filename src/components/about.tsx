const stack = [
  {
    id: "01",
    title: "CORE",
    stack: "JavaScript • TypeScript • CSS • HTML5",
  },
  {
    id: "02",
    title: "DEVELOPMENT",
    stack: "TanStack Start • React • React Router • Tailwind CSS",
  },
  {
    id: "03",
    title: "DATA & STATE",
    stack: "TanStack Query • Context API",
  },
  {
    id: "04",
    title: "TOOLS",
    stack: "Git • shadcn • Figma",
  },
  {
    id: "05",
    title: "AI-ASSISTANT",
    stack: "Claude • Codex/ChatGPT • GitHub Copilot • Antigravity",
  },
];

export const About = () => {
  return (
    <section id="about" className="container scroll-mt-24 flex flex-col">
      <h2 className="font-chillax-medium text-primary sm:text-3xl lg:text-4xl flex-1">
        About
      </h2>
      {/* <div></div> */}
      <div className="flex flex-col gap-10 pb-20 pt-10 sm:gap-15 sm:pb-30">
        <div className="items-start max-w-6xl">
          <p className="text-[clamp(2rem,7vw,3.75rem)] leading-tight font-chillax-regular">
            I turn ideas into responsive experiences that feel
            <span className="text-primary font-chillax-medium">
              {" "}
              clear, thoughtful, and easy to use.
            </span>
          </p>
        </div>
        <div className="max-w-3xl self-end flex flex-col gap-10 lg:flex-row">
          <p className="text-justify">
            I’m Ayomiposi, a Frontend Developer focused on React and TypeScript.
            I enjoy turning designs and ideas into functional web experiences,
            building reusable components, connecting APIs, and making sure the
            interface works well across screen sizes.
          </p>
          <p className="text-justify">
            I care about the details that make an application feel complete—from
            clear feedback and useful interactions to how the page performs. I
            like learning by building, working through problems with my team,
            and sharing what I learn along the way.
          </p>
        </div>
      </div>
      <div className="mb-20 flex h-full flex-col gap-8 border-y border-amber-500/50 sm:gap-10 lg:flex-row">
        <div className="flex-1">
          <h3 className="pt-8 font-chillax-medium text-2xl text-primary sm:pt-10 sm:text-3xl">
            Capabilities
          </h3>
        </div>
        <div className="flex2">
          {stack.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-t-[0.5px] border-t-amber-500/50 py-4 transition-all duration-300 ease-in-out sm:grid-cols-[4rem_1.3fr_2fr] sm:gap-6 lg:gap-10"
            >
              <p className="min-w-0 text-sm font-chillax-medium text-primary">
                {item.id}
              </p>
              <p className="min-w-0 font-chillax-medium">{item.title}</p>
              <p className="col-start-2 min-w-0 text-sm font-chillax-medium sm:col-start-auto">
                {item.stack}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
