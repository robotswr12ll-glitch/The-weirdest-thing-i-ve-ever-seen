import {
  Globe, Search, Code, Pen, Brain, Image, Briefcase, Heart,
  GitBranch, Building2, GraduationCap, Microscope, Laptop, Rocket, BarChart3,
  FlaskConical, Palette, Languages, CheckSquare, Drama, Crown, Gem, Shield,
  Zap, Bot, X, Menu as MenuIcon, ChevronDown, Filter, Command, ArrowRight,
  CheckCircle2, CircleDot, Circle, ChevronRight, ExternalLink
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number; style?: React.CSSProperties }>> = {
  Globe, Search, Code, PenTool: Pen, Brain, Image, Briefcase, Heart,
  GitBranch, Building2, GraduationCap, Microscope, LaptopCode: Laptop, Rocket, BarChart3,
  FlaskConical, Palette, Languages, CheckSquare, Theater: Drama, Crown, Gem, Shield,
  Zap, Bot, X, Menu: MenuIcon, ChevronDown, Filter, Command, ArrowRight,
  CheckCircle2, CircleDot, Circle, ChevronRight, ExternalLink
};

export function DynamicIcon({ name, className = '', size = 20, style }: { name: string; className?: string; size?: number; style?: React.CSSProperties }) {
  const Icon = iconMap[name];
  if (!Icon) return <Circle className={className} size={size} style={style} />;
  return <Icon className={className} size={size} style={style} />;
}

export { iconMap };
