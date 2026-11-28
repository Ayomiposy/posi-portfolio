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
      <div className="flex flex-col flex-4 pb-30 pt-10 gap-15">
        <div className="items-start max-w-6xl">
          <p className="lg:text-6xl/tight text-5xl/tight font-chillax-regular">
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
      <div className="flex-4 h-full flex flex-col lg:flex-row gap-10 border-t border-b mb-20 border-amber-500/50">
        <div className="flex-1">
          <h3 className="font-chillax-medium text-3xl pt-10 text-primary">
            Capabilities
          </h3>
        </div>
        <div className="flex2">
          {stack.map((item) => (
            <div className="grid grid-cols-[4rem_1.3fr_2fr] gap-10 py-4 items-center border-t-amber-500/50 border-t-[0.5px] hover:scale-101 cursor-pointer transition-all duration-300 ease-in-out">
              <p className="min-w-0 text-sm font-chillax-medium text-primary">
                {item.id}
              </p>
              <p className="min-w-0 font-chillax-medium">{item.title}</p>
              <p className="text-sm min-w-0 font-chillax-medium ">
                {item.stack}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
