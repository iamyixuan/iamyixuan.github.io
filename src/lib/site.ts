export type NavigationItem = {
  href: string;
  label: string;
  current: boolean;
};

const navigation = [
  { href: "/", label: "Home" },
  { href: "/research/", label: "Research & Work" },
  { href: "/publications/", label: "Publications" },
  { href: "/cv/", label: "CV" }
];

export function getNavigation(activePath: string): NavigationItem[] {
  return navigation.map((item) => ({ ...item, current: item.href === activePath }));
}
