import { Bell } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface TopBarProps {
  title?: string;
  userImage?: string;
  className?: string;
}

export function TopBar({ title = "NutriLife", userImage, className }: TopBarProps) {
  return (
    <header className={cn(
      "fixed top-0 left-0 w-full z-50 flex justify-between items-center px-gutter py-4 glass shadow-[0px_4px_20px_rgba(0,0,0,0.05)]",
      className
    )}>
      <div className="flex items-center gap-3">
        {userImage ? (
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed-dim">
            <img src={userImage} alt="Profile" className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container font-bold">
            NL
          </div>
        )}
        <h1 className="font-display text-2xl font-bold text-primary">{title}</h1>
      </div>
      <button className="p-2 text-primary hover:bg-primary-container/10 rounded-full transition-colors active:scale-95 duration-200">
        <Bell size={24} />
      </button>
    </header>
  );
}
