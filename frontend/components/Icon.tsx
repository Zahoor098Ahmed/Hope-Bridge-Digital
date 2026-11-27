import {
  Award, BookOpen, Building2, Calculator, ChartColumn, ClipboardList, Heart,
  Image, Layers, LayoutGrid, MessageCircle, MessagesSquare, Mic, Puzzle,
  Sprout, PawPrint, Bug, Mountain, Wind, Flame, TreeDeciduous,
  Wheat, Droplet, Scale, BrickWall, HeartPulse, Lightbulb,
  Rocket, Bone, Fish, Castle, Trees, Dog, Trophy,
  School, Shield, ShieldCheck, Sparkles, Star, TrendingUp, Users, Video,
} from "lucide-react";

const icons = {
  Award, BookOpen, Building2, Calculator, ChartColumn, ClipboardList, Heart,
  Image, Layers, LayoutGrid, MessageCircle, MessagesSquare, Mic, Puzzle,
  Sprout, PawPrint, Bug, Mountain, Wind, Flame, TreeDeciduous,
  Wheat, Droplet, Scale, BrickWall, HeartPulse, Lightbulb,
  Rocket, Bone, Fish, Castle, Trees, Dog, Trophy,
  School, Shield, ShieldCheck, Sparkles, Star, TrendingUp, Users, Video,
};

export type IconName = keyof typeof icons;

export function Icon({ name, size = 22, className }: { name: IconName; size?: number; className?: string }) {
  const Artwork = icons[name];
  return <Artwork aria-hidden="true" size={size} strokeWidth={1.75} className={className} />;
}
