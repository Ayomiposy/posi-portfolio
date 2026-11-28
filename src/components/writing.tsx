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
          <a href={item.link} key={item.title} target="_blank">
            <div className="flex flex-col lg:flex-row justify-between gap-10 py-10 border-t-amber-500/50 border-t-[0.5px] hover:scale-101 cursor-pointer transition-all duration-300 ease-in-out">
              <div className="flex-1">
                <p className="text-sm">{item.platform}</p>
              </div>

              <div className="w-fit flex-3">
                <h3 className="text-4xl/tight lg:text-5xl/normal hover:text-primary hover:scale-103 font-chillax-medium transition-all duration-300 ease-in-out">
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
