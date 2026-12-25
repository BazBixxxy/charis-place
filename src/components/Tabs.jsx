import { NavLink, matchPath, useLocation } from "react-router-dom";
import { Home, BookAudio } from "lucide-react";
import { FaFire } from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Home", to: "/", icon: Home },
  { label: "Articles", to: "/articles", icon: BookAudio },
  { label: "WarRoom", to: "/pray", icon: FaFire },
  { label: "Community", to: "/pray", icon: GoPeople },
  // { label: "Wishlists", to: "/properties/saved", icon: Heart },
  // { label: "Profile", to: "/profile", icon: User },
];

// Routes where the tab bar should not show.
const HIDDEN_ON = ["/properties/:id"];

export default function Tabs() {
  const { pathname } = useLocation();

  const isHidden =
    pathname !== "/properties/saved" &&
    HIDDEN_ON.some((pattern) => matchPath(pattern, pathname));

  if (isHidden) return null;

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50",
        "flex items-center justify-between",
        "border-t bg-background/95 backdrop-blur",
        "supports-[backdrop-filter]:bg-background/80",
        "px-2 pb-[env(safe-area-inset-bottom)]",
        "md:hidden"
      )}
    >
      {tabs.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/" || to === "/properties"}
          className={({ isActive }) =>
            cn(
              "flex flex-1 flex-col items-center justify-center gap-1",
              "py-2.5 text-[11px] font-medium transition-colors",
              isActive
                ? "text-bixxxy"
                : "text-muted-foreground hover:text-foreground"
            )
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={cn(
                  "flex h-7 w-9 items-center justify-center rounded-full transition-colors",
                  isActive && "bg-bixxxy/10"
                )}
              >
                <Icon
                  className="h-5 w-5"
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden="true"
                />
              </span>
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
