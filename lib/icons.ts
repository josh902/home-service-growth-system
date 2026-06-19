import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  Flame,
  Hammer,
  PhoneCall,
  Search,
  ShieldCheck,
  ShowerHead,
  Star,
  ThumbsUp,
  Wrench,
  type LucideProps,
} from "lucide-react";

type IconComponent = React.ComponentType<LucideProps>;

/**
 * Maps the string `icon` names referenced in config (e.g. ServiceEntry.icon) to
 * their Lucide components. Config stays plain-string and serializable; a clone
 * only needs to add its own icon names here.
 */
export const iconMap: Record<string, IconComponent> = {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Droplets,
  Flame,
  Hammer,
  PhoneCall,
  Search,
  ShieldCheck,
  ShowerHead,
  Star,
  ThumbsUp,
  Wrench,
};

export function getIcon(name: string): IconComponent {
  return iconMap[name] ?? CheckCircle2;
}
