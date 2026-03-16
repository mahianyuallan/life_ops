import {
  Activity,
  Briefcase,
  Cog,
  Dumbbell,
  GraduationCap,
  LayoutDashboard,
  PiggyBank,
  Radar,
  Settings,
  Shield,
  Users,
} from "lucide-react";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/job-tracker", label: "Job Tracker", icon: Briefcase },
  { href: "/opportunity-scanner", label: "Opportunity Scanner", icon: Radar },
  { href: "/finance", label: "Finance", icon: PiggyBank },
  { href: "/knowledge", label: "Knowledge", icon: Activity },
  { href: "/learning-copilot", label: "Learning Copilot", icon: GraduationCap },
  { href: "/social", label: "Social / Relationships", icon: Users },
  { href: "/gym", label: "Gym", icon: Dumbbell },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const appIdentity = {
  title: "LifeOps",
  subtitle: "Personal Operating System",
  icon: Cog,
};
