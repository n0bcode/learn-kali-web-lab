import {
  Database,
  Code,
  Terminal,
  Folder,
  Globe,
  ShieldAlert,
  Key,
  FileKey,
  Unlock,
  Upload,
  Package,
  Bug,
  Search,
  Flame,
  Wifi,
  Rocket,
  Radio,
  FileText,
  Zap,
  Laptop,
  Monitor,
  Repeat,
  Server,
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export const IconMapper = ({
  name,
  size = 24,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) => {
  const icons: Record<string, LucideIcon> = {
    Database,
    Code,
    Terminal,
    Folder,
    Globe,
    ShieldAlert,
    Key,
    FileKey,
    Unlock,
    Upload,
    Package,
    Bug,
    Search,
    Flame,
    Wifi,
    Rocket,
    Radio,
    FileText,
    Zap,
    Laptop,
    Monitor,
    Repeat,
    Server,
  };
  const Icon = icons[name] || Bug;
  return <Icon size={size} className={className} />;
};
