import { FileText, MapPin, Scale, ShieldCheck, type LucideIcon } from "lucide-react";

import type { IconKey } from "@/config/content";

export const iconMap: Record<IconKey, LucideIcon> = {
  scale: Scale,
  pin: MapPin,
  file: FileText,
  shield: ShieldCheck,
};
