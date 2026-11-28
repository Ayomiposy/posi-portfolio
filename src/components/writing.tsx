const publication = [
  {
    title:
      "Building My First Vue Markdown Editor: What actually went wrong and what I learned",
    link: "https://my-first-vue-markdown-what-went-wrong.hashnode.dev/building-my-first-vue-markdown-editor-what-actually-went-wrong-and-what-i-learned?t=1768063578914",
    platform: "medium",
  },
  {
    title: "Learning Typescript as a JavaScript Developer",
    link: "https://medium.com/@Ayomiposi_ay/learning-typescript-as-a-javascript-developer-bce45c87beb2",
    platform: "medium",
  },
];

export const Publications = () => {
  return (
    <section id="writing" className="container scroll-mt-24 flex flex-col">
      <h2 className="font-chillax-medium text-primary sm:text-3xl lg:text-4xl mb-10">
        Writings
      </h2>
      <div className="flex-4 h-full">
        {publication.map((item) => (
          <a
            href={item.link}
            key={item.title}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex flex-col justify-between gap-4 border-t-[0.5px] border-t-amber-500/50 py-8 transition-all duration-300 ease-in-out hover:scale-[1.01] sm:flex-row sm:gap-10 sm:py-10">
              <div className="flex-1">
                <p className="text-sm">{item.platform}</p>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="break-words font-chillax-medium text-3xl/tight transition-all duration-300 ease-in-out hover:text-primary hover:scale-[1.03] sm:text-4xl/tight lg:text-5xl/normal">
                  {item.title}
                </h3>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
