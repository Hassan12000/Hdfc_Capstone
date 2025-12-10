import { Shield } from "lucide-react";

interface HeaderProps {
  activeTab: "admin" | "inbox";
  onTabChange: (tab: "admin" | "inbox") => void;
}

const Header = ({ activeTab, onTabChange }: HeaderProps) => {
  return (
    <header className="bg-primary text-primary-foreground h-14 flex items-center justify-between px-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Shield className="w-6 h-6" />
        <h1 className="text-lg font-semibold tracking-tight">
          HDFC — Trusted Notifications
        </h1>
        <span className="text-xs bg-accent/20 px-2 py-0.5 rounded-full font-medium">
          Capstone
        </span>
      </div>

      <nav className="flex items-center gap-1"></nav>
    </header>
  );
};

export default Header;
