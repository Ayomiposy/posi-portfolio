import whiteLogo from "../assests/posi Logo white.png";
import blackLogo from "../assests/posi Logo black.png";
import { useTheme } from "#/context/themeProvider";
import { ModeToggle } from "./themeModeToggle";

export const DesktopNavigation = () => {
  const { resolvedTheme } = useTheme();
  const navItems = [
    {
      name: "Work",
      id: "Work",
    },
    {
      name: "About",
      id: "#about",
    },
    {
      name: "Writing",
      id: "#writing",
    },
    {
      name: "Contact",
      id: "#conact",
    },
  ];
  return (
    <section className="w-full border-b border-foreground/10 bg-background/90 p-4 text-foreground backdrop-blur-sm transition-colors duration-300">
      <div className="container flex justify-between items-center">
        {/* logo */}

        <img
          src={resolvedTheme === "dark" ? whiteLogo : blackLogo}
          alt="Ayomiposi logo"
          className="h-5 w-30"
        />

        {/* menu Items */}

        <nav>
          <ul className="flex gap-6">
            {navItems.map((item) => (
              <li className="text-lg font-chillax-medium" key={item.id}>
                <a href={item.id}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* theme */}
        <div>
          <ModeToggle />
        </div>
      </div>
    </section>
  );
};
