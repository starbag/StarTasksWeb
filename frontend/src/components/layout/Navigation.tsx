
import { Menu } from "@lucide/solid";
import NavigationLink from "./NavigationLink";

const navigationItems = [
  { routeName: "", displayName: "Home" },
  { routeName: "Dashboard", displayName: "Dashboard" },
  { routeName: "My Tasks", displayName: "Tasks" },
  { routeName: "Calendar", displayName: "Calendar" },
  { routeName: "Analytics", displayName: "Analytics" },
  { routeName: "Settings", displayName: "Settings" },
];

type NavigationProps = {
  navClass?: string;
  linkClass?: string;
};

export default function Navigation(props: NavigationProps) {
  const renderLinks = () =>
    navigationItems.map((item) => (
      <NavigationLink
        {...item}
        class={props.linkClass}
      />
    ));

  return (
    <nav class={props.navClass}>
      {/* Desktop */}
      <div class="hidden lg:flex lg:items-center lg:gap-6">
        {renderLinks()}
      </div>

      {/* Mobile */}
      <details class="relative lg:hidden">
        <summary
          aria-label="Toggle navigation menu"
          class="list-none cursor-pointer select-none rounded-lg p-2 text-foreground hover:bg-surface-raised"
        >
          <Menu size={24} />
        </summary>

        <div class="absolute right-0 top-full z-50 mt-2 flex min-w-48 flex-col gap-2 rounded-xl border border-border bg-surface p-3 text-foreground shadow-lg">
          {renderLinks()}
        </div>
      </details>
    </nav>
  );
}
