import { MessagesCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { RollingText } from "./ui/rollingText";

const socials = [
  {
    id: "01",
    link: "https://www.linkedin.com/in/ayomiposiay/",
    name: "LINKEDIN",
  },
  {
    id: "02",
    link: "https://www.instagram.com/ayomiposi_ay/",
    name: "INSTAGRAM",
  },
  {
    id: "03",
    link: "https://x.com/Ayomiposi_ay",
    name: "TWITTER",
  },
  {
    id: "01",
    link: "",
    name: "GITHUB",
  },
];

export const Contact = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => setTime(new Date().toLocaleTimeString());
    updateTime();

    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <section
      id="contact"
      className="container scroll-mt-24 flex flex-col border-t border-amber-500/50 pt-20"
    >
      <h2 className="font-chillax-medium text-primary sm:text-3xl lg:text-4xl flex-1">
        Contact
      </h2>
      <div className="flex flex-col gap-10 border-b border-amber-500/50 pb-24 pt-10 sm:gap-15 sm:pb-40">
        <div className="items-start max-w-6xl">
          <p className="text-[clamp(2.25rem,8vw,4.5rem)] leading-tight font-chillax-semibold">
            Have a very solid and thoughtful product you want to build?
            <span className="text-primary font-chillax-medium">
              {" "}
              Let's Talk
            </span>
          </p>
        </div>
        <div className="max-w-3xl self-end flex flex-col gap-10 lg:flex-row">
          <a href="https://wa.link/yke1h7" target="_blank">
            <button className="bg-button py-3 px-8 font-chillax-semibold flex gap-2 hover:bg-primary transitiion-all duration-300 ease-in cursor-pointer hover:text-white">
              start a conversation
              <MessagesCircle />
            </button>
          </a>
        </div>
      </div>
      {/* Footer */}
      <div className="flex flex-col justify-between gap-4 pt-8 pb-2 sm:flex-row sm:gap-2 sm:pt-10">
        <div className="flex gap-5 text-xl font-bold text-primary sm:text-2xl">
          <p>LAGOS</p>
          <p>{time}</p>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-2 font-medium sm:gap-4 sm:text-xl">
          {socials.map((social) => (
            <a href={social.link} key={social.name} target="_blank" rel="noopener noreferrer">
              <RollingText className="hover:text-primary">
                {social.name}
              </RollingText>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
