import { Construction, Landmark, Layers, MoveHorizontal, Route, TrafficCone, Trees, Waves, Wrench } from "lucide-react";
import type { Service } from "@/lib/content";

const map = {
  route: Route,
  trees: Trees,
  layers: Layers,
  "move-horizontal": MoveHorizontal,
  wrench: Wrench,
  waves: Waves,
  landmark: Landmark,
  "traffic-cone": TrafficCone,
  construction: Construction,
} as const;

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: Service["icon"]; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
