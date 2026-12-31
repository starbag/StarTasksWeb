type NavigationLinkProps = {
  routeName: string;
  displayName: string;
  class?: string;
};

function convertRouteToPath(routeName: string): string {
  return `/${routeName.trim().toLowerCase().replace(/\s+/g, "-")}`;
}

export default function NavigationLink(props: NavigationLinkProps) {
  return (
    <a
      href={convertRouteToPath(props.routeName)}
      class={props.class}
    >
      {props.displayName}
    </a>
  );
}
