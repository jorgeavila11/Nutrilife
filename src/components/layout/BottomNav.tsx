import { Home, Utensils, BarChart2, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { useLanguage } from "../../contexts/LanguageContext";

export function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();

  const NAV_ITEMS = [
    { label: t("nav_home"), icon: Home, path: "/" },
    { label: t("nav_meals"), icon: Utensils, path: "/meals" },
    { label: t("nav_progress"), icon: BarChart2, path: "/progress" },
    { label: t("nav_profile"), icon: User, path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe glass shadow-[0px_-4px_20px_rgba(0,0,0,0.05)] rounded-t-xl">
      {NAV_ITEMS.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-200 px-4 py-2 rounded-xl active:scale-95",
              isActive ? "bg-primary-container/20 text-primary" : "text-on-surface-variant hover:text-primary"
            )}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} fillOpacity={0.1} />
            <span className="text-[10px] font-semibold mt-1 uppercase tracking-wider">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
