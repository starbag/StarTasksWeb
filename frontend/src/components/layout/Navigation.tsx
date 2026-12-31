import {Menu} from "@lucide/solid";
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
      <div class="hidden lg:flex lg:items-center lg:gap-6">
        {renderLinks()}
      </div>

      <details class="relative lg:hidden">
        <summary
          aria-label="Toggle navigation menu"
          class="list-none cursor-pointer select-none p-2 text-2xl"
        >
          <Menu size={24} />
        </summary>

        <div class="absolute right-0 top-full z-50 mt-2 flex min-w-48 flex-col gap-2 rounded-xl border border-gray-200 bg-white p-3 shadow-lg">
          {renderLinks()}
        </div>
      </details>
    </nav>
  );
}
